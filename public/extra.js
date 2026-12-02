// alzmat extras: الإعدادات، إدارة الوقت، الأصدقاء، لوحة المنشئ، الذكريات، المناسبات
(function () {
const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch (e) { return d } };
const lw = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };
const hd = (t, to = 'home') => `<header class="top"><div class="row"><button class="btn" onclick="go('${to}')">${s('ar')}</button></div><h1>${t}</h1><span style="width:26px"></span></header>`;
const empty = m => `<div class="mt" style="text-align:center;padding:40px 20px;line-height:1.8">${m}</div>`;
const dk = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
const dur = m => { const h = Math.floor(m / 60); return (h ? f(h) + ' س ' : '') + f(Math.round(m % 60)) + ' د' };
const ago = t => { const m = (Date.now() - new Date(t)) / 6e4; return m < 60 ? f(Math.max(1, Math.round(m))) + ' د' : m < 1440 ? f(Math.round(m / 60)) + ' س' : f(Math.round(m / 1440)) + ' ي' };
const pc = (c, p) => p ? `<b style="color:${c >= p ? '#1a7f37' : '#c0392b'};font-size:15px">${f(Math.round(Math.abs(c - p) / p * 100))}% ${c >= p ? '↑' : '↓'}</b>` : '';
window.soon = () => sh('<h3 style="margin:0 0 8px">قريباً</h3><p class="mt">هذه الميزة غير متاحة بعد في alzmat.</p><button class="pb g" style="width:100%" onclick="shut()">حسناً</button>');
const rerender = n => { if (cur == n) $('app').innerHTML = V[n]() };

/* ---------- تتبّع وقت الاستخدام + حد الوقت + وضع النوم ---------- */
setInterval(() => {
  if (document.visibilityState != 'visible' || !TK_) return;
  const u = ls('alzu', {}), k = dk(new Date()); u[k] = (u[k] || 0) + 5;
  const keep = {}; for (let i = 0; i < 30; i++) { const x = dk(new Date(Date.now() - i * 864e5)); if (u[x]) keep[x] = u[x] } lw('alzu', keep);
  const lim = ls('alzlim', 0), h = new Date().getHours(), z = ls('alzz', {});
  if (lim && keep[k] >= lim * 60 && z.l != k && !$('sh').classList.contains('o')) { z.l = k; lw('alzz', z); sh(`<h3 style="margin:0 0 8px">بلغت حد الاستخدام اليومي</h3><p class="mt">قضيت ${dur(lim)} على alzmat اليوم.</p><button class="pb g" style="width:100%" onclick="shut()">حسناً</button>`) }
  else if (ls('alzsleep', 0) && (h >= 22 || h < 7) && z.s != k + h && !$('sh').classList.contains('o')) { z.s = k + h; lw('alzz', z); sh('<h3 style="margin:0 0 8px">وضع النوم 🌙</h3><p class="mt">حان وقت الراحة. يمكنك العودة صباحاً.</p><button class="pb g" style="width:100%" onclick="shut()">حسناً</button>') }
}, 5000);

