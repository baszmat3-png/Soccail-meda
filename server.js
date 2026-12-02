// alzmat - Node + Postgres (accounts, posts, likes, comments, media)
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { Pool } = require('pg'), https = require('https');
const PORT = process.env.PORT || 3000, DIR = path.join(__dirname, 'public');
const SECRET = process.env.SECRET || 'dev-secret-change-me';
const SCH = (process.env.DB_SCHEMA || '').replace(/[^a-z0-9_]/gi, '');
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ...(SCH ? { options: '-c search_path=' + SCH } : {}),
  ssl: process.env.DATABASE_URL && !/localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL) ? { rejectUnauthorized: false } : false });
const q = (s, a) => pool.query(s, a);
const CFG = { ann: '', maint: '' }, BANNED = new Set(), ADMIN_PASS = process.env.ADMIN_PASSWORD || '', TRIES = new Map();
const TYPES = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const MAX_UP = 50 * 1024 * 1024, GID = process.env.GOOGLE_CLIENT_ID || '';
const gget = u => new Promise((ok, no) => https.get(u, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => { try { ok({ s: r.statusCode, j: JSON.parse(d) }); } catch (e) { no(e); } }); }).on('error', no));

async function init() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL غير مضبوط');
  if (SCH) await q('CREATE SCHEMA IF NOT EXISTS ' + SCH);
  await q(`CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY, username TEXT UNIQUE NOT NULL, pass TEXT NOT NULL, name TEXT NOT NULL, bio TEXT DEFAULT '', j JSONB DEFAULT '{}', int JSONB DEFAULT '{}', created TIMESTAMPTZ DEFAULT now());
  ALTER TABLE users ADD COLUMN IF NOT EXISTS birth DATE;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS gsub TEXT;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS email TEXT;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS gender TEXT;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar TEXT;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS cover TEXT;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS work TEXT;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS city TEXT;
  CREATE TABLE IF NOT EXISTS follows(follower INT, followee INT, PRIMARY KEY(follower,followee));
  CREATE TABLE IF NOT EXISTS media(id SERIAL PRIMARY KEY, mime TEXT, data BYTEA, created TIMESTAMPTZ DEFAULT now());
  CREATE TABLE IF NOT EXISTS posts(id BIGINT PRIMARY KEY, user_id INT REFERENCES users(id), t TEXT DEFAULT '', k TEXT DEFAULT 'text', m TEXT, au TEXT, rl BOOLEAN DEFAULT false, g TEXT DEFAULT '', created TIMESTAMPTZ DEFAULT now());
  CREATE TABLE IF NOT EXISTS likes(post_id BIGINT, user_id INT, PRIMARY KEY(post_id,user_id));
  CREATE TABLE IF NOT EXISTS messages(id SERIAL PRIMARY KEY, from_id INT, to_id INT, t TEXT, seen BOOLEAN DEFAULT false, created TIMESTAMPTZ DEFAULT now());
  CREATE INDEX IF NOT EXISTS msg_pair ON messages(from_id,to_id);
  ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen TIMESTAMPTZ;
  ALTER TABLE likes ADD COLUMN IF NOT EXISTS r TEXT DEFAULT 'like';
  ALTER TABLE likes ADD COLUMN IF NOT EXISTS created TIMESTAMPTZ DEFAULT now();
  ALTER TABLE follows ADD COLUMN IF NOT EXISTS created TIMESTAMPTZ DEFAULT now();
  ALTER TABLE users ADD COLUMN IF NOT EXISTS banned BOOLEAN DEFAULT false;
  CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY, v TEXT);
  CREATE TABLE IF NOT EXISTS comments(id SERIAL PRIMARY KEY, post_id BIGINT, user_id INT, t TEXT, created TIMESTAMPTZ DEFAULT now());
  ALTER TABLE comments ADD COLUMN IF NOT EXISTS parent INT;
  ALTER TABLE users ADD COLUMN IF NOT EXISTS links TEXT DEFAULT '';
  CREATE TABLE IF NOT EXISTS comment_likes(comment_id INT, user_id INT, PRIMARY KEY(comment_id,user_id));
  CREATE TABLE IF NOT EXISTS freq(from_id INT, to_id INT, status TEXT DEFAULT 'p', created TIMESTAMPTZ DEFAULT now(), PRIMARY KEY(from_id,to_id));
  CREATE TABLE IF NOT EXISTS post_views(post_id BIGINT, user_id INT, created TIMESTAMPTZ DEFAULT now(), PRIMARY KEY(post_id,user_id));
  CREATE TABLE IF NOT EXISTS events(id SERIAL PRIMARY KEY, user_id INT, title TEXT, place TEXT DEFAULT '', at TIMESTAMPTZ, descr TEXT DEFAULT '', created TIMESTAMPTZ DEFAULT now());
  CREATE TABLE IF NOT EXISTS event_int(event_id INT, user_id INT, PRIMARY KEY(event_id,user_id));
  ALTER TABLE messages ADD COLUMN IF NOT EXISTS k TEXT DEFAULT 'text';
  ALTER TABLE messages ADD COLUMN IF NOT EXISTS url TEXT;
  ALTER TABLE messages ADD COLUMN IF NOT EXISTS meta JSONB;
  ALTER TABLE messages ADD COLUMN IF NOT EXISTS gid INT;
  CREATE INDEX IF NOT EXISTS msg_gid ON messages(gid,id);
  ALTER TABLE media ADD COLUMN IF NOT EXISTS name TEXT;
  CREATE TABLE IF NOT EXISTS cgroups(id SERIAL PRIMARY KEY, name TEXT NOT NULL, owner INT, about TEXT DEFAULT '', created TIMESTAMPTZ DEFAULT now());
  CREATE TABLE IF NOT EXISTS cmembers(gid INT, uid INT, admin BOOLEAN DEFAULT false, last_read INT DEFAULT 0, joined TIMESTAMPTZ DEFAULT now(), PRIMARY KEY(gid,uid));
  CREATE INDEX IF NOT EXISTS cmem_uid ON cmembers(uid);`);
}
async function loadCfg() {
  (await q('SELECT k,v FROM settings')).rows.forEach(r => CFG[r.k] = r.v);
  BANNED.clear(); (await q('SELECT id FROM users WHERE banned')).rows.forEach(r => BANNED.add(r.id));
}
const hash = (p, salt = crypto.randomBytes(16).toString('hex')) => salt + ':' + crypto.scryptSync(p, salt, 32).toString('hex');
const okPass = (p, h) => { const [s, x] = h.split(':'); return crypto.timingSafeEqual(Buffer.from(hash(p, s).split(':')[1]), Buffer.from(x)); };
const sign = id => { const b = id + '.' + (Date.now() + 90 * 864e5); return b + '.' + crypto.createHmac('sha256', SECRET).update(b).digest('hex'); };
const verify = t => { if (!t) return 0; const [id, exp, sig] = t.split('.'); if (!sig) return 0;
  const g = crypto.createHmac('sha256', SECRET).update(id + '.' + exp).digest('hex');
  return sig.length === g.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(g)) && +exp > Date.now() ? +id : 0; };
