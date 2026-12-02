// alzmat v7: smooth UX layer (transitions, double-tap love, pull-to-refresh, toasts, scroll memory, theme memory)
(function(){
const st=document.createElement('style');st.textContent=`html{scroll-behavior:smooth;-webkit-tap-highlight-color:transparent}
#app.pf>*{animation:pfade .28s ease both}@keyframes pfade{from{opacity:0;transform:translateY(8px)}}
button,.chip,.mi,.it{transition:transform .12s,background .2s,opacity .2s}button:active,.chip:active,.pb:active{transform:scale(.94)}.mi:active,.it:active{opacity:.7}
.rxe{display:inline-block;animation:ppop .35s cubic-bezier(.3,1.6,.5,1)}@keyframes ppop{from{transform:scale(.2) rotate(-25deg)}}
.nav button.on svg{animation:ppop .35s}.post{transition:box-shadow .2s}
#tst{position:fixed;bottom:calc(90px + env(safe-area-inset-bottom,0px));left:50%;transform:translate(-50%,20px);background:#222e;color:#fff;padding:11px 20px;border-radius:24px;font-size:15px;opacity:0;transition:.3s;z-index:99;pointer-events:none;max-width:86%;text-align:center}#tst.o{opacity:1;transform:translate(-50%,0)}
.hb{position:fixed;font-size:84px;z-index:60;pointer-events:none;transform:translate(-50%,-50%);animation:phb .8s ease-out forwards;filter:drop-shadow(0 4px 10px #0006)}@keyframes phb{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}25%{transform:translate(-50%,-60%) scale(1.15);opacity:1}100%{transform:translate(-50%,-130%) scale(1);opacity:0}}
#ptr{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:50%;width:38px;height:38px;margin-left:-19px;border-radius:50%;background:var(--bg);box-shadow:0 2px 10px #0004;display:flex;align-items:center;justify-content:center;z-index:30;opacity:0;transform:translateY(-60px);transition:opacity .2s}#ptr.sp{animation:pspin .8s linear infinite}@keyframes pspin{to{rotate:360deg}}
#off{position:fixed;top:0;inset-inline:0;background:#e41e3f;color:#fff;text-align:center;padding:6px;font-size:14px;z-index:98;display:none}
img[loading]{background:var(--chip)}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}`;document.head.appendChild(st);
const T=document.createElement('div');T.id='tst';const P=document.createElement('div');P.id='ptr';P.textContent='⟳';const O=document.createElement('div');O.id='off';O.textContent='لا يوجد اتصال بالإنترنت';document.body.append(T,P,O);
let tt;window.toast=m=>{T.textContent=m;T.classList.add('o');clearTimeout(tt);tt=setTimeout(()=>T.classList.remove('o'),2200)};window.alert=m=>toast(m);
const vib=n=>navigator.vibrate&&navigator.vibrate(n);
addEventListener('offline',()=>O.style.display='block');addEventListener('online',()=>{O.style.display='none';toast('عاد الاتصال ✓')});
// theme memory
try{const t=localStorage.getItem('alzth');if(t)document.documentElement.dataset.theme=t}catch(e){}
const _dm=dm;dm=function(){_dm();try{localStorage.setItem('alzth',document.documentElement.dataset.theme)}catch(e){}toast(document.documentElement.dataset.theme=='dark'?'تم تفعيل الوضع المظلم 🌙':'تم تفعيل الوضع الفاتح ☀️')};
// scroll memory + lazy media
const SC={};const _go=go;go=function(t){if(t==cur||t!='chat')SC[cur]=scrollY;const same=t==cur;_go(t);{const a=$('app');a.classList.remove('pf');if(!same&&['home','reels','groups','pages','cview','chat'].includes(t)){a.classList.add('pf');a._skip=1;clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('pf'),400)}}if(['home','reels'].includes(t)||same)scrollTo({top:SC[t]||0,behavior:'instant'});
document.querySelectorAll('#app img').forEach(i=>i.loading='lazy');document.querySelectorAll('#app video').forEach(v=>v.preload='metadata')};
new MutationObserver(()=>{const a=$('app');if(a._skip){a._skip=0;return}a.classList.remove('pf')}).observe($('app'),{childList:true});
document.addEventListener('click',e=>{const b=e.target.closest('.nav button.on');if(b)scrollTo({top:0})});
// reactions feedback
const _r=react;react=window.react=function(id,r){_r(id,r);vib(12);const p=DB.posts.find(x=>x.id==id);p&&p.mr&&toast(RXM[p.mr][1]+' '+RXM[p.mr][2])};
// double-tap = love
let lt=0,lx=0,ly=0;document.addEventListener('pointerup',e=>{const m=e.target.closest('[data-pid] img,[data-pid] video,[data-pid] .img');if(!m)return;const n=Date.now();
if(n-lt<320&&Math.hypot(e.clientX-lx,e.clientY-ly)<40){const id=m.closest('[data-pid]').dataset.pid,p=DB.posts.find(x=>x.id==id);if(p&&p.mr!='love')react(id,'love');const h=document.createElement('div');h.className='hb';h.textContent='❤️';h.style.left=e.clientX+'px';h.style.top=e.clientY+'px';document.body.appendChild(h);setTimeout(()=>h.remove(),850);lt=0}else{lt=n;lx=e.clientX;ly=e.clientY}});
// pull to refresh (home)
let y0=0,pull=0;document.addEventListener('touchstart',e=>{y0=scrollY<=0&&cur=='home'?e.touches[0].clientY:-1},{passive:true});
document.addEventListener('touchmove',e=>{if(y0<0)return;pull=e.touches[0].clientY-y0;if(pull>0){P.style.opacity=Math.min(1,pull/90);P.style.transform=`translateY(${Math.min(pull/2,50)}px) rotate(${pull*3}deg)`}},{passive:true});
document.addEventListener('touchend',async()=>{if(y0>=0&&pull>90){P.classList.add('sp');try{await sync(1)}catch(e){}P.classList.remove('sp');toast('تم تحديث المنشورات ✓')}P.style.opacity=0;P.style.transform='translateY(-60px)';y0=-1;pull=0});
window.pullTest=async()=>{P.classList.add('sp');await sync(1);P.classList.remove('sp');toast('تم تحديث المنشورات ✓')};

// v8: reliable image upload (resize + EXIF fix + clear errors)
async function shrink(fl){if(!/^image\/(jpeg|png|webp|heic|heif)?$/.test(fl.type)&&fl.type)return fl;if(/gif|svg/.test(fl.type))return fl;
try{let bm;try{bm=await createImageBitmap(fl,{imageOrientation:'from-image'})}catch(e){bm=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(fl)})}
const w=bm.width||bm.naturalWidth,h=bm.height||bm.naturalHeight,k=Math.min(1,1600/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0,c.width,c.height);
const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));return b&&b.size?b:fl}catch(e){return fl}}
window.shrink=shrink;
pimg=window.pimg=async function(e,k){const inp=e.target,fl=inp.files[0];if(!fl)return;toast('⏳ جاري رفع الصورة...');
try{const b=await shrink(fl),r=await api('/api/upload',{raw:b,ct:b.type||'image/jpeg'});if(!r.url)throw new Error('لم يُرجع الخادم رابط الصورة');
await new Promise((ok,no)=>{const i=new Image();i.onload=ok;i.onerror=()=>no(new Error('تعذّر تحميل الصورة من الخادم'));i.src=r.url});
if(k=='av')AV=r.url;else CV=r.url;save();go('profile');toast('✓ تم تحديث الصورة')}catch(x){toast('فشل الرفع: '+x.message)}inp.value=''};
pk=window.pk=async function(e,k){const inp=e.target,fl=inp.files[0];if(!fl)return;const pv=$('pv');if(fl.size>38e6){pv.textContent='الملف كبير (الحد 38MB)';return}
D.up=(D.up||0)+1;pv.textContent='⏳ جاري الرفع...';try{const b=k=='photo'?await shrink(fl):fl,r=await api('/api/upload',{raw:b,ct:b.type||fl.type||'application/octet-stream'});if(!r.url)throw new Error('لم يُرجع الخادم رابط الملف');
if(k=='au')D.au=r.url;else{D.k=k;D.m=r.url}pv.innerHTML=(D.m?(D.k=='video'?'🎬 فيديو':'🖼️ صورة')+' جاهز':'')+(D.au?'<br>🎵 الصوت جاهز':'')}catch(x){pv.textContent='فشل الرفع: '+x.message}D.up--;inp.value=''};
go(cur);
})();
