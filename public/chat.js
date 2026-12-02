// alzmat v15: الماسنجر — صور وفيديو بالدقة الأصلية، ملفات بكل الصيغ (PDF/Word/Excel/...)، الموقع، ومجموعات الدردشة
(function(){
const css=`
.cz,.cv{background:#0b0d13;color:#eceef4;min-height:100vh}
.cz .top h1{font:800 26px/1 "IBM Plex Sans Arabic",system-ui!important}
.csr{display:flex;align-items:center;gap:8px;margin:10px 14px 4px;background:#1a1d28;border:1px solid #242838;border-radius:14px;padding:0 12px}
.csr svg{width:19px;height:19px;stroke:#8b91a5}.csr input{flex:1;min-width:0;background:none!important;border:0!important;box-shadow:none!important;color:#fff!important;padding:12px 0!important;font-size:15px!important}
.ctab{display:flex;gap:8px;padding:10px 14px 6px}.ctab button{border:0;border-radius:999px;padding:8px 16px;background:#1a1d28;color:#b6bbcb;font:600 14px inherit;font-family:inherit;cursor:pointer}.ctab button.on{background:#eceef4;color:#0b0d13}
.cr{display:flex;align-items:center;gap:12px;padding:10px 14px;margin:2px 8px;border-radius:16px;cursor:pointer}.cr:active,.cr:hover{background:#151822}
.cr .cb{flex:1;min-width:0}.cr .cn{font-size:16px;font-weight:600;display:flex;gap:6px;align-items:center}.cr .cp{color:#8b91a5;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px}
.cr.un .cn{font-weight:700}.cr.un .cp{color:#eceef4;font-weight:600}.cr .ct{text-align:center;color:#8b91a5;font-size:12px;min-width:44px}
.ubd{display:inline-block;margin-top:6px;min-width:20px;padding:2px 6px;border-radius:999px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font:700 11px/16px Arial}
.cav{position:relative;flex:none}.cav .on{position:absolute;bottom:1px;left:1px;width:14px;height:14px;border-radius:50%;background:#22c55e;border:3px solid #0b0d13}
.gav{display:flex;align-items:center;justify-content:center;border-radius:30%;color:#fff;font-weight:700;flex:none}
.fab{position:fixed;bottom:calc(96px + env(safe-area-inset-bottom,0px));left:calc(50% - min(50vw,260px) + 18px);width:56px;height:56px;border-radius:18px;border:0;background:linear-gradient(135deg,#6366f1,#8b5cf6);box-shadow:0 12px 28px -8px rgba(99,102,241,.8);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:6}.fab svg{stroke:#fff!important;width:26px;height:26px}
.cvh{gap:10px}.cvw{display:flex;align-items:center;gap:10px;flex:1;min-width:0;cursor:pointer}.cvw b{font-size:16.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cvw small{color:#8b91a5;font-size:12.5px}.cvw small.ok{color:#4ade80}
.msl{padding:12px 10px calc(84px + env(safe-area-inset-bottom,0px))}
.mrow{display:flex;gap:8px;align-items:flex-end;margin:2px 0}.mrow.s{justify-content:flex-end}.mrow .sp0{width:30px;flex:none}
.mb{max-width:78%;display:flex;flex-direction:column}.mrow.s .mb{align-items:flex-end}
.mfn{font-size:12px;font-weight:600;margin:6px 12px 2px;color:#a5b4fc}
.bbl{padding:9px 14px;border-radius:20px;background:#1f2230;line-height:1.6;font-size:15.5px;word-wrap:break-word;overflow-wrap:anywhere;white-space:pre-wrap}
.mrow.s .bbl{background:linear-gradient(135deg,#5b5bf0,#8b5cf6);color:#fff}
.bbl a{color:inherit;text-decoration:underline}
.mt2{font-size:11px;color:#7d8397;margin:3px 10px 4px;display:flex;gap:4px;align-items:center}.mt2 .tk{color:#818cf8;font-weight:700}
.mmd{border-radius:18px;overflow:hidden;background:#151822;max-width:280px;position:relative}
.mmd img{display:block;width:100%;max-height:380px;object-fit:cover;cursor:zoom-in;background:#151822}
.mmd video{display:block;width:100%;max-height:420px;background:#000}
.mcap{padding:8px 12px;font-size:15px;line-height:1.55;white-space:pre-wrap}
.fcd{display:flex;align-items:center;gap:12px;padding:12px;border-radius:18px;background:#1f2230;color:#eceef4!important;text-decoration:none!important;min-width:230px;max-width:290px}
.mrow.s .fcd{background:linear-gradient(135deg,#4f46e5,#7c3aed)}
.fic{width:44px;height:52px;border-radius:10px;display:flex;align-items:flex-end;justify-content:center;font:800 10.5px/1 Arial;color:#fff;padding-bottom:9px;flex:none;position:relative}
.fic:before{content:"";position:absolute;top:0;left:0;border:8px solid transparent;border-top-color:#0b0d1366;border-left-color:#0b0d1366}
.fnm{font-size:14.5px;font-weight:600;word-break:break-all;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.fsz{font-size:12px;opacity:.75;margin-top:3px}
.fdl{margin-inline-start:auto;width:36px;height:36px;border-radius:50%;background:#ffffff1f;display:flex;align-items:center;justify-content:center;flex:none}.fdl svg{width:18px;height:18px;stroke:#fff!important}
.lcd{display:block;width:260px;border-radius:18px;overflow:hidden;background:#1f2230;color:#eceef4!important;text-decoration:none!important}
.lcd iframe{display:block;width:100%;height:150px;border:0;pointer-events:none;filter:saturate(.9)}.lcd div{padding:10px 12px;font-size:14px}.lcd div small{display:block;color:#8b91a5;margin-top:2px}
.msys{text-align:center;margin:10px 0}.msys span{display:inline-block;background:#151822;color:#9aa1b4;border-radius:999px;padding:5px 12px;font-size:12.5px}
.mday{text-align:center;margin:14px 0 8px}.mday span{background:#1a1d28;color:#9aa1b4;border-radius:10px;padding:4px 12px;font-size:12px}
.mpd{max-width:280px;border-radius:18px;padding:12px;background:#1f2230;display:flex;gap:12px;align-items:center}.mpd img{width:54px;height:54px;object-fit:cover;border-radius:10px}
.mpd .pgb{height:5px;border-radius:9px;background:#ffffff1a;margin-top:8px;overflow:hidden}.mpd .pgb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#6366f1,#a78bfa);transition:width .2s}
.mpd button{border:0;background:#ffffff1a;color:#fff;border-radius:50%;width:30px;height:30px;cursor:pointer;flex:none}
.cib{gap:8px!important;align-items:flex-end!important}.cib input:focus,.csr input:focus{box-shadow:0 0 0 3px rgba(129,140,248,.3)!important;background:#1c1f2b!important;border-color:#6366f1!important}.csr input:focus{box-shadow:none!important;background:none!important}.cib input{padding:12px 16px!important}
.cib .ib2{width:44px;height:44px;border-radius:50%;border:0;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;background:#1c1f2b}
.cib .ib2 svg{stroke:#c7d2fe!important;width:22px;height:22px}.cib .ib2.snd{background:linear-gradient(135deg,#6366f1,#8b5cf6)}.cib .ib2.snd svg{stroke:#fff!important}
.atg{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:6px 0 4px}.atg button{border:0;background:none;color:var(--tx);font:500 13px inherit;font-family:inherit;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer}
.atg i{width:58px;height:58px;border-radius:20px;display:flex;align-items:center;justify-content:center;font-size:26px;font-style:normal}
#lbx{position:fixed;inset:0;z-index:120;background:#000e;display:flex;align-items:center;justify-content:center;touch-action:pinch-zoom}
#lbx img{max-width:100%;max-height:100%;object-fit:contain}#lbx .lbt{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));inset-inline:12px;display:flex;justify-content:space-between}
#lbx .lbt a,#lbx .lbt button{width:44px;height:44px;border-radius:14px;border:0;background:#ffffff26;color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;cursor:pointer;text-decoration:none}
.pkl{max-height:46vh;overflow:auto;margin:10px -6px}.pkr{display:flex;align-items:center;gap:12px;padding:8px 6px;border-radius:12px;cursor:pointer}.pkr:hover{background:var(--chip)}.pkr b{flex:1;font-weight:500}
.pkr input{width:22px;height:22px}.gmr{display:flex;align-items:center;gap:12px;padding:8px 0}.gmr b{font-weight:600}.gmr .tg{font-size:11.5px;background:var(--lb);color:var(--bl);border-radius:999px;padding:2px 8px;margin-inline-start:6px}
.gmr .gma{margin-inline-start:auto;display:flex;gap:6px}.gmr .gma button{border:0;background:var(--chip);color:var(--tx);border-radius:10px;padding:6px 10px;font:500 12.5px inherit;font-family:inherit;cursor:pointer}
.pb.d{background:#fee2e2!important;color:#b91c1c!important;box-shadow:none!important}:root[data-theme=dark] .pb.d{background:#3b1520!important;color:#fda4af!important}
.cemp{text-align:center;color:#8b91a5;padding:50px 24px;line-height:1.8}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const MAXF=50*1024*1024, IMGOK=/^image\/(jpeg|png|gif|webp|avif|bmp)$/;
Object.assign(I,{clip:'<path d="M21 11l-8.5 8.5a5 5 0 01-7-7L14 4a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L15 7"/>',send:'<path d="M21 3L3 10.5l7 3 3 7z"/><path d="M10 13.5L21 3"/>',grp:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-6 13-6 14 0"/><path d="M19 8v6M16 11h6"/>',dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>'});
let CHG=[],TAB='all',Q='',LAST=0,SEEN=0,PEND=[],LS='';
const G=['#6366f1','#0ea5e9','#10b981','#f59e0b','#ef4444','#8b5cf6','#ec4899','#14b8a6'];
const ini=n=>{const w=String(n||'').replace(/&[a-z]+;/g,'').trim().split(/\s+/).filter(Boolean);if(!w.length)return '👥';return /[\u0600-\u06ff]/.test(w[0])?w[0][0]:w.slice(0,2).map(x=>x[0].toUpperCase()).join('')};
const GAV=(g,z)=>`<span class="gav" style="width:${z}px;height:${z}px;background:linear-gradient(135deg,${G[g.id%8]},${G[(g.id+3)%8]});font-size:${z/2.6}px">${ini(g.name)}</span>`;
const sz=b=>b>=1048576?(b/1048576).toFixed(1)+' MB':b>=1024?Math.round(b/1024)+' KB':(b||0)+' B';
const ext=n=>((n||'').split('.').pop()||'').toUpperCase().slice(0,4);
const FC=e=>({PDF:'#e11d48',DOC:'#2563eb',DOCX:'#2563eb',XLS:'#16a34a',XLSX:'#16a34a',CSV:'#16a34a',PPT:'#ea580c',PPTX:'#ea580c',ZIP:'#a16207',RAR:'#a16207','7Z':'#a16207',TXT:'#64748b',APK:'#65a30d',MP3:'#db2777',WAV:'#db2777'}[e]||'#6366f1');
const PV={image:'📷 صورة',video:'🎬 فيديو',audio:'🎵 مقطع صوتي',file:'📄 ملف',loc:'📍 موقع'};
const prev=x=>x.last==null?'':(x.lk&&PV[x.lk]?PV[x.lk]:x.last.replace(/<[^>]*>/g,''));
const tm=t=>{if(!t)return '';const d=new Date(t),n=new Date();return d.toDateString()==n.toDateString()?hm(t):(n-d)<6048e5?d.toLocaleDateString('ar-EG',{weekday:'short'}):d.toLocaleDateString('ar-EG',{day:'numeric',month:'numeric'})};
const lnk=t=>String(t||'').replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');

/* ---------- قائمة المحادثات ---------- */
loadChats=async function(){if(!TK_)return;try{const d=await api('/api/chats'),sg=JSON.stringify([d.users,d.groups]);if(sg!==CSIG){CSIG=sg;CHL=d.users;CHG=d.groups||[];if(cur=='chats')drawCL()}}catch(e){}};
function rowU(c){return `<div class="cr ${c.u?'un':''}" onclick="ocu(${c.id})"><span class="cav">${AUI(c.avatar,c.id,56)}${c.online?'<i class="on"></i>':''}</span><div class="cb"><div class="cn">${c.name}</div><div class="cp">${c.last!=null?(c.mine?'أنت: ':'')+prev(c):'@'+esc(c.username||'')+' · ابدأ محادثة'}</div></div><div class="ct">${tm(c.lt)}${c.u?`<br><span class="ubd">${f(c.u)}</span>`:''}</div></div>`}
function rowG(g){return `<div class="cr ${g.u?'un':''}" onclick="ocg(${g.id})">${GAV(g,56)}<div class="cb"><div class="cn">${g.name}</div><div class="cp">${g.last!=null?(g.lk=='sys'?'':(g.mine?'أنت':g.lname)+': ')+prev(g):f(g.n)+' أعضاء'}</div></div><div class="ct">${tm(g.lt)}${g.u?`<br><span class="ubd">${f(g.u)}</span>`:''}</div></div>`}
window.drawCL=function(){const e=$('cl');if(!e)return;const q=Q.trim().toLowerCase(),m=x=>!q||(x.name+' '+(x.username||'')).toLowerCase().includes(q);
const gs=TAB!='ppl'?CHG.filter(m):[],us=TAB!='grp'?CHL.filter(m):[];
let L=[...gs.map(g=>({t:g.lt||'',h:rowG(g)})),...us.map(u=>({t:u.lt||'',h:rowU(u)}))];L.sort((a,b)=>(b.t>a.t)-(b.t<a.t));
e.innerHTML=L.map(x=>x.h).join('')||`<div class="cemp">${TAB=='grp'?'لا توجد مجموعات بعد.<br>أنشئ مجموعة لطلابك أو أصدقائك من الزر بالأسفل.':q?'لا نتائج':'لا يوجد مستخدمون آخرون بعد. شارك رابط التطبيق مع أصدقائك.'}</div>`};
window.ctab=t=>{TAB=t;document.querySelectorAll('.ctab button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));drawCL()};
chats=function(){setTimeout(loadChats,0);return `<div class="mz cz"><header class="top"><h1>الدردشات</h1><div class="row"><button class="btn" onclick="ngShow()" title="مجموعة جديدة">${s('grp')}</button></div></header>
<div class="csr">${s('se')}<input id="cq" type="search" placeholder="ابحث عن شخص أو مجموعة" value="${esc(Q)}" oninput="Q=this.value;drawCL()"></div>
<div class="ctab">${[['all','الكل'],['grp','المجموعات'],['ppl','الأشخاص']].map(t=>`<button data-t="${t[0]}" class="${TAB==t[0]?'on':''}" onclick="ctab('${t[0]}')">${t[1]}</button>`).join('')}</div>
<div id="cl"></div><button class="fab" onclick="ngShow()" title="مجموعة جديدة">${s('grp')}</button></div>`};
const _go=go;go=window.go=function(t){_go(t);if(t=='chats')drawCL()};

/* ---------- فتح محادثة ---------- */
const reset=()=>{MSGS=[];LAST=0;SEEN=0;LS='';MS_=''};
window.ocu=id=>{const u=CHL.find(x=>x.id==id);CU={...u};reset();go('chat');loadMsgs()};
window.ocg=id=>{const g=CHG.find(x=>x.id==id);CU={g:id,name:g.name,n:g.n,id:g.id};reset();go('chat');loadMsgs()};
msgU=window.msgU=function(){CU={id:PU.id,name:esc(PU.name),username:PU.username,avatar:PU.avatar};reset();go('chat');loadMsgs()};
const back=()=>{CSIG='';go('chats')};window.cback=back;
chat=function(){const g=CU.g,u=g?null:CHL.find(x=>x.id==CU.id);return `<div class="mz cv"><header class="top cvh"><button class="btn" onclick="cback()">${s('ar')}</button>
<div class="cvw" onclick="${g?'ginfo()':`ou(${CU.id})`}">${g?GAV(CU,42):AUI(CU.avatar,CU.id,42)}<div style="min-width:0"><b>${CU.name}</b><small class="${u&&u.online?'ok':''}">${g?f(CU.n||0)+' أعضاء · اضغط للتفاصيل':u&&u.online?'متصل الآن':'@'+esc(CU.username||'')}</small></div></div>
${g?`<button class="btn" onclick="ginfo()">${s('info')}</button>`:''}</header>
<div id="ms" class="msl">${draw()}</div>
<div class="ib cib"><button class="ib2" onclick="attach()" title="إرفاق">${s('clip')}</button><input id="mi" placeholder="اكتب رسالة..." autocomplete="off" oninput="sbt()" onkeydown="if(event.key=='Enter'&&!event.shiftKey){event.preventDefault();send()}"><button class="ib2" id="sbn" onclick="send()">${s('like')}</button></div>
<input type="file" id="fpm" hidden multiple accept="image/*,video/*" onchange="upF(this)"><input type="file" id="fpc" hidden accept="image/*" capture="environment" onchange="upF(this)"><input type="file" id="fpf" hidden multiple onchange="upF(this)"><input type="file" id="fpa" hidden multiple accept="audio/*" onchange="upF(this)"></div>`};
window.sbt=()=>{const b=$('sbn'),v=$('mi')&&$('mi').value.trim();if(!b)return;b.classList.toggle('snd',!!v);b.innerHTML=s(v?'send':'like')};

/* ---------- عرض الرسائل ---------- */
function body(m){const t=m.t?lnk(m.t):'',u=m.url,M=m.meta||{};
if(m.k=='image')return `<div class="mmd"><img src="${u}" loading="lazy" ${M.w&&M.h?`style="aspect-ratio:${M.w}/${M.h}"`:''} onclick="lbx('${u}')" alt="">${t?`<div class="mcap">${t}</div>`:''}</div>`;
if(m.k=='video')return `<div class="mmd"><video src="${u}#t=0.1" controls playsinline preload="metadata"></video>${t?`<div class="mcap">${t}</div>`:''}</div>`;
if(m.k=='audio')return `<div class="fcd" style="min-width:250px"><audio src="${u}" controls preload="metadata" style="width:100%;height:40px"></audio></div>`;
if(m.k=='file'){const e=ext(M.name),pdf=/pdf/.test(M.mime||'')||e=='PDF';return `<a class="fcd" href="${u}${pdf?'':'?dl=1'}" ${pdf?'target="_blank" rel="noopener"':`download="${M.name||''}"`}><span class="fic" style="background:${FC(e)}">${e||'FILE'}</span><div style="min-width:0"><div class="fnm">${M.name||'ملف'}</div><div class="fsz"><bdi dir="ltr">${sz(M.size)}</bdi> · ${e||'ملف'}</div></div><span class="fdl" onclick="event.preventDefault();event.stopPropagation();dlf('${u}','${(M.name||'').replace(/'/g,'')}')">${s('dl')}</span></a>${t?`<div class="bbl" style="margin-top:4px">${t}</div>`:''}`}
if(m.k=='loc'){const la=+M.lat,ln=+M.lng,d=.006;return `<a class="lcd" href="https://www.google.com/maps?q=${la},${ln}" target="_blank" rel="noopener"><iframe loading="lazy" tabindex="-1" src="https://www.openstreetmap.org/export/embed.html?bbox=${ln-d},${la-d},${ln+d},${la+d}&layer=mapnik&marker=${la},${ln}"></iframe><div>📍 ${m.mine?'موقعي':'الموقع'}<small>${M.acc?'الدقة ± '+f(M.acc)+' م · ':''}اضغط للفتح في الخرائط</small></div></a>`}
return `<div class="bbl">${t}</div>`}
function draw(){let h='',pd='',pf=null;MSGS.forEach(m=>{const day=new Date(m.at).toDateString();if(day!=pd){pd=day;const n=new Date();h+=`<div class="mday"><span>${day==n.toDateString()?'اليوم':day==new Date(n-864e5).toDateString()?'أمس':new Date(m.at).toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}</span></div>`;pf=null}
if(m.k=='sys'){h+=`<div class="msys"><span>${m.mine?'أنت':m.fn||''} ${m.t}</span></div>`;pf=null;return}
const g=CU&&CU.g,first=pf!==m.from;h+=`<div class="mrow ${m.mine?'s':''}" data-mid="${m.id}">${!m.mine&&g?(first?AUI(m.fa,m.from,30):'<span class="sp0"></span>'):''}<div class="mb">${!m.mine&&g&&first?`<div class="mfn">${m.fn}</div>`:''}${body(m)}<div class="mt2">${hm(m.at)}${m.mine&&!g?`<span class="tk">${m.id<=SEEN?'✓✓':'✓'}</span>`:''}</div></div></div>`;pf=m.from});
h+=PEND.map(p=>`<div class="mrow s"><div class="mb"><div class="mpd">${p.th?`<img src="${p.th}">`:`<span class="fic" style="background:${FC(ext(p.name))}">${ext(p.name)||'…'}</span>`}<div style="flex:1;min-width:0"><div class="fnm" style="font-size:13.5px">${esc(p.name)}</div><div class="fsz"><bdi dir="ltr">${sz(p.size)}</bdi> · <bdi dir="ltr" id="pp${p.id}">${p.p}%</bdi></div><div class="pgb"><i id="pg${p.id}" style="width:${p.p}%"></i></div></div><button onclick="upX(${p.id})">✕</button></div></div></div>`).join('');
return h||`<div class="cemp">${CU&&CU.g?'ابدأ الدردشة في المجموعة 👋':'لا توجد رسائل بعد. قل مرحباً 👋'}</div>`}
const nearEnd=()=>innerHeight+scrollY>document.body.scrollHeight-160;
function paint(force){const e=$('ms');if(!e)return;const ne=nearEnd();e.innerHTML=draw();if(force||ne)scrollTo(0,9e7)}
loadMsgs=async function(){if(!CU||cur!='chat')return;const k=CU.g?'g='+CU.g:'with='+CU.id,ck=k;if(LS!=k){LAST=0;SEEN=0;MSGS=[]}try{const d=await api('/api/msgs?'+k+'&after='+LAST);if(!CU||cur!='chat'||(CU.g?'g='+CU.g:'with='+CU.id)!=ck)return;
let ch=false;if(d.msgs.length){const ids=new Set(MSGS.map(m=>m.id));d.msgs.forEach(m=>{if(!ids.has(m.id)){MSGS.push(m);ch=true}});LAST=Math.max(LAST,...d.msgs.map(m=>m.id))}
if(d.seen!=null&&d.seen!=SEEN){SEEN=d.seen;ch=true}if(ch||LS!=k){const f0=LS!=k;LS=k;paint(f0||d.msgs.some(m=>m.mine))}}catch(e){if(/عضو/.test(e.message)){toast(e.message);back()}}};

/* ---------- الإرسال ---------- */
const dest=()=>CU.g?{g:CU.g}:{to:CU.id};
send=window.send=async function(x){const e=$('mi'),v=x||(e&&e.value.trim());if(!v||!CU)return;if(!x)e.value='';sbt();try{await api('/api/msg',{b:{...dest(),t:v}});await loadMsgs();scrollTo(0,9e7)}catch(er){toast(er.message);if(!x&&e)e.value=v}};
let PID=0;const XH={};
function up(fl){return new Promise((ok,no)=>{const x=new XMLHttpRequest(),p={id:++PID,name:fl.name||'file',size:fl.size,p:0,th:IMGOK.test(fl.type)?URL.createObjectURL(fl):''};PEND.push(p);XH[p.id]=x;paint(true);
x.open('POST','/api/upload');x.setRequestHeader('Authorization','Bearer '+TK_);x.setRequestHeader('Content-Type',fl.type||'application/octet-stream');x.setRequestHeader('X-Name',encodeURIComponent(fl.name||'file'));
x.upload.onprogress=e=>{if(!e.lengthComputable)return;p.p=Math.round(e.loaded/e.total*100);const a=$('pg'+p.id),b=$('pp'+p.id);a&&(a.style.width=p.p+'%');b&&(b.textContent=p.p+'%')};
const done=(r)=>{PEND=PEND.filter(z=>z!==p);delete XH[p.id];p.th&&setTimeout(()=>URL.revokeObjectURL(p.th),3e4);r?ok(r):no(new Error(x.status==0?'أُلغي الرفع':'فشل رفع '+p.name))};
x.onload=()=>{let j={};try{j=JSON.parse(x.responseText)}catch(e){}x.status==200&&j.url?done(j.url):(PEND=PEND.filter(z=>z!==p),no(new Error(j.e||(x.status==413?'الملف كبير جداً':'فشل رفع '+p.name))))};x.onerror=x.onabort=()=>done(null);x.send(fl)})}
window.upX=id=>{XH[id]&&XH[id].abort()};
const dims=fl=>new Promise(r=>{if(!IMGOK.test(fl.type))return r({});const i=new Image();i.onload=()=>{r({w:i.naturalWidth,h:i.naturalHeight});URL.revokeObjectURL(i.src)};i.onerror=()=>r({});i.src=URL.createObjectURL(fl)});
window.upF=async inp=>{const fs=[...inp.files];inp.value='';if(!CU)return;const D=dest();
for(const fl of fs){if(fl.size>MAXF){toast('«'+fl.name+'» أكبر من 50MB');continue}
(async()=>{try{const k=IMGOK.test(fl.type)?'image':/^video\//.test(fl.type)?'video':/^audio\//.test(fl.type)?'audio':'file',dm=await dims(fl),u=await up(fl);
await api('/api/msg',{b:{...D,k,url:u,meta:{name:fl.name,size:fl.size,mime:fl.type,...dm}}});if(cur=='chat'){await loadMsgs();paint(true)}}catch(e){toast(e.message);paint()}})()}};
window.attach=()=>sh(`<h3 style="margin:0 0 14px">إرسال</h3><div class="atg">
<button onclick="shut();$('fpm').click()"><i style="background:#ede9fe">🖼️</i>صور وفيديو</button>
<button onclick="shut();$('fpc').click()"><i style="background:#fee2e2">📷</i>كاميرا</button>
<button onclick="shut();$('fpf').click()"><i style="background:#dbeafe">📄</i>ملف / مستند</button>
<button onclick="shut();sloc()"><i style="background:#dcfce7">📍</i>الموقع</button>
<button onclick="shut();$('fpa').click()"><i style="background:#fce7f3">🎵</i>صوت</button></div>
<p class="mt" style="margin:14px 0 0;line-height:1.7">تُرسل الصور والفيديو بالدقة الأصلية دون ضغط. الملفات بكل الصيغ (PDF، Word، Excel، PowerPoint، ZIP...) حتى 50MB للملف.</p>`);
window.sloc=()=>{if(!navigator.geolocation)return toast('الموقع غير مدعوم في هذا الجهاز');toast('⏳ جاري تحديد موقعك...');const D=dest();
navigator.geolocation.getCurrentPosition(async p=>{try{await api('/api/msg',{b:{...D,k:'loc',meta:{lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}}});await loadMsgs();paint(true);toast('✓ تم إرسال الموقع')}catch(e){toast(e.message)}},
e=>toast(e.code==1?'اسمح للتطبيق بالوصول إلى الموقع من إعدادات المتصفح':'تعذّر تحديد الموقع'),{enableHighAccuracy:true,timeout:15000,maximumAge:0})};
window.lbx=u=>{const o=document.createElement('div');o.id='lbx';o.innerHTML=`<img src="${u}"><div class="lbt"><button onclick="$('lbx').remove()">✕</button><a href="${u}?dl=1" download>⬇</a></div>`;o.onclick=e=>{if(e.target==o)o.remove()};document.body.appendChild(o)};
window.dlf=(u,n)=>{const a=document.createElement('a');a.href=u+'?dl=1';a.download=n||'';document.body.appendChild(a);a.click();a.remove()};

/* ---------- المجموعات ---------- */
const pick=(L,sel)=>`<div class="csr" style="margin:0;background:var(--chip);border-color:var(--ln)">${s('se')}<input type="search" placeholder="ابحث بالاسم" oninput="pkf(this.value)" style="color:var(--tx)!important"></div><div class="pkl" id="pkl">${L.map(u=>`<label class="pkr" data-n="${(u.name+' '+(u.username||'')).toLowerCase()}">${AUI(u.avatar,u.id,40)}<b>${u.name}</b><input type="checkbox" value="${u.id}" ${sel&&sel.includes(u.id)?'checked':''} onchange="pkc()"></label>`).join('')||'<div class="mt" style="padding:16px;text-align:center">لا يوجد أشخاص لإضافتهم</div>'}</div>`;
window.pkf=v=>{v=v.trim().toLowerCase();document.querySelectorAll('#pkl .pkr').forEach(r=>r.style.display=!v||r.dataset.n.includes(v)?'':'none')};
window.pkc=()=>{const n=document.querySelectorAll('#pkl input:checked').length,e=$('pkn');e&&(e.textContent=n?'('+f(n)+')':'')};
const picked=()=>[...document.querySelectorAll('#pkl input:checked')].map(i=>+i.value);
window.ngShow=()=>sh(`<h3 style="margin:0 0 12px">مجموعة جديدة</h3><input id="gnm" type="text" placeholder="اسم المجموعة (مثلاً: طلاب المرحلة الثالثة)" maxlength="60"><input id="gab" type="text" placeholder="وصف (اختياري)" maxlength="200" style="margin-top:8px"><div class="sec" style="padding:14px 0 6px!important;font-size:15px!important">أضف أعضاء <span id="pkn" class="mt" style="font-size:14px!important"></span></div>${pick(CHL)}<button class="pb p" style="width:100%" id="gcb" onclick="gCreate()">إنشاء المجموعة</button>`);
window.gCreate=async()=>{const n=$('gnm').value.trim();if(!n)return toast('اكتب اسم المجموعة');const b=$('gcb');b.disabled=true;try{const d=await api('/api/group/create',{b:{name:n,about:$('gab').value,members:picked()}});shut();CSIG='';await loadChats();CU={g:d.id,id:d.id,name:esc(n),n:picked().length+1};reset();go('chat');loadMsgs()}catch(e){toast(e.message);b.disabled=false}};
let GI=null;window.ginfo=async()=>{try{GI=await api('/api/group?id='+CU.g);CU.n=GI.members.length;const a=GI.admin,me=DB.uid;
sh(`<div style="text-align:center">${GAV(GI.g,84).replace('class="gav"','class="gav" style="margin:0 auto 10px"')}<h3 style="margin:0">${GI.g.name}</h3><div class="mt" style="margin-top:4px">${GI.g.about||'مجموعة'} · ${f(GI.members.length)} أعضاء</div></div>
${a?`<div class="row" style="gap:8px;margin:16px 0 4px"><button class="pb p" onclick="gAddShow()">+ إضافة أعضاء</button><button class="pb g" onclick="gEdit()">تعديل</button></div>`:''}
<div class="sec" style="padding:14px 0 4px!important;font-size:15px!important">الأعضاء</div>${GI.members.map(m=>`<div class="gmr">${AUI(m.avatar,m.id,42)}<div><b>${m.id==me?'أنت':m.name}</b>${m.admin?'<span class="tg">مشرف</span>':''}<div class="mt" style="font-size:12.5px">${m.online?'🟢 متصل':'@'+esc(m.username)}</div></div>${a&&m.id!=me?`<div class="gma"><button onclick="gAdm(${m.id})">${m.admin?'إلغاء الإشراف':'تعيين مشرف'}</button><button onclick="gKick(${m.id})">إزالة</button></div>`:''}</div>`).join('')}
<button class="pb d" style="width:100%;margin-top:14px" onclick="gLeave()">مغادرة المجموعة</button>`)}catch(e){toast(e.message)}};
window.gAddShow=()=>{const ids=GI.members.map(m=>m.id);sh(`<h3 style="margin:0 0 12px">إضافة أعضاء <span id="pkn" class="mt"></span></h3>${pick(CHL.filter(u=>!ids.includes(u.id)))}<button class="pb p" style="width:100%" onclick="gAdd()">إضافة</button>`)};
window.gAdd=async()=>{const ids=picked();if(!ids.length)return toast('اختر شخصاً واحداً على الأقل');try{const d=await api('/api/group/add',{b:{g:CU.g,ids}});toast('✓ تمت إضافة '+f(d.n)+' عضو');ginfo();loadMsgs()}catch(e){toast(e.message)}};
window.gKick=async id=>{try{await api('/api/group/kick',{b:{g:CU.g,id}});ginfo();loadMsgs()}catch(e){toast(e.message)}};
window.gAdm=async id=>{try{await api('/api/group/admin',{b:{g:CU.g,id}});ginfo()}catch(e){toast(e.message)}};
window.gEdit=()=>sh(`<h3 style="margin:0 0 12px">تعديل المجموعة</h3><input id="gnm" type="text" value="${GI.g.name}" maxlength="60"><input id="gab" type="text" value="${GI.g.about||''}" placeholder="وصف" maxlength="200" style="margin-top:8px"><button class="pb p" style="width:100%;margin-top:12px" onclick="gSave()">حفظ</button>`);
window.gSave=async()=>{const n=$('gnm').value.trim();try{await api('/api/group/edit',{b:{g:CU.g,name:n,about:$('gab').value}});CU.name=esc(n);shut();go('chat');reset();loadMsgs()}catch(e){toast(e.message)}};
window.gLeave=async()=>{if(!confirm('مغادرة المجموعة؟'))return;try{await api('/api/group/leave',{b:{g:CU.g}});shut();toast('غادرت المجموعة');back()}catch(e){toast(e.message)}};

V.chats=chats;V.chat=chat;
if(cur=='chats'||cur=='chat')go(cur);
})();
