// alzmat v6: reactions + demo content (photos, reels, groups, comments)
const RX=[['like','👍','أعجبني','#0866ff'],['love','❤️','أحببته','#f33e58'],['care','🥰','أدعمك','#f7b125'],['haha','😆','أضحكني','#f7b125'],['wow','😮','واو','#f7b125'],['sad','😢','أحزنني','#f7b125'],['angry','😡','أغضبني','#e9710f']],RXM=Object.fromEntries(RX.map(x=>[x[0],x]));
(function(){
const NM2=["سارة محمود","حسن كريم","نور الهدى","علي حسين","مريم خالد","أحمد علي"],TX=["ما شاء الله، رائع 👏","بالتوفيق دائماً","شكراً على المشاركة","صورة جميلة جداً 😍","أتفق معك تماماً","الله يعطيك العافية"];
const cmts=k=>[0,1,2].map(i=>({n:NM2[(k+i)%6],t:TX[(k*2+i)%6],r:i==0?'love':i==1?'like':null}));
const split=l=>{const a=Math.round(l*.6),b=Math.round(l*.2),c=Math.round(l*.1);return{like:a,love:b,haha:c,wow:l-a-b-c}};
DEF.forEach((d,i)=>{if(!d.rx){d.rx=split(d.l);if(i<6&&!d.c.length)d.c=cmts(i)}});
GR.push(["g4","مجموعة السفر والسياحة","مجموعة",2300],["g5","طلاب الجامعات","مجموعة",760]);
const add=[[101,'نادي الرياضة',1,'لقطات من تدريب اليوم 💪 #رياضة','photo','p2','p3',420],[102,'المبرمجين العرب',0,'صورة من ورشة العمل الأخيرة #تقنية','photo','p3','g1',310],[103,'سوق العقارات',0,'مشروع سكني جديد #عقارات','photo','p5','g2',150],[104,'وصفات وطبخ',0,'أطباق اليوم #طبخ','photo','p4','g3',640],[105,'مجموعة السفر والسياحة',0,'أجمل الوجهات هذا الصيف 🌴','photo','p6','g4',880],[106,'طلاب الجامعات',0,'جدول الامتحانات الجديد','photo','p1','g5',95],
[201,'ريلز المبدعين',1,'ريلز تجريبي ١ 🎬 #ريلز','video','r1','',3200],[202,'نادي الرياضة',1,'ريلز تجريبي ٢ ⚽ #رياضة','video','r2','p3',1800],[203,'وصفات وطبخ',0,'ريلز تجريبي ٣ 🍲 #طبخ','video','r3','g3',950]];
add.forEach((a,i)=>{const e={id:a[0],n:a[1],v:a[2],t:a[3],k:a[4],m:'/demo/'+a[5]+(a[4]=='video'?'.mp4':'.svg'),l:a[7],lk:0,c:cmts(i),ts:(i+1)+' س',g:a[6],rx:split(a[7])};if(a[4]=='video')e.rl=1;DEF.push(e)});
DB.posts=[...DB.posts.filter(p=>p.sv),...DEF.map(x=>({...x}))];
const tot=p=>Object.values(p.rx||{}).reduce((a,b)=>a+b,0),top=p=>Object.entries(p.rx||{}).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(e=>RXM[e[0]]);
window.react=function(id,r){const p=DB.posts.find(x=>x.id==id);if(!p)return;p.rx=p.rx||{};const old=p.mr;if(old){p.rx[old]=Math.max(0,(p.rx[old]||0)-1)}
if(old===r)p.mr=null;else{p.mr=r;p.rx[r]=(p.rx[r]||0)+1}p.lk=p.mr?1:0;const d=DEF.find(x=>x.id==id);if(d){d.mr=p.mr;d.rx=p.rx;d.lk=p.lk}
bump(p,p.mr?3:-3);if(p.sv)api('/api/like',{b:{id:p.id,r}}).catch(()=>{});dec();closeRx()};
window.closeRx=()=>{const e=document.getElementById('rxp');e&&e.remove()};
window.openRx=(id,b)=>{closeRx();const p=DB.posts.find(x=>x.id==id),r=b.getBoundingClientRect(),d=document.createElement('div');d.id='rxp';
d.style.cssText=`position:fixed;z-index:50;top:${Math.max(8,r.top-70)}px;inset-inline-start:8px;background:var(--bg);border-radius:40px;box-shadow:0 2px 14px #0005;padding:6px 8px;display:flex;gap:2px;direction:ltr;animation:rxin .15s`;
d.innerHTML=[...RX].reverse().map(x=>`<button data-r="${x[0]}" title="${x[2]}" style="border:0;background:none;font-size:34px;padding:4px 5px;cursor:pointer;transition:transform .12s;${p.mr==x[0]?'transform:scale(1.25)':''}" onpointerenter="this.style.transform='scale(1.4) translateY(-6px)'" onpointerleave="this.style.transform=''">${x[1]}</button>`).join('');
d.onclick=e=>{const t=e.target.closest('[data-r]');t&&react(id,t.dataset.r)};document.body.appendChild(d)};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#rxp,[data-rxb]'))closeRx()});
const st=document.createElement('style');st.textContent='@keyframes rxin{from{opacity:0;transform:translateY(10px) scale(.8)}}.rxs{display:flex;align-items:center;gap:6px;padding:6px 14px 0;color:var(--sub);font-size:15px}.rxs i{font-style:normal;margin-inline-end:-6px;background:var(--bg);border-radius:50%;font-size:17px}';document.head.appendChild(st);
function dec(){document.querySelectorAll('[data-pid] button.act[onclick^="lk("]').forEach(b=>{const a=b.closest('[data-pid]'),p=DB.posts.find(x=>x.id==a.dataset.pid);if(!p||b.dataset.rxb&&b._p===p)return;
b.dataset.rxb=1;b._p=p;b.onclick=null;let t,lp=0;const start=()=>{lp=0;t=setTimeout(()=>{lp=1;openRx(p.id,b)},420)};
b.onpointerdown=start;b.onpointerup=b.onpointerleave=()=>clearTimeout(t);b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(lp){lp=0;return}react(p.id,p.mr||'like')}});
document.querySelectorAll('[data-pid]').forEach(a=>{const p=DB.posts.find(x=>x.id==a.dataset.pid);if(!p)return;const b=a.querySelector('button.act[data-rxb]');if(!b)return;
const m=p.mr&&RXM[p.mr],n=tot(p)||(p.l+p.lk);b.querySelector('span').textContent=f(n);const sv=b.querySelector('svg');
if(m){b.classList.add('on');b.style.color=m[3];b.style.setProperty('--x',1);if(sv)sv.outerHTML=`<span class="rxe" style="font-size:22px">${m[1]}</span>`}else{b.classList.remove('on');b.style.color='';const e=b.querySelector('.rxe');if(e)e.outerHTML=s('like')}
let sm=a.querySelector('.rxs');if(!a.closest('.rls')&&!a.classList.contains('rs')){if(!sm){sm=document.createElement('div');sm.className='rxs';const s0=a.querySelector('.stats');s0&&a.insertBefore(sm,s0)}
if(sm)sm.innerHTML=tot(p)?top(p).map(x=>`<i>${x[1]}</i>`).join('')+`<span style="margin-inline-start:10px">${f(tot(p))}${p.mr?' · أنت وآخرون':''}</span>`:''}})}
const _go=go;go=function(t){_go(t);dec()};window.dec=dec;
const _cms=cms;cms=function(id){const p=DB.posts.find(x=>x.id==id);if(p.sv)return _cms(id);
const row=(c,i)=>`<div class="it" style="padding:8px 0">${c.me?ME(40):A(i,40)}<div class="b"><div style="background:var(--chip);border-radius:16px;padding:8px 12px"><b>${esc(c.n)}</b><div>${c.t}</div></div><div class="mt" style="padding:4px 10px;display:flex;gap:14px"><span>${i+1} س</span><span style="cursor:pointer;color:${c.r?'#0866ff':'inherit'};font-weight:${c.r?700:400}" onclick="dcl(${id},${i})">${c.r?RXM[c.r][1]+' ':''}أعجبني</span><span>رد</span></div></div></div>`;
window.dcr=()=>$('cl').innerHTML=p.c.map((c,i)=>typeof c=='string'?row({n:DB.name,t:c,me:1},i):row(c,i)).join('')||'<div class="mt">لا توجد تعليقات بعد.</div>';
window.dcl=(pid,i)=>{const c=p.c[i];if(typeof c=='object'){c.r=c.r?null:'like';dcr()}};
window.dsc=()=>{const v=esc($('ci').value.trim());if(!v)return;p.c.push({n:DB.name,t:v,me:1});bump(p,4);$('ci').value='';dcr();document.querySelectorAll(`[data-cc="${id}"]`).forEach(e=>e.textContent=f(p.c.length))};
sh(`<h3 style="margin:0 0 10px">التعليقات</h3><div id="cl"></div><div class="row" style="margin-top:12px"><input id="ci" type="text" placeholder="اكتب تعليقاً..." onkeydown="if(event.key=='Enter')dsc()"><button class="pb p" style="flex:none;padding:12px 18px" onclick="dsc()">إرسال</button></div>`);dcr()};
go(cur);
})();
