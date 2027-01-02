// تصميم "أيقونة" لبطاقات الأعياد: رسومات أصلية بالكانفاس
(()=>{
const GOLD='#e9b949',DARK='#3a1a0c',RED='#9d1c1c',BLUE='#17457c',GREEN='#1d6b47',PURPLE='#5b2a6e',WHITE='#fdf8ea',SKIN='#e8b98a',BROWN='#7a4a24';
let c;
const path=(d,fill,line=DARK,w=4)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}};
const dot=(x,y,r,fill,line,w=4)=>{c.beginPath();c.arc(x,y,r,0,7);if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke()}};
const oval=(x,y,a,b,fill,rot=0,line=DARK)=>{c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fillStyle=fill;c.fill();if(line){c.strokeStyle=line;c.lineWidth=3;c.stroke()}};
const at=(x,y,s,fn)=>{c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()};
const halo=(x,y,r)=>{dot(x,y,r,'#ffd75e',RED,6);dot(x,y,r-10,null,'#fff3c0',3)};
function face(beard,hair,veil){
 if(veil)path('M-62 -8 C-66 -96 66 -96 62 -8 L72 76 L-72 76 Z',veil);else path('M-46 0 C-58 -78 58 -78 46 0 L48 40 L-48 40 Z',hair);
 oval(0,0,35,45,SKIN);
 if(beard)path('M-33 12 C-30 74 30 74 33 12 C18 36 -18 36 -33 12 Z',hair,null);
 for(const k of[-15,15]){oval(k,-6,10,6,'#fff');dot(k,-6,4.5,DARK);path(`M${k-12} -18 Q${k} -26 ${k+12} -18`,null,DARK,3)}
 path('M0 -4 L-4 16 L3 18',null,DARK,2.5);path('M-9 30 Q0 35 9 30',null,RED,3.5);
 if(!veil)path('M-36 -18 C-30 -60 30 -60 36 -18 C14 -38 -14 -38 -36 -18 Z',hair,null)}
// شخصية: x,y = منتصف الرأس
function person(x,y,s,{robe=BLUE,cloak=RED,veil,beard,hair=BROWN,h=300,aura=true,arms}={}){at(x,y,s,()=>{
 if(aura)halo(0,-6,80);
 path(`M-55 45 C-100 110 -110 ${h*.6} -122 ${h} L122 ${h} C110 ${h*.6} 100 110 55 45 Q0 75 -55 45 Z`,robe);
 path(`M-55 48 C-105 120 -112 ${h*.65} -120 ${h} L-48 ${h} C-55 ${h*.6} -30 120 0 66 Z`,cloak);
 for(const k of[25,58,88])path(`M${k*.4} 100 Q${k*.8} ${h*.6} ${k} ${h-8}`,null,'#ffe08a99',3);
 if(arms=='up')for(const k of[-1,1]){path(`M${k*50} 80 Q${k*130} 90 ${k*140} 5 L${k*108} 0 Q${k*100} 55 ${k*40} 55 Z`,robe);oval(k*127,-14,15,21,SKIN,k*.3)}
 else{oval(-14,135,17,27,SKIN,.5);oval(18,140,17,27,SKIN,-.5)}
 face(beard,hair,veil)})}