function timem() {
  const u = ls('alzu', {}), days = [...Array(7)].map((_, i) => new Date(Date.now() - (6 - i) * 864e5)), v = days.map(d => (u[dk(d)] || 0) / 60), mx = Math.max(...v, 1), avg = v.reduce((a, b) => a + b, 0) / 7, lim = ls('alzlim', 0);
  return hd('إدارة الوقت', 'settings') + `<div style="padding:14px"><h2 style="margin:0 0 6px">متوسط وقت الاستخدام في اليوم</h2><p class="mt" style="line-height:1.7">متوسط وقت استخدامك اليومي لـ alzmat خلال آخر 7 أيام (على هذا الجهاز).</p><div class="mt">● ${dur(avg)} المتوسط اليومي</div>
<div style="display:flex;gap:8px;align-items:flex-end;height:170px;margin:20px 0 6px">${v.map(x => `<div style="flex:1;background:var(--bl);border-radius:6px;height:${Math.max(6, x / mx * 150)}px"></div>`).join('')}</div>
<div style="display:flex;gap:8px">${days.map(d => `<div class="mt" style="flex:1;text-align:center;font-size:12px">${d.toLocaleDateString('ar', { weekday: 'short' })}</div>`).join('')}</div>
<h2 style="margin:28px 0 4px">إدارة وقتك</h2>
<div class="mi" style="padding:14px 0" onclick="limSh()"><div><div>حد وقت الاستخدام اليومي</div><div class="mt">${lim ? dur(lim) : 'إيقاف التشغيل'}</div></div></div>
<div class="mi" style="padding:14px 0" onclick="ls_('alzsleep');go('timem')"><div><div>وضع النوم (10م – 7ص)</div><div class="mt">${ls('alzsleep', 0) ? 'قيد التشغيل' : 'متوقف'}</div></div></div></div>`;
}
window.ls_ = k => lw(k, ls(k, 0) ? 0 : 1);
window.limSh = () => sh('<h3 style="margin:0 0 10px">حد وقت الاستخدام اليومي</h3>' + [[0, 'إيقاف التشغيل'], [30, '30 دقيقة'], [60, 'ساعة'], [120, 'ساعتان'], [180, '3 ساعات']].map(o => `<button class="pb g" style="width:100%;margin-bottom:8px" onclick="lw_('alzlim',${o[0]});shut();go('timem')">${o[1]}</button>`).join(''));
window.lw_ = lw;

/* ---------- الإعدادات والخصوصية ---------- */
const SET = [
  ['مركز الحسابات', 'يمكنك إدارة تجاربك المرتبطة وإعدادات الحساب على مستوى تقنيات Meta.', [['التفاصيل الشخصية', 'user', 'ed()'], ['كلمة السر والأمان', 'lock'], ['تفضيلات الإعلانات', 'card'], ['التحقق', 'ai']]],
  ['الاشتراكات', '', [['Meta One', 'ai'], ['Facebook Plus', 'ai']]],
  ['الأدوات والموارد', 'تساعدك الأدوات التي نوفرها على التحكم في خصوصيتك وإدارتها.', [['التحقق من الخصوصية', 'lock'], ['مركز العائلة', 'fr']]],
  ['الجمهور وإمكانية الرؤية', 'يمكنك التحكم في الأشخاص الذين يمكنهم رؤية ما تشاركه على alzmat.', [['قفل الملف الشخصي', 'lock'], ['تفاصيل الملف الشخصي', 'user', 'ed()'], ['الوضع الاحترافي', 'ch', "go('dash')"], ['طريقة عثور الأشخاص عليك والتواصل معك', 'se'], ['المنشورات', 'img'], ['القصص', 'plus'], ['الصفحات', 'gr', "go('pages')"], ['ريلز', 'reels', "go('reels')"], ['المتابعون والمحتوى العام', 'fr'], ['الحظر', 'x'], ['حالة النشاط', 'fr']]],
  ['التفضيلات', 'يمكنك تخصيص تجربتك على alzmat.', [['تفضيلات المحتوى', 'gear'], ['الإشعارات', 'bell', "go('notifs')"], ['اللغة والمنطقة', 'globe'], ['الوسائط', 'vid'], ['إدارة الوقت', 'clock', "go('timem')"], ['الوضع المظلم', 'moon', 'dm()'], ['لوحات المعلومات', 'ch', "go('dash')"]]],
  ['عمليات الدفع', 'يمكنك إدارة معلومات ونشاطات الدفع.', [['عمليات الدفع الخاصة بالإعلانات', 'card'], ['العوائد', 'card', "go('dash')"]]],
  ['نشاطاتك', 'يمكنك مراجعة نشاطاتك والمحتوى الذي تمت الإشارة إليك فيه.', [['سجل النشاطات', 'clock'], ['أذونات الجهاز', 'ph'], ['التطبيقات ومواقع الويب', 'link']]],
  ['معايير المجتمع والسياسات القانونية', '', [['شروط الخدمة', 'bk'], ['سياسة الخصوصية', 'lock']]]];
