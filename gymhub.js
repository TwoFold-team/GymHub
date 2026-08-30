const firebaseConfig={apiKey:"AIzaSyAY8K2_LztVoVX1F00zmvU4ehPj4ufGGAM",authDomain:"gymm-c58cb.firebaseapp.com",databaseURL:"https://gymm-c58cb-default-rtdb.europe-west1.firebasedatabase.app",projectId:"gymm-c58cb",storageBucket:"gymm-c58cb.firebasestorage.app",messagingSenderId:"1027476403509",appId:"1:1027476403509:web:a5890bf3608c6c6dc7087c",measurementId:"G-5HE7JZ3W11"};
try{if(!firebase.apps.length) firebase.initializeApp(firebaseConfig);}catch(e){}
const BOY={hero:"images/boys-hero.jpg",gym:"images/boys-gym.jpg",bench:"images/boys-bench.jpg",squat:"images/boys-squat.jpg",press:"images/boys-press.jpg",dead:"images/boys-dead.jpg",pull:"images/boys-gym.jpg",row:"images/boys-gym.jpg",walk:"images/boys-squat.jpg",db:"images/boys-press.jpg",core:"images/boys-gym.jpg",home:"images/boys-gym.jpg"};
const GIRL={hero:"images/girls-hero.jpg",home:"images/girls-glute.jpg",glute:"images/girls-glute.jpg",core:"images/girls-core.jpg",walk:"images/girls-walk.jpg",upper:"images/girls-upper.jpg",shape:"images/girls-shape.jpg",press:"images/girls-upper.jpg",squat:"images/girls-walk.jpg",dead:"images/girls-glute.jpg",bench:"images/girls-upper.jpg",gym:"images/girls-shape.jpg",pull:"images/girls-upper.jpg",row:"images/girls-upper.jpg",db:"images/girls-upper.jpg"};
function img(section,key){const pack=section==="girls"?GIRL:BOY;return pack[key]||pack.gym||pack.hero;}
function authTab(w){document.getElementById("loginPane").classList.toggle("hidden",w!=="login");document.getElementById("regPane").classList.toggle("hidden",w!=="reg");}
function registerAccount(){const user=document.getElementById("regUser").value.trim();const phone=document.getElementById("regPhone").value.trim();if(!user||!phone)return alert("اكتب اليوزر والرقم");window.location.href="https://api.whatsapp.com/send?phone=201062944697&text="+encodeURIComponent("طلب اشتراك جديد من GymHub\nاليوزر: "+user+"\nالرقم: "+phone);}
function expired(sub){return sub.created && (Date.now()-sub.created)>30*24*60*60*1000;}
function checkPassword(){const pass=document.getElementById("passInput").value.trim();const err=document.getElementById("errorMsg");firebase.database().ref("platform").once("value").then(function(snap){var d=snap.val()||{};if(d.programs) localStorage.setItem("yk_programs",JSON.stringify(d.programs));var subs=d.subs||[];if(subs&&!Array.isArray(subs)) subs=Object.values(subs);var sub=subs.find(function(s){return s&&s.code===pass;});if(!sub||sub.active===false||expired(sub)){err.style.display="block";return;}sessionStorage.setItem("ykAuth","1");sessionStorage.setItem("ykSub",JSON.stringify(sub));addPoints(5,"login");markStreak();unlock();
      try{
        sub.lastSeen=Date.now();
        var all=subs.map(function(s){ if(s && s.id===sub.id) s.lastSeen=sub.lastSeen; return s; });
        firebase.database().ref("platform/subs").set(all);
      }catch(e){}}).catch(function(){err.style.display="block";});}
