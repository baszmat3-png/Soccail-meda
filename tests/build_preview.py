import base64,re,os
P='public/';rd=lambda f:open(P+f,encoding='utf8').read()
b64=lambda f,m:'data:%s;base64,%s'%(m,base64.b64encode(open(P+'demo/'+f,'rb').read()).decode())
mock='''<script>(function(){localStorage.setItem('alzt','demo');const U=[{id:2,name:'سارة محمود'},{id:3,name:'حسن كريم'},{id:4,name:'نور الهدى'},{id:5,name:'علي حسين'}];
const ME={id:1,name:'أنت',bio:'',j:{},int:{},avatar:'',cover:'',work:'',city:'',followers:12,following:34};const SP=[{id:1e12+1,n:'علي جاسم',t:'منشور حقيقي من الخادم (تجريبي)',k:'text',m:null,au:null,rl:false,g:'',l:7,lk:0,rx:{like:5,love:2},mr:null,mine:false,uid:3,av:null,fol:false,c:[{n:'سارة محمود',t:'تعليق من الخادم'}],at:new Date().toISOString()}];
const ago=m=>new Date(Date.now()-m*6e4).toISOString();
const R={'/api/sync':()=>({me:ME,posts:SP}),
'/api/friends':()=>({req:U.slice(0,2).map(u=>({...u,mut:3,online:1})),sug:U.slice(2).map(u=>({...u,mut:1})),fr:U.map(u=>({...u,mut:2,online:1})),sent:[],online:4}),
'/api/notifs':()=>({n:[{k:'fr',uid:2,name:'سارة محمود',at:ago(5)},{k:'like',pid:1,t:'منشور',n:3,name:'حسن كريم',at:ago(30)},{k:'cm',pid:1,t:'منشور',n:2,name:'نور الهدى',at:ago(90)}]}),
'/api/chats':()=>({users:U.map(u=>({...u,username:'u'+u.id,last:'مرحباً',mine:false,lt:ago(10),u:0}))}),'/api/msgs':()=>({msgs:[{id:1,t:'مرحباً',at:ago(10),mine:false}]}),
'/api/events':()=>({ev:[{id:1,title:'لقاء المبرمجين',place:'بغداد',at:new Date(Date.now()+864e5).toISOString(),descr:'',host:'سارة',n:5,mine:false}]}),
'/api/stats':()=>{const z={views:120,inter:40,fol:5};return{cur:z,prev:{views:90,inter:30,fol:2},wk:{posts:3,reels:1,comments:4},posts:[]}},
'/api/config':()=>({gid:window.__gid||''}),'/api/google':()=>({token:'t',name:'سارة',u:'sara',isnew:true}),'/api/comments':()=>({c:[]}),'/api/myx':()=>({birth:'1995-01-01',links:''}),'/api/user':()=>({u:{...U[0],followers:5,following:6,ifollow:false}})};
const MYP={name:'أنت',bio:'',avatar:'',cover:'',work:'',city:''};R['/api/sync']=()=>({me:{id:1,j:{},int:{},followers:12,following:34,...MYP},posts:SP});const _f=window.fetch;window.fetch=async(u,o)=>{const k=String(u).split('?')[0];if(k=='/api/upload'){const url=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(o.body)});return new Response(JSON.stringify({url}),{status:200,headers:{'Content-Type':'application/json'}})}
if(k=='/api/me'&&o&&o.method=='PUT'){const b=JSON.parse(o.body);['name','bio','avatar','cover','work','city'].forEach(x=>{if(b[x]!=null&&b[x]!=='')MYP[x]=b[x]})}
if(k=='/api/post'){const b=JSON.parse(o.body);if(!SP.some(x=>x.mine&&x.t==b.t&&Date.now()-x.id<30000))SP.unshift({id:Date.now(),n:MYP.name,t:b.t,k:b.k,m:b.m,au:null,rl:false,g:'',l:0,lk:0,rx:{},mr:null,mine:true,uid:1,av:MYP.avatar||null,fol:false,c:[],at:new Date().toISOString()})}
if(k=='/api/like'){const b=JSON.parse(o.body),p=SP[0],r=b.r||'like';if(p.mr){p.rx[p.mr]--}if(p.mr===r)p.mr=null;else{p.mr=r;p.rx[r]=(p.rx[r]||0)+1}p.lk=p.mr?1:0;p.l=Object.values(p.rx).reduce((a,c)=>a+c,0)-p.lk}
if(k=='/api/upload'){const d=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(o.body)});return new Response(JSON.stringify({url:d}),{status:200,headers:{'Content-Type':'application/json'}})}
if(k=='/api/me'&&o.method=='PUT'){const b=JSON.parse(o.body);if(b.avatar)ME.avatar=b.avatar;if(b.cover)ME.cover=b.cover}
if(k.startsWith('/api/')){const d=R[k]?R[k]():{ok:1};return new Response(JSON.stringify(d),{status:200,headers:{'Content-Type':'application/json'}})}return _f(u,o)}})()</script>'''
h=rd('index.html').replace('<script src="/extra.js"></script><script src="/demo.js"></script>','')
h=h.replace('<script>\nconst $=',mock+'<script>\nconst $=',1)
js=rd('extra.js')+'\n'+rd('demo.js')+'\n'+rd('polish.js')+'\n'+rd('profile.js')+'\n'+rd('google.js')+'\n'+rd('chat.js')+'\n'+rd('sound.js')+'\n'+rd('design.js')
for f in os.listdir(P+'demo'):
    js=js.replace('/demo/'+f.split('.')[0]+('.mp4' if f.endswith('mp4') else '.svg'),'') if False else js
h=h.replace('</body>','<script>'+js+'</script></body>').replace("navigator.serviceWorker.register('/sw.js')","Promise.reject()")
# inline media: demo.js builds '/demo/'+name+ext
tbl={f:b64(f,'video/mp4' if f.endswith('mp4') else 'image/svg+xml') for f in os.listdir(P+'demo')}
h=h.replace("m:'/demo/'+a[5]+(a[4]=='video'?'.mp4':'.svg')","m:MEDIA[a[5]+(a[4]=='video'?'.mp4':'.svg')]")
h=h.replace('<script>'+js[:40],'<script>const MEDIA='+__import__('json').dumps(tbl)+';\n'+js[:40],1) if False else h.replace('</body>','</body>')
h=h.replace('<script>(function(){localStorage','<script>window.MEDIA='+__import__('json').dumps(tbl)+';</script><script>(function(){localStorage',1)
os.makedirs('dist',exist_ok=True);open('dist/preview.html','w',encoding='utf8').write(h);print(len(h)//1024,'KB')