const settings = () => hd('الإعدادات والخصوصية') + SET.map(g => `<div style="padding:14px 14px 0"><h2 style="margin:0 0 4px;font-size:21px">${g[0]}</h2>${g[1] ? `<div class="mt" style="line-height:1.6">${g[1]}</div>` : ''}</div>` + g[2].map(x => `<div class="mi" onclick="${x[2] || 'soon()'}">${s(x[1])}${x[0]}</div>`).join('')).join('') + '<div style="padding:18px"><button class="pb g" style="width:100%" onclick="logout()">تسجيل الخروج</button></div>';

/* ---------- الأصدقاء وطلبات الصداقة ---------- */
let FR = null, FT = 'rq';
const ldF = async () => { try { FR = await api('/api/friends'); rerender('friends') } catch (e) {} };
window.fa = async (id, ok) => { try { await api('/api/friend/answer', { b: { id, ok } }); ldF() } catch (e) {} };
window.fs = async id => { try { await api('/api/friend/send', { b: { id } }); ldF() } catch (e) {} };
window.ft = t => { FT = t; rerender('friends') };
const fv = () => {
  if (!FR) return hd('الأصدقاء') + empty('جارٍ التحميل…');
  const row = (u, b) => `<div class="it" style="align-items:center" onclick="ou(${u.id})">${AUI(u.avatar, u.id, 90)}<div class="b"><b style="font-size:19px">${u.name}</b><div class="mt">${u.mut ? f(u.mut) + ' أصدقاء مشتركين' : 'لا أصدقاء مشتركين'}${u.online ? ' · 🟢' : ''}</div>${b}</div></div>`;
  const chip = (k, t) => `<span class="chip ${FT == k ? 'on' : ''}" onclick="ft('${k}')">${t}</span>`;
  let body;
  if (FT == 'rq') body = `<div class="sec"><span>طلبات الصداقة <span style="color:#e41e3f">${f(FR.req.length)}</span></span></div>` + (FR.req.map(u => row(u, `<div class="bt" onclick="event.stopPropagation()"><button class="pb p" onclick="fa(${u.id},1)">تأكيد</button><button class="pb g" onclick="fa(${u.id},0)">حذف</button></div>`)).join('') || empty('لا توجد طلبات صداقة جديدة.'));
  else if (FT == 'sg') body = FR.sug.map(u => row(u, `<div class="bt" onclick="event.stopPropagation()"><button class="pb ${FR.sent.includes(u.id) ? 'g' : 'p'}" onclick="fs(${u.id})">${FR.sent.includes(u.id) ? 'إلغاء الطلب' : 'إضافة صديق'}</button></div>`)).join('') || empty('لا توجد اقتراحات الآن.');
  else body = FR.fr.map(u => row(u, '')).join('') || empty('لم تضف أصدقاء بعد.');
  return hd('الأصدقاء') + `<div class="chips"><span class="chip">🟢 ${f(FR.online)} صديق متصل</span>${chip('sg', 'الاقتراحات')}${chip('fr', 'أصدقاؤك')}${chip('rq', 'الطلبات')}</div>` + body;
};