const star=(x,y,r,n=8,fill=WHITE)=>{let d='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,k=i%2?r*.4:r;d+=(i?'L':'M')+(x+k*Math.cos(a))+' '+(y+k*Math.sin(a))}path(d+'Z',fill,RED,3)};
const dove=(x,y,s)=>at(x,y,s,()=>{path('M0 -10 C-40 -80 -110 -80 -140 -40 C-100 -40 -80 -10 -30 20 Z',WHITE);path('M0 -10 C40 -80 110 -80 140 -40 C100 -40 80 -10 30 20 Z',WHITE);path('M0 -40 C30 -10 25 40 0 60 L22 95 L0 82 L-22 95 L0 60 C-25 40 -30 -10 0 -40 Z',WHITE);dot(0,-36,16,WHITE,DARK,3);dot(6,-39,3,DARK);path('M-6 -50 L0 -68 L8 -50 Z',GOLD)});
const cross=(x,y,h,fill=RED)=>{const w=h*.065,a=h*.3,t=y+h*.22;path(`M${x-w} ${y}H${x+w}V${t}H${x+a}V${t+w*2}H${x+w}V${y+h}H${x-w}V${t+w*2}H${x-a}V${t}H${x-w}Z`,fill,DARK,5);for(const[p,q]of[[x,y],[x-a,t+w],[x+a,t+w],[x,y+h]])dot(p,q,w*1.15,GOLD,DARK,3);dot(x,t+w,w*.8,GOLD,DARK,3)};
const flame=(x,y,s)=>at(x,y,s,()=>{path('M0 -60 C40 -10 35 40 0 45 C-35 40 -40 -10 0 -60 Z','#d3261f');path('M0 -25 C20 5 18 30 0 32 C-18 30 -20 5 0 -25 Z','#ffd23f',null)});
const palm=(x,y,s,rot)=>at(x,y,s,()=>{c.rotate(rot);path('M0 0 Q14 -170 0 -340',null,'#14532d',9);for(let i=1;i<10;i++){const q=-i*34;path(`M4 ${q} Q-80 ${q-20} -95 ${q-85} Q-30 ${q-55} 4 ${q-24}Z`,GREEN);path(`M4 ${q} Q88 ${q-20} 103 ${q-85} Q38 ${q-55} 4 ${q-24}Z`,'#2a8757')}});
const cloud=(x,y,s)=>at(x,y,s,()=>{for(const[a,b,r]of[[-100,15,55],[-40,-15,70],[45,-10,65],[105,20,50],[0,30,75]])dot(a,b,r,WHITE)});
const water=(y)=>{c.fillStyle=BLUE;c.fillRect(90,y,900,800-y);for(let r=y+15;r<800;r+=34){let d=`M90 ${r}`;for(let x=90;x<990;x+=75)d+=`q19 -20 38 0t37 0`;path(d,null,'#bfe3ff',4)}};
const hills=(fill=BROWN)=>path('M90 690 Q300 590 540 690 T990 660 V800 H90 Z',fill);
const rays=(x,y,col='#fff6cf')=>{c.save();c.globalAlpha=.55;for(let i=0;i<24;i++){const a=i*Math.PI/12;path(`M${x} ${y}L${x+650*Math.cos(a-.06)} ${y+650*Math.sin(a-.06)}L${x+650*Math.cos(a+.06)} ${y+650*Math.sin(a+.06)}Z`,col,null)}c.restore()};
const child=(x,y,s)=>at(x,y,s,()=>{halo(0,-18,52);path('M-38 0 C-50 70 -20 110 0 120 C20 110 50 70 38 0 Z',WHITE);for(const q of[35,65,92])path(`M-36 ${q-12} Q0 ${q+14} 36 ${q-12}`,null,GOLD,5);at(0,-16,.7,()=>face(false,BROWN))});
const mary={veil:BLUE,robe:RED,cloak:BLUE},jesus={beard:true,robe:RED,cloak:BLUE},white={beard:true,robe:WHITE,cloak:'#f3dfa2'},elder={beard:true,hair:'#d9d3c7',robe:GREEN,cloak:BROWN};
const S=[
 ()=>{rays(540,150);star(540,150,75);hills('#8a5a2b');person(270,360,1,{...mary,h:390});person(810,340,1,{...elder,h:410});path('M390 640 H690 L645 750 H435 Z',BROWN);for(let i=0;i<16;i++)path(`M${405+i*18} 645 l${(i%3-1)*18} -30`,null,'#f7d26a',6);child(540,570,1.1)},
 ()=>{rays(540,380);person(310,300,1.05,{...elder,h:470});person(770,320,1.05,{...mary,h:450});child(540,450,1.25)},
 ()=>{rays(540,90);water(590);person(540,380,.95,{...jesus,h:420});water(660);person(240,340,1,{beard:true,robe:BROWN,cloak:'#a8743a',h:430});dove(540,170,1)},
 ()=>{person(290,290,1,{...jesus,h:470});person(790,310,1,{...mary,h:450});for(const[x,s]of[[450,.9],[545,1.1],[650,.9]])at(x,650,s,()=>{path('M-30 -90 H30 L26 -65 C85 -30 70 80 30 110 H-30 C-70 80 -85 -30 -26 -65 Z','#b4632f');path('M-55 0 H55',null,GOLD,8)})},
 ()=>{rays(540,380);person(300,300,1,{...mary,h:470});person(770,290,1.05,{...elder,h:470});child(540,430,1.15);for(const x of[445,640]){path(`M${x-9} 620 h18 v130 h-18Z`,WHITE);flame(x,585,.6)}},
 ()=>{rays(240,90);person(760,330,1.05,{...mary,h:430});for(const k of[-1,1])path(`M280 380 C${280+k*90} 250 ${280+k*240} 240 ${280+k*200} 520 C${280+k*150} 450 ${280+k*80} 440 280 450 Z`,WHITE);person(280,300,1,{robe:WHITE,cloak:GOLD,h:470});dove(620,150,.75)},
 ()=>{palm(170,780,1.35,-.12);palm(910,780,1.35,.12);hills();at(560,560,1,()=>{path('M-170 20 C-150 -50 90 -50 140 0 L200 -90 L225 -160 L245 -100 L265 -150 L262 -80 L300 -20 L265 10 L215 -5 L160 90 L150 200 H115 L108 95 H-80 L-95 200 H-130 L-135 85 Q-180 60 -170 20 Z','#9a938b');dot(238,-55,7,DARK)});person(520,300,.85,{...jesus,h:290});palm(180,810,.55,.9);palm(900,810,.55,-.9)},
 ()=>{person(540,240,1,{...jesus,h:470});path('M150 590 H930 L960 660 H120 Z',WHITE);path('M160 660 H920 V800 H160 Z','#8c1d22');at(380,545,1,()=>{path('M-55 -65 H55 Q50 10 0 15 Q-50 10 -55 -65 Z',GOLD);path('M-8 15 H8 L12 55 H45 V70 H-45 V55 H-12 Z',GOLD)});oval(700,575,85,42,'#d69a4e');cross(700,545,60,'#8a5a2b');for(let r=0;r<4;r++)for(let i=0;i<4-r;i++)dot(210+i*30+r*15,530+r*27,17,PURPLE,DARK,3)},
 ()=>{rays(540,340);path('M90 800 V520 Q200 380 330 470 L350 800 Z','#8d8176');dot(220,700,90,'#b9ada0',DARK,5);path('M730 800 L750 470 Q880 380 990 520 V800 Z','#8d8176');path('M790 800 V610 Q865 520 940 610 V800 Z',DARK);person(540,290,1.05,{robe:WHITE,cloak:RED,beard:true,h:440,arms:'up'});cross(780,150,330)},
 ()=>{rays(380,330);person(380,290,1.1,{...jesus,robe:WHITE,h:450,arms:'up'});person(760,430,.95,{beard:false,robe:GREEN,cloak:BROWN,h:340,aura:true})},
 ()=>{dot(850,170,75,'#ffdf6b',RED,5);path('M90 640 L230 430 L370 640 Z','#c98f45');path('M230 640 L350 480 L470 640 Z','#b27a37');water(650);palm(950,660,1,.05);person(520,310,.9,{...mary,h:330});child(520,420,.75);person(730,300,.9,{...elder,h:340});path('M340 640 H700 Q640 740 420 720 Z',BROWN)},
 ()=>{rays(540,250);person(540,220,1,{robe:WHITE,cloak:RED,beard:true,h:310,arms:'up'});cloud(540,540,1.25);for(const[x,o]of[[190,mary],[370,elder],[710,jesus.cloak?{beard:true,robe:GREEN,cloak:RED}:{}],[890,{beard:true,robe:PURPLE,cloak:BROWN}]])person(x,650,.6,{...o,aura:false,h:250})},
 ()=>{rays(540,60);dove(540,185,1);for(const[x,y,o]of[[210,450,{beard:true,robe:GREEN,cloak:BROWN}],[380,410,elder],[540,430,mary],[700,410,{beard:true,robe:RED,cloak:GREEN}],[870,450,{beard:true,robe:PURPLE,cloak:BROWN}]]){person(x,y,.72,{...o,h:500});flame(x,y-110,.75)}},
 ()=>{for(const[x,y,o]of[[290,300,{beard:true,robe:GREEN,cloak:'#c9862c'}],[790,300,{...elder,robe:BLUE,cloak:RED}]])person(x,y,1.1,{...o,h:460});cross(540,150,560);at(540,690,1,()=>{path('M-150 -30 Q-75 -70 0 -25 Q75 -70 150 -30 V60 Q75 20 0 65 Q-75 20 -150 60 Z',WHITE);path('M0 -25 V65',null,DARK,4)})},
 ()=>{rays(540,310);path('M90 800 L330 590 L540 520 L750 590 L990 800 Z','#8a5a2b');person(540,250,1,{...white,h:300,arms:'up'});person(220,420,.8,{...elder,h:300});person(860,420,.8,{beard:true,robe:PURPLE,cloak:BROWN,h:300});for(const x of[360,540,720])person(x,690,.48,{robe:GREEN,cloak:RED,beard:x!=540,aura:false,h:220});cloud(110,600,.6);cloud(970,600,.6)},
 ()=>{rays(540,290);person(540,280,1.25,{...mary,h:410});child(540,450,.95);star(450,250,22);star(630,250,22);for(const k of[150,930]){path(`M${k} 800 Q${k-20} 560 ${k} 380`,null,GREEN,10);for(const[q,s]of[[370,1],[500,.75],[610,.6]])at(k+(q==500?35:q==610?-35:0),q,s,()=>{for(let i=-2;i<=2;i++)oval(Math.sin(i*.55)*38,-Math.cos(i*.55)*38,16,46,WHITE,i*.55);dot(0,-8,13,GOLD,DARK,3)})}},
 ()=>{dot(540,300,160,'#ffdf6b',RED,6);rays(540,300);water(720);for(let i=0;i<13;i++){const x=150+i*65,h=560+(i%3)*30;path(`M${x} 730 Q${x+12} ${h+60} ${x} ${h}`,null,BROWN,5);for(let j=0;j<5;j++){oval(x-11,h+j*22,9,17,GOLD,-.6);oval(x+11,h+j*22,9,17,GOLD,.6)}}palm(170,730,1.1,-.08);palm(910,730,1.1,.08);for(let k=-3;k<=3;k++){path(`M540 190 Q${540+k*30} 240 ${540+k*42} ${330-k*k*5}`,null,BROWN,5);for(let j=0;j<3;j++)oval(540+k*(34+j*6),285+j*36-k*k*5,14,21,'#a11d2a',-k*.12)}dot(540,188,14,GREEN,DARK,3)},
 ()=>{rays(540,300);hills();cross(540,140,600);person(250,390,.95,{robe:PURPLE,cloak:RED,veil:PURPLE,h:360});person(830,390,.95,{beard:false,robe:GREEN,cloak:GOLD,h:360})},
 ()=>{c.fillStyle='#14285a';c.fillRect(90,90,900,710);for(let i=0;i<70;i++)star(120+i*397%850,120+i*173%500,5+i%4*3,4,'#ffe9a0');for(const[x,y,col]of[[280,260,'#ff7b5a'],[790,230,'#7be0c0'],[540,170,'#ffd75e']])for(let i=0;i<16;i++){const a=i*Math.PI/8;path(`M${x+30*Math.cos(a)} ${y+30*Math.sin(a)}L${x+105*Math.cos(a)} ${y+105*Math.sin(a)}`,null,col,7)}path('M90 800 V660 H200 V600 H320 V680 H760 V610 H890 V670 H990 V800 Z','#6b3f1f');path('M400 800 V560 H480 V500 Q540 400 600 500 V560 H680 V800 Z','#d9a85a');cross(540,320,120,GOLD)}
];
// العنوان، الآية، المرجع، لون اللوحة
const T=[
['ميلاد مجيد','المجد لله في الأعالي، وعلى الأرض السلام، وبالناس المسرة','لوقا 2: 14',BLUE],
['عيد ختان مجيد','ولما تمت ثمانية أيام ليختنوا الصبي سُمي يسوع','لوقا 2: 21','#6a3b12'],
['عيد غطاس مجيد','هذا هو ابني الحبيب الذي به سررت','متى 3: 17','#0f5c78'],
['عرس قانا الجليل','هذه بداية الآيات فعلها يسوع في قانا الجليل، وأظهر مجده','يوحنا 2: 11','#7a1f3d'],
['عيد دخول الهيكل','لأن عيني قد أبصرتا خلاصك','لوقا 2: 30','#5c3a17'],
['عيد بشارة مجيد','سلام لك أيتها المنعم عليها! الرب معك','لوقا 1: 28',BLUE],
['أحد شعانين مبارك','أوصنا لابن داود! مبارك الآتي باسم الرب!','متى 21: 9',GREEN],
['خميس عهد مبارك','وصية جديدة أنا أعطيكم: أن تحبوا بعضكم بعضًا','يوحنا 13: 34','#6d1620'],
['قيامة مجيدة','ليس هو ههنا، لكنه قام!','لوقا 24: 6',GREEN],
['أحد توما','طوبى للذين آمنوا ولم يروا','يوحنا 20: 29','#33406e'],
['عيد دخول المسيح مصر','مبارك شعبي مصر','إشعياء 19: 25','#8a3d12'],
['عيد صعود مجيد','إن يسوع هذا الذي ارتفع عنكم إلى السماء سيأتي هكذا','أعمال 1: 11',BLUE],
['عيد عنصرة مجيد','وامتلأ الجميع من الروح القدس','أعمال 2: 4','#8c1a1a'],
['عيد الرسل','اذهبوا إلى العالم أجمع واكرزوا بالإنجيل للخليقة كلها','مرقس 16: 15','#1c5347'],
['عيد التجلي','وأضاء وجهه كالشمس، وصارت ثيابه بيضاء كالنور','متى 17: 2','#43306e'],
['عيد السيدة العذراء','هوذا منذ الآن جميع الأجيال تطوبني','لوقا 1: 48','#14508a'],
['نيروز مبارك','كللت السنة بجودك','مزمور 65: 11','#8c1a1a'],
['عيد الصليب المجيد','وأما عندنا نحن المخلصين فهي قوة الله','1 كورنثوس 1: 18','#6d1620'],
['سنة جديدة سعيدة','هي جديدة في كل صباح. كثيرة أمانتك','مراثي 3: 23','#14285a']];
const lines=(t,w)=>{const out=[];for(const para of t.split('\n')){let l='';for(const word of para.split(/\s+/)){if(l&&c.measureText(l+' '+word).width>w){out.push(l);l=word}else l=l?l+' '+word:word}out.push(l)}return out};
window.drawIcon=(ctx,i,{to,from,note,size,logo})=>{c=ctx;const[title,verse,ref,col]=T[i];c.save();c.direction='rtl';c.textAlign='center';c.lineJoin=c.lineCap='round';
 // الإطار
 c.fillStyle=RED;c.fillRect(0,0,1080,1350);for(let x=30;x<=1050;x+=30){dot(x,24,5,WHITE);dot(x,1326,5,WHITE)}for(let y=54;y<1320;y+=30){dot(24,y,5,WHITE);dot(1056,y,5,WHITE)}
 c.fillStyle=GOLD;c.fillRect(46,46,988,1258);for(let x=68;x<=1030;x+=44.8)for(const y of[68,1282])path(`M${x} ${y-17}l17 17l-17 17l-17 -17Z`,RED,DARK,2);for(let y=112;y<1260;y+=44.9)for(const x of[68,1012])path(`M${x} ${y-17}l17 17l-17 17l-17 -17Z`,RED,DARK,2);
 // الأيقونة
 c.save();c.beginPath();c.rect(90,90,900,710);c.clip();const g=c.createRadialGradient(540,340,40,540,420,640);g.addColorStop(0,'#fbe6a2');g.addColorStop(1,'#c88a28');c.fillStyle=g;c.fillRect(90,90,900,710);S[i]();c.restore();
 path('M90 90H990V800H90Z',null,DARK,6);
 // لوحة الكلام: تصغر تلقائيًا لو الكلام كتير
 c.fillStyle=col;c.fillRect(90,800,900,460);path('M90 800H990V1260H90Z',null,DARK,6);path('M106 816H974V1244H106Z',null,GOLD,3);
 const blocks=[[title,700,74,'Amiri','#ffd766'],['كل سنة وإنت بخير'+(to?' يا '+to:''),700,40,'Cairo','#fff'],note?[note,400,34,'Cairo',WHITE]:['«'+verse+'»',700,40,'Amiri',WHITE]];
 if(!note)blocks.push(['('+ref+')',400,26,'Cairo','#ffd766']);if(from)blocks.push(['من '+from,700,34,'Cairo','#fff']);
 let z=size,rows,total;do{rows=[];total=0;for(const[t,w,px,fam,color]of blocks){const font=`${w} ${px*z}px ${fam}`,h=px*z*1.55;c.font=font;for(const l of lines(t,820)){rows.push([l,font,color,h]);total+=h}}if(total<=370)break;z-=.03}while(z>.3);
 let y=822+(370-total)/2;for(const[l,font,color,h]of rows){c.font=font;c.fillStyle=color;c.textBaseline='middle';c.fillText(l,540,y+h/2);y+=h}
 c.fillStyle='#ffd766';c.font='700 28px Cairo';c.fillText('✝ Jesus Love ✝',540,1220);if(logo)c.drawImage(logo,120,1145,90,90);c.restore()};
})();
