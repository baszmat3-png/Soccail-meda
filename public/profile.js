// alzmat v8: Facebook-style profile + reliable image upload (client-side resize)
(function(){
const st=document.createElement('style');st.textContent=`.cover{height:340px!important;z-index:3!important}.pi{z-index:1}.cover>.pav,.pav{width:250px!important;height:250px!important;border:6px solid var(--bl)!important;bottom:-125px!important;box-shadow:0 2px 10px #0003}
.pi{padding-top:150px!important}.pi h2{font-size:38px!important;line-height:1.35;margin-top:6px!important}.pi h2:after{content:"✔";display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--chip);color:var(--sub);font-size:18px;align-items:center;justify-content:center;margin-inline-start:10px;vertical-align:middle;border:1px solid var(--gap)}
.pi p b{font-size:21px}.pi>p{font-size:23px!important;line-height:1.6}.pi .pb{font-size:19px;padding:17px 8px;border-radius:14px;white-space:nowrap}.pi .pb.p{display:flex;gap:10px;align-items:center;justify-content:center}
.pi .chips .chip{font-size:21px;padding:12px 22px}.pi .chips .chip:not(.on){background:none;color:var(--sub)}.pi .sec{font-size:26px}
.pcam{position:absolute;z-index:3;width:60px;height:60px;border-radius:50%;background:var(--chip);display:flex;align-items:center;justify-content:center;font-size:28px;cursor:pointer;border:0}
.pacc{position:absolute;inset-inline-end:auto;left:18px;top:128px;width:48px;height:48px;border-radius:50%;background:var(--chip);border:0;display:flex;align-items:center;justify-content:center;font-size:20px}.pacc i{position:absolute;top:-2px;right:-2px;width:14px;height:14px;border-radius:50%;background:#e41e3f}`;document.head.appendChild(st);
async function shrink(file,max=1600){try{const bm=await createImageBitmap(file),k=Math.min(1,max/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));return b&&b.size<file.size?b:file}catch(e){return file}}
window.shrink=shrink;
const FR=['','#0866ff','#16a085','#e41e3f','#f7b125'],TMP=[0,36e5,864e5,6048e5],TL=['إيقاف','ساعة','يوم','أسبوع'];let PV=null;
window.pimg=async(e,k)=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;if(!fl.type.startsWith('image/')){toast('اختر ملف صورة');return}toast('⏳ جاري تجهيز الصورة...');
try{const b=await shrink(fl),u=URL.createObjectURL(b),im=new Image();await new Promise((r,j)=>{im.onload=r;im.onerror=()=>j(new Error('تعذّر قراءة الصورة'));im.src=u});openPv(k,b,u,im)}catch(x){toast('فشل: '+x.message)}};
function openPv(k,blob,u,im){const av=k=='av';$('tst').classList.remove('o');PV={k,blob,im,z:1,x:0,y:0,fr:0,tm:0,sh:1};let o=$('pvw');o&&o.remove();o=document.createElement('div');o.id='pvw';
o.style.cssText='position:fixed;inset:0;z-index:80;background:var(--bg);color:var(--tx);overflow:auto;direction:rtl;max-width:520px;margin:0 auto;padding-top:env(safe-area-inset-top,0px)';
o.innerHTML=`<div class="row" style="justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--gap);position:sticky;top:0;background:var(--bg);z-index:2"><div class="row"><button class="btn" onclick="$('pvw').remove()" style="font-size:30px">›</button><b style="font-size:22px">معاينة</b></div><button id="pvsave" class="pb p" style="flex:none;padding:10px 26px" onclick="pvSave()">حفظ</button></div>
<div id="pvto" class="mt" style="padding:12px 18px">إلى: 🌐 العامة</div>
<div id="pvst" style="position:relative;width:100%;aspect-ratio:${av?'1':'2/1'};overflow:hidden;background:#000;touch-action:none"><img id="pvim" src="${u}" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:center">${av?'<div style="position:absolute;inset:0;background:radial-gradient(circle closest-side,transparent calc(100% - 1px),#0009 100%);pointer-events:none"></div><div id="pvfr" style="position:absolute;inset:0;border-radius:50%;pointer-events:none"></div><button class="btn" onclick="pvZoom()" style="position:absolute;left:14px;bottom:14px;background:#fff;color:#000;width:52px;height:52px;border-radius:12px;justify-content:center;font-size:24px">⛶</button>':''}</div>
<div class="row" style="flex-wrap:wrap;padding:16px">${av?'<button class="chip" style="border:0;color:inherit" onclick="pvFr(this)">🖼️ إضافة إطار</button><button class="chip" style="border:0;color:inherit" onclick="pvTm(this)">🕒 تعيين كصورة مؤقتة: إيقاف</button>':''}</div>
<div style="padding:0 16px"><textarea id="pvcap" placeholder="${av?'قل شيئًا عن صورة ملفك الشخصي...':'قل شيئًا عن صورة الغلاف...'}" style="width:100%;min-height:90px;border:1.5px solid var(--gap);border-radius:18px;background:none;color:var(--tx);padding:14px;font:inherit"></textarea>
<label class="row" style="padding:22px 0;font-size:20px;gap:14px"><input id="pvshare" type="checkbox" checked style="width:28px;height:28px;accent-color:#0866ff" onchange="$('pvto').textContent=this.checked?'إلى: 🌐 العامة':'إلى: 🔒 أنت فقط'">مشاركة تحديثك في الموجز</label></div>`;document.body.appendChild(o);
if(av){const st=$('pvst');let d=null;st.onpointerdown=e=>{d=[e.clientX-PV.x,e.clientY-PV.y];st.setPointerCapture(e.pointerId)};st.onpointermove=e=>{if(!d)return;const m=st.clientWidth*(PV.z-1)/2;PV.x=Math.max(-m,Math.min(m,e.clientX-d[0]));PV.y=Math.max(-m,Math.min(m,e.clientY-d[1]));pvT()};st.onpointerup=()=>d=null}}
const pvT=()=>$('pvim').style.transform=`translate(${PV.x}px,${PV.y}px) scale(${PV.z})`;
window.pvZoom=()=>{PV.z=PV.z>=2?1:PV.z+.5;if(PV.z==1)PV.x=PV.y=0;pvT()};
window.pvFr=b=>{PV.fr=(PV.fr+1)%FR.length;$('pvfr').style.border=PV.fr?`14px solid ${FR[PV.fr]}`:'0';b.textContent=PV.fr?'🖼️ الإطار: '+PV.fr:'🖼️ إضافة إطار'};
window.pvTm=b=>{PV.tm=(PV.tm+1)%4;b.textContent='🕒 تعيين كصورة مؤقتة: '+TL[PV.tm]};
window.pvSave=async()=>{if(window._pvBusy)return;window._pvBusy=1;const b=$('pvsave');b.disabled=true;b.textContent='⏳';const P=PV,av=P.k=='av',share=$('pvshare').checked,cap=$('pvcap').value.trim();
try{let blob=P.blob;if(av){const c=document.createElement('canvas');c.width=c.height=800;const g=c.getContext('2d'),w=P.im.naturalWidth,h=P.im.naturalHeight,s=Math.max(800/w,800/h)*P.z,r=800/$('pvst').clientWidth;g.drawImage(P.im,400+P.x*r-w*s/2,400+P.y*r-h*s/2,w*s,h*s);
if(P.fr){g.strokeStyle=FR[P.fr];g.lineWidth=40;g.beginPath();g.arc(400,400,400,0,7);g.stroke()}blob=await new Promise(q=>c.toBlob(q,'image/jpeg',.9))}
const r=await api('/api/upload',{raw:blob,ct:'image/jpeg'});if(!r.url)throw new Error('لم يُرجع الخادم رابط الصورة');
if(av){if(P.tm){DB.j.tmp={prev:AV,until:Date.now()+TMP[P.tm]}}else if(DB.j.tmp)delete DB.j.tmp;AV=r.url}else CV=r.url;clearTimeout(ST);await api('/api/me',{method:'PUT',b:{name:DB.name,bio:DB.bio,j:DB.j,int:DB.int,avatar:AV,cover:CV,work:DB.work,city:DB.city}});
if(share)await api('/api/post',{b:{t:cap||(av?'حدّث صورة ملفه الشخصي':'حدّث صورة الغلاف'),k:'photo',m:r.url,rl:false,g:''}});
$('pvw').remove();await sync(1);go(share?'home':'profile');toast(share?'تم النشر للعامة ✓':'تم تحديث الصورة ✓')}catch(x){b.disabled=false;b.textContent='حفظ';toast('فشل: '+x.message)}window._pvBusy=0};
setInterval(()=>{const t=DB.j&&DB.j.tmp;if(t&&Date.now()>t.until){AV=t.prev||'';delete DB.j.tmp;save();cur=='profile'&&go('profile');toast('انتهت الصورة المؤقتة')}},30000);
window.pk=async(e,k)=>{const fl=e.target.files[0];if(!fl)return;if(fl.size>38e6&&!fl.type.startsWith('image/')){$('pv').textContent='الملف كبير (الحد 38MB)';return}D.up=(D.up||0)+1;$('pv').textContent='⏳ جاري الرفع...';
try{let b=fl,ct=fl.type||'application/octet-stream';if(ct.startsWith('image/')&&ct!='image/gif'){b=await shrink(fl);ct=b.type||'image/jpeg'}const r=await api('/api/upload',{raw:b,ct});if(!r.url)throw new Error('فشل الرفع');
if(k=='au')D.au=r.url;else{D.k=k;D.m=r.url}$('pv').innerHTML=(D.m?(D.k=='video'?'🎬 فيديو':'🖼️ صورة')+' جاهز ✓':'')+(D.au?'<br>🎵 الصوت جاهز':'')}catch(x){$('pv').textContent='فشل الرفع: '+x.message}D.up--};
function tweak(){const a=$('app'),pi=a.querySelector('.pi');if(cur!='profile'||!pi||pi.dataset.x)return;pi.dataset.x=1;
a.querySelectorAll('.cover label.fi').forEach(l=>{const c=/'cv'/.test(l.querySelector('input').getAttribute('onchange'));l.className='pcam';l.style.cssText=c?'left:14px;bottom:52px;border-radius:12px;width:52px;height:52px;background:#fff;color:#000;font-size:24px':'left:calc(50% + 95px);bottom:-112px'});
const hr=a.querySelector('.cover header .row');if(hr&&!hr.dataset.x){hr.dataset.x=1;hr.insertAdjacentHTML('afterbegin',`<button class="btn" onclick="ed()"><svg viewBox="0 0 24 24" style="stroke:#fff"><path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/></svg></button>`)}
const bs=pi.querySelectorAll('.pb');if(bs[0]&&/منشور/.test(bs[0].textContent)){bs[0].innerHTML='📊 لوحة المعلومات';bs[0].onclick=()=>go('dash');bs[1].textContent='＋ إنشاء';bs[1].onclick=()=>cmp('me')}
pi.querySelectorAll('.sec').forEach(s=>{if(/التفاصيل/.test(s.textContent)&&!s.querySelector('button'))s.insertAdjacentHTML('beforeend','<button class="btn" onclick="ed()" style="font-size:24px">✏️</button>')});
pi.insertAdjacentHTML('afterbegin','<button class="pacc" onclick="menu(1)">⌄<i></i></button>')}
new MutationObserver(tweak).observe($('app'),{childList:true});tweak();
if(cur=='profile')go('profile');
})();