/* ---------- لوحة معلومات المنشئ ---------- */
let DS = { d: 28, tab: 'an', data: null };
const ldD = async () => { try { DS.data = await api('/api/stats?days=' + DS.d); rerender('dash') } catch (e) {} };
window.dd = d => { DS.d = d; ldD() }; window.dtab = t => { DS.tab = t; rerender('dash') };
const ring = (v, g, c, t) => `<div class="ring"><b style="border-color:${c}">${f(v)}/${f(g)}</b>${t}</div>`;
const dash = () => {
  const D_ = DS.data, ch = (k, t) => `<span class="chip ${DS.tab == k ? 'on' : ''}" onclick="dtab('${k}')">${t}</span>`;
  const head = hd('لوحة معلومات منشئي المحتوى') + `<div class="chips">${ch('an', 'التحليلات')}${ch('ct', 'المحتوى')}${ch('cm', 'المجتمع')}${ch('mn', 'تحقيق أرباح')}</div><div class="it">${ME(60)}<div><b style="font-size:20px">${DB.name}</b><div class="mt">${f(DB.fw || 0)} متابع</div></div></div>`;
  if (!D_) return head + empty('جارٍ التحميل…');
  if (DS.tab == 'ct') return head + (D_.posts.map(p => `<div class="it"><div class="b"><div>${(p.t || '(بدون نص)').replace(/<[^>]*>/g, '').slice(0, 80)}</div><div class="mt">${f(p.v)} مشاهدة · ${f(p.l)} إعجاب · ${f(p.c)} تعليق · ${ago(p.created)}</div></div></div>`).join('') || empty('لم تنشر شيئاً بعد.'));
  if (DS.tab == 'cm') return head + `<div class="card"><span>المتابعون</span><b style="margin-inline-start:auto">${f(DB.fw || 0)}</b></div><div class="card"><span>تتابع</span><b style="margin-inline-start:auto">${f(DB.fg || 0)}</b></div><div class="card"><span>متابعون جدد (${f(DS.d)} يوماً)</span><b style="margin-inline-start:auto">${f(D_.cur.fol)}</b></div>`;
  if (DS.tab == 'mn') return head + `<div class="card"><span>الأرباح التقريبية</span><b style="margin-inline-start:auto;direction:ltr">US$0.00</b></div>` + empty('تحقيق الأرباح غير متاح بعد في alzmat.');
  const c = D_.cur, p = D_.prev, W = D_.wk, lp = D_.posts[0], tile = (t, v, a, b) => `<div class="card" style="flex-direction:column;align-items:stretch;gap:6px;margin:6px"><span class="mt">${t}</span><div class="row" style="justify-content:space-between"><b style="font-size:24px">${f(v)}</b>${pc(a, b)}</div></div>`;
  return head + `<div class="sec"><span>هذا الأسبوع</span></div><div class="rings">${ring(W.posts, 7, '#dbe9ff', 'المنشورات')}${ring(W.reels, 3, '#ece7ff', 'ريلز')}${ring(W.comments, 10, '#f45bdd', 'التعليقات')}</div>
<div class="sec"><span>التحليلات</span></div><div class="chips">${[[28, '28 يوماً'], [7, '7 أيام'], [1, 'اليوم']].map(x => `<span class="chip ${DS.d == x[0] ? 'on' : ''}" onclick="dd(${x[0]})">${x[1]}</span>`).join('')}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;padding:0 8px">${tile('المشاهدات', c.views, c.views, p.views)}${tile('التفاعل', c.inter, c.inter, p.inter)}${tile('المتابعون', c.fol, c.fol, p.fol)}<div class="card" style="flex-direction:column;align-items:stretch;gap:6px;margin:6px"><span class="mt">الأرباح التقريبية</span><b style="font-size:24px;direction:ltr;text-align:right">US$0.00</b></div></div>
<div class="sec"><span>المحتوى</span></div><div class="mt" style="padding:0 14px">أحدث منشور</div>` + (lp ? `<div class="card"><div class="b"><div>${(lp.t || '(بدون نص)').replace(/<[^>]*>/g, '').slice(0, 80)}</div><div class="mt">${f(lp.v)} مشاهدة · ${f(lp.l)} إعجاب · ${f(lp.c)} تعليق</div></div></div>` : empty('لم تنشر شيئاً بعد.'));
};

/* ---------- الذكريات: «في مثل هذا اليوم» ---------- */
const mem = () => {
  const n = new Date(), L = DB.posts.filter(p => p.me && p.at && (d => d.getDate() == n.getDate() && d.getMonth() == n.getMonth() && d.getFullYear() < n.getFullYear())(new Date(p.at)));
  return hd('الذكريات') + '<div style="padding:14px;font-size:21px;font-weight:700">في مثل هذا اليوم</div>' + (L.map(p => `<div><div class="mt" style="padding:0 14px">منذ ${f(n.getFullYear() - new Date(p.at).getFullYear())} سنة</div>${pst(p)}<div style="padding:10px 14px"><button class="pb p" style="width:100%" onclick="shMem(${p.id})">مشاركة المنشور</button></div></div>`).join('') || empty('لا توجد ذكريات اليوم. ستظهر هنا منشوراتك القديمة في مثل هذا اليوم من السنوات السابقة.'));
};
window.shMem = async id => { const p = DB.posts.find(x => x.id == id); try { await api('/api/post', { b: { t: p.t.replace(/<[^>]*>/g, ''), k: p.k, m: p.m, au: p.au, rl: false, g: '' } }); sync(1); go('home') } catch (e) {} };