const body = (req, max = 1e6) => new Promise((ok, no) => { const c = []; let n = 0;
  req.on('data', d => { n += d.length; if (n > max) { no(new Error('big')); req.destroy(); } else c.push(d); });
  req.on('end', () => ok(Buffer.concat(c))); req.on('error', no); });
const json = (res, code, o) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
const txt = (s, n) => String(s || '').slice(0, n);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- لوحة التحكم ----------
const aSig = b => crypto.createHmac('sha256', SECRET + 'adm').update(b).digest('hex');
const aOk = t => { const p = String(t || '').split('.'); if (p.length !== 3 || p[0] !== 'adm') return false; const g = aSig(p[0] + '.' + p[1]);
  return p[2].length === g.length && crypto.timingSafeEqual(Buffer.from(p[2]), Buffer.from(g)) && +p[1] > Date.now(); };
async function admin(req, res, url) {
  const raw = req.method === 'POST' ? await body(req) : null, B = () => { try { return JSON.parse(raw.toString() || '{}'); } catch (e) { return {}; } };
  const P = new URL(req.url, 'http://x').searchParams, page = Math.max(0, +P.get('page') || 0), like = '%' + (P.get('s') || '').replace(/[%_\\]/g, '') + '%';
  if (url === '/api/admin/login') {
    const ip = req.socket.remoteAddress, t = TRIES.get(ip) || { n: 0, at: Date.now() }; if (Date.now() - t.at > 6e4) { t.n = 0; t.at = Date.now(); }
    if (!ADMIN_PASS) return json(res, 503, { e: 'لم يتم ضبط ADMIN_PASSWORD على الخادم' });
    if (++t.n > 5) { TRIES.set(ip, t); return json(res, 429, { e: 'محاولات كثيرة، انتظر دقيقة' }); } TRIES.set(ip, t);
    const a = crypto.createHash('sha256').update(String(B().p || '')).digest(), b = crypto.createHash('sha256').update(ADMIN_PASS).digest();
    if (!crypto.timingSafeEqual(a, b)) return json(res, 401, { e: 'كلمة السر غير صحيحة' });
    const x = 'adm.' + (Date.now() + 12 * 36e5); return json(res, 200, { token: x + '.' + aSig(x) });
  }
  if (!aOk(req.headers['x-admin'])) return json(res, 401, { e: 'auth' });
  const run = async (sqls, a) => { for (const x of sqls) await q(x, a); };
  const one = async sql => (await q(sql)).rows[0];
  if (url === '/api/admin/overview') {
    const c = await one(`SELECT (SELECT count(*) FROM users)::int users,(SELECT count(*) FROM users WHERE created>now()-interval '1 day')::int users_today,(SELECT count(*) FROM users WHERE last_seen>now()-interval '3 minutes')::int online,
      (SELECT count(*) FROM users WHERE banned)::int banned,(SELECT count(*) FROM posts)::int posts,(SELECT count(*) FROM comments)::int comments,(SELECT count(*) FROM likes)::int likes,(SELECT count(*) FROM messages)::int messages,
      (SELECT count(*) FROM events)::int events,(SELECT count(*) FROM media)::int media,(SELECT coalesce(sum(length(data)),0) FROM media)::bigint media_bytes`);
    const days = (await q(`SELECT to_char(d,'MM-DD') d,(SELECT count(*) FROM posts WHERE created::date=d)::int posts,(SELECT count(*) FROM users WHERE created::date=d)::int users FROM generate_series(current_date-6,current_date,'1 day') d`)).rows;
    return json(res, 200, { ...c, media_bytes: +c.media_bytes, days }); }
  if (url === '/api/admin/users') {
    const r = await q(`SELECT u.id,u.username,u.name,u.created,u.last_seen,u.banned,(SELECT count(*) FROM posts WHERE user_id=u.id)::int posts,(SELECT count(*) FROM follows WHERE followee=u.id)::int followers
      FROM users u WHERE u.username ILIKE $1 OR u.name ILIKE $1 ORDER BY u.id DESC LIMIT 30 OFFSET $2`, [like, page * 30]);
    return json(res, 200, { r: r.rows }); }
  if (url === '/api/admin/user') { const b = B(), id = +b.id; if (!id) return json(res, 400, { e: 'bad' });
    if (b.act === 'ban' || b.act === 'unban') { await q('UPDATE users SET banned=$2 WHERE id=$1', [id, b.act === 'ban']); b.act === 'ban' ? BANNED.add(id) : BANNED.delete(id); }
    else if (b.act === 'pass') { const p = txt(b.pass, 100); if (p.length < 6) return json(res, 400, { e: 'كلمة السر 6 أحرف على الأقل' }); await q('UPDATE users SET pass=$2 WHERE id=$1', [id, hash(p)]); }
    else if (b.act === 'delete') {
      await run([`DELETE FROM comment_likes WHERE comment_id IN (SELECT id FROM comments WHERE user_id=$1 OR post_id IN (SELECT id FROM posts WHERE user_id=$1)) OR user_id=$1`, `DELETE FROM comments WHERE user_id=$1 OR post_id IN (SELECT id FROM posts WHERE user_id=$1)`, `DELETE FROM likes WHERE user_id=$1 OR post_id IN (SELECT id FROM posts WHERE user_id=$1)`, `DELETE FROM post_views WHERE user_id=$1 OR post_id IN (SELECT id FROM posts WHERE user_id=$1)`, `DELETE FROM posts WHERE user_id=$1`, `DELETE FROM follows WHERE follower=$1 OR followee=$1`, `DELETE FROM freq WHERE from_id=$1 OR to_id=$1`, `DELETE FROM messages WHERE from_id=$1 OR to_id=$1`, `DELETE FROM cmembers WHERE uid=$1`, `DELETE FROM event_int WHERE user_id=$1 OR event_id IN (SELECT id FROM events WHERE user_id=$1)`, `DELETE FROM events WHERE user_id=$1`, `DELETE FROM users WHERE id=$1`], [id]); BANNED.delete(id); }
    else return json(res, 400, { e: 'bad' });
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/admin/posts') {
    const r = await q(`SELECT p.id,left(p.t,200) t,p.k,p.m,p.rl,p.created,u.name n,(SELECT count(*) FROM likes WHERE post_id=p.id)::int l,(SELECT count(*) FROM comments WHERE post_id=p.id)::int c,(SELECT count(*) FROM post_views WHERE post_id=p.id)::int v
      FROM posts p JOIN users u ON u.id=p.user_id WHERE p.t ILIKE $1 OR u.name ILIKE $1 ORDER BY p.id DESC LIMIT 30 OFFSET $2`, [like, page * 30]);
    return json(res, 200, { r: r.rows.map(x => ({ ...x, id: String(x.id) })) }); }
  if (url === '/api/admin/post/delete') { const id = +B().id;
    await run(['DELETE FROM comment_likes WHERE comment_id IN (SELECT id FROM comments WHERE post_id=$1)', 'DELETE FROM comments WHERE post_id=$1', 'DELETE FROM likes WHERE post_id=$1', 'DELETE FROM post_views WHERE post_id=$1', 'DELETE FROM posts WHERE id=$1'], [id]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/admin/comments') {
    const r = await q(`SELECT c.id,c.t,c.created,u.name n,left(p.t,60) pt FROM comments c JOIN users u ON u.id=c.user_id LEFT JOIN posts p ON p.id=c.post_id WHERE c.t ILIKE $1 OR u.name ILIKE $1 ORDER BY c.id DESC LIMIT 30 OFFSET $2`, [like, page * 30]);
    return json(res, 200, { r: r.rows }); }
  if (url === '/api/admin/comment/delete') { const id = +B().id;
    await run(['DELETE FROM comment_likes WHERE comment_id IN (SELECT id FROM comments WHERE id=$1 OR parent=$1)', 'DELETE FROM comments WHERE id=$1 OR parent=$1'], [id]); return json(res, 200, { ok: 1 }); }
  if (url === '/api/admin/events') {
    const r = await q(`SELECT e.id,e.title,e.place,e.at,u.name host,(SELECT count(*) FROM event_int WHERE event_id=e.id)::int n FROM events e JOIN users u ON u.id=e.user_id ORDER BY e.at DESC LIMIT 50`);
    return json(res, 200, { r: r.rows }); }
  if (url === '/api/admin/event/delete') { const id = +B().id; await run(['DELETE FROM event_int WHERE event_id=$1', 'DELETE FROM events WHERE id=$1'], [id]); return json(res, 200, { ok: 1 }); }
  if (url === '/api/admin/settings') {
    if (req.method === 'POST') { const b = B(); for (const [k, v] of [['ann', txt(b.ann, 300)], ['maint', b.maint ? '1' : '']]) { CFG[k] = v; await q('INSERT INTO settings VALUES($1,$2) ON CONFLICT(k) DO UPDATE SET v=$2', [k, v]); } }
    return json(res, 200, { ann: CFG.ann || '', maint: !!CFG.maint }); }
  json(res, 404, { e: 'not found' });
}

async function api(req, res, url) {
  if (url === '/api/health') return json(res, 200, { ok: true, ann: CFG.ann || '', maint: !!CFG.maint });
  if (url.startsWith('/api/admin/')) return admin(req, res, url);
  const raw = req.method === 'POST' || req.method === 'PUT' ? await body(req, url === '/api/upload' ? MAX_UP : 1e6) : null;
  const J = () => { try { return JSON.parse(raw.toString() || '{}'); } catch (e) { return {}; } };
  if (url === '/api/register') {
    const b = J(), u = txt(b.u, 30).trim().toLowerCase(), p = txt(b.p, 100), n = txt(b.name, 40).trim() || u;
    const bd = /^\d{4}-\d{2}-\d{2}$/.test(b.birth || '') ? new Date(b.birth) : null, now = new Date();
    if (!/^[a-z0-9_.]{3,30}$/.test(u) || p.length < 6) return json(res, 400, { e: 'اسم المستخدم (3+ أحرف إنكليزية/أرقام) وكلمة السر (6+) مطلوبة' });
    if (!bd || isNaN(bd) || bd > now || (now - bd) / 31557600000 < 13) return json(res, 400, { e: 'تاريخ الميلاد غير صالح (العمر الأدنى 13 سنة)' });
    try { const r = await q('INSERT INTO users(username,pass,name,birth,gender) VALUES($1,$2,$3,$4,$5) RETURNING id', [u, hash(p), n, b.birth, ['f', 'm', 'x'].includes(b.gender) ? b.gender : 'x']); return json(res, 200, { token: sign(r.rows[0].id), name: esc(n) }); }
    catch (e) { if (e.code === '23505') return json(res, 409, { e: 'اسم المستخدم مستخدم' }); console.error('register:', e.message); return json(res, 503, { e: 'تعذّر الاتصال بقاعدة البيانات، حاول لاحقاً' }); }
  }
  if (url === '/api/config') return json(res, 200, { gid: GID });
  if (url === '/api/google') {
    if (!GID) return json(res, 503, { e: 'تسجيل الدخول عبر Google غير مفعّل (GOOGLE_CLIENT_ID)' });
    let r; try { r = await gget('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(txt(J().cred, 4000))); } catch (e) { return json(res, 502, { e: 'تعذّر الاتصال بـ Google' }); }
    if (r.s !== 200 || r.j.aud !== GID || String(r.j.email_verified) !== 'true' || !r.j.sub) return json(res, 401, { e: 'تعذّر التحقق من حساب Google' });
    const email = String(r.j.email || '').toLowerCase(), sub = String(r.j.sub);
    let u = (await q('SELECT id,username,name FROM users WHERE gsub=$1 OR email=$2 LIMIT 1', [sub, email])).rows[0], isnew = false;
    if (u && BANNED.has(u.id)) return json(res, 403, { e: 'تم حظر هذا الحساب' });
    if (u) await q('UPDATE users SET gsub=$2,email=$3 WHERE id=$1', [u.id, sub, email]);
    else {
      let base = email.split('@')[0].replace(/[^a-z0-9_.]/g, '').slice(0, 20); if (base.length < 3) base = 'user' + base;
      const nm = txt(r.j.name, 40).trim() || base;
      for (let i = 0; i < 6 && !u; i++) { const un = i ? base + Math.floor(1000 + Math.random() * 9000) : base;
        try { u = (await q('INSERT INTO users(username,pass,name,gender,gsub,email) VALUES($1,$2,$3,$4,$5,$6) RETURNING id,username,name', [un, hash(crypto.randomBytes(24).toString('hex')), nm, 'x', sub, email])).rows[0]; isnew = true; } catch (e) {} }
      if (!u) return json(res, 500, { e: 'تعذّر إنشاء الحساب' });
    }
    return json(res, 200, { token: sign(u.id), name: esc(u.name), u: u.username, isnew });
  }
  if (url === '/api/login') {
    const b = J(), r = await q('SELECT id,pass,name FROM users WHERE username=$1', [txt(b.u, 30).trim().toLowerCase()]);
    if (r.rows[0] && BANNED.has(r.rows[0].id)) return json(res, 403, { e: 'تم حظر هذا الحساب' });
    if (!r.rows[0] || !okPass(txt(b.p, 100), r.rows[0].pass)) return json(res, 401, { e: 'بيانات الدخول غير صحيحة' });
    return json(res, 200, { token: sign(r.rows[0].id), name: esc(r.rows[0].name) });
  }
  const uid = verify((req.headers.authorization || '').replace('Bearer ', ''));
  if (!uid) return json(res, 401, { e: 'auth' });
  if (BANNED.has(uid)) return json(res, 403, { e: 'تم حظر هذا الحساب' });
  if (CFG.maint) return json(res, 503, { e: 'التطبيق قيد الصيانة حالياً' });
  if (url === '/api/sync') {
    q('UPDATE users SET last_seen=now() WHERE id=$1', [uid]).catch(() => {});
    const me = (await q('SELECT id,name,bio,j,int,avatar,cover,work,city,(SELECT count(*) FROM follows WHERE followee=$1)::int followers,(SELECT count(*) FROM follows WHERE follower=$1)::int following FROM users WHERE id=$1', [uid])).rows[0];
    const ps = (await q(`SELECT p.*,u.name n,u.avatar av,EXISTS(SELECT 1 FROM follows WHERE follower=$1 AND followee=p.user_id) fol,(SELECT count(*) FROM likes WHERE post_id=p.id)::int l,
      EXISTS(SELECT 1 FROM likes WHERE post_id=p.id AND user_id=$1) lk,(SELECT coalesce(json_object_agg(r,c),'{}'::json) FROM (SELECT coalesce(r,'like') r,count(*)::int c FROM likes WHERE post_id=p.id GROUP BY 1) x) rx,(SELECT coalesce(r,'like') FROM likes WHERE post_id=p.id AND user_id=$1) mr FROM posts p JOIN users u ON u.id=p.user_id ORDER BY p.id DESC LIMIT 100`, [uid])).rows;
    const cs = (await q('SELECT c.post_id,c.t,u.name n FROM comments c JOIN users u ON u.id=c.user_id WHERE c.post_id=ANY($1) ORDER BY c.id', [ps.map(p => p.id)])).rows;
    return json(res, 200, { me, posts: ps.map(p => ({ id: +p.id, n: p.n, t: p.t, k: p.k, m: p.m, au: p.au, rl: p.rl, g: p.g, l: p.l - (p.lk ? 1 : 0), lk: p.lk ? 1 : 0, rx: p.rx, mr: p.mr, mine: p.user_id === uid, uid: p.user_id, av: p.av, fol: p.fol,
      c: cs.filter(c => +c.post_id === +p.id).map(c => ({ n: c.n, t: c.t })), at: p.created })) });
  }
  if (url === '/api/me' && req.method === 'PUT') { const b = J(), ok = v => /^\/media\/\d+$/.test(v || '') ? v : null, t = (v, n) => typeof v === 'string' ? v.slice(0, n) : null;
    await q('UPDATE users SET name=$2,bio=$3,j=$4,int=$5,avatar=COALESCE($6,avatar),cover=COALESCE($7,cover),work=COALESCE($8,work),city=COALESCE($9,city) WHERE id=$1',
      [uid, txt(b.name, 40) || 'مستخدم', txt(b.bio, 200), JSON.stringify(b.j || {}), JSON.stringify(b.int || {}), ok(b.avatar), ok(b.cover), t(b.work, 60), t(b.city, 60)]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/upload') {
    const mime = txt(req.headers['content-type'], 100).split(';')[0].trim().toLowerCase() || 'application/octet-stream';
    let name = ''; try { name = decodeURIComponent(txt(req.headers['x-name'], 600)).replace(/[\\/\r\n"]/g, '_').slice(0, 150); } catch (e) {}
    if (!raw.length || !/^[a-z0-9.+-]+\/[a-z0-9.+-]+$/.test(mime)) return json(res, 400, { e: 'نوع ملف غير مدعوم' });
    const r = await q('INSERT INTO media(mime,data,name) VALUES($1,$2,$3) RETURNING id', [mime, raw, name || null]);
    return json(res, 200, { url: '/media/' + r.rows[0].id });
  }
  if (url === '/api/post') { const b = J();
    const okM = s => !s || /^\/media\/\d+$/.test(s);
    if (!okM(b.m) || !okM(b.au)) return json(res, 400, { e: 'bad media' });
    const tt = esc(txt(b.t, 5000).trim());
    if (tt && (await q(`SELECT 1 FROM posts WHERE user_id=$1 AND t=$2 AND k=$3 AND created>now()-interval '30 seconds'`, [uid, tt, ['text', 'photo', 'video'].includes(b.k) ? b.k : 'text'])).rowCount) return json(res, 200, { ok: 1, dup: 1 });
    await q('INSERT INTO posts(id,user_id,t,k,m,au,rl,g) VALUES($1,$2,$3,$4,$5,$6,$7,$8)', [Date.now(), uid, esc(txt(b.t, 5000).trim()), ['text', 'photo', 'video'].includes(b.k) ? b.k : 'text', b.m || null, b.au || null, !!b.rl, txt(b.g, 10)]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/user') { const id = +new URL(req.url, 'http://x').searchParams.get('id') || 0;
    const r = await q(`SELECT id,username,name,bio,avatar,cover,work,city,(SELECT count(*) FROM follows WHERE followee=u.id)::int followers,(SELECT count(*) FROM follows WHERE follower=u.id)::int following,
      EXISTS(SELECT 1 FROM follows WHERE follower=$2 AND followee=u.id) ifollow FROM users u WHERE id=$1`, [id, uid]);
    return r.rows[0] ? json(res, 200, { u: r.rows[0] }) : json(res, 404, { e: 'not found' }); }
  if (url === '/api/follow') { const id = +J().id; if (!id || id === uid) return json(res, 400, { e: 'bad' });
    const d = await q('DELETE FROM follows WHERE follower=$1 AND followee=$2', [uid, id]);
    if (!d.rowCount) await q('INSERT INTO follows VALUES($1,$2) ON CONFLICT DO NOTHING', [uid, id]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/chats') {
    const r = await q(`SELECT u.id,u.name,u.username,u.avatar,l.t last,l.k lk,(l.from_id=$1) mine,l.created lt,(u.last_seen>now()-interval '5 minutes') online,
      (SELECT count(*) FROM messages WHERE from_id=u.id AND to_id=$1 AND NOT seen)::int u
      FROM users u LEFT JOIN LATERAL (SELECT t,k,from_id,created FROM messages m WHERE (m.from_id=u.id AND m.to_id=$1) OR (m.from_id=$1 AND m.to_id=u.id) ORDER BY id DESC LIMIT 1) l ON true
      WHERE u.id<>$1 AND NOT u.banned ORDER BY l.created DESC NULLS LAST,u.name LIMIT 300`, [uid]);
    const g = await q(`SELECT g.id,g.name,g.about,(SELECT count(*) FROM cmembers WHERE gid=g.id)::int n,l.t last,l.k lk,(l.from_id=$1) mine,l.created lt,lu.name lname,
      (SELECT count(*) FROM messages WHERE gid=g.id AND id>c.last_read AND from_id<>$1)::int u
      FROM cmembers c JOIN cgroups g ON g.id=c.gid LEFT JOIN LATERAL (SELECT t,k,from_id,created FROM messages m WHERE m.gid=g.id ORDER BY id DESC LIMIT 1) l ON true
      LEFT JOIN users lu ON lu.id=l.from_id WHERE c.uid=$1 ORDER BY coalesce(l.created,g.created) DESC`, [uid]);
    return json(res, 200, { users: r.rows.map(x => ({ ...x, name: esc(x.name) })), groups: g.rows.map(x => ({ ...x, name: esc(x.name), about: esc(x.about || ''), lname: esc(x.lname || '') })) });
  }
  const isMem = async (g) => (await q('SELECT admin FROM cmembers WHERE gid=$1 AND uid=$2', [g, uid])).rows[0];
  const MSG = m => ({ id: m.id, t: m.t, k: m.k || 'text', url: m.url, meta: m.meta || {}, at: m.created, mine: m.from_id === uid, from: m.from_id, fn: m.fn ? esc(m.fn) : '', fa: m.fa || '' });
  if (url === '/api/msgs') { const sp = new URL(req.url, 'http://x').searchParams, w = +sp.get('with') || 0, g = +sp.get('g') || 0, after = +sp.get('after') || 0;
    if (g) { if (!(await isMem(g))) return json(res, 403, { e: 'لست عضواً في هذه المجموعة' });
      const r = await q(`SELECT m.id,m.from_id,m.t,m.k,m.url,m.meta,m.created,u.name fn,u.avatar fa FROM messages m LEFT JOIN users u ON u.id=m.from_id WHERE m.gid=$1 AND m.id>$2 ORDER BY m.id DESC LIMIT 200`, [g, after]);
      if (r.rows[0]) q('UPDATE cmembers SET last_read=greatest(last_read,$3) WHERE gid=$1 AND uid=$2', [g, uid, r.rows[0].id]).catch(() => {});
      return json(res, 200, { msgs: r.rows.reverse().map(MSG) }); }
    const r = await q(`SELECT id,from_id,t,k,url,meta,created,seen FROM messages WHERE ((from_id=$1 AND to_id=$2) OR (from_id=$2 AND to_id=$1)) AND gid IS NULL AND id>$3 ORDER BY id DESC LIMIT 200`, [uid, w, after]);
    q('UPDATE messages SET seen=true WHERE from_id=$2 AND to_id=$1 AND NOT seen', [uid, w]).catch(() => {});
    const sn = (await q('SELECT max(id) m FROM messages WHERE from_id=$1 AND to_id=$2 AND seen AND gid IS NULL', [uid, w])).rows[0].m;
    return json(res, 200, { msgs: r.rows.reverse().map(MSG), seen: sn || 0 }); }
  if (url === '/api/msg') { const b = J(), K = ['text', 'image', 'video', 'audio', 'file', 'loc'].includes(b.k) ? b.k : 'text', t = esc(txt(b.t, 4000).trim()), g = +b.g || 0, to = +b.to || 0;
    let u = null, meta = null;
    if (['image', 'video', 'audio', 'file'].includes(K)) { if (!/^\/media\/\d+$/.test(b.url || '')) return json(res, 400, { e: 'bad media' }); u = b.url;
      const m = b.meta || {}; meta = { name: esc(txt(m.name, 150)), size: Math.max(0, +m.size || 0), mime: txt(m.mime, 100), w: +m.w || 0, h: +m.h || 0, d: +m.d || 0 }; }
    else if (K === 'loc') { const m = b.meta || {}, la = +m.lat, ln = +m.lng; if (!isFinite(la) || !isFinite(ln) || Math.abs(la) > 90 || Math.abs(ln) > 180) return json(res, 400, { e: 'موقع غير صالح' }); meta = { lat: la, lng: ln, acc: Math.round(+m.acc || 0), live: 0 }; }
    else if (!t) return json(res, 400, { e: 'bad' });
    if (g) { if (!(await isMem(g))) return json(res, 403, { e: 'لست عضواً في هذه المجموعة' });
      const r = await q('INSERT INTO messages(from_id,gid,t,k,url,meta,seen) VALUES($1,$2,$3,$4,$5,$6,true) RETURNING id', [uid, g, t, K, u, meta]);
      q('UPDATE cmembers SET last_read=$3 WHERE gid=$1 AND uid=$2', [g, uid, r.rows[0].id]).catch(() => {}); return json(res, 200, { ok: 1, id: r.rows[0].id }); }
    if (!to || to === uid || !(await q('SELECT 1 FROM users WHERE id=$1', [to])).rowCount) return json(res, 400, { e: 'bad' });
    const r = await q('INSERT INTO messages(from_id,to_id,t,k,url,meta) VALUES($1,$2,$3,$4,$5,$6) RETURNING id', [uid, to, t, K, u, meta]); return json(res, 200, { ok: 1, id: r.rows[0].id }); }
  if (url === '/api/group/create') { const b = J(), n = esc(txt(b.name, 60).trim()), ids = [...new Set((b.members || []).map(Number).filter(x => x && x !== uid))].slice(0, 500);
    if (!n) return json(res, 400, { e: 'اكتب اسم المجموعة' });
    const g = (await q('INSERT INTO cgroups(name,owner,about) VALUES($1,$2,$3) RETURNING id', [n, uid, esc(txt(b.about, 200))])).rows[0].id;
    await q('INSERT INTO cmembers(gid,uid,admin) VALUES($1,$2,true)', [g, uid]);
    if (ids.length) await q('INSERT INTO cmembers(gid,uid) SELECT $1,id FROM users WHERE id=ANY($2::int[]) ON CONFLICT DO NOTHING', [g, ids]);
    await q('INSERT INTO messages(from_id,gid,t,k,seen) VALUES($1,$2,$3,$4,true)', [uid, g, 'أنشأ المجموعة «' + n + '»', 'sys']);
    return json(res, 200, { ok: 1, id: g }); }
  if (url === '/api/group') { const g = +new URL(req.url, 'http://x').searchParams.get('id') || 0, me = await isMem(g);
    if (!me) return json(res, 403, { e: 'لست عضواً في هذه المجموعة' });
    const gi = (await q('SELECT id,name,about,owner,created FROM cgroups WHERE id=$1', [g])).rows[0];
    const m = await q(`SELECT u.id,u.name,u.username,u.avatar,c.admin,(u.last_seen>now()-interval '5 minutes') online FROM cmembers c JOIN users u ON u.id=c.uid WHERE c.gid=$1 ORDER BY c.admin DESC,u.name`, [g]);
    return json(res, 200, { g: { ...gi, name: esc(gi.name), about: esc(gi.about || '') }, admin: me.admin, members: m.rows.map(x => ({ ...x, name: esc(x.name) })) }); }
  if (url.startsWith('/api/group/')) { const b = J(), g = +b.g || 0, me = await isMem(g), op = url.slice(11);
    if (!me) return json(res, 403, { e: 'لست عضواً في هذه المجموعة' });
    const sys = t => q('INSERT INTO messages(from_id,gid,t,k,seen) VALUES($1,$2,$3,$4,true)', [uid, g, t, 'sys']);
    if (op === 'leave') { await q('DELETE FROM cmembers WHERE gid=$1 AND uid=$2', [g, uid]); await sys('غادر المجموعة');
      const left = (await q('SELECT uid,admin FROM cmembers WHERE gid=$1 ORDER BY admin DESC,joined LIMIT 1', [g])).rows[0];
      if (!left) await q('DELETE FROM cgroups WHERE id=$1', [g]); else if (!left.admin) await q('UPDATE cmembers SET admin=true WHERE gid=$1 AND uid=$2', [g, left.uid]);
      return json(res, 200, { ok: 1 }); }
    if (!me.admin) return json(res, 403, { e: 'هذا الإجراء للمشرفين فقط' });
    if (op === 'add') { const ids = (b.ids || []).map(Number).filter(Boolean).slice(0, 500);
      const r = await q('INSERT INTO cmembers(gid,uid) SELECT $1,id FROM users WHERE id=ANY($2::int[]) ON CONFLICT DO NOTHING RETURNING uid', [g, ids]);
      if (r.rowCount) await sys('أضاف ' + r.rowCount + ' عضو'); return json(res, 200, { ok: 1, n: r.rowCount }); }
    if (op === 'kick') { await q('DELETE FROM cmembers WHERE gid=$1 AND uid=$2 AND uid<>$3', [g, +b.id, uid]); await sys('أزال عضواً من المجموعة'); return json(res, 200, { ok: 1 }); }
    if (op === 'admin') { await q('UPDATE cmembers SET admin=NOT admin WHERE gid=$1 AND uid=$2 AND uid<>$3', [g, +b.id, uid]); return json(res, 200, { ok: 1 }); }
    if (op === 'edit') { const n = esc(txt(b.name, 60).trim()); if (!n) return json(res, 400, { e: 'اكتب اسم المجموعة' });
      await q('UPDATE cgroups SET name=$2,about=$3 WHERE id=$1', [g, n, esc(txt(b.about, 200))]); await sys('غيّر اسم المجموعة إلى «' + n + '»'); return json(res, 200, { ok: 1 }); }
    return json(res, 404, { e: 'not found' }); }
  if (url === '/api/like') { const b = J(), id = +b.id, r = ['like','love','care','haha','wow','sad','angry'].includes(b.r) ? b.r : 'like';
    const cur = (await q('SELECT r FROM likes WHERE post_id=$1 AND user_id=$2', [id, uid])).rows[0];
    if (cur && (cur.r || 'like') === r) await q('DELETE FROM likes WHERE post_id=$1 AND user_id=$2', [id, uid]);
    else if (cur) await q('UPDATE likes SET r=$3 WHERE post_id=$1 AND user_id=$2', [id, uid, r]);
    else await q('INSERT INTO likes(post_id,user_id,r) VALUES($1,$2,$3) ON CONFLICT DO NOTHING', [id, uid, r]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/comment') { const b = J();
    if (txt(b.t, 1000).trim()) await q('INSERT INTO comments(post_id,user_id,t,parent) VALUES($1,$2,$3,(SELECT id FROM comments WHERE id=$4::int AND post_id=$1))', [+b.id, uid, esc(txt(b.t, 1000).trim()), +b.parent || 0]);
    return json(res, 200, { ok: 1 }); }
  const GET = k => new URL(req.url, 'http://x').searchParams.get(k);
  const FRS = x => `(SELECT CASE WHEN from_id=${x} THEN to_id ELSE from_id END FROM freq WHERE status='a' AND (from_id=${x} OR to_id=${x}))`;
  const mut = x => `(SELECT count(*) FROM ${FRS(x)} a WHERE a.case IN ${FRS('$1')})::int`;
  if (url === '/api/friends') {
    const base = `SELECT u.id,u.name,u.avatar,(u.last_seen>now()-interval '3 minutes') online,${mut('u.id')} mut FROM users u`;
    const [rq, sg, fr] = await Promise.all([
      q(`${base} JOIN freq r ON r.from_id=u.id WHERE r.to_id=$1 AND r.status='p' ORDER BY r.created DESC LIMIT 100`, [uid]),
      q(`${base} WHERE u.id<>$1 AND NOT EXISTS(SELECT 1 FROM freq r WHERE (r.from_id=$1 AND r.to_id=u.id) OR (r.to_id=$1 AND r.from_id=u.id)) ORDER BY mut DESC,u.id DESC LIMIT 40`, [uid]),
      q(`${base} WHERE u.id IN ${FRS('$1')} ORDER BY u.name LIMIT 500`, [uid])]);
    const sent = (await q(`SELECT to_id FROM freq WHERE from_id=$1 AND status='p'`, [uid])).rows.map(r => r.to_id);
    const E = r => r.map(x => ({ ...x, name: esc(x.name) }));
    return json(res, 200, { req: E(rq.rows), sug: E(sg.rows), fr: E(fr.rows), sent, online: fr.rows.filter(x => x.online).length });
  }
  if (url === '/api/friend/send') { const id = +J().id; if (!id || id === uid) return json(res, 400, { e: 'bad' });
    const rev = await q(`UPDATE freq SET status='a' WHERE from_id=$2 AND to_id=$1 AND status='p'`, [uid, id]);
    if (!rev.rowCount) { const d = await q(`DELETE FROM freq WHERE from_id=$1 AND to_id=$2 AND status='p'`, [uid, id]);
      if (!d.rowCount) await q('INSERT INTO freq(from_id,to_id) SELECT $1::int,id FROM users WHERE id=$2::int ON CONFLICT DO NOTHING', [uid, id]); }
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/friend/answer') { const b = J(), id = +b.id;
    if (b.ok) await q(`UPDATE freq SET status='a' WHERE from_id=$2 AND to_id=$1 AND status='p'`, [uid, id]);
    else await q(`DELETE FROM freq WHERE from_id=$2 AND to_id=$1 AND status='p'`, [uid, id]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/views') { const ids = (Array.isArray(J().ids) ? J().ids : []).slice(0, 50).map(Number).filter(Number.isSafeInteger);
    if (ids.length) await q('INSERT INTO post_views(post_id,user_id) SELECT x,$2::int FROM unnest($1::bigint[]) x ON CONFLICT DO NOTHING', [ids, uid]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/stats') { const d = Math.min(90, Math.max(1, +GET('days') || 28));
    const W = c => `${c}>=now()-$2::int*interval '1 day' AND ${c}<now()-$3::int*interval '1 day'`;
    const one = async (a, b) => (await q(`SELECT
      (SELECT count(*) FROM post_views v JOIN posts p ON p.id=v.post_id WHERE p.user_id=$1 AND v.user_id<>$1 AND ${W('v.created')})::int views,
      (SELECT count(*) FROM likes l JOIN posts p ON p.id=l.post_id WHERE p.user_id=$1 AND l.user_id<>$1 AND ${W('l.created')})::int
      +(SELECT count(*) FROM comments c JOIN posts p ON p.id=c.post_id WHERE p.user_id=$1 AND c.user_id<>$1 AND ${W('c.created')})::int inter,
      (SELECT count(*) FROM follows WHERE followee=$1 AND ${W('created')})::int fol`, [uid, a, b])).rows[0];
    const wk = (await q(`SELECT (SELECT count(*) FROM posts WHERE user_id=$1 AND created>now()-interval '7 days')::int posts,
      (SELECT count(*) FROM posts WHERE user_id=$1 AND rl AND created>now()-interval '7 days')::int reels,
      (SELECT count(*) FROM comments WHERE user_id=$1 AND created>now()-interval '7 days')::int comments`, [uid])).rows[0];
    const posts = (await q(`SELECT p.id,p.t,p.k,p.rl,p.created,(SELECT count(*) FROM likes WHERE post_id=p.id)::int l,(SELECT count(*) FROM comments WHERE post_id=p.id)::int c,
      (SELECT count(*) FROM post_views WHERE post_id=p.id AND user_id<>$1)::int v FROM posts p WHERE p.user_id=$1 ORDER BY p.id DESC LIMIT 20`, [uid])).rows;
    return json(res, 200, { cur: await one(d, 0), prev: await one(2 * d, d), wk, posts }); }
  if (url === '/api/events') {
    const r = await q(`SELECT e.id,e.title,e.place,e.at,e.descr,u.name host,(SELECT count(*) FROM event_int WHERE event_id=e.id)::int n,
      EXISTS(SELECT 1 FROM event_int WHERE event_id=e.id AND user_id=$1) mine FROM events e JOIN users u ON u.id=e.user_id WHERE e.at>=now()-interval '1 day' ORDER BY e.at LIMIT 50`, [uid]);
    return json(res, 200, { ev: r.rows.map(x => ({ ...x, host: esc(x.host) })) }); }
  if (url === '/api/event') { const b = J(), at = new Date(b.at), t = esc(txt(b.title, 120).trim());
    if (!t || isNaN(at)) return json(res, 400, { e: 'عنوان وتاريخ المناسبة مطلوبان' });
    await q('INSERT INTO events(user_id,title,place,at,descr) VALUES($1,$2,$3,$4,$5)', [uid, t, esc(txt(b.place, 120).trim()), at, esc(txt(b.descr, 1000).trim())]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/event/int') { const id = +J().id;
    const d = await q('DELETE FROM event_int WHERE event_id=$1 AND user_id=$2', [id, uid]);
    if (!d.rowCount) await q('INSERT INTO event_int SELECT id,$2::int FROM events WHERE id=$1::int ON CONFLICT DO NOTHING', [id, uid]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/comments') {
    const r = await q(`SELECT c.id,c.parent,c.t,c.user_id uid,u.name n,u.avatar av,c.created at,(SELECT count(*) FROM comment_likes WHERE comment_id=c.id)::int l,
      EXISTS(SELECT 1 FROM comment_likes WHERE comment_id=c.id AND user_id=$2) lk FROM comments c JOIN users u ON u.id=c.user_id WHERE c.post_id=$1 ORDER BY c.id`, [+GET('post') || 0, uid]);
    return json(res, 200, { c: r.rows }); }
  if (url === '/api/clike') { const id = +J().id;
    const d = await q('DELETE FROM comment_likes WHERE comment_id=$1 AND user_id=$2', [id, uid]);
    if (!d.rowCount) await q('INSERT INTO comment_likes SELECT id,$2::int FROM comments WHERE id=$1::int ON CONFLICT DO NOTHING', [id, uid]);
    return json(res, 200, { ok: 1 }); }
  if (url === '/api/myx') { const r = await q(`SELECT to_char(birth,'YYYY-MM-DD') birth,links FROM users WHERE id=$1`, [uid]); return json(res, 200, r.rows[0] || {}); }
  if (url === '/api/links') { await q('UPDATE users SET links=$2 WHERE id=$1', [uid, txt(J().links, 300)]); return json(res, 200, { ok: 1 }); }
  if (url === '/api/notifs') {
    const grp = (tb, col) => q(`SELECT p.id pid,left(p.t,80) t,count(*)::int n,max(x.created) at,(array_agg(u.name ORDER BY x.created DESC))[1] name,(array_agg(u.avatar ORDER BY x.created DESC))[1] avatar
      FROM ${tb} x JOIN posts p ON p.id=x.post_id JOIN users u ON u.id=x.user_id WHERE p.user_id=$1 AND x.user_id<>$1 AND x.created>now()-interval '30 days' GROUP BY p.id,p.t ORDER BY max(x.created) DESC LIMIT 20`, [uid]);
    const [fr, lk, cm, fo, ms] = await Promise.all([
      q(`SELECT u.id uid,u.name,u.avatar,(u.last_seen>now()-interval '10 minutes') online,r.created at FROM freq r JOIN users u ON u.id=r.from_id WHERE r.to_id=$1 AND r.status='p' ORDER BY r.created DESC LIMIT 20`, [uid]),
      grp('likes', 'l'), grp('comments', 'c'),
      q(`SELECT u.id uid,u.name,u.avatar,f.created at FROM follows f JOIN users u ON u.id=f.follower WHERE f.followee=$1 AND f.created>now()-interval '30 days' ORDER BY f.created DESC LIMIT 20`, [uid]),
      q(`SELECT u.id uid,u.name,u.avatar,count(*)::int n,max(m.created) at FROM messages m JOIN users u ON u.id=m.from_id WHERE m.to_id=$1 AND NOT m.seen GROUP BY u.id,u.name,u.avatar ORDER BY max(m.created) DESC LIMIT 20`, [uid])]);
    const E = (k, r) => r.rows.map(x => ({ k, ...x, name: esc(x.name || '') }));
    const all = [...E('fr', fr), ...E('like', lk), ...E('cm', cm), ...E('fol', fo), ...E('msg', ms)].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 60);
    return json(res, 200, { n: all }); }
  json(res, 404, { e: 'not found' });
}

async function media(req, res, id) {
  const r = await q('SELECT mime,data,name FROM media WHERE id=$1', [id]);
  if (!r.rows[0]) { res.writeHead(404); return res.end(); }
  const { mime, data, name } = r.rows[0], safe = /^(image\/(jpeg|png|gif|webp|avif|heic|heif|bmp)|video\/|audio\/)/.test(mime);
  const h = { 'Content-Type': mime, 'Accept-Ranges': 'bytes', 'Cache-Control': 'public,max-age=31536000,immutable', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "sandbox; default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'" };
  const dl = /[?&]dl=1/.test(req.url) || (!safe && mime !== 'application/pdf');
  if (dl || name) h['Content-Disposition'] = (dl ? 'attachment' : 'inline') + "; filename*=UTF-8''" + encodeURIComponent(name || ('file-' + id));
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (m) { const s = m[1] ? +m[1] : 0, e = m[2] ? Math.min(+m[2], data.length - 1) : data.length - 1;
    res.writeHead(206, { ...h, 'Content-Range': `bytes ${s}-${e}/${data.length}`, 'Content-Length': e - s + 1 }); return res.end(data.subarray(s, e + 1)); }
  res.writeHead(200, { ...h, 'Content-Length': data.length }); res.end(data);
}

http.createServer(async (req, res) => {
  try {
    const url = decodeURIComponent(req.url.split('?')[0]);
    if (url.startsWith('/api/')) return await api(req, res, url);
    if (url.startsWith('/media/')) return await media(req, res, +url.slice(7) || 0);
    const file = path.normalize(path.join(DIR, url === '/' ? 'index.html' : url === '/admin' ? 'admin.html' : url));
    if (!file.startsWith(DIR)) { res.writeHead(403); return res.end('Forbidden'); }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(data);
    });
  } catch (e) { console.error(e.message); if (!res.headersSent) json(res, 500, { e: 'server' }); }
}).listen(PORT, () => console.log('alzmat on ' + PORT));
init().then(loadCfg).then(() => console.log('db ready')).catch(e => console.error('DB init failed:', e.message));
