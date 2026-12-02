// alzmat v14: إعادة تصميم احترافية — نظام تصميم موحّد (ألوان، خطوط، بطاقات، شريط تنقل عائم، الوضع المظلم)
(function(){
const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';document.head.appendChild(fl);
const tc=document.querySelector('meta[name=theme-color]');
const css=`
:root{--bl:#4f46e5;--bl2:#7c3aed;--grad:linear-gradient(135deg,#4f46e5,#7c3aed);--bg:#ffffff;--gap:#f3f4f8;--cv:#f3f4f8;--tx:#111827;--sub:#6b7280;--chip:#f1f2f6;--lb:#eef0ff;--ln:#e7e8ee;--sh1:0 1px 2px rgba(16,24,40,.05),0 1px 3px rgba(16,24,40,.06);--sh2:0 10px 30px -10px rgba(30,27,75,.25);--glass:rgba(255,255,255,.82);--r:18px;--ok:#16a34a;--bad:#e11d48}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bl:#818cf8;--bl2:#a78bfa;--grad:linear-gradient(135deg,#6366f1,#8b5cf6);--bg:#151822;--gap:#0b0d13;--cv:#0b0d13;--tx:#eceef4;--sub:#9aa1b4;--chip:#222634;--lb:#232748;--ln:#262a37;--sh1:0 1px 0 rgba(255,255,255,.03);--sh2:0 12px 30px -8px rgba(0,0,0,.7);--glass:rgba(21,24,34,.82)}}
:root[data-theme="dark"]{--bl:#818cf8;--bl2:#a78bfa;--grad:linear-gradient(135deg,#6366f1,#8b5cf6);--bg:#151822;--gap:#0b0d13;--cv:#0b0d13;--tx:#eceef4;--sub:#9aa1b4;--chip:#222634;--lb:#232748;--ln:#262a37;--sh1:0 1px 0 rgba(255,255,255,.03);--sh2:0 12px 30px -8px rgba(0,0,0,.7);--glass:rgba(21,24,34,.82)}
body{font-family:"IBM Plex Sans Arabic","Segoe UI",Tahoma,"Noto Sans Arabic",Arial,sans-serif!important;font-size:16px!important;background:var(--cv)!important;-webkit-font-smoothing:antialiased;letter-spacing:0}
.app{padding-bottom:108px!important;box-shadow:0 0 0 1px var(--ln)}
body[data-v=home] .app,body[data-v=profile] .app,body[data-v=uview] .app,body[data-v=cview] .app{background:var(--cv)!important}
svg{width:24px;height:24px;stroke-width:1.8}
::selection{background:var(--lb)}
/* ---------- الرأس ---------- */
.top{background:var(--glass)!important;backdrop-filter:saturate(1.6) blur(16px);-webkit-backdrop-filter:saturate(1.6) blur(16px);padding:10px 16px!important;min-height:58px;border-bottom:1px solid var(--ln)}
.cover .top,.reel .top,.rls .top{border-bottom:0;backdrop-filter:none;-webkit-backdrop-filter:none;background:none!important}
.top h1{font-size:20px!important;font-weight:700!important;letter-spacing:-.2px}
.top .logo,.mz .top h1{font:800 27px/1 "IBM Plex Sans Arabic",system-ui,sans-serif!important;letter-spacing:-1px!important;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent!important}
.top .btn{width:40px;height:40px;border-radius:12px;justify-content:center;background:var(--chip)}
.top .row{gap:8px}.cover .top .btn,.rls .top .btn,.reel .top .btn{background:rgba(0,0,0,.28);backdrop-filter:blur(8px)}
.top .btn svg{width:21px;height:21px}
/* ---------- عام ---------- */
.mt{color:var(--sub)!important;font-size:13.5px}
.chips{gap:8px!important;padding:8px 16px 12px!important;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
.chip{background:var(--chip);border:1px solid transparent;border-radius:999px!important;padding:8px 16px!important;font-size:14.5px!important;font-weight:500;color:var(--tx);cursor:pointer}
.chip.on{background:var(--tx)!important;color:var(--bg)!important}
.pb{border-radius:12px!important;padding:11px 14px!important;font-weight:600!important;font-size:15px!important;letter-spacing:.1px}
.pb.p{background:var(--grad)!important;color:#fff!important;box-shadow:0 6px 16px -6px rgba(79,70,229,.55)}
.pb.g{background:var(--chip)!important;color:var(--tx)!important}
.pb:disabled{opacity:.6}
.sec{font-size:17px!important;font-weight:700!important;padding:18px 16px 8px!important;align-items:center}.sec a{font-size:14px!important;font-weight:600!important;color:var(--bl)!important;cursor:pointer}
.av{box-shadow:0 0 0 2px var(--bg);font-weight:600}
.ver{width:15px!important;height:15px!important;background:var(--bl) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/11px no-repeat!important}
.card{border-radius:var(--r)!important;box-shadow:var(--sh1)!important;border:1px solid var(--ln);margin:12px 16px!important}
input,textarea,select{font-family:inherit!important}
input[type=text],input[type=password],input[type=date],input[type=number],input[type=datetime-local],textarea,select{border-radius:14px!important;border:1px solid var(--ln)!important;background:var(--chip)!important;color:var(--tx)!important;padding:12px 14px!important;font-size:15.5px!important;outline:0;transition:border-color .2s,box-shadow .2s}
input:focus,textarea:focus,select:focus{border-color:var(--bl)!important;box-shadow:0 0 0 4px var(--lb)!important;background:var(--bg)!important}
input[type=checkbox],input[type=radio]{accent-color:var(--bl)}
[style*="#0866ff"][style*="background"]{background:var(--bl)!important}
[style*="color:#0866ff"],[style*="color:#0043e0"]{color:var(--bl)!important}
/* ---------- المنشورات ---------- */
.post{border:1px solid var(--ln)!important;border-radius:var(--r);margin:12px 12px 0;overflow:hidden;box-shadow:var(--sh1)}
.head{padding:14px 16px 6px!important;gap:12px!important}.nm{font-weight:600!important;font-size:15.5px}
.head .mt{font-size:12.5px!important;margin-top:2px}
.txt{padding:6px 16px 12px!important;font-size:15.5px;line-height:1.75!important}
.post img,.post video{display:block}
.post .img{aspect-ratio:4/3!important}
.cap{border-radius:14px!important;font-size:22px!important;background:rgba(0,0,0,.72)!important;backdrop-filter:blur(6px)}
.rxs{padding:8px 16px 0!important;font-size:13.5px!important}
.stats{padding:6px 8px!important;margin:6px 8px 0;border-top:1px solid var(--ln)}
.stats>.row{flex:1;justify-content:space-around;gap:0}
.stats .act{flex:1;justify-content:center;padding:9px 6px;border-radius:12px;font-size:14px;font-weight:500;transition:background .15s}
.stats .act:hover{background:var(--chip)}
.act svg{width:21px;height:21px}
.act.on{color:var(--bl)!important}.act.on svg{stroke:var(--bl)!important;fill:var(--lb)!important}
/* بطاقة «بماذا تفكر؟» */
body[data-v=home] #app>.it:first-of-type,body[data-v=cview] #app>.it{background:var(--bg);border:1px solid var(--ln)!important;border-bottom:1px solid var(--ln)!important;border-radius:var(--r);margin:12px 12px 0;padding:12px 14px!important;box-shadow:var(--sh1)}
#app>.it>.chip{padding:12px 16px!important;font-size:15px!important;font-weight:400;background:var(--chip)!important}
#app>.it>.btn{width:40px;height:40px;border-radius:12px;justify-content:center;background:var(--chip);font-size:18px}
/* ---------- القوائم والعناصر ---------- */
.it{padding:12px 16px!important;gap:14px!important;border-radius:0;transition:background .15s}
.it.new{background:var(--lb)!important}
.it .b b{font-weight:600}
.it .bt{gap:8px!important}
body[data-v=notifs] .it,body[data-v=friends] .it{margin:6px 12px;border-radius:16px;background:var(--bg)}
body[data-v=notifs] .it .av,body[data-v=friends] .it .av{width:60px!important;height:60px!important;font-size:24px!important}
.mi{padding:12px 20px!important;font-size:15.5px!important;gap:14px!important;border-radius:14px;margin:2px 10px}
.mi:hover{background:var(--chip)}
.mi svg{width:38px;height:38px;padding:8px;border-radius:12px;background:var(--chip);stroke:var(--tx)}
.mi.h{font-size:16px!important;font-weight:700!important;border-top:1px solid var(--ln)!important;border-radius:0;margin:6px 0 2px;padding-top:16px!important}
.mi.h svg{background:var(--lb);stroke:var(--bl)}
/* ---------- القائمة الجانبية والنوافذ ---------- */
.shade{background:rgba(10,12,20,.45)!important;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
.dr{background:var(--bg)!important;padding:16px 0 30px!important;box-shadow:var(--sh2);border-radius:0 24px 24px 0;animation:dsl .28s cubic-bezier(.2,.8,.2,1)}
@keyframes dsl{from{transform:translateX(-30px);opacity:0}}
.dr>.card{margin:4px 14px 14px!important;padding:14px!important;background:var(--lb)!important;border:0!important}
.sq i{border-radius:16px!important}
.sheet{border-radius:26px 26px 0 0!important;padding:26px 18px calc(20px + env(safe-area-inset-bottom,0px))!important;box-shadow:0 -10px 40px rgba(0,0,0,.18);animation:sup .3s cubic-bezier(.2,.8,.2,1)}
.sheet:before{content:"";position:absolute;top:9px;left:50%;width:42px;height:5px;margin-left:-21px;border-radius:9px;background:var(--ln)}
@keyframes sup{from{transform:translateY(40px);opacity:0}}
.sheet h3{font-size:18px!important;font-weight:700}
.sheet textarea{min-height:120px!important}
.fi{background:var(--chip)!important;border-radius:12px!important;padding:9px 14px!important;font-size:14.5px;font-weight:500;border:1px solid var(--ln)}
/* ---------- شريط التنقل العائم ---------- */
.nav{bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;inset-inline:10px!important;max-width:500px!important;border-radius:22px;padding:6px!important;background:var(--glass)!important;backdrop-filter:saturate(1.8) blur(18px);-webkit-backdrop-filter:saturate(1.8) blur(18px);border:1px solid var(--ln)!important;box-shadow:var(--sh2);justify-content:space-between!important}
.nav.dk{background:rgba(18,20,28,.78)!important;border-color:rgba(255,255,255,.08)!important}
.nav button{flex:1;flex-direction:column;gap:3px!important;padding:7px 0 6px!important;border-radius:16px;color:var(--sub);transition:background .2s,color .2s}
.nav button small{font-size:10.5px;font-weight:600;line-height:1}
.nav button svg{width:23px;height:23px;stroke:var(--sub)!important;fill:none!important}
.nav button.on{background:var(--lb);color:var(--bl)}
.nav button.on svg{stroke:var(--bl)!important;fill:none!important;stroke-width:2.2}
.nav.dk button{color:#a3a8b8}.nav.dk button svg{stroke:#a3a8b8!important}.nav.dk button.on{background:rgba(129,140,248,.18);color:#c7d2fe}.nav.dk button.on svg{stroke:#c7d2fe!important}
.bd{background:var(--bad)!important;border:2px solid var(--bg);font:700 10.5px/1 "IBM Plex Sans Arabic",Arial!important;padding:3px 5px!important;top:-6px!important;inset-inline-end:-12px!important;min-width:18px;text-align:center}
/* ---------- الملف الشخصي ---------- */
.cover{height:230px!important;border-radius:0 0 28px 28px;overflow:visible}
.cover:after{content:"";position:absolute;inset:0;border-radius:0 0 28px 28px;background:linear-gradient(rgba(0,0,0,.25),transparent 40%);pointer-events:none}
.cover>.pav,.pav{width:150px!important;height:150px!important;bottom:-75px!important;border:5px solid var(--bg)!important;box-shadow:0 0 0 3px var(--bl),0 12px 28px -8px rgba(0,0,0,.35)!important;font-size:56px!important}
.pi{background:var(--bg)!important;border-radius:0 0 26px 26px!important;margin:0 0 4px!important;padding:96px 18px 18px!important;box-shadow:var(--sh1);border-bottom:1px solid var(--ln)}
.pi h2{font-size:26px!important;font-weight:700;margin-top:0!important}
.pi h2:after{width:22px!important;height:22px!important;font-size:12px!important;background:var(--bl)!important;color:#fff!important;border:0!important;margin-inline-start:6px!important}
.pi>p{font-size:15.5px!important;line-height:1.7;color:var(--sub);margin:8px 0}
.pi p b{font-size:15px!important;color:var(--tx);font-weight:600}
.pi .pb{font-size:15px!important;padding:12px 8px!important}
.pi .chips{padding:16px 0 6px!important}
.pi .chips .chip{font-size:14.5px!important;padding:8px 16px!important}
.pi .chips .chip:not(.on){background:var(--chip)!important;color:var(--sub)!important}
.pi .sec{font-size:17px!important;padding:12px 0 4px!important}
.pcam{width:42px!important;height:42px!important;font-size:19px!important;background:var(--bg)!important;box-shadow:var(--sh2);border:1px solid var(--ln)!important}
.cover .pcam[style*="calc(50%"]{left:calc(50% + 34px)!important;bottom:-72px!important;z-index:4}
.cover .pcam[style*="border-radius:12px"]{bottom:16px!important;left:16px!important;border-radius:14px!important}
.pacc{top:16px!important;left:16px!important;width:40px!important;height:40px!important;background:var(--chip)!important}
/* صفحة المجموعة */
body[data-v=cview] #app>div[style*="height:180px"]{height:160px!important;border-radius:0 0 26px 26px}
/* ---------- لوحة المعلومات ---------- */
.ring b{width:86px!important;height:86px!important;font-size:19px!important;border-width:7px!important;font-weight:700}
.ring{font-size:13.5px!important;color:var(--sub)}
/* ---------- الريلز والماسنجر ---------- */
.rls .fb{border-radius:999px!important;padding:6px 16px!important;background:rgba(255,255,255,.14)!important;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.35)!important;font-weight:600}
.rls .side .act{width:48px}.rls .side .act svg{width:28px;height:28px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5))}
.rls .pg i{background:var(--grad)!important}
.rls .inf{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important}.rls .pg{bottom:calc(84px + env(safe-area-inset-bottom,0px))!important}.rls .side{bottom:calc(220px + env(safe-area-inset-bottom,0px))!important}
.mz{background:#0b0d13!important}.mz .top{background:rgba(11,13,19,.85)!important;border-bottom:1px solid #1d2030}
.mz .top .btn{background:#1c1f2b}
.mz .it{border-radius:16px;margin:2px 8px}.mz .it:hover{background:#151822}
.bb{background:#1f2230!important;border-radius:20px!important;padding:10px 15px!important;font-size:15.5px}
.bw.s .bb{background:var(--grad)!important;color:#fff}
.ib{background:rgba(11,13,19,.92)!important;backdrop-filter:blur(14px);border-top:1px solid #1d2030}
.ib input{background:#1c1f2b!important;border:1px solid #262a3a!important;border-radius:999px!important;color:#fff!important}
.sp{background:#1c1f2b!important}
/* ---------- إشعار منبثق ---------- */
#tst{background:rgba(17,24,39,.92)!important;backdrop-filter:blur(10px);border-radius:14px!important;font-weight:500;box-shadow:var(--sh2);bottom:calc(100px + env(safe-area-inset-bottom,0px))!important}
#off{background:var(--bad)!important}
/* ---------- شاشات الدخول والتسجيل ---------- */
#au{background:radial-gradient(120% 60% at 50% -10%,#e9e7ff 0,transparent 60%),#fff!important;color:#111827!important;padding:20px 24px 40px!important;max-width:520px;margin:0 auto}
:root[data-theme="dark"] #au{background:radial-gradient(120% 60% at 50% -10%,#272a5a 0,transparent 60%),#0b0d13!important;color:#eceef4!important}
#au h2{font-size:26px!important;font-weight:700!important;letter-spacing:-.3px;margin:18px 0 8px!important}
#au p{font-size:15.5px!important;color:#6b7280}
#au input[type=text],#au input[type=password],#au input[type=date]{border:1px solid #e3e5ec!important;background:#fff!important;color:#111827!important;border-radius:14px!important;padding:16px!important;font-size:16px!important;box-shadow:0 1px 2px rgba(16,24,40,.04)}
:root[data-theme="dark"] #au input[type=text],:root[data-theme="dark"] #au input[type=password],:root[data-theme="dark"] #au input[type=date]{background:#151822!important;border-color:#262a37!important;color:#eceef4!important}
#au input:focus{border-color:#4f46e5!important;box-shadow:0 0 0 4px rgba(79,70,229,.15)!important}
#au .pbn{border-radius:14px!important;padding:15px!important;font-size:16.5px!important;font-weight:600;background:linear-gradient(135deg,#4f46e5,#7c3aed)!important;box-shadow:0 10px 24px -10px rgba(79,70,229,.7)}
#au .gbn{background:#f1f2f6!important;color:#111827!important;box-shadow:none}
#au .obn{background:transparent!important;color:#4f46e5!important;border:1.5px solid #c7c9f9!important;box-shadow:none}
#au #gwrap .pbn{background:#fff!important;color:#1f2937!important;border:1px solid #e3e5ec!important;box-shadow:0 1px 2px rgba(16,24,40,.05);font-size:15.5px!important}
:root[data-theme="dark"] #au .gbn,:root[data-theme="dark"] #au #gwrap .pbn{background:#1c1f2b!important;color:#eceef4!important;border-color:#262a37!important}
#au .card{border:1px solid #e7e8ee!important;border-radius:18px!important;padding:12px 14px!important;font-size:17px!important;background:#fff;box-shadow:0 1px 3px rgba(16,24,40,.06)!important;margin:0 0 10px!important}
:root[data-theme="dark"] #au .card{background:#151822;border-color:#262a37!important}
#au .rd{font-size:16.5px!important;padding:18px!important}
#au .ab{width:42px!important;height:42px!important;border-radius:12px!important;font-size:22px!important;background:#f1f2f6!important;color:#111827}
#au .er{color:#e11d48!important;font-size:14px}
#au .alogo{display:flex;flex-direction:column;align-items:center;margin:40px 0 34px}
#au .alogo i{width:76px;height:76px;border-radius:24px;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;font:800 42px/76px "IBM Plex Sans Arabic",system-ui;font-style:normal;text-align:center;box-shadow:0 18px 40px -12px rgba(79,70,229,.7);direction:ltr}
#au .alogo b{font:800 30px/1 "IBM Plex Sans Arabic",system-ui;margin-top:16px;letter-spacing:-1px;direction:ltr;background:linear-gradient(135deg,#4f46e5,#7c3aed);-webkit-background-clip:text;background-clip:text;color:transparent}
#au .alogo span{color:#6b7280;font-size:14.5px;margin-top:8px}
/* ---------- معاينة صورة الملف ---------- */
#pvw .pb.p{border-radius:12px!important}
#pvw textarea{border-radius:16px!important}
@media (min-width:560px){.app{border-radius:0}}
`;
const st=document.createElement('style');st.id='alz-design';st.textContent=css;document.head.appendChild(st);
const LB={home:'الرئيسية',reels:'ريلز',friends:'الأصدقاء',dash:'الإحصاءات',notifs:'الإشعارات',profile:'حسابي'};
function deco(t){document.body.dataset.v=t;const n=$('nav');if(n)n.querySelectorAll('button').forEach((b,i)=>{if(b.querySelector('small'))return;const k=(tabs[i]||[])[0];if(k)b.insertAdjacentHTML('beforeend','<small>'+LB[k]+'</small>')});
const dark=document.documentElement.dataset.theme=='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches);tc&&(tc.content=['chats','chat','reels'].includes(t)||dark?'#0b0d13':'#ffffff')}
const _g=window.go;window.go=go=function(t){_g(t);deco(cur)};
// شعار شاشة الدخول
const brand='<div class="alogo"><i>a</i><b>alzmat</b><span>تواصل مع أصدقائك وشارك لحظاتك</span></div>';
const fix=()=>{const o=$('au');if(!o)return;o.querySelectorAll(':scope > div').forEach(d=>{if(!d.className&&d.textContent=='a'&&d.style.borderRadius=='50%')d.outerHTML=brand})};
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix();
const _dm=window.dm;if(_dm)window.dm=dm=function(){_dm();deco(cur)};
deco(cur);
})();