/* ---------- المناسبات ---------- */
let EV = null;
const ldE = async () => { try { EV = (await api('/api/events')).ev; rerender('events') } catch (e) {} };
window.ei = async id => { try { await api('/api/event/int', { b: { id } }); ldE() } catch (e) {} };
window.evNew = () => sh(`<h3 style="margin:0 0 10px">إنشاء مناسبة</h3><input id="et" placeholder="اسم المناسبة" style="width:100%;margin-bottom:8px;padding:12px;border-radius:8px;border:0;background:var(--chip);color:var(--tx)"><input id="ep" placeholder="المكان" style="width:100%;margin-bottom:8px;padding:12px;border-radius:8px;border:0;background:var(--chip);color:var(--tx)"><input id="ed" type="datetime-local" style="width:100%;margin-bottom:8px;padding:12px;border-radius:8px;border:0;background:var(--chip);color:var(--tx)"><textarea id="ex" placeholder="التفاصيل"></textarea><div class="mt" id="ee" style="color:#e41e3f"></div><button class="pb p" style="width:100%" onclick="evSave()">نشر</button>`);
window.evSave = async () => { try { await api('/api/event', { b: { title: $('et').value, place: $('ep').value, at: $('ed').value, descr: $('ex').value } }); shut(); ldE() } catch (e) { $('ee').textContent = e.message || 'تعذّر الحفظ' } };
const events = () => hd('المناسبات') + `<div class="chips"><span class="chip on">مناسبات قد تعجبك</span><span class="chip" onclick="evNew()">+ إنشاء مناسبة</span></div><div class="sec"><span>أبرز المناسبات التي قد تعجبك</span></div>` + (EV ? EV.map(e => `<div class="card" style="flex-direction:column;align-items:stretch"><div class="mt">${new Date(e.at).toLocaleString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</div><b style="font-size:19px">${e.title}</b><div class="mt">${e.place ? e.place + ' · ' : ''}نظّمها ${e.host}</div>${e.descr ? `<div>${e.descr}</div>` : ''}<div class="mt">الأشخاص المهتمون: ${f(e.n)}</div><button class="pb ${e.mine ? 'p' : 'g'}" onclick="ei(${e.id})">${e.mine ? '★ مهتم' : '☆ مهتم'}</button></div>`).join('') || empty('لا توجد مناسبات قادمة. أنشئ أول مناسبة!') : empty('جارٍ التحميل…'));

/* ---------- تسجيل الشاشات + القائمة الجانبية ---------- */
const wrap = (n, fn, load) => V[n] = () => { load && load(); return fn() };
wrap('friends', fv, ldF); wrap('dash', dash, ldD); wrap('events', events, ldE);
Object.assign(V, { settings, timem, mem });
T.settings = T.timem = T.mem = T.events = '';

window.menu = function (o) {
  $('shade').className = 'shade' + (o ? ' o' : ''); if (!o) return;
  const g = x => `menu(0);${x}`, L = [['fr', 'الأصدقاء', "go('friends')"], ['ch', 'لوحة معلومات منشئي المحتوى', "go('dash')"], ['clock', 'الذكريات', "go('mem')"], ['pin', 'المناسبات', "go('events')"], ['gr', 'المجموعات', "go('groups')"], ['fr', 'الصفحات', "go('pages')"], ['ai', '<b>Meta AI</b>', 'soon()'], ['bk', 'العناصر المحفوظة', 'soon()']],
    S = [['gear', 'الإعدادات', "go('settings')"], ['lock', 'مركز الخصوصية', "go('settings')"], ['clock', 'إدارة الوقت', "go('timem')"], ['link', 'سجل الروابط', 'soon()'], ['card', 'الطلبات وعمليات الدفع', 'soon()'], ['moon', 'الوضع المظلم', 'dm()'], ['globe', 'اللغة', 'soon()']], it = x => `<div class="mi" onclick="${g(x[2])}">${s(x[0])}${x[1]}</div>`;
  $('dr').innerHTML = `<div class="card" style="margin-top:0" onclick="${g("go('profile')")}">${ME(56)}<b style="font-size:20px">${DB.name}</b></div>` + L.map(it).join('') + `<div class="mi h">${s('hp')}المساعدة والدعم</div><div class="mi h">${s('gear')}الإعدادات والخصوصية</div>` + S.map(it).join('');
};

