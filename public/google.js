// alzmat v12: "المتابعة عبر Google" (Google Identity Services)
(function(){let GID=null;
const IC='<svg viewBox="0 0 48 48" style="width:22px;height:22px;stroke:none"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.100 3.600l6.800-6.800C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.600 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.500 5.800c4.400-4.100 7.100-10.100 7.100-17.500z"/><path fill="#FBBC05" d="M10.500 28.700c-.5-1.500-.8-3-.8-4.700s.3-3.200.8-4.700l-7.900-6.100C.9 16.400 0 20.100 0 24s.9 7.600 2.600 10.800l7.900-6.100z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>';
const cfg=async()=>{if(GID===null){try{GID=(await api('/api/config')).gid||''}catch(e){GID=''}}return GID};
const lib=()=>new Promise((ok,no)=>{if(window.google&&google.accounts)return ok();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=1;s.onload=ok;s.onerror=()=>no(new Error('تعذّر تحميل Google'));document.head.appendChild(s)});
async function cb(r){try{const d=await api('/api/google',{b:{cred:r.credential}});fin(d,d.u,1)}catch(e){toast('تعذّر الدخول عبر Google: '+e.message)}}
function block(){if(/alzmatApp/.test(navigator.userAgent))return;const o=$('au');if(!o||o.querySelector('#gwrap'))return;const w=document.createElement('div');w.id='gwrap';w.style.cssText='position:relative;margin-top:14px;height:56px';
w.innerHTML=`<button class="pbn" style="margin:0;background:#fff;color:#222;border:1.5px solid #ccd0d5;display:flex;align-items:center;justify-content:center;gap:12px;font-size:18px;width:100%;height:56px">${IC}المتابعة عبر Google</button><div id="gbtn" style="position:absolute;inset:0;opacity:.01;overflow:hidden;pointer-events:none"></div>`;o.appendChild(w);
w.firstChild.onclick=async()=>{if(!(await cfg()))toast('تسجيل Google غير مفعّل بعد: أضف GOOGLE_CLIENT_ID على الخادم')};
cfg().then(async g=>{if(!g)return;try{await lib();google.accounts.id.initialize({client_id:g,callback:cb});const b=$('gbtn');google.accounts.id.renderButton(b,{type:'standard',text:'continue_with',locale:'ar',width:w.clientWidth});b.style.pointerEvents='auto'}catch(e){}})}
['authHome','lgForm','rg1'].forEach(n=>{const f=window[n];window[n]=function(){f.apply(this,arguments);block()}});
if($('au'))block();
})();
