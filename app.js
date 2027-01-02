const $=i=>document.getElementById(i),el=(t,x,f)=>{const e=document.createElement(t);e.textContent=x;if(f)e.onclick=f;return e};
const tabs={daily:'رسالة النهارده',quiz:'المسابقة',pray:'ركن الصلاة',cards:'بطاقات الأعياد',sugg:'اقتراحات'};
const show=k=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==k));[...$('nav').children].forEach(b=>b.classList.toggle('on',b.dataset.k==k))};
for(const k in tabs){const b=el('button',tabs[k],()=>show(k));b.dataset.k=k;$('nav').append(b)}show('daily');$('acc').onclick=()=>show('login');
const F=[['الميلاد المجيد','🌟','كل سنة وأنت طيب، المسيح وُلد'],['الختان','🕊️'],['الغطاس','💧'],['عرس قانا الجليل','🏺'],['دخول المسيح الهيكل','🕯️'],['البشارة','⚜️'],['أحد الشعانين','🌿'],['خميس العهد','🍇'],['القيامة المجيد','🌅','المسيح قام.. بالحقيقة قام'],['أحد توما','✋'],['دخول المسيح أرض مصر','🌴'],['الصعود','☁️'],['العنصرة','🔥'],['الرسل','📜'],['التجلي','✨'],['العذراء مريم','🌹'],['النيروز','🌾'],['الصليب','✝️'],['رأس السنة','🎆']];
for(const s of [$('feast'),$('tf')])F.forEach((f,i)=>s.add(new Option('عيد '+f[0],i)));
const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
let logo='icon.png',custom=[],bg=null,style=-1,ty=null;
let iconLogo=null;
const P=[['#0b3a68','#f6ecd6'],['#7c0f17','#ffe9b0'],['#f6ecd6','#5a1015']];
function wrap(c,t,y,w,h){let l='';for(const word of t.split(/\s+/)){if(l&&c.measureText(l+' '+word).width>w){c.fillText(l,540,y);y+=h;l=word}else l=l?l+' '+word:word}c.fillText(l,540,y);return y+h}
async function draw(){const c=$('cv').getContext('2d'),f=F[$('feast').value],[a,b]=P[style]||P[0];c.direction='rtl';c.textAlign='center';
if(!bg&&style<0){drawIcon(c,+$('feast').value,{to:$('to').value.trim(),from:$('from').value.trim(),note:$('note').value.trim(),size:+($('size')?.value||1),logo:iconLogo});return}
if(bg){c.drawImage(bg.img,0,0,1080,1350)}else{const g=c.createRadialGradient(540,380,50,540,600,1000);g.addColorStop(0,['#1f5591','#a82531','#fffaf0'][style]);g.addColorStop(1,['#061a33','#3d060b','#e9d6ad'][style]);c.fillStyle=g;c.fillRect(0,0,1080,1350);
c.fillStyle=c.strokeStyle=style==2?'#9a7425':'#e2bd6a';for(let i=0;i<90;i++){c.globalAlpha=.15+(i%5)/10;c.beginPath();c.arc(70+i*397%940,70+i*233%1200,1+i%4,0,7);c.fill()}
c.globalAlpha=.35;c.lineWidth=2;for(let i=0;i<36;i++){const t=i*Math.PI/18;c.beginPath();c.moveTo(540+180*Math.cos(t),330+180*Math.sin(t));c.lineTo(540+(i%2?235:275)*Math.cos(t),330+(i%2?235:275)*Math.sin(t));c.stroke()}c.globalAlpha=1;
for(const[m,w]of[[34,6],[54,2]]){c.lineWidth=w;c.beginPath();c.roundRect(m,m,1080-2*m,1350-2*m,[420,420,30,30]);c.stroke()}
c.lineWidth=5;c.beginPath();c.arc(540,330,160,0,7);c.stroke();c.font='170px serif';c.fillText(f[1],540,390)}
let y=ty??(bg?bg.y:600);
const z=+($('size')?.value||1);c.save();if(bg){c.shadowColor='#000';c.shadowBlur=14;c.shadowOffsetY=3}
c.fillStyle=bg?'#fff':b;c.font=`700 ${82*z}px Amiri`;y=wrap(c,'عيد '+f[0]+' سعيد',y,940,100*z);
c.font=`700 ${48*z}px Cairo`;if($('to').value)y=wrap(c,'إلى: '+$('to').value,y+10,920,72*z);
y=wrap(c,$('note').value||f[2]||'كل سنة وأنت طيب',y+10,920,72*z);
if($('from').value)wrap(c,'من: '+$('from').value,y+20,920,72*z);
c.restore();c.direction='rtl';c.textAlign='center';c.fillStyle=bg?'#fff':b;
try{const l=await load(logo);c.drawImage(l,70,1150,130,130)}catch{}
c.font='36px Cairo';c.fillText('Jesus Love',540,1260)}
// يختار أهدى منطقة في الصورة (أقل تفاصيل) لوضع الكلام
function calm(img){const v=document.createElement('canvas');v.width=108;v.height=135;const c=v.getContext('2d');c.drawImage(img,0,0,108,135);const d=c.getImageData(0,0,108,135).data,row=[];for(let y=0;y<135;y++){let s=0;for(let x=8;x<100;x++){const i=(y*108+x)*4;s+=Math.abs(d[i]+d[i+1]+d[i+2]-d[i+4]-d[i+5]-d[i+6])}row.push(s)}let best=20,min=1e12;for(let y=10;y<=55;y++){const s=row.slice(y,y+60).reduce((p,q)=>p+q);if(s<min){min=s;best=y}}return best*10+90}
function designs(){const d=$('designs');d.textContent='';bg=null;ty=null;d.append(el('button','أيقونة',()=>{style=-1;bg=null;ty=null;draw()}));P.forEach((_,i)=>d.append(el('button','تصميم '+(i+1),()=>{style=i;bg=null;ty=null;draw()})));
custom.filter(t=>t.feast==$('feast').value).forEach((t,i)=>d.append(el('button','كارت '+(i+1),async()=>{const img=await load(t.img);bg={img,y:calm(img)};ty=null;draw()})));draw()}
$('feast').onchange=designs;['to','from','note'].forEach(i=>$(i).oninput=draw);
$('cv').onpointermove=e=>{if(e.buttons){const r=$('cv').getBoundingClientRect();ty=Math.max(100,Math.min(800,(e.clientY-r.top)/r.height*1350));draw()}};
function share(cv){cv.toBlob(async b=>{const file=new File([b],'jesus-love.png',{type:'image/png'});if(navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file]})}catch{}else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=file.name;a.click()}})}
$('shareCard').onclick=()=>share($('cv'));
let daily=null;
$('shareMsg').onclick=async()=>{if(!daily)return;const v=document.createElement('canvas');v.width=1080;let c=v.getContext('2d');const rows=[];
for(const[t,font,h]of[[daily.v,'700 60px Amiri',96],[daily.m,'42px Cairo',68],[daily.q,'700 42px Cairo',68]]){if(!t?.trim())continue;if(rows.length)rows.push(['',font,30]);c.font=font;
for(const para of t.trim().split('\n')){let l='';for(const w of para.split(/\s+/)){if(l&&c.measureText(l+' '+w).width>920){rows.push([l,font,h]);l=w}else l=l?l+' '+w:w}rows.push([l,font,h])}}
v.height=rows.reduce((s,r)=>s+r[2],0)+260;c=v.getContext('2d');c.fillStyle=P[0][0];c.fillRect(0,0,1080,v.height);c.fillStyle=P[0][1];c.direction='rtl';c.textAlign='center';
let y=50;for(const[t,font,h]of rows){y+=h;c.font=font;c.fillText(t,540,y)}
try{c.drawImage(await load(logo),70,v.height-170,130,130)}catch{}c.font='36px Cairo';c.fillText('Jesus Love',540,v.height-80);share(v)};
load(logo).then(i=>{iconLogo=i;draw()}).catch(()=>{});
designs();document.fonts.load('700 82px Amiri','عيد').then(draw);document.fonts.load('48px Cairo','عيد').then(draw);if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
const shrink=async(file,w,h)=>{const i=await load(URL.createObjectURL(file)),v=document.createElement('canvas');v.width=w;v.height=h;v.getContext('2d').drawImage(i,0,0,w,h);return v.toDataURL('image/jpeg',.8)};
if(window.firebaseConfig?.apiKey){firebase.initializeApp(firebaseConfig);const au=firebase.auth(),db=firebase.firestore(),inc=firebase.firestore.FieldValue.increment(1);
let me=null,isAdmin=false,off=[];
au.onAuthStateChanged(u=>{if(!u)return au.signInAnonymously();off.forEach(f=>f());off=[];me=u;isAdmin=false;$('adm').hidden=true;$('acc').textContent=u.isAnonymous?'تسجيل الدخول':'خروج';
if(u.isAnonymous)return;show('daily');db.doc('users/'+u.uid).set({email:u.email});
off.push(db.doc('admins/'+u.uid).onSnapshot(d=>{isAdmin=d.exists;$('adm').hidden=!isAdmin;$('adm').textContent='الإدارة';if(!isAdmin)return show('daily');
off.push(db.collection('suggestions').orderBy('at','desc').onSnapshot(s=>{const b=$('suggs');b.textContent=s.empty?'لسه مفيش اقتراحات':'';s.forEach(d=>{const x=d.data(),p=el('p',x.text);p.style.whiteSpace='pre-wrap';b.append(p,el('small',(x.name||'من غير اسم')+' · '+new Date(x.at).toLocaleDateString('ar-EG')+' '),el('button','حذف',()=>{if(confirm('تمسح الاقتراح؟'))d.ref.delete()}))})},e=>{$('suggs').textContent='الاقتراحات مش ظاهرة: '+e.message}),
db.collection('prayers').where('ok','==',false).onSnapshot(s=>{$('pending').textContent='';s.forEach(d=>$('pending').append(el('p',d.data().text),el('button','موافقة',()=>d.ref.update({ok:true})),el('button','حذف',()=>d.ref.delete())))}),
db.collection('users').onSnapshot(async s=>{const a=(await db.collection('admins').get()).docs.map(d=>d.id);$('users').textContent='';s.forEach(x=>{if(x.id==u.uid)return;const on=a.includes(x.id),r=db.doc('admins/'+x.id);const p=el('p',x.data().email+' ');p.append(el('button',on?'رجّعه مستخدم عادي':'خليه أدمن',async e=>{await(on?r.delete():r.set({}));e.target.textContent='تم'}));$('users').append(p)})}))}))});
$('adm').onclick=()=>{const inside=$('admin').classList.contains('on');show(inside?'daily':'admin');$('adm').textContent=inside?'الإدارة':'وضع المستخدم'};
$('acc').onclick=()=>me&&!me.isAnonymous?au.signOut():show('login');
const fail=()=>alert('راجع الإيميل وكلمة السر (6 حروف على الأقل)');
$('in').onclick=()=>au.signInWithEmailAndPassword($('em').value,$('pw').value).catch(fail);
$('up').onclick=()=>au.createUserWithEmailAndPassword($('em').value,$('pw').value).catch(fail);
db.doc('settings/app').onSnapshot(d=>{const x=d.data()||{},box=$('links');box.textContent='';for(const[k,i,t]of[['wa','lwa','قناة الواتساب'],['fb','lfb','صفحة الفيسبوك']]){$(i).value=x[k]||'';if(/^https:\/\//.test(x[k])){const a=el('a',t);a.href=x[k];a.target='_blank';a.rel='noopener';box.append(a)}}
if(d.data()?.logo){logo=$('logo').src=d.data().logo;load(logo).then(i=>{iconLogo=i;draw()})}});
db.doc('daily/now').onSnapshot(d=>{daily=d.data();if(!daily)return;const m=$('msg');m.textContent='';[daily.v,daily.m,daily.q].filter(t=>t?.trim()).forEach(t=>m.append(el('p',t)));if(/^https:\/\//.test(daily.h)){const a=el('a','🎵 اسمع اللحن');a.href=daily.h;a.target='_blank';m.append(a)}});
db.doc('quiz/now').onSnapshot(d=>{const q=d.data(),b=$('qbox');if(!q)return;b.textContent=q.q;const done='quiz'+q.id;q.o.map((t,i)=>[t,i]).sort(()=>Math.random()-.5).forEach(([t,i])=>b.append(document.createElement('br'),el('button',t,async()=>{if(localStorage[done])return alert('جاوبت قبل كده');const n=$('pname').value.trim();if(!n)return alert('اكتب اسمك الأول');localStorage[done]=1;if(i==0)await db.doc('scores/'+au.currentUser.uid).set({n,p:inc},{merge:true});alert(i==0?'صح 🎉':'الإجابة: '+q.o[0])})))});
db.collection('scores').orderBy('p','desc').limit(10).onSnapshot(s=>{$('board').textContent='الترتيب';s.forEach(d=>$('board').append(el('div',d.data().n+' — '+d.data().p)))});
db.collection('prayers').where('ok','==',true).onSnapshot(s=>{$('plist').textContent='';s.forEach(d=>{const x=el('div',d.data().text);x.className='b';const k='p'+d.id;x.append(document.createElement('br'),el('button','صليتلك 🙏 '+d.data().c,()=>{if(!localStorage[k]){localStorage[k]=1;d.ref.update({c:inc})}}));$('plist').append(x)})});
$('psend').onclick=async()=>{const t=$('ptext').value.trim();if(t){await db.collection('prayers').add({text:t,ok:false,c:0});$('ptext').value='';alert('هتظهر بعد المراجعة')}};
$('ssend').onclick=async()=>{const t=$('stext').value.trim();if(!t)return alert('اكتب الاقتراح الأول');$('ssend').disabled=true;
try{await db.collection('suggestions').add({text:t,name:$('sname').value.trim(),at:Date.now()});$('stext').value='';alert('وصل للإدارة، شكرًا ليك 🙏')}catch{alert('الاقتراح ما اتبعتش، جرّب تاني بعدين')}$('ssend').disabled=false};
db.collection('templates').onSnapshot(s=>{custom=s.docs.map(d=>d.data());designs()});
const save=p=>p.then(()=>alert('تم')).catch(e=>alert(e.message));
$('saveL').onclick=()=>{const wa=$('lwa').value.trim(),fb=$('lfb').value.trim();if([wa,fb].some(l=>l&&!/^https:\/\//.test(l)))return alert('اللينك لازم يبدأ بـ https://');save(db.doc('settings/app').set({wa,fb},{merge:true}))};
$('saveD').onclick=()=>save(db.doc('daily/now').set({v:$('av').value,m:$('am').value,q:$('aq').value,h:$('ah').value}));
$('saveQ').onclick=()=>save(db.doc('quiz/now').set({id:Date.now(),q:$('qq').value,o:['o0','o1','o2'].map(i=>$(i).value)}));
$('lf').onchange=async e=>{const i=await load(URL.createObjectURL(e.target.files[0])),v=document.createElement('canvas');v.width=v.height=400;const k=400/Math.max(i.width,i.height),w=i.width*k,h=i.height*k;v.getContext('2d').drawImage(i,(400-w)/2,(400-h)/2,w,h);save(db.doc('settings/app').set({logo:v.toDataURL('image/png')},{merge:true}))};
$('tfile').onchange=async e=>save(db.collection('templates').add({feast:$('tf').value,img:await shrink(e.target.files[0],1080,1350)}))}
// تثبيت التطبيق
if(!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone){let ask=null;const b=el('button','تثبيت التطبيق',async()=>{if(!ask)return alert('من قائمة المتصفح اختار: إضافة إلى الشاشة الرئيسية');ask.prompt();const r=await ask.userChoice;ask=null;if(r.outcome=='accepted'){alert('تم التثبيت');b.remove()}});$('acc').before(b);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>b.remove())}
// تكبير وتصغير كلام البطاقة
const sz=document.createElement('input');sz.type='range';sz.id='size';sz.min=.5;sz.max=1.8;sz.step=.05;sz.value=1;sz.oninput=draw;$('cv').after(el('div','حجم الكلام'),sz);