/* ---------- تسجيل مشاهدات المنشورات للوحة المنشئ ---------- */
let VQ = new Set(), VO;
const og = window.go;
window.go = function (t) {
  og(t); badge(); VO && VO.disconnect();
  VO = new IntersectionObserver(es => es.forEach(e => { if (e.intersectionRatio > .5) { const id = +e.target.dataset.pid, p = DB.posts.find(x => x.id == id); if (p && p.sv && !p.me) VQ.add(id); VO.unobserve(e.target) } }), { threshold: [.5] });
  document.querySelectorAll('[data-pid]').forEach(el => VO.observe(el));
};
setInterval(() => { if (!VQ.size || !TK_) return; const ids = [...VQ]; VQ.clear(); api('/api/views', { b: { ids } }).catch(() => ids.forEach(i => VQ.add(i))) }, 8000);

/* ---------- الإشعارات الحقيقية ---------- */
let NF = null;
const ldN = async (draw) => { if (!TK_) return; try { NF = (await api('/api/notifs')).n; if (draw && cur == 'notifs') { $('app').innerHTML = nv(); lw('alzns', Date.now()) } badge() } catch (e) {} };
const unread = () => NF ? NF.filter(x => new Date(x.at) > ls('alzns', 0) || x.k == 'fr').length : 0;
const badge = () => { const b = document.querySelector('.nav .bd'); if (!b) return; const n = cur == 'notifs' ? 0 : unread(); b.style.display = n ? '' : 'none'; b.textContent = n > 99 ? '+99' : f(n) };
const ICO = { fr: ['👤', '#0866ff'], like: ['👍', '#0866ff'], cm: ['💬', '#31a24c'], fol: ['➕', '#0866ff'], msg: ['✉️', '#0866ff'] };
const NB = x => x.k == 'fr' ? `<b>${x.name}</b> أرسل إليك طلب صداقة.` : x.k == 'fol' ? `<b>${x.name}</b> بدأ بمتابعتك.` : x.k == 'msg' ? `لدى <b>${x.name}</b> ${f(x.n)} رسائل إليك.`
  : `${x.k == 'like' ? 'أعجب' : 'علّق'} <b>${x.name}</b>${x.n > 1 ? ' و' + f(x.n - 1) + ' آخرين' : ''} ${x.k == 'like' ? 'بمنشورك' : 'على منشورك'}${x.t ? ': «' + x.t.replace(/<[^>]*>/g, '') + '»' : '.'}`;
const nv = () => tp('notifs') + '<div class="sec">جديدة</div>' + (NF ? NF.map(x => `<div class="it ${new Date(x.at) > ls('alzns', 0) || x.k == 'fr' ? 'new' : ''}" onclick="${x.k == 'msg' ? "go('chats')" : x.k == 'fr' ? "go('friends')" : x.k == 'fol' ? `ou(${x.uid})` : "go('profile')"}">
  <div style="position:relative">${AUI(x.avatar, x.uid || 1, 76)}<span style="position:absolute;bottom:-4px;inset-inline-end:-4px;width:32px;height:32px;border-radius:50%;background:${ICO[x.k][1]};display:flex;align-items:center;justify-content:center;font-size:16px">${ICO[x.k][0]}</span></div>
  <div class="b"><div style="line-height:1.6">${NB(x)}</div><div class="mt">${x.k == 'fr' && x.online ? '<span style="color:#31a24c">●</span> نشط الآن · ' : ''}${ago(x.at)}</div>${x.k == 'fr' ? `<div class="bt" onclick="event.stopPropagation()"><button class="pb p" onclick="fa(${x.uid},1);setTimeout(()=>ldN(1),400)">تأكيد</button><button class="pb g" onclick="fa(${x.uid},0);setTimeout(()=>ldN(1),400)">حذف</button></div>` : ''}</div></div>`).join('') || empty('لا توجد إشعارات بعد.') : empty('جارٍ التحميل…'));
