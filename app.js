const $=i=>document.getElementById(i),el=(t,x,f)=>{const e=document.createElement(t);e.textContent=x;if(f)e.onclick=f;return e};
const tabs={daily:'رسالة النهارده',quiz:'المسابقة',pray:'ركن الصلاة',cards:'بطاقات الأعياد',admin:'الأدمن'};
const show=k=>document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==k));
for(const k in tabs)$('nav').append(el('button',tabs[k],()=>show(k)));show('cards');
const F=[['الميلاد المجيد','🌟','كل سنة وأنت طيب، المسيح وُلد'],['الختان','🕊️'],['الغطاس','💧'],['عرس قانا الجليل','🏺'],['دخول المسيح الهيكل','🕯️'],['البشارة','⚜️'],['أحد الشعانين','🌿'],['خميس العهد','🍇'],['القيامة المجيد','🌅','المسيح قام.. بالحقيقة قام'],['أحد توما','✋'],['دخول المسيح أرض مصر','🌴'],['الصعود','☁️'],['العنصرة','🔥'],['الرسل','📜'],['التجلي','✨'],['العذراء مريم','🌹'],['النيروز','🌾'],['الصليب','✝️'],['رأس السنة','🎆']];
for(const s of [$('feast'),$('tf')])F.forEach((f,i)=>s.add(new Option('عيد '+f[0],i)));
const load=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=src});
let logo='icon.png',custom=[],bg=null,style=0,ty=null;
const P=[['#0b3a68','#f6ecd6'],['#7c0f17','#ffe9b0'],['#f6ecd6','#5a1015']];
function wrap(c,t,y,w,h){let l='';for(const word of t.split(/\s+/)){if(l&&c.measureText(l+' '+word).width>w){c.fillText(l,540,y);y+=h;l=word}else l=l?l+' '+word:word}c.fillText(l,540,y);return y+h}
async function draw(){const c=$('cv').getContext('2d'),f=F[$('feast').value],[a,b]=P[style];c.direction='rtl';c.textAlign='center';
if(bg){c.drawImage(bg.img,0,0,1080,1350)}else{c.fillStyle=a;c.fillRect(0,0,1080,1350);c.strokeStyle='#d6a94a';c.lineWidth=8;if(style==1){c.beginPath();c.arc(540,330,230,0,7);c.stroke()}c.strokeRect(40,40,1000,1270);if(style==2)c.strokeRect(70,70,940,1210);c.font='240px serif';c.fillText(f[1],540,410)}
let y=ty??(bg?bg.y:600);
if(bg){c.fillStyle='rgba(0,0,0,.5)';c.fillRect(70,y-90,940,600)}
c.fillStyle=bg?'#fff':b;c.font='bold 68px system-ui';y=wrap(c,'عيد '+f[0]+' سعيد',y,900,90);
c.font='48px system-ui';if($('to').value)y=wrap(c,'إلى: '+$('to').value,y+10,880,66);
y=wrap(c,$('note').value||f[2]||'كل سنة وأنت طيب',y+10,880,66);
if($('from').value)wrap(c,'من: '+$('from').value,y+20,880,66);
try{const l=await load(logo);c.drawImage(l,70,1150,130,130)}catch{}
c.font='36px system-ui';c.fillText('Jesus Love',540,1260)}
// يختار أهدى منطقة في الصورة (أقل تفاصيل) لوضع الكلام
function calm(img){const v=document.createElement('canvas');v.width=108;v.height=135;const c=v.getContext('2d');c.drawImage(img,0,0,108,135);const d=c.getImageData(0,0,108,135).data,row=[];for(let y=0;y<135;y++){let s=0;for(let x=8;x<100;x++){const i=(y*108+x)*4;s+=Math.abs(d[i]+d[i+1]+d[i+2]-d[i+4]-d[i+5]-d[i+6])}row.push(s)}let best=20,min=1e12;for(let y=10;y<=55;y++){const s=row.slice(y,y+60).reduce((p,q)=>p+q);if(s<min){min=s;best=y}}return best*10+90}
function designs(){const d=$('designs');d.textContent='';bg=null;ty=null;P.forEach((_,i)=>d.append(el('button','تصميم '+(i+1),()=>{style=i;bg=null;ty=null;draw()})));
custom.filter(t=>t.feast==$('feast').value).forEach((t,i)=>d.append(el('button','كارت '+(i+1),async()=>{const img=await load(t.img);bg={img,y:calm(img)};ty=null;draw()})));draw()}
$('feast').onchange=designs;['to','from','note'].forEach(i=>$(i).oninput=draw);
$('cv').onpointermove=e=>{if(e.buttons){const r=$('cv').getBoundingClientRect();ty=Math.max(100,Math.min(800,(e.clientY-r.top)/r.height*1350));draw()}};
function share(cv){cv.toBlob(async b=>{const file=new File([b],'jesus-love.png',{type:'image/png'});if(navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file]})}catch{}else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=file.name;a.click()}})}
$('shareCard').onclick=()=>share($('cv'));
let daily=null;
$('shareMsg').onclick=async()=>{if(!daily)return;const v=document.createElement('canvas');v.width=1080;v.height=1350;const c=v.getContext('2d');c.fillStyle=P[0][0];c.fillRect(0,0,1080,1350);c.fillStyle=P[0][1];c.direction='rtl';c.textAlign='center';c.font='bold 52px system-ui';let y=wrap(c,daily.v,170,920,76);c.font='40px system-ui';y=wrap(c,daily.m,y+30,920,60);wrap(c,daily.q,y+30,920,60);try{c.drawImage(await load(logo),70,1150,130,130)}catch{}c.fillText('Jesus Love',540,1260);share(v)};
designs();if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
const shrink=async(file,w,h)=>{const i=await load(URL.createObjectURL(file)),v=document.createElement('canvas');v.width=w;v.height=h;v.getContext('2d').drawImage(i,0,0,w,h);return v.toDataURL('image/jpeg',.8)};
if(window.firebaseConfig?.apiKey){firebase.initializeApp(firebaseConfig);const au=firebase.auth(),db=firebase.firestore(),inc=firebase.firestore.FieldValue.increment(1);
au.onAuthStateChanged(u=>{if(!u)return au.signInAnonymously();const admin=!u.isAnonymous;$('panel').hidden=!admin;$('login').hidden=admin;if(admin)db.collection('prayers').where('ok','==',false).onSnapshot(s=>{$('pending').textContent='';s.forEach(d=>$('pending').append(el('p',d.data().text),el('button','موافقة',()=>d.ref.update({ok:true})),el('button','حذف',()=>d.ref.delete())))})});
$('in').onclick=()=>au.signInWithEmailAndPassword($('em').value,$('pw').value).catch(e=>alert(e.message));
db.doc('settings/app').onSnapshot(d=>{if(d.data()?.logo){logo=$('logo').src=d.data().logo;draw()}});
db.doc('daily/now').onSnapshot(d=>{daily=d.data();if(!daily)return;const m=$('msg');m.textContent='';[daily.v,daily.m,daily.q].forEach(t=>m.append(el('p',t)));if(/^https:\/\//.test(daily.h)){const a=el('a','🎵 اسمع اللحن');a.href=daily.h;a.target='_blank';m.append(a)}});
db.doc('quiz/now').onSnapshot(d=>{const q=d.data(),b=$('qbox');if(!q)return;b.textContent=q.q;const done='quiz'+q.id;q.o.map((t,i)=>[t,i]).sort(()=>Math.random()-.5).forEach(([t,i])=>b.append(document.createElement('br'),el('button',t,async()=>{if(localStorage[done])return alert('جاوبت قبل كده');const n=$('pname').value.trim();if(!n)return alert('اكتب اسمك الأول');localStorage[done]=1;if(i==0)await db.doc('scores/'+au.currentUser.uid).set({n,p:inc},{merge:true});alert(i==0?'صح 🎉':'الإجابة: '+q.o[0])})))});
db.collection('scores').orderBy('p','desc').limit(10).onSnapshot(s=>{$('board').textContent='الترتيب';s.forEach(d=>$('board').append(el('div',d.data().n+' — '+d.data().p)))});
db.collection('prayers').where('ok','==',true).onSnapshot(s=>{$('plist').textContent='';s.forEach(d=>{const x=el('div',d.data().text);x.className='b';const k='p'+d.id;x.append(document.createElement('br'),el('button','صليتلك 🙏 '+d.data().c,()=>{if(!localStorage[k]){localStorage[k]=1;d.ref.update({c:inc})}}));$('plist').append(x)})});
$('psend').onclick=async()=>{const t=$('ptext').value.trim();if(t){await db.collection('prayers').add({text:t,ok:false,c:0});$('ptext').value='';alert('هتظهر بعد المراجعة')}};
db.collection('templates').onSnapshot(s=>{custom=s.docs.map(d=>d.data());designs()});
const save=p=>p.then(()=>alert('تم')).catch(e=>alert(e.message));
$('saveD').onclick=()=>save(db.doc('daily/now').set({v:$('av').value,m:$('am').value,q:$('aq').value,h:$('ah').value}));
$('saveQ').onclick=()=>save(db.doc('quiz/now').set({id:Date.now(),q:$('qq').value,o:['o0','o1','o2'].map(i=>$(i).value)}));
$('lf').onchange=async e=>save(db.doc('settings/app').set({logo:await shrink(e.target.files[0],400,400)}));
$('tfile').onchange=async e=>save(db.collection('templates').add({feast:$('tf').value,img:await shrink(e.target.files[0],1080,1350)}))}