function logout(){sessionStorage.clear();location.reload();}
function sid(){try{return JSON.parse(sessionStorage.getItem("ykSub")||"{}").id||"x";}catch(e){return "x";}}
function store(){return JSON.parse(localStorage.getItem("yk_prog_"+sid())||'{"pts":0,"days":{},"done":{},"loginDays":{}}');}
function saveStore(s){localStorage.setItem("yk_prog_"+sid(),JSON.stringify(s));}
function addPoints(n,why){const s=store();if(why==="login"){const day=new Date().toISOString().slice(0,10);if(s.loginDays[day])return;s.loginDays[day]=1;}s.pts+=(n||0);saveStore(s);renderPts();}
function markStreak(){const s=store();s.days[new Date().toISOString().slice(0,10)]=1;saveStore(s);renderPts();}
function renderPts(){const s=store();const days=Object.keys(s.days).length;const done=Object.keys(s.done).filter(k=>s.done[k]).length;ptsVal.textContent=s.pts;ptsChip.textContent=s.pts+" نقطة";streakVal.textContent=days;streakChip.textContent="Streak "+days;pctVal.textContent=done?Math.min(100,done*4)+"%":"0%";}
function ex(o){return o;}
const D={
bench:{name:"Bench Press",img:"bench",muscle:"صدر + تراي + أكتاف أمامية",rest:"90 ثانية",level:"متوسط",forms:["4 مجموعات × 8-10 عدات","آخر مجموعة قرب الفشل","وزن يزيد تدريجي كل أسبوع"],how:"1) نام على البنش، الرجلين ثابتين في الأرض.\n2) البار فوق منتصف الصدر، الكتف بعيد عن الأذن.\n3) انزل البار ببطء في 2 ثانية لحد ما يلمس الصدر.\n4) اطلع بقوة من غير ما تقوس ضهرك زيادة.\n5) متطلعش الأكتاف لفوق ومتقفلش الكوع في الآخر.",tip:"لو كتفيك بتوجعك قلل المدى واستخدم بنش مائل خفيف."},
inc:{name:"Incline Press",img:"bench",muscle:"صدر علوي + أكتاف",rest:"75 ثانية",level:"متوسط",forms:["4 مجموعات × 8 عدات","ميل البنش 30 درجة"],how:"1) اضبط البنش على 30 درجة مش أكتر.\n2) انزل الدمبل أو البار عند أعلى الصدر.\n3) اطلع لفوق مع عصر الصدر.\n4) متخليش الوزن يقع لفوق راسك.",tip:"الميل العالي بيحول الحركة لأكتاف."},
pull:{name:"Lat Pulldown",img:"pull",muscle:"ظهر عريض + باي",rest:"75 ثانية",level:"مبتدئ",forms:["4 مجموعات × 10-12 عدة"],how:"1) امسك المقبض أوسع من الكتف شوية.\n2) صدر لفوق، وكتف لتحت.\n3) اجذب المقبض لتحت اتجاه الترقوة.\n4) اعصر الظهر ثانية، وبعدين اطلع ببطء.\n5) متتميلش بجسمك عشان تسحب وزن أكبر.",tip:"لو حاسس بالباي بس، قلل الوزن وفكر إن الكوع بينزل لتحت."},
row:{name:"Barbell Row",img:"row",muscle:"ظهر أوسط + باي",rest:"90 ثانية",level:"متوسط",forms:["4 مجموعات × 8 عدات"],how:"1) ميل الجسم 45 درجة، ضهر مستقيم.\n2) البار قريب من الرجل.\n3) اسحب الكوع ورا مش لفوق.\n4) اعصر اللوح عند نهاية الحركة.\n5) انزل الوزن بتحكم.",tip:"لو ظهرك بيتقوس قلل الوزن فورًا."},
press:{name:"Shoulder Press",img:"press",muscle:"أكتاف + تراي",rest:"75 ثانية",level:"متوسط",forms:["4 مجموعات × 8-10"],how:"1) اجلس أو قف وظهرك ثابت.\n2) الدمبل عند مستوى الأذن.\n3) اطلع لفوق من غير ما تقفل الكوع بقوة.\n4) انزل ببطء لنفس النقطة.",tip:"متطلعش الوزن قدام وشك."},
curl:{name:"Biceps Curl",img:"db",muscle:"بايسبس",rest:"45 ثانية",level:"مبتدئ",forms:["3 مجموعات × 12 عدة"],how:"1) الكوع ثابت جنب الجسم.\n2) اطلع الوزن من غير مرجحة.\n3) انزل في 3 ثواني.\n4) متفتحش الكوع في الآخر.",tip:"لو جسمك بيتحرك، الوزن أكبر منك."},
squat:{name:"Squat",img:"squat",muscle:"رجل أمامية + جلوتس",rest:"120 ثانية",level:"متقدم",forms:["4 مجموعات × 6-8"],how:"1) البار على الترابس مش على الرقبة.\n2) الرجلين بعرض الكتف أو أوسع شوية.\n3) انزل كأنك قاعد على كرسي، الصدر لفوق.\n4) الركبة في اتجاه الأصابع.\n5) اطلع من الكعب مش من صوابعك.",tip:"لو كعبك بيرفع، وسّع الوقفة أو حط قرص صغير تحت الكعب."},
rdl:{name:"Romanian Deadlift",img:"dead",muscle:"همسترنج + جلوتس",rest:"90 ثانية",level:"متوسط",forms:["3 مجموعات × 10"],how:"1) البار ملاصق للرجل.\n2) ادفع الورك لورا مع ضهر مستقيم.\n3) انزل لحد ما تحس بمط في ورا الرجل.\n4) اطلع بعصر الجلوتس.",tip:"متقوسش ضهرك أبدًا."},
lunge:{name:"Walking Lunge",img:"walk",muscle:"رجل + جلوتس",rest:"60 ثانية",level:"مبتدئ",forms:["3 مجموعات × 10 لكل رجل"],how:"1) خطوة قدام متوسطة.\n2) نزل الركبة الخلفية قرب الأرض.\n3) الجذع ثابت مش مايل قدام.\n4) ادفع من الرجل الأمامية.",tip:"الخطوة القصيرة بتضغط الركبة."},
hip:{name:"Hip Thrust",img:"glute",muscle:"جلوتس",rest:"75 ثانية",level:"متوسط",forms:["4 مجموعات × 10-12","ثبت فوق ثانية"],how:"1) أكتافك على البنش، البار فوق الورك.\n2) دقنك لتحت شوية.\n3) ارفع الورك لفوق واعصر الجلوتس.\n4) متقوسش ضهرك في الآخر.\n5) انزل ببطء.",tip:"لو حاسس بظهرك مش بجلوتس، قلل المدى."},
kick:{name:"Glute Kickback",img:"shape",muscle:"جلوتس",rest:"45 ثانية",level:"مبتدئ",forms:["3 مجموعات × 15 لكل رجل"],how:"1) اركع أو قف على الكيبل.\n2) اطلع الرجل لورا لفوق بزاوية خفيفة.\n3) اعصر ثانية.\n4) متخليش الضهر يتحرك بدل الرجل.",tip:"وزن خفيف وشكل نظيف أهم من حمل تقيل."},
core:{name:"Plank",img:"core",muscle:"كور + بطن",rest:"40 ثانية",level:"مبتدئ",forms:["3 مجموعات × 40 ثانية"],how:"1) الكوع تحت الكتف.\n2) الجسم خط واحد من الراس للكعب.\n3) شد البطن والأرداف.\n4) متطلعش تيزك لفوق.",tip:"لو ظهرك بيوجعك انزل على الركبة مؤقتًا."},
lat:{name:"Lateral Raise",img:"upper",muscle:"جانب الكتف",rest:"45 ثانية",level:"مبتدئ",forms:["3 مجموعات × 15"],how:"1) ميل خفيف قدام.\n2) اطلع الدمبل لجانب الجسم لمستوى الكتف.\n3) خنصر أعلى من الإبهام شوية.\n4) انزل ببطء.",tip:"متستخدمش مرجحة كتف."}
};
const DEFAULT_PROGRAMS={
boys:[
{id:"arnold",name:"Arnold Split",img:"bench",desc:"صدر/ظهر، أكتاف/ذراع، رجل"},
{id:"ppl",name:"Push Pull Legs",img:"press",desc:"دفع، سحب، رجل"},
{id:"bro",name:"Bro Split",img:"gym",desc:"عضلة كل يوم"},
{id:"ul",name:"Upper Lower",img:"dead",desc:"علوي / سفلي"},
{id:"cutting",name:"Cutting",img:"walk",desc:"حرق مع الحفاظ على العضلة"},
{id:"bulking",name:"Bulking",img:"dead",desc:"أوزان ثقيلة"},
{id:"athletic",name:"Athletic Body",img:"gym",desc:"قوة وحركة"}
],
girls:[
{id:"glutes",name:"Glute Builder",img:"glute",desc:"تركيز جلوتس"},
{id:"hourglass",name:"Hourglass Sculpt",img:"shape",desc:"خصر وورك وأكتاف"},
{id:"upperg",name:"Upper Tone",img:"upper",desc:"ظهر وأكتاف"},
{id:"coreg",name:"Core & Waist",img:"core",desc:"بطن وخصر"},
{id:"leang",name:"Lean Cutting",img:"walk",desc:"تنشيف أنثوي"},
{id:"softbulk",name:"Soft Bulk",img:"glute",desc:"بناء ناعم"},
{id:"shape",name:"Athletic Shape",img:"shape",desc:"جسم رياضي"}
],
days:{
arnold:[{day:"Saturday",title:"Chest / Back",items:[D.bench,D.pull,D.row]},{day:"Sunday",title:"Shoulders / Arms",items:[D.press,D.curl]},{day:"Tuesday",title:"Legs",items:[D.squat,D.rdl]}],
ppl:[{day:"Saturday",title:"Push",items:[D.inc,D.press]},{day:"Sunday",title:"Pull",items:[D.pull,D.row]},{day:"Monday",title:"Legs",items:[D.squat,D.lunge]}],
bro:[{day:"Saturday",title:"Chest",items:[D.bench,D.inc]},{day:"Sunday",title:"Back",items:[D.pull,D.row]},{day:"Monday",title:"Legs",items:[D.squat]}],
ul:[{day:"Saturday",title:"Upper",items:[D.bench,D.row,D.press]},{day:"Sunday",title:"Lower",items:[D.squat,D.rdl]}],
cutting:[{day:"Saturday",title:"Metabolic",items:[D.squat,D.press,D.core]}],
bulking:[{day:"Saturday",title:"Heavy",items:[D.bench,D.squat]}],
athletic:[{day:"Saturday",title:"Power",items:[D.squat,D.press,D.core]}],
glutes:[{day:"Saturday",title:"Glute A",items:[D.hip,D.lunge]},{day:"Monday",title:"Glute B",items:[D.hip,D.kick]}],
hourglass:[{day:"Saturday",title:"Shape",items:[D.hip,D.lat]}],
upperg:[{day:"Saturday",title:"Upper Tone",items:[D.inc,D.pull,D.press]}],
coreg:[{day:"Saturday",title:"Core",items:[D.core,D.hip]}],
leang:[{day:"Saturday",title:"Lean",items:[D.lunge,D.core]}],
softbulk:[{day:"Saturday",title:"Build",items:[D.hip,D.rdl]}],
shape:[{day:"Saturday",title:"Athletic Shape",items:[D.squat,D.press]}]
}
};
function programs(){try{const raw=localStorage.getItem("yk_programs");if(raw){const p=JSON.parse(raw);if(p&&p.boys&&p.days) return p;}}catch(e){}return DEFAULT_PROGRAMS;}
let section=null,current=null,currentName="";
function unlock(){document.getElementById("auth").style.display="none";document.getElementById("app").style.display="block";renderPts();}
function goHome(){section=null;current=null;secPick.classList.remove("hidden");sysPick.classList.add("hidden");workBox.classList.add("hidden");secVal.textContent="—";}
function openSection(s){section=s;secVal.textContent=s==="boys"?"Boys":"Girls";secPick.classList.add("hidden");sysPick.classList.remove("hidden");workBox.classList.add("hidden");sysTitle.textContent=s==="boys"?"Boys Systems":"Girls Systems";sysBox.innerHTML=(programs()[s]||[]).map(x=>`<article class="card" onclick="openSys('${x.id}','${x.name}')"><img src="${img(s,x.img)}"><div class="pad"><b>${x.name}</b><div style="color:var(--muted)">${x.desc||""}</div></div></article>`).join("");}
function switchSys(id){const list=programs()[section]||[];const found=list.find(x=>x.id===id);openSys(id,found?found.name:id);}
function openSys(id,name){
current=id;currentName=name;sysPick.classList.add("hidden");workBox.classList.remove("hidden");
const list=programs()[section]||[];const days=(programs().days||{})[id]||[];const st=store();
const opts=list.map(x=>`<option value="${x.id}" ${x.id===id?"selected":""}>${x.name}</option>`).join("");
workBox.innerHTML=`<div class="switchbar"><b>تغيير النظام</b><select onchange="switchSys(this.value)">${opts}</select><button class="chip" onclick="openSection(section)">كل الأنظمة</button></div><h2>${name}</h2>`+days.map((d,di)=>`<div class="day"><h3>${d.day||""} · ${d.title||""}</h3>${(d.items||[]).map((it,ii)=>{const k=id+"-"+di+"-"+ii;const forms=(it.forms||[it.sets||"3 x 10"]).map(f=>"<li>"+f+"</li>").join("");return `<div class="excard"><div style="display:flex;justify-content:space-between;align-items:center"><b>${it.name}</b><button class="done" onclick="markDone('${k}')">${st.done[k]?"تم ✓":"تم"}</button></div><img class="pic" src="${img(section,it.img)}" alt=""><div class="meta"><span>${it.muscle||""}</span><span>راحة ${it.rest||"60-90 ث"}</span><span>${it.level||"متوسط"}</span></div><div class="forms"><b>التشكيلات</b><ul>${forms}</ul></div><div class="how"><b>شرح التمرين</b>\n${it.how||""}</div>${it.tip?`<div class="how"><b>ملاحظة مهمة</b>\n${it.tip}</div>`:""}</div>`;}).join("")}</div>`).join("");
}
function markDone(k){const s=store();if(!s.done[k]){s.done[k]=1;s.pts+=2;saveStore(s);}markStreak();renderPts();openSys(current,currentName);}
function sendNotes(){const txt=document.getElementById("weekNotes").value.trim();if(!txt)return alert("اكتب الملاحظة أولاً");const sub=JSON.parse(sessionStorage.getItem("ykSub")||"{}");window.location.href="https://api.whatsapp.com/send?phone=201062944697&text="+encodeURIComponent("ملاحظات مشترك GymHub\nالاسم: "+(sub.name||"-")+"\nالكود: "+(sub.code||"-")+"\n\n"+txt);}
function calcDiet(){const w=+wKg.value,h=+hCm.value,a=+ageY.value,g=goalSel.value;if(!w||!h||!a){dietOut.textContent="دخل الوزن والطول والعمر";return;}const target=Math.round((10*w+6.25*h-5*a+5)*1.55)+(g==="cut"?-450:300);dietOut.textContent=(g==="cut"?"Cutting":"Bulking")+" · "+target+" سعرة · بروتين "+Math.round(w*2)+" جم";}
document.getElementById("passInput").addEventListener("keypress",e=>{if(e.key==="Enter")checkPassword();});
if(sessionStorage.getItem("ykAuth")==="1"){const sub=JSON.parse(sessionStorage.getItem("ykSub")||"{}");if(sub&&sub.code) unlock();}