V.notifs = () => { ldN(1); return nv() };
setInterval(() => ldN(0), 30000); setTimeout(() => ldN(0), 1500);

/* ---------- التعليقات: ردود، إعجاب، إخفاء، ترتيب ---------- */
const ocms = window.cms, osc = window.sc;
let CP = 0, CS = 'rel', CR = null, CD = [];
const hid = () => ls('alzhid', []);
const cmi = (c, rep) => `<div class="it" style="padding:10px 0 4px;${rep ? 'margin-inline-start:48px' : ''}">${AUI(c.av, c.uid, rep ? 32 : 44)}<div class="b"><div style="line-height:1.5"><b>${esc(c.n)}</b> <span class="mt">· ${ago(c.at)}</span></div><div style="font-size:18px;line-height:1.6">${c.t}</div>
<div class="row mt" style="gap:22px;margin-top:6px;font-size:15px"><span onclick="cl_(${c.id})" style="${c.lk ? 'color:var(--bl);font-weight:700' : ''}">👍 ${c.l ? f(c.l) : 'أعجبني'}</span><span onclick="cr_(${c.id})">رد</span><span onclick="ch_(${c.id})">إخفاء</span></div></div></div>`;
const cview = () => {
  const H = hid(), L = CD.filter(c => !H.includes(c.id)), top = L.filter(c => !c.parent).sort(CS == 'rel' ? (a, b) => b.l - a.l || a.id - b.id : (a, b) => b.id - a.id), p = DB.posts.find(x => x.id == CP);
  return `<div class="row" style="justify-content:space-between;margin-bottom:6px"><b>👍 ${f(p.l + p.lk)}</b><span class="mt">${f(CD.length)} تعليق</span></div><div class="mt" style="margin-bottom:6px" onclick="cs_()">${CS == 'rel' ? 'الأكثر ملاءمة' : 'الأحدث'} ⌄</div><div>${top.map(c => cmi(c) + L.filter(r => r.parent == c.id).map(r => cmi(r, 1)).join('')).join('') || '<div class="mt" style="padding:14px 0">لا توجد تعليقات بعد، كن أول من يعلّق.</div>'}</div>
<div class="mt" style="margin-top:8px">${CR ? `ردًا على ${esc(CR.n)} · <span style="color:var(--bl)" onclick="CR_(0)">إلغاء</span>` : ''}</div><div class="row" style="margin-top:6px"><input id="ci" type="text" placeholder="تعليق باسم ${esc(DB.name)}" onkeydown="if(event.key=='Enter')sc(${CP})"><button class="pb p" style="flex:none;padding:12px 18px" onclick="sc(${CP})">إرسال</button></div>`;
};
const cdraw = (keep) => { const v = $('ci') ? $('ci').value : ''; $('shb').innerHTML = cview(); if (keep) $('ci').value = v };
const cld = async () => { try { CD = (await api('/api/comments?post=' + CP)).c; const p = DB.posts.find(x => x.id == CP); p.c = CD.map(c => c.t); document.querySelectorAll(`[data-cc="${CP}"]`).forEach(e => e.textContent = f(CD.length)); cdraw(1) } catch (e) {} };
window.cms = id => { const p = DB.posts.find(x => x.id == id); if (!p.sv) return ocms(id); CP = id; CS = 'rel'; CR = null; CD = []; sh(''); cdraw(); cld() };
window.sc = async id => { const p = DB.posts.find(x => x.id == id); if (!p.sv) return osc(id); const i = $('ci'), v = i.value.trim(); if (!v) return; i.value = ''; bump(p, 4);
  try { await api('/api/comment', { b: { id: p.id, t: v, parent: CR ? CR.id : 0 } }); CR = null; cld() } catch (e) {} };
window.cl_ = async id => { try { await api('/api/clike', { b: { id } }); cld() } catch (e) {} };
window.cr_ = id => { CR = CD.find(c => c.id == id); cdraw(1); $('ci').focus() };
window.CR_ = () => { CR = null; cdraw(1) };
window.ch_ = id => { const h = hid(); h.push(id); lw('alzhid', h.slice(-200)); cdraw(1) };
window.cs_ = () => { CS = CS == 'rel' ? 'new' : 'rel'; cdraw(1) };

