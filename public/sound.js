// alzmat v16: تشغيل الصوت تلقائياً في الريلز والموجز (بعد أول لمسة بسبب سياسة المتصفحات) — فيديو واحد فقط يعمل في كل مرة
(function(){
const st=document.createElement('style');st.textContent=`.sndi{position:absolute;top:50%;left:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:rgba(0,0,0,.55);backdrop-filter:blur(6px);color:#fff;font-size:34px;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:3;animation:sndf .9s ease forwards}@keyframes sndf{0%{opacity:0;transform:scale(.6)}20%{opacity:1;transform:scale(1)}75%{opacity:1}100%{opacity:0}}
.sndb{position:absolute;bottom:12px;left:12px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:17px;display:flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(6px)}
.rs .sndb{top:calc(70px + env(safe-area-inset-top,0px));bottom:auto;left:auto;right:14px}`;document.head.appendChild(st);
let SND=true;try{SND=localStorage.getItem('alzsnd')!=='0'}catch(e){}
let GEST=false,ACT=null,SELF=0;
const want=()=>SND&&(GEST||(navigator.userActivation&&navigator.userActivation.hasBeenActive));
const media=el=>el.tagName=='VIDEO'?el:el.querySelector('audio');
const icon=()=>SND?'🔊':'🔇';
function badge(v){const box=v.closest('.rs')||v.parentNode;if(!box||v.tagName!='VIDEO')return;let b=box.querySelector(':scope>.sndb');if(!b){b=document.createElement('button');b.className='sndb';b.type='button';b.onclick=e=>{e.stopPropagation();setSnd(!SND,v)};if(getComputedStyle(box).position=='static')box.style.position='relative';box.appendChild(b)}b.textContent=v.muted?'🔇':'🔊'}
function flash(v){const box=v.closest('.rs');if(!box)return;box.querySelectorAll('.sndi').forEach(x=>x.remove());const i=document.createElement('div');i.className='sndi';i.textContent=icon();box.appendChild(i);setTimeout(()=>i.remove(),950)}
function play(m){if(ACT&&ACT!==m&&!ACT.paused){SELF++;ACT.pause();SELF--}ACT=m;SELF++;m.muted=!want();SELF--;
const p=m.play();p&&p.catch(()=>{SELF++;m.muted=true;SELF--;m.play().catch(()=>{});badge(m)});badge(m)}
function setSnd(on,v){SND=on;try{localStorage.setItem('alzsnd',on?'1':'0')}catch(e){}GEST=true;if(v){SELF++;v.muted=!on;SELF--;if(v.paused)play(v);badge(v);flash(v)}else if(ACT){SELF++;ACT.muted=!on;SELF--;badge(ACT)}}
// أول لمسة تفتح الصوت للفيديو الظاهر
const unlock=e=>{if(GEST)return;GEST=true;const t=e&&e.target;if(t&&t.closest&&(t.closest('.rs video')||t.closest('.sndb')||t.closest('video[controls]')))return;if(ACT&&SND&&!ACT.paused){SELF++;ACT.muted=false;SELF--;badge(ACT)}};
['pointerdown','touchend','keydown','click'].forEach(e=>addEventListener(e,unlock,{capture:true,passive:true}));
// مزامنة عند كتم/تشغيل الصوت من أزرار الفيديو أو بالنقر على الريل
document.addEventListener('volumechange',e=>{const v=e.target;if(SELF||!v.matches||!v.matches('[data-aud]'))return;if(v===ACT||!v.paused){SND=!v.muted;try{localStorage.setItem('alzsnd',SND?'1':'0')}catch(x){}badge(v);v.closest('.rs')&&flash(v)}},true);
document.addEventListener('play',e=>{const m=e.target;if(SELF||!m.matches||!m.matches('[data-aud],[data-aud] audio'))return;if(ACT&&ACT!==m&&!ACT.paused){SELF++;ACT.pause();SELF--}ACT=m},true);
let IO2;
obs=window.obs=function(){IO&&IO.disconnect();IO2&&IO2.disconnect();const vis=new Map();
IO2=new IntersectionObserver(es=>{es.forEach(e=>{const m=media(e.target);if(!m)return;if(e.intersectionRatio>.6)vis.set(m,e.intersectionRatio);else{vis.delete(m);if(!m.paused){SELF++;m.pause();SELF--}if(ACT===m)ACT=null}});
let best=null,br=0;vis.forEach((r,m)=>{if(r>br){br=r;best=m}});if(best&&(best!==ACT||best.paused))play(best)},{threshold:[0,.6,.8,1]});
document.querySelectorAll('[data-aud]').forEach(x=>IO2.observe(x));typeof dw=='function'&&dw()};
// إيقاف الصوت عند مغادرة الصفحة أو التطبيق
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ACT&&!ACT.paused){SELF++;ACT.pause();SELF--}else if(!document.hidden&&ACT&&ACT.isConnected)play(ACT)});
window.__snd={get on(){return SND},get gest(){return GEST},set:setSnd};
if(typeof cur!='undefined'&&['home','reels','profile','uview','cview'].includes(cur))obs();
})();