/* ---------- الملف الشخصي: تفاصيل، روابط، مجتمعات، أصدقاء، تبويبات ---------- */
const oprof = V.profile, oed = window.ed;
let PX = {};
const ldP = async () => { try { [PX, FR] = [await api('/api/myx'), await api('/api/friends')]; if (cur == 'profile') $('app').innerHTML = pf() } catch (e) {} };
const row = (i, t) => `<div class="row" style="padding:10px 0;font-size:18px">${i}<span>${t}</span></div>`;
const pf = () => {
  let h = oprof();
  h = h.replace('>الصور</span></div>', ">الصور</span><span class=\"chip\" onclick=\"go('mem')\">ذكريات</span><span class=\"chip\" onclick=\"go('events')\">المناسبات</span></div>");
  const bd = PX.birth ? new Date(PX.birth + 'T00:00:00').toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) : '', links = (PX.links || '').split(/\s+/).filter(Boolean).slice(0, 5),
    gs = GR.filter(g => DB.j[g[0]]), fr = FR ? FR.fr.slice(0, 4) : [];
  const ex = (PX.birth ? row('🎂', bd) : '') + (links.length ? `<div class="sec" style="padding:14px 0 0"><span>الروابط</span></div>` + links.map(l => row(s('link'), esc(l))).join('') : '')
    + (gs.length ? `<div class="sec" style="padding:14px 0 0"><span>المجتمعات</span></div>` + gs.map(g => `<div class="row" style="padding:8px 0" onclick="oc('${g[0]}')"><b style="font-size:18px;flex:1">${g[1]}</b><span class="mt">${g[2]} · ${f(g[3])} عضواً</span></div>`).join('') : '')
    + (DB.work ? `<div class="sec" style="padding:14px 0 0"><span>العمل</span></div>` + row('💼', esc(DB.work)) : '')
    + `<div class="sec" style="padding:14px 0 0"><span>الأصدقاء</span><a onclick="go('friends')">عرض الكل</a></div>` + (fr.length ? `<div class="row" style="gap:10px;overflow-x:auto;padding:6px 0">${fr.map(u => `<div class="sq" onclick="ou(${u.id})">${AUI(u.avatar, u.id, 84)}<div style="margin-top:6px">${u.name}</div>${u.online ? '<div style="color:#31a24c;font-size:12px">● متصل</div>' : ''}</div>`).join('')}</div>` : '<div class="mt" style="padding:8px 0">لم تضف أصدقاء بعد.</div>');
  return h.replace('</div><div class="sec"><span>اهتماماتك</span>', ex + '</div><div class="sec"><span>اهتماماتك</span>');
};
V.profile = () => { ldP(); return pf() };
window.ed = () => { oed(); const b = $('shb'), i = document.createElement('input'); i.id = 'el'; i.type = 'text'; i.placeholder = 'روابط (افصل بينها بمسافة)'; i.value = PX.links || ''; i.style.marginTop = '8px'; const sv = b.lastElementChild; b.insertBefore(i, sv); sv.setAttribute('onclick', 'svx();' + sv.getAttribute('onclick')) };
window.svx = () => { PX.links = $('el').value; api('/api/links', { b: { links: PX.links } }).catch(() => {}) };

/* ---------- إعلان المشرف / وضع الصيانة ---------- */
(async () => { try { const h = await (await fetch('/api/health')).json(), m = h.maint ? '🔧 التطبيق قيد الصيانة حالياً.' : '', t = [m, h.ann].filter(Boolean).join(' — ');
  if (!t) return; const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:env(safe-area-inset-top,0px);inset-inline:0;max-width:520px;margin:0 auto;z-index:20;background:#fff3cd;color:#664d03;padding:10px 40px 10px 14px;font-size:15px;line-height:1.5';
  d.innerHTML = esc(t) + '<span style="position:absolute;inset-inline-end:12px;top:8px;cursor:pointer" onclick="this.parentNode.remove()">✕</span>'; document.body.appendChild(d) } catch (e) {} })();
})();
