
const IMG='./assets/kareem-avatar.jpg';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const f=s=>s.replace(/\b(Fe|Cu|Zn|Al|Pb|Mg|Ca|Ba|Mn|Cr)(\d)([+−])/g,'$1^{$2$3}').replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/([A-Za-z\)\]])(\d+)/g,'$1<sub>$2</sub>').replace(/([A-Za-z>])([+−])(?=[\s\]]|$)/g,'$1<sup>$2</sup>');
const root=document.documentElement;
$('#printSheet').addEventListener('click',()=>print());
try{const savedTheme=localStorage.getItem('kareemTheme');root.dataset.theme=(savedTheme==='light'||savedTheme==='dark')?savedTheme:'dark'}catch(_){root.dataset.theme='dark'}
$$('.av').forEach(i=>i.src=IMG);
$('#tg').onclick=()=>{const d=matchMedia('(prefers-color-scheme: dark)').matches;const cur=root.dataset.theme||(d?'dark':'light');const next=cur==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('kareemTheme',next)}catch(_){}};

/* routing */
const V=['home','equations','flashcards','labs','calc','bank','tools','student','sheet','suggestions'];
function route(h){const k=V.includes(h||location.hash.slice(1))?(h||location.hash.slice(1)):'home';
V.forEach(v=>$('#v-'+v).classList.toggle('on',v===k));
$$('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+k));const nc=$('nav a[aria-current]');nc&&nc.scrollIntoView({inline:'center',block:'nearest'});scrollTo(0,0);window.__KAREEM_ACTIVE_VIEW=k;window.dispatchEvent(new Event('kareem:route'))}
addEventListener('hashchange',()=>route());
addEventListener('popstate',()=>route());
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href').slice(1);if(V.includes(h)){e.preventDefault();if(location.hash!=='#'+h)history.pushState({view:h},'','#'+h);route(h)}});

/* flask */
const col=p=>`hsl(${Math.round(p/14*270)} 85% 55%)`;
const P='M45 8h30v40l36 70q6 16-10 22H19q-16-6-10-22l36-70z';
function flask(el,id){el.innerHTML=`<svg viewBox="0 0 120 150" aria-hidden="true"><defs><clipPath id="c${id}"><path d="${P}"/></clipPath></defs><g clip-path="url(#c${id})"><rect class="liq" x="0" y="72" width="120" height="90"/></g><path d="${P}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`}
const paint=(el,p)=>$('.liq',el).style.fill=col(p);
const kind=p=>p<6.95?'محلول حمضي':p>7.05?'محلول قلوي':'محلول متعادل';
const sci=v=>{const[m,e]=v.toExponential(2).split('e');return m+'×10<sup>'+(+e)+'</sup>'};

/* hero */

/* equations */
const U={c1:'العناصر الانتقالية',c2:'التحليل الكيميائي',c3:'الاتزان الكيميائي',c4:'الكيمياء الكهربية',c5:'الكيمياء العضوية'};
const AR=['الأول','الثاني','الثالث','الرابع','الخامس'],NO=['١','٢','٣','٤','٥'];
const E=[
['c1','تفاعلات الفرن العالي','C + O2 → CO2    CO2 + C → 2CO','اشتعال الكوك ثم اختزال CO2 إلى CO في درجة حرارة عالية.'],
['c1','اختزال خام الحديد','Fe2O3 + 3CO → 2Fe + 3CO2','أول أكسيد الكربون عامل مختزل لأكسيد الحديد III.'],
['c1','تكوين الخبث','CaCO3 → CaO + CO2    CaO + SiO2 → CaSiO3','الجير الحي يتحد مع السيليكا (الشوائب) ويكوّن الخبث.'],
['c1','الحديد وبخار الماء','3Fe + 4H2O ⇌ Fe3O4 + 4H2','الحديد الساخن لدرجة الاحمرار مع بخار الماء.'],
['c1','الحديد والكلور','2Fe + 3Cl2 → 2FeCl3','الكلور عامل مؤكسد قوي فيعطي أملاح الحديد III.'],
['c1','الحديد وحمض HCl','Fe + 2HCl → FeCl2 + H2','الأحماض المخففة بتعطي أملاح الحديد II.'],
['c2','كربونات + HCl','Na2CO3 + 2HCl → 2NaCl + H2O + CO2↑','غاز CO2 عديم اللون والرائحة.',0],
['c2','تعكير ماء الجير','CO2 + Ca(OH)2 → CaCO3↓ + H2O','راسب أبيض، وبالزيادة يذوب: CaCO3 + CO2 + H2O → Ca(HCO3)2',0],
['c2','كبريتيت + HCl','Na2SO3 + 2HCl → 2NaCl + H2O + SO2↑','غاز رائحته نفاذة بيخضّر ورقة ثنائي كرومات البوتاسيوم المحمضة.',0],
['c2','كبريتيد + HCl','Na2S + 2HCl → 2NaCl + H2S↑','غاز رائحة البيض الفاسد بيسوّد ورقة خلات الرصاص II.',0],
['c2','ورقة خلات الرصاص','(CH3COO)2Pb + H2S → PbS↓ + 2CH3COOH','راسب أسود من كبريتيد الرصاص II.',0],
['c2','الكشف عن الكبريتات','Na2SO4 + BaCl2 → BaSO4↓ + 2NaCl','راسب أبيض لا يذوب في HCl المخفف.',0],
['c2','الكلوريد وحمض الكبريتيك المركز','NaCl + H2SO4 → NaHSO4 + HCl↑','بالتسخين يتصاعد HCl، وبيكوّن أبخرة بيضاء مع النشادر.'],
['c2','تأكيد الكلوريد','NaCl + AgNO3 → AgCl↓ + NaNO3','راسب أبيض مقطّع يذوب في محلول النشادر.',0],
['c2','ذوبان AgCl في النشادر','AgCl + 2NH4OH → [Ag(NH3)2]Cl + 2H2O','تكوين أيون معقد قابل للذوبان.',0],
['c2','حلقة النترات البنية','6FeSO4 + 2HNO3 + 3H2SO4 → 3Fe2(SO4)3 + 2NO + 4H2O','ثم FeSO4 + NO → [Fe(NO)]SO4 فتظهر حلقة بنية عند سطح الفصل.',0],
['c2','الرصاص II + HCl','Pb^{2+} + 2Cl^{-} → PbCl2↓','راسب أبيض يذوب بالتسخين.',0],
['c2','النحاس II + NaOH','Cu^{2+} + 2OH^{-} → Cu(OH)2↓','راسب أزرق، ويذوب في زيادة النشادر: Cu(OH)2 + 4NH3 → [Cu(NH3)4]^{2+} + 2OH^{-}',0],
['c2','الحديد III + NaOH','Fe^{3+} + 3OH^{-} → Fe(OH)3↓','راسب بني محمر.',0],
['c2','الحديد II + NaOH','Fe^{2+} + 2OH^{-} → Fe(OH)2↓','راسب أخضر، وفي الهواء: 4Fe(OH)2 + O2 + 2H2O → 4Fe(OH)3',0],
['c2','الألومنيوم + NaOH','Al^{3+} + 3OH^{-} → Al(OH)3↓','راسب أبيض جيلاتيني يذوب في الزيادة: Al(OH)3 + NaOH → NaAlO2 + 2H2O',0],
['c2','الأمونيوم + NaOH','NH4Cl + NaOH → NaCl + H2O + NH3↑','بالتسخين؛ النشادر يزرّق ورقة عباد الشمس الحمراء المبللة.',0],
['c2','تفاعل التعادل','HCl + NaOH → NaCl + H2O','عند نقطة التعادل عدد مولات H+ = عدد مولات OH−.',1],
['c2','قانون المعايرة','M_{a}V_{a} / M_{b}V_{b} = a / b','a وb معاملا الحمض والقاعدة في المعادلة الموزونة.',1],
['c2','معايرة كربونات الصوديوم','Na2CO3 + 2HCl → 2NaCl + H2O + CO2','مع الميثيل البرتقالي: a : b = 2 : 1.',1],
['c2','التحليل بالتطاير (ماء التبلر)','CuSO4·5H2O → CuSO4 + 5H2O','الفرق في الكتلة بعد التسخين = كتلة الماء.'],
['c2','التطاير: بيكربونات الصوديوم','2NaHCO3 → Na2CO3 + H2O + CO2','فقد الكتلة = كتلة H2O و CO2.'],
['c3','معدل التفاعل','Rate = k[A]^{m}[B]^{n}','يزيد بزيادة التركيز والحرارة ووجود الحفاز ومساحة السطح.'],
['c3','قانون فعل الكتلة','K_{c} = [C]^{c}[D]^{d} / ([A]^{a}[B]^{b})','للتفاعل aA + bB ⇌ cC + dD (الصلب والنقي لا يدخل).',3],
['c3','تحضير الأمونيا (هابر)','N2 + 3H2 ⇌ 2NH3 + 92 kJ','طارد للحرارة: خفض الحرارة وزيادة الضغط يزيدان الناتج.',3],
['c3','التأين الذاتي للماء','K_{w} = [H^{+}][OH^{-}] = 10^{-14}','عند 25°C.',2],
['c3','الأس الهيدروجيني','pH = −log[H^{+}]   pH + pOH = 14','أقل من 7 حمضي، و7 متعادل، وأكبر من 7 قلوي.',2],
['c3','قانون استوالد','K_{a} = α^{2}C   [H^{+}] = √(K_{a}·C)','للأحماض الضعيفة، ونفس الفكرة للقواعد بـ K_b.',2],
['c3','التحلل المائي للخلات','CH3COO^{-} + H2O ⇌ CH3COOH + OH^{-}','ملح حمض ضعيف وقاعدة قوية: المحلول قلوي.'],
['c3','التحلل المائي للأمونيوم','NH4^{+} + H2O ⇌ NH3 + H3O^{+}','ملح قاعدة ضعيفة وحمض قوي: المحلول حمضي.'],
['c3','حاصل الإذابة','AgCl ⇌ Ag^{+} + Cl^{-}   K_{sp} = [Ag^{+}][Cl^{-}]','يترسب الملح لو زاد حاصل ضرب التركيزين عن K_sp.'],
['c4','خلية دانيال','Zn + Cu^{2+} → Zn^{2+} + Cu','الزنك أنود والنحاس كاثود، وE° = 1.10 V.',4],
['c4','جهد الخلية','E°_{cell} = E°_{cathode} − E°_{anode}','الفلز الأقل في جهد الاختزال هو الأنود.',4],
['c4','البطارية الجافة','Zn → Zn^{2+} + 2e^{-}    2MnO2 + 2NH4^{+} + 2e^{-} → Mn2O3 + 2NH3 + H2O','أنود الزنك وكاثود الجرافيت المحاط بـ MnO2.'],
['c4','بطارية الرصاص','Pb + PbO2 + 2H2SO4 → 2PbSO4 + 2H2O','تفاعل التفريغ، وبيحصل العكس عند الشحن.'],
['c4','صدأ الحديد','4Fe + 3O2 + 2xH2O → 2Fe2O3·xH2O','بيحتاج الحديد أكسجين ورطوبة.'],
['c4','التحليل الكهربي لـ NaCl المصهور','2NaCl → 2Na + Cl2','الصوديوم عند الكاثود والكلور عند الأنود.'],
['c4','التحليل الكهربي لـ CuSO4','2CuSO4 + 2H2O → 2Cu + 2H2SO4 + O2','بأقطاب خاملة: النحاس على الكاثود والأكسجين على الأنود.'],
['c5','احتراق الإيثان','2C2H6 + 7O2 → 4CO2 + 6H2O','الألكانات بتحترق في وفرة الأكسجين.'],
['c5','إضافة البروم للإيثين','CH2=CH2 + Br2 → CH2Br–CH2Br','بيزول اللون البني المحمر للبروم: كشف عن الرابطة غير المشبعة.'],
['c5','بلمرة الإيثين','n CH2=CH2 → (–CH2–CH2–)_{n}','بيتكون البولي إيثيلين تحت ضغط وحرارة وعامل حفاز.'],
['c5','البنزين من الإيثاين','3C2H2 → C6H6','بتمرير الإيثاين في أنبوبة ساخنة لدرجة الاحمرار.'],
['c5','هيدرة الإيثين','CH2=CH2 + H2O → C2H5OH','بوجود حمض الفوسفوريك كحفاز مع حرارة وضغط.'],
['c5','الأسترة','CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O','H2SO4 المركز عامل حفاز ونازع للماء.'],
['c5','تصبن الاستر','CH3COOC2H5 + NaOH → CH3COONa + C2H5OH','التحلل القلوي للاستر: ملح الحمض + الكحول.'] ,
['c1','أكسدة الحديد II بالكلور','2FeCl2 + Cl2 → 2FeCl3','يتأكسد الحديد من +2 إلى +3.'],
['c1','اختزال أكسيد الحديد بالهيدروجين','Fe2O3 + 3H2 → 2Fe + 3H2O','الهيدروجين عامل مختزل عند التسخين.'],
['c1','تفاعل أكسيد الحديد مع CO','FeO + CO → Fe + CO2','اختزال أكسيد الحديد II.'],
['c1','أكسدة أول أكسيد الكربون','2CO + O2 → 2CO2','تفاعل أكسدة طارد للحرارة.'],
['c2','الكشف عن الفوسفات','PO4^{3−} + 3Ag+ → Ag3PO4↓','راسب أصفر من فوسفات الفضة.'],
['c2','الكشف عن البروميد','Ag+ + Br− → AgBr↓','راسب كريمي من بروميد الفضة.'],
['c2','الكشف عن اليوديد','Ag+ + I− → AgI↓','راسب أصفر من يوديد الفضة.'],
['c2','تفاعل حمض مع هيدروكسيد','H+ + OH− → H2O','المعادلة الأيونية الصافية للتعادل.'],
['c2','تحلل كربونات الكالسيوم','CaCO3 → CaO + CO2','بالتسخين الشديد.'],
['c3','ثابت الاتزان بالضغط','Kp = (PC)^c(PD)^d / ((PA)^a(PB)^b)','للتفاعلات الغازية فقط مع مراعاة المعاملات.'],
['c3','العلاقة بين Kp و Kc','Kp = Kc(RT)^{Δn}','Δn = مجموع مولات النواتج الغازية − المتفاعلات الغازية.'],
['c3','تأين حمض الإيثانويك','CH3COOH + H2O ⇌ CH3COO− + H3O+','اتزان تأين حمض ضعيف.'],
['c3','تأين النشادر','NH3 + H2O ⇌ NH4+ + OH−','اتزان تأين قاعدة ضعيفة.'],
['c3','حاصل الإذابة لفوسفات الفضة','Ag3PO4 ⇌ 3Ag+ + PO4^{3−}','Ksp = [Ag+]³[PO4³−].'],
['c3','حاصل الإذابة لهيدروكسيد الحديد','Fe(OH)3 ⇌ Fe3+ + 3OH−','Ksp = [Fe3+][OH−]³.'],
['c4','أكسدة الزنك','Zn → Zn2+ + 2e−','نصف تفاعل الأنود في خلية دانيال.'],
['c4','اختزال النحاس','Cu2+ + 2e− → Cu','نصف تفاعل الكاثود في خلية دانيال.'],
['c4','التحليل الكهربي للماء','2H2O → 2H2 + O2','النسبة الحجمية للهيدروجين إلى الأكسجين 2:1.'],
['c4','قانون فاراداي للكتلة','m = (MIt)/(nF)','كتلة المادة تتناسب مع شدة التيار والزمن.'],
['c4','قانون أوم','V = IR','العلاقة بين فرق الجهد وشدة التيار والمقاومة.'],
['c4','حساب كمية الكهرباء','Q = It','الشحنة بالكولوم = التيار بالأمبير × الزمن بالثانية.'],
['c5','هلجنة الميثان','CH4 + Cl2 → CH3Cl + HCl','إحلال في وجود الضوء.'],
['c5','نزع الماء من الإيثانول','C2H5OH → C2H4 + H2O','بالتسخين مع حمض الكبريتيك المركز.'],
['c5','أكسدة الإيثانول','C2H5OH + 2[O] → CH3COOH + H2O','أكسدة كاملة مناسبة للكحول الأولي.'],
['c5','إضافة الهيدروجين للإيثين','CH2=CH2 + H2 → CH3CH3','هدرجة بوجود عامل حفاز مناسب.'],
['c5','إضافة HBr للإيثين','CH2=CH2 + HBr → CH3CH2Br','إضافة على الرابطة الثنائية.'],
['c5','تحضير الإيثاين من كربيد الكالسيوم','CaC2 + 2H2O → C2H2 + Ca(OH)2','يتصاعد غاز الإيثاين.'],
['c5','تحلل الإستر مائيًا','CH3COOC2H5 + H2O ⇌ CH3COOH + C2H5OH','تفاعل عكسي للأسترة بوجود حمض.'],
['c5','بلمرة كلوريد الفينيل','n CH2=CHCl → (−CH2−CHCl−)n','يتكون PVC.']
];
const nz=t=>t.toLowerCase().replace(/[\^_{}]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'');
let flt='all',q='';
function renderEq(){const L=E.filter(e=>(flt==='all'||e[0]===flt)&&nz(e[1]+e[2]+e[3]).includes(q));
$('#eg').innerHTML=L.map(e=>`<article class="card"><span class="tag">الباب ${AR[+e[0][1]-1]} — ${U[e[0]]}</span><h3>${e[1]}</h3><div class="f">${f(e[2])}</div><p>${e[3]}</p>${e[4]!=null?`<button class="btn" data-lab="${e[4]}">جرّبها في المعمل</button>`:''}</article>`).join('')||'<p>مفيش نتائج. جرّب كلمة تانية أو اختار «الكل».</p>';
$('#cnt').textContent=L.length+' معادلة';
$$('#chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===flt))}
$('#chips').innerHTML=['all',...Object.keys(U)].map(k=>`<button data-k="${k}">${k==='all'?'الكل':'الباب '+AR[+k[1]-1]+': '+U[k]}</button>`).join('');
$('#chips').onclick=e=>{if(e.target.dataset.k){flt=e.target.dataset.k;renderEq()}};
$('#q').oninput=e=>{q=nz(e.target.value.trim());renderEq()};
$('#eg').onclick=e=>{const b=e.target.closest('[data-lab]');if(b){setLab(+b.dataset.lab);location.hash='labs'}};
$('#units').innerHTML=Object.keys(U).map((k,i)=>`<div class="card ch"><div class="no">${NO[i]}</div>${k==='c2'?'<span class="hot">بالتفصيل</span>':''}<h3>الباب ${AR[i]}: ${U[k]}</h3><p>${E.filter(e=>e[0]===k).length} معادلة</p><button class="btn" data-k="${k}">اعرض معادلات الباب</button></div>`).join('');
$('#units').onclick=e=>{const k=e.target.dataset.k;if(k){flt=k;renderEq();location.hash='equations'}};
renderEq();

/* quick review flashcards */
(function(){
 const extra=[
  ['c1','تعريف','ما المقصود بالعامل المختزل؟','مادة تمنح إلكترونات لمادة أخرى، وتتعرض هي للأكسدة.'],
  ['c1','تعريف','ما وظيفة الحجر الجيري في الفرن العالي؟','يتحلل إلى CaO الذي يتحد مع SiO₂ مكوّنًا خبث CaSiO₃.'],
  ['c2','تعريف','ما المقصود بالتحليل الكيفي؟','التعرف على نوع الأيونات أو المواد الموجودة في العينة.'],
  ['c2','تعريف','كيف يُكشف عن أيون الكبريتات؟','بإضافة BaCl₂؛ يتكون راسب أبيض من BaSO₄ لا يذوب في HCl المخفف.'],
  ['c3','تعريف','متى يكون التفاعل في حالة اتزان ديناميكي؟','عندما تتساوى سرعتا التفاعل الطردي والعكسي في نظام مغلق.'],
  ['c3','قانون','ما تعبير ثابت الاتزان Kc؟','Kc = [C]^c[D]^d / ([A]^a[B]^b)، للمواد الغازية أو المذابة.'],
  ['c3','قانون','ما العلاقة بين Kp و Kc؟','Kp = Kc(RT)^Δn، حيث Δn فرق مولات الغازات بين النواتج والمتفاعلات.'],
  ['c4','تعريف','ما الأكسدة؟','فقد إلكترونات، ويزداد عدد التأكسد.'],
  ['c4','تعريف','ما الاختزال؟','اكتساب إلكترونات، ويقل عدد التأكسد.'],
  ['c4','قانون','كيف نحسب جهد الخلية القياسي؟','E°cell = E°cathode − E°anode.'],
  ['c4','قانون','ما قانون فاراداي لحساب الكتلة؟','m = (M × I × t) / (n × F)، وF ≈ 96500 C/mol.'],
  ['c5','تعريف','ما المقصود بالتفاعل الإضافي؟','إضافة ذرات أو مجموعات إلى ذرتي كربون الرابطة المتعددة.'],
  ['c5','تعريف','ما البلمرة؟','اتحاد عدد كبير من جزيئات صغيرة (مونومرات) لتكوين جزيء ضخم (بوليمر).'],
  ['c5','قانون','ما ناتج هيدرة الإيثين؟','C₂H₄ + H₂O → C₂H₅OH؛ يتكون الإيثانول.']
 ];
 const equationCards=E.map(e=>[e[0],'معادلة','ما معادلة: '+e[1]+'؟',e[2]+(e[3]?'\n'+e[3]:'')]);
 const cards=[...extra,...equationCards].map((x,i)=>({id:i,chapter:x[0],type:x[1],front:x[2],back:x[3]}));
 const grid=document.getElementById('reviewGrid'),search=document.getElementById('reviewSearch'),chapter=document.getElementById('reviewChapter'),type=document.getElementById('reviewType'),count=document.getElementById('reviewCount'),empty=document.getElementById('reviewEmpty');
 if(!grid||!search||!chapter||!type)return;
 const chapterNames={c1:'الباب الأول',c2:'الباب الثاني',c3:'الباب الثالث',c4:'الباب الرابع',c5:'الباب الخامس'};
 function esc(s){return String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
 function render(){
  const term=nz(search.value.trim());
  const list=cards.filter(card=>(chapter.value==='all'||card.chapter===chapter.value)&&(type.value==='all'||card.type===type.value)&&(!term||nz(card.front+' '+card.back).includes(term)));
  count.textContent=list.length+' كارت';
  empty.hidden=list.length>0;
  grid.innerHTML=list.map(card=>'<article class="review-card" data-card="'+card.id+'"><button class="review-flip" type="button" aria-expanded="false" aria-label="اكشف إجابة: '+esc(card.front)+'"><span class="review-card-top"><span>'+chapterNames[card.chapter]+'</span><span>'+card.type+'</span></span><span class="review-stage"><span class="review-face review-front" aria-hidden="false"><small>السؤال</small><strong>'+esc(card.front)+'</strong><em>اضغط لكشف الإجابة</em></span><span class="review-face review-back" aria-hidden="true"><small>الإجابة</small><strong>'+esc(card.back).replace(/\n/g,'<br>')+'</strong><em>اضغط للعودة للسؤال</em></span></span></button></article>').join('');
 }
 grid.addEventListener('click',e=>{
  const btn=e.target.closest('.review-flip');if(!btn)return;
  const open=btn.getAttribute('aria-expanded')==='true';
  btn.setAttribute('aria-expanded',String(!open));
  btn.classList.toggle('is-flipped',!open);
  btn.querySelector('.review-front').setAttribute('aria-hidden',String(!open));
  btn.querySelector('.review-back').setAttribute('aria-hidden',String(open));
  btn.setAttribute('aria-expanded',String(!open));
  btn.setAttribute('aria-label',open?'اكشف إجابة: '+btn.querySelector('.review-front strong').textContent:'اعرض السؤال مرة أخرى');
 });
 search.addEventListener('input',render);chapter.addEventListener('change',render);type.addEventListener('change',render);
 render();
})(); 
$( '#mt' ).innerHTML=(t=>t+t)(E.filter((_,i)=>i%3===0).map(e=>`<span>${f(e[2].split('   ')[0])}</span>`).join(''));

/* lab tabs */
const T=['الباب 2: كشف الأيونات','الباب 2: المعايرة','الباب 3: pH','الباب 3: لوشاتيليه','الباب 4: الخلية الجلفانية','المعمل الشامل','محاكي التفاعل','استوديو الجزيئات 3D'];
$('#tabs').innerHTML=T.map((t,i)=>`<button data-i="${i}">${t}</button>`).join('');
function setLab(i){$$('.lab,.sol').forEach((p,j)=>p.classList.toggle('on',j===i));$$('#tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
$('#tabs').onclick=e=>{const b=e.target.closest('button[data-i]');if(b)setLab(Number(b.dataset.i))};setLab(0);

/* lab 1: pH */
const S=[['a'],['b'],['a',1.8e-5],['b',1.8e-5]];flask($('#pf'),'p');
function ph(){const[t,k]=S[$('#ps').selectedIndex],C=10**$('#pr').value;
const x=k?(-k+Math.sqrt(k*k+4*k*C))/2:C,p=t==='a'?-Math.log10(x):14+Math.log10(x);
$('#pc').textContent=C.toPrecision(2);$('#pv').textContent='pH '+p.toFixed(2);$('#pt').textContent=kind(p);
$('#pm').style.left=`calc(${p/14*100}% - 2px)`;paint($('#pf'),p);
$('#pd').innerHTML=`<div class="msg"><b>خطوات الحساب عند 25°C</b><br>${k?(t==='a'?'حمض ضعيف: [H⁺] = (−Ka + √(Ka² + 4KaC)) / 2.':'قاعدة ضعيفة: [OH⁻] = (−Kb + √(Kb² + 4KbC)) / 2.'):(t==='a'?'حمض قوي أحادي: [H⁺] ≈ C.':'قاعدة قوية أحادية: [OH⁻] ≈ C.')}<br>pH = −log[H⁺]، و pOH = −log[OH⁻]، وعند 25°C: pH + pOH = 14.</div><div class="row"><span>pOH</span><span>${(14-p).toFixed(2)}</span></div><div class="row"><span>[H<sup>+</sup>]</span><span>${sci(10**-p)}</span></div><div class="row"><span>[OH<sup>−</sup>]</span><span>${sci(10**(p-14))}</span></div>`+(k?`<div class="row"><span>درجة التأين α</span><span>${(x/C*100).toFixed(2)}%</span></div>`:'<div class="row"><span>التأين</span><span>تام</span></div>')}
$('#ps').onchange=$('#pr').oninput=ph;ph();

/* lab 2: Le Chatelier */
const HS=[];function lch(){const c=$('#lch');if(!c)return;const N=Math.max(HS.length,2),mx=Math.max(1,...HS.flatMap(p=>[p.n,p.h,p.a]))*1.1,X=i=>10+i/(N-1)*280,Y=v=>110-v/mx*100;c.innerHTML=[['n','var(--gold)'],['h','var(--mute)'],['a','var(--tq)']].map(([k,col])=>`<path d="${HS.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p[k]).toFixed(1)).join('')}" fill="none" stroke="${col}" stroke-width="2.5"/>`).join('')}
let K,s;const Q=()=>s.a*s.a/(s.n*s.h**3);
$('#le0').innerHTML=f('N2 + 3H2 ⇌ 2NH3 + 92 kJ');
function reset(){HS.length=0;window.__lb=0;s={n:1,h:3,a:2.6};K=Q();draw('الاتزان الابتدائي: اضغط على أي مؤثر.')}
function draw(m){HS.push({...s});if(HS.length>40)HS.shift();lch();$('#lb').innerHTML=[['n','N2'],['h','H2'],['a','NH3']].map(([k,n])=>`<div class="row"><span>${f(n)}</span><span>${s[k].toFixed(2)}</span></div><div class="bar"><i style="width:${Math.min(100,s[k]/8*100)}%"></i></div>`).join('');
$('#lm').textContent=m;$('#lk').innerHTML=`K<sub>c</sub> الحالية = ${K.toFixed(3)} &nbsp; Q = ${Q().toFixed(3)}`}
function relax(){let lo=-s.a/2,hi=Math.min(s.n,s.h/3);const g=x=>(s.a+2*x)**2-K*(s.n-x)*(s.h-3*x)**3;
for(let i=0;i<60;i++){const m=(lo+hi)/2;g(m)>0?hi=m:lo=m}const x=(lo+hi)/2;s.n-=x;s.h-=3*x;s.a+=2*x}
const B=[['+ N2',()=>s.n+=1],['+ H2',()=>s.h+=2],['+ NH3',()=>s.a+=1],['زيادة الضغط',()=>{for(const k in s)s[k]*=2}],['تقليل الضغط',()=>{for(const k in s)s[k]/=2}],['رفع الحرارة',()=>K*=.5],['خفض الحرارة',()=>K*=2],['عامل حفاز',()=>{}]];
$('#lbt').innerHTML=B.map((b,i)=>`<button class="btn" data-i="${i}">${f(b[0])}</button>`).join('')+'<button class="btn p" data-i="r">إعادة</button>';
$('#lbt').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;if(i==='r')return reset();
if(window.__lb)return;window.__lb=1;B[i][1]();const r=Q()/K,d=i==7?'العامل الحفاز بيسرّع الوصول للاتزان بس، ومبيغيّرش موضعه ولا قيمة Kc.':Math.abs(r-1)<.002?'مفيش تغيّر في موضع الاتزان.':r<1?'Q أقل من K: الاتزان بينزاح ناحية النواتج (يكوّن NH3).':'Q أكبر من K: الاتزان بينزاح ناحية المتفاعلات.';
draw('لحظة الإجهاد… '+d);setTimeout(()=>{relax();draw('رجع الاتزان. '+d);window.__lb=0},900)};reset();

/* lab 3: galvanic */
const M={Li:['ليثيوم',-3.04,1],K:['بوتاسيوم',-2.93,1],Ca:['كالسيوم',-2.87,2],Na:['صوديوم',-2.71,1],Mg:['مغنيسيوم',-2.37,2],Al:['ألومنيوم',-1.66,3],Zn:['زنك',-.76,2],Cr:['كروم',-.74,3],Fe:['حديد',-.44,2],Ni:['نيكل',-.25,2],Sn:['قصدير',-.14,2],Pb:['رصاص',-.13,2],Cu:['نحاس',.34,2],Ag:['فضة',.80,1],Hg:['زئبق',.85,2],Au:['ذهب',1.50,3]};
const opts=Object.keys(M).map(k=>`<option value="${k}">${M[k][0]} (${k})</option>`).join('');
$('#g1').innerHTML=$('#g2').innerHTML=opts;$('#g1').value='Zn';$('#g2').value='Cu';
const gcd=(a,b)=>b?gcd(b,a%b):a,c1=n=>n>1?n:'';
function gal(){let a=$('#g1').value,c=$('#g2').value;
if(a===c){$('#go').innerHTML='<div class="msg">اختار فلزين مختلفين عشان تتكون خلية.</div>';return}
if(M[a][1]>M[c][1])[a,c]=[c,a];
const n1=M[a][2],n2=M[c][2],L=n1*n2/gcd(n1,n2),ca=L/n1,cc=L/n2;
$('#ta').textContent=a;$('#tcat').textContent=c;
$('#go').innerHTML=`<div class="big">${(M[c][1]-M[a][1]).toFixed(2)} V</div><p>الجهد القياسي للخلية</p>
<p>الأنود: ${M[a][0]} — الكاثود: ${M[c][0]}</p>
<div class="f">${f(`${a} → ${a}^{${c1(n1)}+} + ${c1(n1)}e^{-}`)}</div><div class="f">${f(`${c}^{${c1(n2)}+} + ${c1(n2)}e^{-} → ${c}`)}</div>
<div class="f">${f(`${c1(ca)}${a} + ${c1(cc)}${c}^{${c1(n2)}+} → ${c1(ca)}${a}^{${c1(n1)}+} + ${c1(cc)}${c}`)}</div>
<div class="f">${f(`${a} | ${a}^{${c1(n1)}+} || ${c}^{${c1(n2)}+} | ${c}`)}</div>`}
$('#g1').onchange=$('#g2').onchange=gal;gal();
{const R=[...Object.entries(M).map(([k,v])=>[k,v[0],v[1],v[2]]),['H','هيدروجين',0,1]].sort((a,b)=>a[2]-b[2]);let pk=0;
$('#es').innerHTML=R.map(([k,nm,E,n])=>{const h=k==='H',q=n>1?n:'';return `<div data-k="${h?'':k}"><b>${h?'H₂':k}</b><span>${f(h?'2H^{+} + 2e^{-} → H2':`${k}^{${q}+} + ${q}e^{-} → ${k}`)} <small style="color:var(--mute)">${nm}</small></span><span>${E>0?'+':''}${E.toFixed(2)}</span></div>`}).join('');
$('#es').onclick=e=>{const r=e.target.closest('[data-k]');if(!r||!r.dataset.k)return;$(pk?'#g2':'#g1').value=r.dataset.k;pk^=1;gal();$$('#es [data-k]').forEach(x=>x.style.background=x.dataset.k===$('#g1').value?'color-mix(in srgb,var(--tq) 28%,transparent)':x.dataset.k===$('#g2').value?'color-mix(in srgb,var(--gold) 28%,transparent)':'')}}

/* lab: ion tests */
const L='#cfe8f5',W='#f4f6f8';
const IT=[
['كربونات CO₃²⁻',L,[['حمض HCl المخفف',L,0,1,0,'فوران غاز عديم الرائحة (CO₂).',['Na2CO3 + 2HCl → 2NaCl + H2O + CO2↑']],['تمرير الغاز في ماء الجير','#e6edf2',0,0,0,'ماء الجير بيتعكّر (راسب أبيض).',['CO2 + Ca(OH)2 → CaCO3↓ + H2O']]]],
['كبريتيت SO₃²⁻',L,[['حمض HCl المخفف',L,0,1,0,'غاز SO₂ سام ومهيّج للجهاز التنفسي؛ لا يُستنشق.',['Na2SO3 + 2HCl → 2NaCl + H2O + SO2↑']],['ورقة ثنائي كرومات البوتاسيوم المحمضة',L,0,1,0,'الورقة تتحول من البرتقالي للأخضر.',['K2Cr2O7 + 3SO2 + H2SO4 → K2SO4 + Cr2(SO4)3 + H2O']]]],
['كبريتيد S²⁻',L,[['حمض HCl المخفف',L,0,1,0,'غاز H₂S شديد السمية؛ لا يُشم ولا يُستنشق.',['Na2S + 2HCl → 2NaCl + H2S↑']],['ورقة خلات الرصاص II',L,0,1,0,'الورقة بتسوَدّ.',['(CH3COO)2Pb + H2S → PbS↓ + 2CH3COOH']]]],
['كبريتات SO₄²⁻',L,[['محلول BaCl2',L,W,0,0,'راسب أبيض من BaSO₄.',['Na2SO4 + BaCl2 → BaSO4↓ + 2NaCl']],['حمض HCl المخفف',L,W,0,0,'الراسب لا يذوب في الحمض.',[]]]],
['كلوريد Cl⁻',L,[['محلول AgNO3',L,W,0,0,'راسب أبيض مقطّع من AgCl.',['NaCl + AgNO3 → AgCl↓ + NaNO3']],['محلول النشادر',L,0,0,0,'الراسب بيذوب.',['AgCl + 2NH4OH → [Ag(NH3)2]Cl + 2H2O']]]],
['نيترات NO₃⁻','#d9eadf',[['محلول كبريتات حديد II','#cfe3d3',0,0,0,'اتضاف المحلول لعينة النترات.',[]],['H2SO4 المركز على جدار الأنبوبة','#cfe3d3',0,0,1,'حلقة بنية عند سطح الفصل.',['6FeSO4 + 2HNO3 + 3H2SO4 → 3Fe2(SO4)3 + 2NO + 4H2O','FeSO4 + NO → [Fe(NO)]SO4']]]],
['نحاس Cu²⁺','#a9d4ee',[['محلول NaOH','#bfe0f2','#4f9bd9',0,0,'راسب أزرق من Cu(OH)₂.',['Cu^{2+} + 2OH^{-} → Cu(OH)2↓']],['زيادة من النشادر','#1b4fd1',0,0,0,'الراسب بيذوب ويظهر لون أزرق غامق.',['Cu(OH)2 + 4NH3 → [Cu(NH3)4]^{2+} + 2OH^{-}']]]],
['حديد Fe³⁺','#f0d9a8',[['محلول NaOH','#f0e0b8','#8a3b12',0,0,'راسب بني محمر من Fe(OH)₃.',['Fe^{3+} + 3OH^{-} → Fe(OH)3↓']]]],
['حديد Fe²⁺','#d6ead6',[['محلول NaOH','#d8ecd8','#6f8f55',0,0,'راسب أخضر من Fe(OH)₂.',['Fe^{2+} + 2OH^{-} → Fe(OH)2↓']],['تعريضه للهواء','#d8ecd8','#8a3b12',0,0,'بيتحول للبني المحمر.',['4Fe(OH)2 + O2 + 2H2O → 4Fe(OH)3']]]],
['ألومنيوم Al³⁺',L,[['محلول NaOH',L,W,0,0,'راسب أبيض جيلاتيني.',['Al^{3+} + 3OH^{-} → Al(OH)3↓']],['زيادة من NaOH',L,0,0,0,'الراسب بيذوب.',['Al(OH)3 + NaOH → NaAlO2 + 2H2O']]]],
['أمونيوم NH₄⁺',L,[['NaOH مع التسخين',L,0,1,0,'يتصاعد NH₃؛ يغيّر ورقة عباد الشمس الحمراء المبللة إلى الأزرق. لا يُستنشق.',['NH4Cl + NaOH → NaCl + H2O + NH3↑']]]],
['رصاص Pb²⁺',L,[['حمض HCl المخفف',L,W,0,0,'راسب أبيض من PbCl₂.',['Pb^{2+} + 2Cl^{-} → PbCl2↓']],['التسخين',L,0,0,0,'الراسب بيذوب في الماء الساخن.',[]]]]];
let ist=0,mys=0,gd=0;const cur=()=>IT[$('#is').value==='?'?mys:$('#is').value];
$('#is').innerHTML=IT.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('')+'<option value="?">🎲 عينة مجهولة (تحدّي)</option>';
function ionBtn(){const s=cur()[2][ist];$('#ib').disabled=!s;$('#ib').textContent=s?'أضف: '+s[0]:'خلّصت خطوات الكشف';
if(!s&&$('#is').value==='?'&&!gd){gd=1;$('#io').insertAdjacentHTML('beforeend','<div class="msg"><b>إيه الأيون في العينة؟</b><br><select id="gs">'+IT.map((t,i)=>'<option value="'+i+'">'+t[0]+'</option>').join('')+'</select> <button class="btn p" id="gb">تأكيد</button><div id="gr" style="margin-top:8px"></div></div>');
$('#gb').onclick=()=>{const ok=+$('#gs').value===mys,t=IT[mys],ex=t[2].map((step,i)=>'<p><b>'+step[0]+'</b>: '+step[5]+'</p>'+step[6].map(eq=>'<div class="f">'+f(eq)+'</div>').join('')).join('');$('#gr').innerHTML=(ok?'✅ إجابة صحيحة! دي عينة '+t[0]+'.':'❌ الإجابة مش صحيحة. العينة كانت '+t[0]+'.')+'<div class="msg"><b>تفسير كل خطوة:</b>'+ex+'</div>'}}}
const Z=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const FX=[[{g:1},{g:1,lime:1}],[{g:1},{g:1,paper:['ثنائي كرومات البوتاسيوم المحمضة','#f08a24','#4c8f3a']}],[{g:1},{g:1,paper:['خلات الرصاص II','#f4f4ee','#16130f']}],[{},{}],[{},{}],[{},{}],[{},{}],[{}],[{},{}],[{},{}],[{g:1,heat:1,paper:['عباد شمس حمراء مبللة','#d9433f','#3a66d1']}],[{},{heat:1}]];
let fxGas=0,fxLime=0,fxHasP=0;
function fxMk(p,cls,x0,x1,y,tag,at){const c=document.createElementNS(NS,tag||'circle');c.setAttribute('cx',x0+Math.random()*(x1-x0));c.setAttribute('cy',y);if(tag){c.setAttribute('rx',5);c.setAttribute('ry',3)}else c.setAttribute('r',1.5+Math.random()*2.5);c.setAttribute('class',cls);Z(p).appendChild(c);setTimeout(()=>c.remove(),2400)}
setInterval(()=>{if(document.hidden||!$('#v-labs').classList.contains('on')||!fxGas||!Z('fxB'))return;fxMk('fxB','fxb',126,174,285);if(fxLime)fxMk('fxB2','fxb2',240,264,268);else if(Math.random()<.6)fxMk('fxG','fxw',138,160,62,'ellipse')},520);
function fxFlakes(c){const g=Z('fxFl');g.innerHTML='';for(let i=0;i<34;i++){const e=document.createElementNS(NS,'circle'),y0=175+Math.random()*80;e.setAttribute('cx',124+Math.random()*52);e.setAttribute('cy',y0);e.setAttribute('r',1.8+Math.random()*2.4);e.setAttribute('fill',c);e.setAttribute('stroke','#4f6a7a');e.setAttribute('stroke-width','.8');e.style.transition='transform '+(2+Math.random()*3)+'s ease-in';g.appendChild(e);const d=288-y0-Math.random()*10;setTimeout(()=>e.style.transform='translateY('+d+'px)',60)}/* الراسب يظل ظاهرًا حتى إعادة العينة أو ذوبانه. */}
function fxApply(s,fx){Z('fxL').style.fill=s[1];
if(s[2]){Z('fxP').style.fill=s[2];if(fxHasP){Z('fxFl').querySelectorAll('circle').forEach(e=>e.setAttribute('fill',s[2]))}if(!fxHasP){fxHasP=1;const T=Z('fxT');T.style.transition='none';T.style.fill=s[2];T.style.opacity=.95;void T.getBoundingClientRect();T.style.transition='';T.style.opacity=0;Z('fxP').style.transform='scaleY(1)';fxFlakes(s[2])}}
else if(fxHasP){fxHasP=0;Z('fxP').style.transform='scaleY(0)';Z('fxFl').innerHTML=''}
fxGas=(fx.g||s[3])?1:0;fxLime=fx.lime?1:0;Z('fxR').style.opacity=s[4]?.9:0;Z('fxF').style.opacity=fx.heat?1:0;Z('fxSt').style.opacity=Z('fxLm').style.opacity=fx.lime?1:0;
if(fx.lime)setTimeout(()=>Z('fxM').style.opacity=.92,1600);
const P=Z('fxPapR');if(fx.paper){P.style.transition='none';P.style.fill=fx.paper[1];void P.getBoundingClientRect();P.style.transition='';Z('fxPap').style.opacity=1;Z('fxPapT').textContent='ورقة '+fx.paper[0];setTimeout(()=>P.style.fill=fx.paper[2],1300)}else Z('fxPap').style.opacity=0}
function ionReset(){if($('#is').value==='?')mys=Math.random()*IT.length|0;const t=cur();ist=0;gd=0;fxHasP=0;fxGas=0;fxLime=0;Z('fxL').style.fill=t[1];Z('fxP').style.transform='scaleY(0)';['fxT','fxR','fxPap','fxSt','fxLm','fxM','fxF','fxDr'].forEach(k=>Z(k).style.opacity=0);Z('fxB').innerHTML=Z('fxB2').innerHTML=Z('fxG').innerHTML=Z('fxFl').innerHTML='';Z('fxLbl').textContent='';
$('#io').innerHTML='<div class="msg">العينة جاهزة. اضغط لإضافة الكاشف وراقب الأنبوبة.</div>';ionBtn()}
function ionStep(){const i=$('#is').value==='?'?mys:+$('#is').value,s=cur()[2][ist],fx=(FX[i]||[])[ist]||{};if(!s)return;ist++;$('#ib').disabled=true;
Z('fxLbl').textContent=s[0];Z('fxDr').style.opacity=1;const d=Z('fxDp');d.classList.remove('go');void d.getBoundingClientRect();d.classList.add('go');
setTimeout(()=>{Z('fxDr').style.opacity=0;fxApply(s,fx);$('#io').insertAdjacentHTML('beforeend',`<div class="msg"><b>${s[0]}:</b> ${s[5]}${s[6].map(e=>`<div class="f">${f(e)}</div>`).join('')}</div>`);ionBtn()},1000)}
$('#is').onchange=$('#ir').onclick=ionReset;$('#ib').onclick=ionStep;ionReset();

/* lab: titration */
const Ca=.1,Vb=25;let Cb;
const IND={
pp:{color:p=>p<8.2?'rgba(225,238,248,.5)':`rgba(226,43,134,${Math.min(.9,.15+(p-8.2)/1.8*.75)})`,name:'الفينولفثالين',note:'عديم اللون في الوسط الحمضي، ويتحول إلى وردي في الوسط القاعدي (مدى التحول التقريبي 8.2–10).'},
mo:{color:p=>p<3.1?'#e2412f':p>4.4?'#f2c230':'#ee8a2e',name:'الميثيل البرتقالي',note:'أحمر في الوسط الحمضي، وبرتقالي أثناء التحول، وأصفر بعد التحول (مدى 3.1–4.4).'},
litmus:{color:p=>p<4.5?'#e34b55':p>8.3?'#3976dc':'#8d65b5',name:'عباد الشمس',note:'أحمر في الوسط الحمضي، وأزرق في الوسط القاعدي، وبنفسجي قرب التعادل؛ لذلك يعطي تقديرًا عامًا لطبيعة الوسط.'},
btb:{color:p=>p<6?'#e8cf35':p>7.6?'#3188d7':'#45b98a',name:'أزرق البروموثيمول',note:'أصفر في الوسط الحمضي، وأخضر قرب التعادل، وأزرق في الوسط القاعدي (مدى التحول التقريبي 6.0–7.6).'},mr:{color:p=>p<4.4?'#e34b55':p>6.2?'#f2c230':'#ee8a2e',name:'أحمر الميثيل',note:'أحمر في الوسط الحمضي، وبرتقالي أثناء التحول، وأصفر في الوسط الأقل حمضية (مدى التحول 4.4–6.2).'}
};
const phS=v=>{const d=Cb*Vb-Ca*v,t=Vb+v;return Math.abs(d)<1e-9?7:d>0?14+Math.log10(d/t):-Math.log10(-d/t)};
let WK=0;const phAt=v=>{if(!WK)return phS(v);const nb=Cb*Vb,na=Ca*v,t=Vb+v,Kb=1.8e-5;if(v===0)return 14+Math.log10(Math.sqrt(Kb*Cb));if(Math.abs(na-nb)<1e-9)return -Math.log10(Math.sqrt(1e-14/Kb*nb/t));return na<nb?14-(-Math.log10(Kb)+Math.log10(na/(nb-na))):-Math.log10((na-nb)/t)};flask($('#tf'),'t');
function tit(){const v=+$('#tv').value,p=phAt(v);$('#tvv').textContent=v.toFixed(1);
const ind=IND[$('#ti').value];$('.liq',$('#tf')).style.fill=ind.color(p);$('#tindmsg').textContent=ind.name+': '+ind.note+(WK?' المؤشر الأقرب لمدى تكافؤ قاعدة ضعيفة مع حمض قوي هنا هو أحمر الميثيل (4.4–6.2).':' في معايرة حمض قوي بقاعدة قوية، الأزرق البروموثيمول مناسب لقفزة pH حول 7.');$('#tbu').style.height=(100-v/40*100)+'%';$('#tph').textContent='pH = '+p.toFixed(2);
$('#tcp').setAttribute('d',(window.TD||[]).slice(0,Math.floor(v/.5)+1).join(''));$('#tcd').setAttribute('cx',v/40*300);$('#tcd').setAttribute('cy',160-Math.max(0,Math.min(14,p))/14*160)}
function tnew(){Cb=+(.06+Math.random()*.08).toFixed(3);let d='';for(let v=0;v<=40;v+=.5)d+=(v?'L':'M')+(v/40*300).toFixed(1)+' '+(160-phAt(v)/14*160).toFixed(1);
window.TD=d.split(/(?=[ML])/);$('#tv').value=0;$('#tmsg').textContent='حرّك الحجم لحد ما يتغير لون الدليل، وبعدها اضغط احسب.';tit()}
$('#tv').oninput=$('#ti').onchange=tit;$('#tnew').onclick=tnew;$('#tk').onchange=()=>{WK=+$('#tk').value;tnew()};
$('#tcalc').onclick=()=>{const v=+$('#tv').value,ve=Cb*Vb/Ca;if(v<1){$('#tmsg').textContent='أضف الحمض تدريجيًا وحدد حجم نقطة التكافؤ أولًا.';return}
if(Math.abs(v-ve)>.5){$('#tmsg').innerHTML=(v<ve?'لسه قبل نقطة التكافؤ؛ زوّد الحمض تدريجيًا.':'عدّيت نقطة التكافؤ؛ راجع المنحنى وحدد نقطة الانعطاف.')+'<br>القراءة الحالية: '+v.toFixed(1)+' mL. لا تحسب التركيز قبل تحديد حجم التكافؤ من المنحنى.';return}
const m=Ca*v/Vb;
$('#tmsg').innerHTML='<span dir="ltr">M(base) × V(base) = M(acid) × V(eq)<br>M(base) = (0.1 × '+v.toFixed(1)+') / 25 = <b>'+m.toFixed(4)+'</b></span> مول/لتر<br>أنت قريب من نقطة التكافؤ؛ دي قيمة التركيز التجريبية التقريبية.'+(WK?'<br>ملحوظة: تكافؤ قاعدة ضعيفة مع حمض قوي يكون الوسط عنده حمضيًا (pH أقل من 7).':'')};
tnew();


/* master interactive simulations */
const simDefs={
 rate:{a:'تركيز A (مول/لتر)',b:'ثابت السرعة k',formula:'Rate = k[A]',concept:'في نموذج رتبة أولى: السرعة تتناسب طرديًا مع تركيز A وثابت السرعة.',challenge:'ضاعف تركيز A مع ثبات k؛ ماذا يحدث للسرعة؟',calc:(a,b)=>`معدل نسبي = k × [A] = ${b.toFixed(1)} × ${a.toFixed(1)} = <strong>${(a*b).toFixed(3)}</strong> وحدة نسبية. مضاعفة التركيز تضاعف السرعة في هذا النموذج.`},
 gas:{a:'درجة الحرارة (كلفن)',b:'الضغط (atm)',formula:'V = nRT / P',concept:'قانون الغاز المثالي يربط الضغط والحجم ودرجة الحرارة وكمية الغاز.',challenge:'ارفع الحرارة مع ثبات الضغط ولاحظ الحجم.',calc:(a,b)=>{let v=.082057*1*a/b;return `لـ 1 mol: V = nRT/P = <strong>${v.toFixed(2)} L</strong> عند ${a.toFixed(0)} K و${b.toFixed(1)} atm.`}},
 faraday:{a:'شدة التيار (A)',b:'الزمن (دقيقة)',formula:'m = MIt / (nF)',concept:'كمية المادة المترسبة تتناسب مع الشحنة الكهربية المارة.',challenge:'ضاعف الزمن مع ثبات التيار؛ كيف تتغير الكتلة؟',calc:(a,b)=>{let m=63.5*a*b*60/(2*96500);return `ترسيب النحاس الثنائي: m = <strong>${m.toFixed(4)} g Cu</strong> (باستخدام M=63.5 و n=2).`}},
 solubility:{a:'[Ag⁺] (mol/L)',b:'[Cl⁻] (mol/L)',formula:'Qsp = [Ag⁺][Cl⁻]',concept:'نقارن حاصل ضرب الأيونات Qsp بقيمة Ksp؛ لمحلول AgCl عند 25°C نستخدم تقريبًا 1.8×10⁻¹⁰.',challenge:'ارفع تركيز أحد الأيونين حتى يتجاوز Qsp قيمة Ksp.',calc:(a,b)=>{let q=a*b,k=1.8e-10;return `Qsp = <strong>${q.toExponential(3)}</strong>. ${q>k?'Qsp > Ksp: المحلول فوق مشبع ويُتوقع ترسيب AgCl.':q<k?'Qsp < Ksp: لا يحدث ترسيب وفق هذه المقارنة.':'Qsp = Ksp: حالة تشبع.'}`}},
 buffer:{a:'[الملح] (mol/L)',b:'[الحمض] (mol/L)',formula:'pH = pKa + log([A⁻]/[HA])',concept:'المحلول المنظم يقاوم تغير pH عند إضافة كميات صغيرة من حمض أو قاعدة.',challenge:'اجعل تركيز الملح مساويًا لتركيز الحمض؛ يصبح pH قريبًا من pKa.',calc:(a,b)=>`باعتبار pKa لحمض الإيثانويك = 4.76: pH = <strong>${(4.76+Math.log10(a/b)).toFixed(2)}</strong>. نموذج هندرسون–هاسلباخ تقريبي.`},
 dilution:{a:'التركيز الابتدائي M₁',b:'الحجم النهائي V₂ (mL)',formula:'M₁V₁ = M₂V₂',concept:'عند التخفيف بالماء تظل كمية المذاب ثابتة بينما يقل التركيز.',challenge:'زِد الحجم النهائي للضعف؛ ماذا يحدث للتركيز؟',calc:(a,b)=>`إذا كان V₁ = 10 mL: M₂ = M₁V₁/V₂ = <strong>${(a*10/b).toFixed(4)} mol/L</strong>.`},
 yield:{a:'الناتج الفعلي (g)',b:'الناتج النظري (g)',formula:'% yield = (actual / theoretical) × 100',concept:'المردود المئوي يقارن الناتج الفعلي بأقصى ناتج نظري محسوب.',challenge:'اجعل الناتج الفعلي مساويًا للنظري؛ تحصل على 100%.',calc:(a,b)=>`المردود المئوي = <strong>${(a/b*100).toFixed(2)}%</strong>.`},
 equilibrium:{a:'تركيز المتفاعلات (نسبي)',b:'تركيز النواتج (نسبي)',formula:'للتفاعل 2A ⇌ 2B: Q = [B]²/[A]²',concept:'نقارن Q بـ K لتحديد اتجاه الانزياح، ولا تتغير K إلا بتغير درجة الحرارة.',challenge:'قارن Q بقيمة K المفترضة 1.0.',calc:(a,b)=>{let q=b*b/(a*a);return `Q = <strong>${q.toFixed(3)}</strong> مقابل K=1. ${q>1?'Q > K: ينزاح عكسيًا نحو المتفاعلات.':q<1?'Q < K: ينزاح طرديًا نحو النواتج.':'Q = K: النظام عند الاتزان.'}`}}
};
function configureSim(){const k=$('#simType').value,A=$('#simA'),B=$('#simB');const cfg={rate:[.1,2,.1,1,.1,3,.1,1],gas:[200,1000,10,300,.2,5,.1,1],faraday:[.1,5,.1,1,1,60,1,10],solubility:[1e-6,1e-4,1e-6,1e-5,1e-6,1e-4,1e-6,1e-5],buffer:[.1,2,.1,1,.1,2,.1,1],dilution:[.1,2,.1,1,10,1000,10,100],yield:[.1,2,.1,1,.1,3,.1,1],equilibrium:[.1,2,.1,1,.1,2,.1,1]}[k];A.min=cfg[0];A.max=cfg[1];A.step=cfg[2];A.value=cfg[3];B.min=cfg[4];B.max=cfg[5];B.step=cfg[6];B.value=cfg[7];updateSim()}
function updateSim(){let k=$('#simType').value,d=simDefs[k],a=+$('#simA').value,b=+$('#simB').value;$('#simALabel').firstChild.textContent=d.a+': ';$('#simBLabel').firstChild.textContent=d.b+': ';$('#simAOut').textContent=k==='solubility'?a.toExponential(1):a.toFixed(1);$('#simBOut').textContent=k==='solubility'?b.toExponential(1):b.toFixed(1);$('#simFormula').textContent=d.formula;$('#simConcept').textContent=d.concept;$('#simChallenge').textContent=d.challenge;$('#simResult').innerHTML=d.calc(a,b);chart(k,a,b)}
$('#simType').onchange=configureSim;$('#simA').oninput=updateSim;$('#simB').oninput=updateSim;
configureSim();

/* live charts */
var CHT;
function chart(k,a,b){const c=$('#sc');if(!c)return;if(!CHT||!CHT[k]){c.style.display='none';return}
const d=CHT[k],[x0,x1]=d.x,N=60,xs=[...Array(N+1)].map((_,i)=>x0+(x1-x0)*i/N),ys=xs.map(x=>d.y(x,a,b)),y1=Math.max(...ys)*1.1||1,X=x=>40+(x-x0)/(x1-x0)*265,Y=y=>140-y/y1*125,dx=d.live?x0+tt*(x1-x0):d.cur(a,b),dy=d.y(dx,a,b);c.style.display='block';
c.innerHTML=`<path d="M40 10V140H305" fill="none" stroke="var(--mute)"/><path d="${xs.map((x,i)=>(i?'L':'M')+X(x).toFixed(1)+' '+Y(ys[i]).toFixed(1)).join('')}" fill="none" stroke="var(--tq)" stroke-width="2.5"/><line x1="${X(dx)}" x2="${X(dx)}" y1="${Y(dy)}" y2="140" stroke="var(--gold)" stroke-dasharray="3"/><circle cx="${X(dx)}" cy="${Y(dy)}" r="6" fill="var(--gold)"/><text x="305" y="158" text-anchor="end" fill="var(--mute)" font-size="11">${d.xl}</text><text x="44" y="12" fill="var(--mute)" font-size="11">${d.yl}</text><text x="${Math.min(X(dx)+8,215)}" y="${Math.max(Y(dy)-9,26)}" fill="var(--ink)" font-size="11" font-weight="700">(${dx.toPrecision(3)} ، ${dy.toPrecision(3)})</text>`}
CHT={rate:{x:[0,5],y:(t,a,b)=>a*Math.exp(-b*t),live:1,xl:'الزمن (ث)',yl:'[A] تركيز A (mol/L)'},
gas:{x:[200,1000],y:(T,a,P)=>.082057*T/P,cur:a=>a,xl:'درجة الحرارة (K)',yl:'الحجم V (L) عند الضغط المختار'},
faraday:{x:[0,60],y:(t,a)=>63.5*a*t*60/(2*96500),cur:(a,b)=>b,xl:'الزمن (دقيقة)',yl:'كتلة Cu المترسبة (g)'},
dilution:{x:[10,1000],y:(v,a)=>a*10/v,cur:(a,b)=>b,xl:'الحجم النهائي V₂ (mL)',yl:'التركيز M₂ (mol/L)'},
buffer:{x:[.1,2],y:(x,a,b)=>4.76+Math.log10(x/b),cur:a=>a,xl:'[الملح] mol/L',yl:'pH'},
yield:{x:[.1,3],y:(x,a,b)=>x/b*100,cur:a=>a,xl:'الناتج الفعلي (g)',yl:'% المردود'},
solubility:{x:[1e-6,1e-4],y:(x,a,b)=>x*b/1.8e-10,cur:a=>a,xl:'[Ag⁺] mol/L',yl:'Qsp/Ksp (أكبر من 1 = ترسيب)'},
equilibrium:{x:[.1,2],y:(x,a,b)=>b*b/(x*x),cur:a=>a,xl:'تركيز المتفاعلات',yl:'Q (مقارنة بـ K=1)'}};
let tt=.5;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(document.hidden||!$('#v-labs').classList.contains('on')||$('#simType').value!=='rate')return;tt=(tt+.01)%1;chart('rate',+$('#simA').value,+$('#simB').value)},320);
updateSim();

/* motion */
(function(){const hero=$('.hero'),pt=$('#port'),c=$('#bg'),x=c.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let w,h,A=[],mx=-999,my=-999;
const h1=$('h1',hero);h1.innerHTML=h1.textContent.split(' ').map((t,i)=>`<span class="w" style="--d:${i}">${t}</span>`).join(' ');
if(rm)$('.orb').pauseAnimations();
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;
hero.style.setProperty('--gx',mx/r.width*100+'%');hero.style.setProperty('--gy',my/r.height*100+'%');pt.style.setProperty('--rx',(mx/r.width-.5)*2);pt.style.setProperty('--ry',(my/r.height-.5)*2)});
hero.addEventListener('pointerleave',()=>{mx=my=-999});
function rs(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;A=Array.from({length:Math.max(10,Math.round(w*h/(innerWidth<=760?22000:14000)))},(_,i)=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:2+Math.random()*3,k:i%3}))}
function draw(){if(!w||!$('#v-home').classList.contains('on'))return;x.clearRect(0,0,w,h);const cs=getComputedStyle(root),C=['--tq','--gold','--mute'].map(k=>cs.getPropertyValue(k).trim());
A.forEach((a,i)=>{const dx=a.x-mx,dy=a.y-my,d=Math.hypot(dx,dy);if(d>0&&d<150){a.x+=dx/d*(1-d/150)*1.2;a.y+=dy/d*(1-d/150)*1.2}
a.x=(a.x+a.vx+w)%w;a.y=(a.y+a.vy+h)%h;x.fillStyle=x.strokeStyle=C[a.k];x.globalAlpha=.85;x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill();
if(a.k===1){x.globalAlpha=.35;x.beginPath();x.arc(a.x,a.y,a.r+4,0,7);x.stroke()}
for(let j=i+1;j<A.length;j++){const e=Math.hypot(a.x-A[j].x,a.y-A[j].y);if(e<115){x.globalAlpha=(1-e/115)*.5;x.strokeStyle=C[0];x.beginPath();x.moveTo(a.x,a.y);x.lineTo(A[j].x,A[j].y);x.stroke()}}
if(d<170){x.globalAlpha=(1-d/170)*.7;x.strokeStyle=C[1];x.beginPath();x.moveTo(a.x,a.y);x.lineTo(mx,my);x.stroke()}})}
addEventListener('resize',()=>{rs();draw()});rs();
let heroRAF=0;
function stopHero(){if(heroRAF){cancelAnimationFrame(heroRAF);heroRAF=0}}
function startHero(){if(rm||document.hidden||!$('#v-home').classList.contains('on')||heroRAF)return;const loop=()=>{if(document.hidden||!$('#v-home').classList.contains('on')){heroRAF=0;return}draw();heroRAF=requestAnimationFrame(loop)};heroRAF=requestAnimationFrame(loop)}
if(rm){draw()}else{startHero();addEventListener('kareem:route',()=>{if($('#v-home').classList.contains('on'))startHero();else stopHero()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHero();else startHero()})}
})();

route();
try{
const AM={H:1,He:4,Li:7,Be:9,B:11,C:12,N:14,O:16,F:19,Ne:20,Na:23,Mg:24,Al:27,Si:28,P:31,S:32,Cl:35.5,Ar:40,K:39,Ca:40,Cr:52,Mn:55,Fe:56,Co:59,Ni:59,Cu:63.5,Zn:65,Br:80,Ag:108,Sn:119,I:127,Ba:137,Au:197,Hg:201,Pb:207};
function parse(s){s=s.replace(/\s/g,'').replace(/[₀-₉]/g,c=>c.charCodeAt(0)-8320);const out={};
s.split(/[·.*]/).forEach((part,pi)=>{let m=1;const mm=part.match(/^(\d+)(.*)$/);if(pi&&mm){m=+mm[1];part=mm[2]}
let i=0;const st=[{}],num=()=>{const j=i;while(/\d/.test(part[i]||''))i++;return i>j?+part.slice(j,i):1};
while(i<part.length){const c=part[i];
if(c==='('||c==='['){st.push({});i++}
else if(c===')'||c===']'){if(st.length<2)throw Error('أقواس غير متزنة');i++;const n=num(),g=st.pop(),t=st[st.length-1];for(const k in g)t[k]=(t[k]||0)+g[k]*n}
else if(/[A-Z]/.test(c)){let e=c;i++;if(/[a-z]/.test(part[i]||'')){e+=part[i];i++}if(!(e in AM))throw Error('عنصر غير معروف: '+e);const n=num(),t=st[st.length-1];t[e]=(t[e]||0)+n}
else throw Error('رمز غير مفهوم: '+c)}
if(st.length!==1)throw Error('أقواس غير متزنة');for(const k in st[0])out[k]=(out[k]||0)+st[0][k]*m});
if(!Object.keys(out).length)throw Error('اكتب صيغة صحيحة');return out}

/* balancer: Gauss-Jordan on the element matrix */
function balance(txt){const[Lh,Rh]=txt.split(/->|→|=/);if(!Rh)throw Error('اكتب المعادلة بالشكل: A + B -> C + D');
const sp=x=>x.split('+').map(t=>t.trim().replace(/^\d+\s*/,'')).filter(Boolean),l=sp(Lh),r=sp(Rh),all=[...l,...r],P=all.map(parse),els=[...new Set(P.flatMap(Object.keys))];
const M=els.map(e=>P.map((p,j)=>(p[e]||0)*(j<l.length?1:-1))),n=all.length,pc=[];let rk=0;
for(let c=0;c<n&&rk<M.length;c++){let p=rk;for(let i=rk;i<M.length;i++)if(Math.abs(M[i][c])>Math.abs(M[p][c]))p=i;if(Math.abs(M[p][c])<1e-9)continue;
[M[rk],M[p]]=[M[p],M[rk]];const d=M[rk][c];M[rk]=M[rk].map(v=>v/d);M.forEach((row,i)=>{if(i!==rk){const k=row[c];M[i]=row.map((v,j)=>v-k*M[rk][j])}});pc.push(c);rk++}
const fr=[...Array(n).keys()].filter(c=>!pc.includes(c));if(fr.length!==1)throw Error(fr.length?'المعادلة ليها أكتر من حل، راجع الصيغ.':'المعادلة دي مش قابلة للوزن، راجع الصيغ.');
let x=Array(n).fill(0);x[fr[0]]=1;pc.forEach((c,i)=>x[c]=-M[i][fr[0]]);if(x.every(v=>v<=1e-9))x=x.map(v=>-v);
for(let k=1;k<=120;k++){const y=x.map(v=>v*k);if(y.every(v=>v>.5&&Math.abs(v-Math.round(v))<1e-6)){const co=y.map(Math.round),fm=(a,o)=>a.map((s,i)=>(co[o+i]>1?co[o+i]:'')+s).join(' + ');return fm(l,0)+' → '+fm(r,l.length)}}
throw Error('المعادلة دي مش قابلة للوزن، راجع الصيغ.')}
const bal=()=>{try{$('#bo').innerHTML=f(balance($('#bi').value))}catch(e){$('#bo').textContent=e.message}};
const chipsFor=(id,arr,inp,fn)=>{$(id).innerHTML=arr.map(a=>`<button data-v="${a}">${a}</button>`).join('');$(id).onclick=e=>{if(e.target.dataset.v){$(inp).value=e.target.dataset.v;fn()}}};
window.__balance=balance;window.__molar=x=>Object.entries(parse(x)).reduce((t,[e,n])=>t+AM[e]*n,0);chipsFor('#bx',['Fe2O3 + CO -> Fe + CO2','Al + HCl -> AlCl3 + H2','C2H6 + O2 -> CO2 + H2O','KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2'],'#bi',bal);$('#bi').oninput=bal;bal();

/* molar mass + mole calculator */
let LM=0;
function mm(){try{const t=$('#mi').value.trim(),p=parse(t);LM=Object.entries(p).reduce((s,[e,n])=>s+AM[e]*n,0);
$('#mo').innerHTML=`<div class="big">${LM.toFixed(2)} <small style="font-size:1rem">جم/مول</small></div>`+Object.entries(p).map(([e,n])=>{const q=AM[e]*n/LM*100;return `<div class="row"><span>${e} × ${n}</span><span>${q.toFixed(1)}%</span></div><div class="bar"><i style="width:${q}%"></i></div>`}).join('')}
catch(e){LM=0;$('#mo').innerHTML=`<div class="msg">${e.message}</div>`}mol()}
function mol(){const g=+$('#mg').value;$('#mn').innerHTML=LM&&g>=0?`<span dir="ltr">n = m / M = ${g} / ${LM.toFixed(2)} = <b>${(g/LM).toFixed(4)}</b> mol ≈ ${sci(g/LM*6.022e23)} جسيم</span>`:'—'}
chipsFor('#mx',['CuSO4·5H2O','Na2CO3','Al2(SO4)3','Ca(OH)2','KMnO4'],'#mi',mm);$('#mi').oninput=mm;$('#mg').oninput=mol;mm();

/* equation challenge built from the library */
const QP=E.filter(e=>e[2].includes('→')&&!e[2].includes('⇌')&&!/ {3,}/.test(e[2])&&e[2].split('→').length===2);
let qs=0,qn=0,qk=0,qb=0,qc;try{qb=+localStorage.getItem('kq')||0}catch(_){}
const sh=a=>a.sort(()=>Math.random()-.5);
function qnext(){const c=QP[Math.random()*QP.length|0],[a,ans]=c[2].split('→').map(s=>s.trim()),opts=sh([...sh([...new Set(QP.map(e=>e[2].split('→')[1].trim()))].filter(p=>p!==ans)).slice(0,3),ans]);qc={c,ans,opts};
$('#qq').innerHTML=`<p class="tag">${U[c[0]]} — ${c[1]}</p><h3>إيه ناتج التفاعل ده؟</h3><div class="f">${f(a)} → ؟</div>`;
$('#qo').innerHTML=opts.map((o,i)=>`<button class="btn" data-i="${i}">${f(o)}</button>`).join('');$('#qf').innerHTML=''}
$('#qo').onclick=e=>{const b=e.target.closest('button[data-i]');if(!b||qc.done)return;qc.done=1;qn++;const ok=qc.opts[b.dataset.i]===qc.ans;ok?(qs++,qk++):qk=0;
$$('#qo button').forEach((x,i)=>{const r=qc.opts[i]===qc.ans,w=x===b&&!r;x.style.background=r?'#1f9d63':w?'#d64545':'';x.style.color=r||w?'#fff':''});
if(qk>qb){qb=qk;try{localStorage.setItem('kq',qb)}catch(_){}}
try{const st=JSON.parse(localStorage.getItem('kareemStudentStats')||'{}');st.attempts=(st.attempts||0)+1;st.correct=(st.correct||0)+(ok?1:0);st.streak=qk;st.bestStreak=Math.max(st.bestStreak||0,qk);st.lastStudy=new Date().toLocaleDateString('sv');localStorage.setItem('kareemStudentStats',JSON.stringify(st));}catch(_){}
if(window.refreshStudentDashboard)window.refreshStudentDashboard();
$('#qs').textContent=`النتيجة ${qs}/${qn} — السلسلة الحالية ${qk} 🔥 — أفضل سلسلة ${qb}`;
$('#qf').innerHTML=`<div class="msg"><b>${ok?'صح! ':'مش دقيق. '}</b>${qc.c[3]}</div><button class="btn p" id="qnx">السؤال التالي</button>`;$('#qnx').onclick=qnext};qnext();
/* periodic table */
const PT=[[1,'H','هيدروجين',1.008,1,1,4],[2,'He','هيليوم',4.003,18,1,6],[3,'Li','ليثيوم',6.94,1,2,0],[4,'Be','بريليوم',9.012,2,2,1],[5,'B','بورون',10.81,13,2,7],[6,'C','كربون',12.011,14,2,4],[7,'N','نيتروجين',14.007,15,2,4],[8,'O','أكسجين',15.999,16,2,4],[9,'F','فلور',18.998,17,2,5],[10,'Ne','نيون',20.18,18,2,6],[11,'Na','صوديوم',22.99,1,3,0],[12,'Mg','مغنيسيوم',24.305,2,3,1],[13,'Al','ألومنيوم',26.982,13,3,3],[14,'Si','سيليكون',28.086,14,3,7],[15,'P','فوسفور',30.974,15,3,4],[16,'S','كبريت',32.06,16,3,4],[17,'Cl','كلور',35.45,17,3,5],[18,'Ar','أرجون',39.948,18,3,6],[19,'K','بوتاسيوم',39.098,1,4,0],[20,'Ca','كالسيوم',40.078,2,4,1],[21,'Sc','سكانديوم',44.956,3,4,2],[22,'Ti','تيتانيوم',47.867,4,4,2],[23,'V','فاناديوم',50.942,5,4,2],[24,'Cr','كروم',51.996,6,4,2],[25,'Mn','منجنيز',54.938,7,4,2],[26,'Fe','حديد',55.845,8,4,2],[27,'Co','كوبالت',58.933,9,4,2],[28,'Ni','نيكل',58.693,10,4,2],[29,'Cu','نحاس',63.5,11,4,2],[30,'Zn','زنك',65.38,12,4,2],[31,'Ga','جاليوم',69.723,13,4,3],[32,'Ge','جرمانيوم',72.63,14,4,7],[33,'As','زرنيخ',74.922,15,4,7],[34,'Se','سيلينيوم',78.971,16,4,4],[35,'Br','بروم',79.904,17,4,5],[36,'Kr','كريبتون',83.798,18,4,6],[47,'Ag','فضة',107.87,11,5,2],[50,'Sn','قصدير',118.71,14,5,3],[53,'I','يود',126.9,17,5,5],[56,'Ba','باريوم',137.33,2,6,1],[79,'Au','ذهب',196.97,11,6,2],[80,'Hg','زئبق',200.59,12,6,2],[82,'Pb','رصاص',207.2,14,6,3]];
const CN=['فلز قلوي','فلز قلوي أرضي','فلز انتقالي','فلز ضعيف','لا فلز','هالوجين','غاز نبيل','شبه فلز'],CH2=[10,35,210,170,130,300,260,60],OR=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6],['5s',2],['4d',10],['5p',6],['6s',2],['4f',14],['5d',10],['6p',6]],SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';let fc=null;
function cfg(Z){let n=Z;const o=OR.map(([k,c])=>{const t=Math.min(n,c);n-=t;return [k,t]}),ex={24:['4s','3d'],29:['4s','3d'],47:['5s','4d'],79:['6s','5d']}[Z];
if(ex){o.find(x=>x[0]===ex[0])[1]--;o.find(x=>x[0]===ex[1])[1]++}
return o.filter(x=>x[1]).map(([k,c])=>k+[...String(c)].map(d=>SUP[d]).join('')).join(' ')}
$('#pl').innerHTML=CN.map((n,i)=>`<button data-c="${i}">${n}</button>`).join('');
$('#pt2').innerHTML=PT.map(e=>`<button class="pe" data-z="${e[0]}" data-c="${e[6]}" style="grid-column:${e[4]};grid-row:${e[5]};--h:${CH2[e[6]]}"><small>${e[0]}</small><b>${e[1]}</b></button>`).join('');
const hl=()=>{$$('.pe').forEach(b=>b.style.opacity=fc==null||+b.dataset.c===fc?1:.18);$$('#pl button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===fc))};
$('#pl').onclick=e=>{if(e.target.dataset.c!=null){fc=fc===+e.target.dataset.c?null:+e.target.dataset.c;hl()}};
$('#pt2').onclick=e=>{const b=e.target.closest('.pe');if(!b)return;$$('.pe').forEach(x=>x.setAttribute('aria-pressed',x===b));
const[Z,s,ar,m,g,p,c]=PT.find(x=>x[0]==b.dataset.z),v=g<3?g:g>12?(Z===2?2:g-10):null;
$('#pi').innerHTML=`<b style="font-size:1.4rem">${s}</b> — ${ar} <span class="tag">${CN[c]}</span><br>العدد الذري ${Z} • الكتلة الذرية ${m} • المجموعة ${g} • الدورة ${p}<br>إلكترونات التكافؤ: ${v??'—'}<div class="f" style="font-size:1rem">${cfg(Z)}</div><button class="btn" id="pm2">احسب الكتلة المولية لـ ${s}</button>`;
$('#pm2').onclick=()=>{$('#mi').value=s;mm();scrollTo(0,0)}};
}catch(e){console.error('tools',e)}



/* Reaction workbench: deterministic visual states driven by reaction models */
(function(){
 const root=document.getElementById('rxLab'); if(!root) return;
 const $r=id=>document.getElementById(id);
 const models={
  cu:{eq:'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',color:'#72a9d0',final:'#7cafd0',solid:'#b9e4f2',kind:'precip',ionA:'Cu²⁺',ionB:'OH⁻',name:'هيدروكسيد النحاس',start:'المحلول أزرق فاتح. عند إضافة أيونات الهيدروكسيد تبدأ نوى الراسب الأزرق في الظهور ثم تتجمع.',mid:'تتكون جسيمات راسب Cu(OH)₂ الأزرق وتزداد كثافتها مع استمرار الإضافة.',end:'اكتمل النموذج: راسب أزرق جيلاتيني موزع ثم يستقر تدريجيًا في قاع البيكر.'},
  ag:{eq:'AgNO₃ + NaCl → AgCl↓ + NaNO₃',color:'#d9e4e9',final:'#d8e0e3',solid:'#f2f4f3',kind:'precip',ionA:'Ag⁺',ionB:'Cl⁻',name:'كلوريد الفضة',start:'المحلولان شفافان تقريبًا. تبدأ الأيونات في الانتشار والاختلاط.',mid:'تتحد أيونات الفضة والكلوريد لتكوين جسيمات AgCl بيضاء دقيقة.',end:'اكتمل النموذج: زادت كمية الراسب الأبيض وبدأت الجسيمات في الترسب.'},
  lime:{eq:'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O',color:'#dce8ee',final:'#d4dfe3',solid:'#f1f0e8',kind:'gas-precip',ionA:'CO₂ الداخل',ionB:'Ca²⁺ / OH⁻',name:'كربونات الكالسيوم',start:'ماء الجير شفاف في البداية. فقاعات CO₂ الداخلة تنقل الغاز إلى المحلول؛ ثاني أكسيد الكربون هنا متفاعل وليس ناتجًا.',mid:'يذوب CO₂ ويتفاعل مع Ca(OH)₂، فتتكون جسيمات CaCO₃ البيضاء ويظهر التعكير تدريجيًا.',end:'اكتمل العرض: التعكير ناتج عن راسب CaCO₃. فائض CO₂ قد يذيب جزءًا من الراسب بتكوين Ca(HCO₃)₂؛ النموذج الحالي يشرح مرحلة التعكير الأولى ولا يحاكي اتزان الذوبان اللاحق.'},
  acid:{eq:'H⁺ + OH⁻ → H₂O',color:'#e8e8e8',final:'#e8e8e8',solid:null,kind:'neutral',ionA:'H⁺',ionB:'OH⁻',name:'ماء',start:'المحلولان في البداية منفصلان. تبدأ أيونات H⁺ وOH⁻ في الانتشار عند المزج.',mid:'تتحد أيونات الهيدروجين والهيدروكسيد لتكوين الماء، ويقترب الوسط من التعادل.',end:'اكتمل نموذج التعادل: لا يتكون راسب؛ التغير الأساسي هو استهلاك H⁺ وOH⁻.'},
  carbonate:{eq:'CO₃²⁻ + 2H⁺ → CO₂↑ + H₂O',color:'#c9dbe5',final:'#d9e7eb',solid:null,kind:'gas',ionA:'CO₃²⁻',ionB:'H⁺',name:'ثاني أكسيد الكربون',start:'تبدأ الأيونات في الاختلاط. في هذا النموذج يتكون غاز ثاني أكسيد الكربون.',mid:'تظهر فقاعات CO₂ وتصعد خلال السائل، ويزداد معدل ظهورها مع استمرار التفاعل.',end:'اكتمل النموذج: تصاعدت الفقاعات ثم قلت مع استهلاك المتفاعلات.'}
 };
Object.assign(models,{
  feS:{eq:"Fe + S → FeS",color:"#b9a16b",final:"#5d5140",solid:"#a99a80",kind:"neutral",ionA:"Fe",ionB:"S",name:"كبريتيد الحديد الثنائي",start:"نموذج قبل التفاعل: عنصر الحديد والكبريت ممثلان بجسيمات منفصلة.",mid:"تتحد ذرات الحديد والكبريت بنسبة 1:1 لتكوين مركب كبريتيد الحديد.",end:"الناتج مركب FeS؛ هذا تمثيل جسيمي مبسط وليس تجربة عملية."},
  feCl:{eq:"2Fe + 3Cl₂ → 2FeCl₃",color:"#b88a62",final:"#8a5537",solid:"#bd9871",kind:"gas",ionA:"Fe",ionB:"Cl₂",name:"كلوريد الحديد الثلاثي",start:"يبدأ النموذج بمواد متفاعلة منفصلة.",mid:"تتحد ذرات الحديد مع الكلور وفق النسبة المولية في المعادلة الموزونة.",end:"يتكون FeCl₃؛ المعادلة موزونة وتحافظ على عدد الذرات."},
  feAcid:{eq:"Fe + 2HCl → FeCl₂ + H₂↑",color:"#c9dce8",final:"#d8e8ed",solid:null,kind:"gas",ionA:"Fe",ionB:"H⁺",name:"تفاعل الحديد مع حمض",start:"الحديد والحمض ممثلان قبل التفاعل.",mid:"يتكون محلول كلوريد الحديد الثنائي ويظهر الهيدروجين في صورة فقاعات رمزية.",end:"الناتج FeCl₂ وغاز H₂؛ التمثيل افتراضي فقط."},
  feSteam:{eq:"3Fe + 4H₂O(g) → Fe₃O₄ + 4H₂↑",color:"#a8b9c4",final:"#718694",solid:null,kind:"gas",ionA:"Fe",ionB:"بخار الماء",name:"تفاعل الحديد مع بخار الماء",start:"المتفاعلات منفصلة في بداية العرض.",mid:"يتكون أكسيد الحديد المغناطيسي وينطلق الهيدروجين في النموذج.",end:"النواتج Fe₃O₄ وH₂ وفق المعادلة الموزونة."},
  feOxide:{eq:"Fe₂O₃ + 3CO → 2Fe + 3CO₂",color:"#b77b58",final:"#707b83",solid:null,kind:"gas",ionA:"Fe₂O₃",ionB:"CO",name:"اختزال أكسيد الحديد",start:"أكسيد الحديد وأول أكسيد الكربون ممثلان قبل التحول.",mid:"يُختزل الحديد في الأكسيد إلى حديد، ويتأكسد CO إلى CO₂.",end:"هذا نموذج مفاهيمي لاختزال أكسيد الحديد؛ لا يحاكي فرنًا صناعيًا."},
  feOxidation:{eq:"4Fe²⁺ + O₂ + 4H⁺ → 4Fe³⁺ + 2H₂O",color:"#9ac6a2",final:"#c58a66",solid:null,kind:"neutral",ionA:"Fe²⁺",ionB:"O₂",name:"أكسدة الحديد الثنائي",start:"أيونات الحديد الثنائي قبل التحول.",mid:"يتحول جزء الحديد من حالة التأكسد +2 إلى +3.",end:"تزداد حالة التأكسد من +2 إلى +3؛ الأكسدة فقد إلكترونات."},
  feChloride:{eq:"2FeCl₂ + Cl₂ → 2FeCl₃",color:"#a6b5c6",final:"#b88a62",solid:null,kind:"neutral",ionA:"Fe²⁺",ionB:"Cl₂",name:"أكسدة كلوريد الحديد الثنائي",start:"يبدأ النموذج بمركب الحديد الثنائي والكلور.",mid:"يحدث انتقال إلكترونات ويتكون مركب الحديد الثلاثي.",end:"يتحول Fe(II) إلى Fe(III)، والكلور عامل مؤكسد."},
  eqAmmonia:{eq:"N₂ + 3H₂ ⇌ 2NH₃ + heat",color:"#b5c9dc",final:"#9fb4c9",solid:null,kind:"neutral",ionA:"N₂",ionB:"H₂",name:"اتزان تكوين الأمونيا",start:"المتفاعلات والناتج ممثلة في نظام مغلق.",mid:"يتجه التفاعل في الاتجاهين وتستقر السرعتان عند الاتزان.",end:"التفاعل طارد للحرارة؛ تغيير الحرارة يؤثر في قيمة K، أما الحفاز فيسرّع الوصول للاتزان."},
  waterElectrolysis:{eq:"2H₂O(l) → 2H₂(g) + O₂(g)",color:"#b7dce8",final:"#c5e7ef",solid:null,kind:"gas",ionA:"H₂O",ionB:"طاقة كهربائية",name:"التحليل الكهربي للماء",start:"الماء هو المادة الموجودة قبل بدء النموذج.",mid:"يمثل العرض تحول الماء إلى غازي الهيدروجين والأكسجين بنسبة حجمية 2:1 في الظروف نفسها.",end:"المعادلة الكلية موزونة؛ الأكسدة والاختزال يحدثان عند قطبي الخلية."},
  etheneHydrogen:{eq:"C₂H₄ + H₂ → C₂H₆",color:"#b8d2df",final:"#d4e2e8",solid:null,kind:"neutral",ionA:"C₂H₄",ionB:"H₂",name:"هدرجة الإيثين",start:"الإيثين والهيدروجين قبل الإضافة.",mid:"تُكسر الرابطة π في الرابطة الثنائية وتضاف ذرتا هيدروجين.",end:"الناتج إيثان؛ تفاعل إضافة يحول الألكين إلى ألكان."},
  etheneBromine:{eq:"C₂H₄ + Br₂ → C₂H₄Br₂",color:"#d6a36e",final:"#e6d4bd",solid:null,kind:"neutral",ionA:"C₂H₄",ionB:"Br₂",name:"إضافة البروم للإيثين",start:"الإيثين والبروم ممثلان قبل التفاعل.",mid:"تختفي الرابطة الثنائية وتتكون رابطة أحادية مع إضافة ذرتي البروم.",end:"يتكون 1,2-ثنائي بروموإيثان؛ زوال لون البروم دليل على عدم التشبع."},
  etheneHCl:{eq:"C₂H₄ + HCl → C₂H₅Cl",color:"#b9cbd9",final:"#d0dbe4",solid:null,kind:"neutral",ionA:"C₂H₄",ionB:"HCl",name:"إضافة هاليد الهيدروجين",start:"الإيثين وHCl قبل التفاعل.",mid:"تضاف H وCl على ذرتي الكربون في الرابطة الثنائية.",end:"الناتج كلوروإيثان؛ تفاعل إضافة على رابطة C=C."},
  etheneWater:{eq:"C₂H₄ + H₂O → C₂H₅OH",color:"#b8dce0",final:"#d0e8e8",solid:null,kind:"neutral",ionA:"C₂H₄",ionB:"H₂O",name:"إماهة الإيثين",start:"الإيثين والماء قبل التفاعل.",mid:"تضاف عناصر الماء على الرابطة الثنائية لتكوين كحول.",end:"الناتج إيثانول؛ تفاعل إضافة الماء إلى الألكين."},
  ethanolOx:{eq:"C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O",color:"#d4c4a7",final:"#b7c9d5",solid:null,kind:"gas",ionA:"C₂H₅OH",ionB:"O₂",name:"احتراق الإيثانول",start:"الإيثانول والأكسجين قبل التفاعل.",mid:"يمثل العرض استهلاك الأكسجين وتكون CO₂ وبخار الماء.",end:"احتراق كامل لمركب عضوي؛ المعادلة موزونة."},
  benzeneCl:{eq:"C₆H₆ + Cl₂ → C₆H₅Cl + HCl",color:"#d5d0c0",final:"#c5b9a2",solid:null,kind:"neutral",ionA:"C₆H₆",ionB:"Cl₂",name:"هلجنة البنزين بالإحلال",start:"البنزين والكلور قبل التفاعل.",mid:"تُستبدل ذرة هيدروجين من الحلقة بذرة كلور مع بقاء الحلقة العطرية.",end:"الناتج كلوروبنزين؛ هذا إحلال وليس إضافة."},
  benzeneNitration:{eq:"C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O",color:"#d5c8b7",final:"#c5a98c",solid:null,kind:"neutral",ionA:"C₆H₆",ionB:"HNO₃",name:"نيترة البنزين",start:"البنزين وحمض النيتريك قبل التفاعل.",mid:"تُستبدل ذرة هيدروجين بمجموعة NO₂ مع بقاء الحلقة العطرية.",end:"الناتج نيتروبنزين؛ تفاعل إحلال عطري."},
  ester:{eq:"CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",color:"#c7d9d1",final:"#b9d1c5",solid:null,kind:"neutral",ionA:"CH₃COOH",ionB:"C₂H₅OH",name:"تكوين الإستر",start:"حمض الإيثانويك والإيثانول قبل التفاعل.",mid:"يتكون الإستر والماء في تفاعل انعكاسي.",end:"الناتج إيثانوات الإيثيل؛ التفاعل انعكاسي ويصل إلى اتزان."},
  acidBaseOrganic:{eq:"CH₃COOH + NaOH → CH₃COONa + H₂O",color:"#d8d5bd",final:"#c9d9d1",solid:null,kind:"neutral",ionA:"CH₃COOH",ionB:"OH⁻",name:"تعادل حمض الإيثانويك",start:"الحمض والقاعدة قبل التفاعل.",mid:"تتكون أيونات الإيثانوات والماء.",end:"المعادلة تمثل تعادل حمض ضعيف بقاعدة قوية."}
 });
  Object.assign(models,{znCu:{eq:'Zn + Cu²⁺ → Zn²⁺ + Cu',color:'#9db5c7',final:'#bd9970',solid:null,kind:'neutral',ionA:'Zn',ionB:'Cu²⁺',name:'خلية دانيال الجلفانية',start:'الزنك والنحاس وأيونات النحاس ممثلة قبل انتقال الإلكترونات.',mid:'يتأكسد الزنك إلى Zn²⁺ وتُختزل أيونات Cu²⁺ إلى نحاس فلزي؛ تنتقل الإلكترونات عبر الدائرة الخارجية.',end:'التفاعل الكلي: Zn + Cu²⁺ → Zn²⁺ + Cu. الأكسدة عند الأنود والاختزال عند الكاثود.'}});
 let model=models.cu,extent=0,running=false,stir=false,last=0,raf=0,particles=[],bubbles=[],width=0,height=0;
 const canvas=$r('rxParticles'),ctx=canvas.getContext('2d');
 const rand=(a,b)=>a+Math.random()*(b-a);
 function blendHex(a,b,t){const h=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)],A=h(a),B=h(b),v=A.map((n,i)=>Math.round(n+(B[i]-n)*Math.max(0,Math.min(1,t))));return '#'+v.map(n=>n.toString(16).padStart(2,'0')).join('')}
 function resize(){
  const box=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
  width=box.width;height=box.height;canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
  ctx.setTransform(dpr,0,0,dpr,0,0);seed();
 }
 function seed(){
  particles=[];
  const count=70;
  for(let i=0;i<count;i++)particles.push({x:rand(12,width-12),y:rand(height*.38,height-16),vx:rand(-.25,.25),vy:rand(-.2,.2),r:rand(2.1,4),type:i%2});
 }
 function addBubbles(n){for(let i=0;i<n;i++)bubbles.push({x:rand(width*.22,width*.78),y:height-rand(5,24),r:rand(2,5),v:rand(.7,1.7),a:rand(.5,1)});}
 function render(){
  if(!ctx||!width||!height)return;
  ctx.clearRect(0,0,width,height);
  const mass=window.__rxCalcState&&window.__rxCalcState.key===$r('rxChoice').value?window.__rxCalcState.productMass:0;const amountFactor=mass>0?Math.max(.08,Math.min(1.6,Math.sqrt(mass/.5))):0;const solidCount=Math.floor(extent*particles.length*.72*amountFactor);
  particles.forEach((p,i)=>{
   if(i<solidCount&&model.kind.includes('precip')){
    const settle=Math.max(0,extent-.28);
    p.y=Math.min(height-8,p.y+(stir?rand(-.5,.6):settle*.12));
    if(!stir)p.x+=(width/2-p.x)*.002;
    ctx.fillStyle=model.solid;ctx.strokeStyle='#4f6a7a';ctx.lineWidth=1.1;
   }else{
    p.x+=p.vx*(stir?2.8:1);p.y+=p.vy*(stir?2.4:1);
    if(stir){p.vx+=rand(-.12,.12);p.vy+=rand(-.12,.12)}
    if(p.x<5||p.x>width-5)p.vx*=-1;
    if(p.y<height*.36||p.y>height-8)p.vy*=-1;
    p.vx=Math.max(-.7,Math.min(.7,p.vx));p.vy=Math.max(-.55,Math.min(.55,p.vy));
    ctx.fillStyle=p.type?'#e4a34b':'#438fca';
   }
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
   if(i<solidCount&&model.kind.includes('precip')){ctx.stroke();ctx.fill()}
  });
  if(model.kind.includes('gas')&&extent>.06&&running&&Math.random()<.45)addBubbles(1);
  bubbles.forEach(b=>{
   b.y-=b.v*(stir?1.15:1);b.x+=Math.sin((b.y+b.r)*.04)*.25;
   ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.strokeStyle=`rgba(255,255,255,${b.a})`;ctx.lineWidth=1.3;ctx.stroke();
  });
  bubbles=bubbles.filter(b=>b.y>-8);
 }
 function status(){
  const pct=Math.round(extent*100),phase=extent===0?'قبل الإضافة':extent<.28?'اختلاط وبداية التفاعل':extent<.82?'تكوّن النواتج':'المشهد النهائي';
  $r('rxProgress').textContent=pct+'%';$r('rxPhase').textContent=phase;
  $r('rxSolid').textContent=model.kind.includes('precip')?(extent<.08?'لم يظهر':extent<.75?'يتكوّن':'ظهر'):'لا يتكوّن';
  $r('rxLiquid').style.setProperty('--rx-liquid',blendHex(model.color,model.final,extent));
  $r('rxLiquid').style.height='65%';
  $r('rxEquation').textContent=model.eq;
  const log=extent===0?model.start:extent<.3?model.start:extent<.82?model.mid:model.end;
  $r('rxLog').innerHTML='<b>'+(extent===0?'قبل الإضافة:':extent<.82?'أثناء التفاعل:':'النتيجة النهائية:')+'</b> '+log;
 }
 function step(amount){
  extent=Math.min(1,extent+amount);if(model.kind.includes('gas'))addBubbles(Math.ceil(amount*20));
  $r('rxDrop').classList.remove('fall');void $r('rxDrop').offsetWidth;$r('rxDrop').classList.add('fall');
  status();render();
  if(extent>=1)pause();
 }
 function tick(t){
  if(!running)return;
  if(!last)last=t;
  const dt=Math.min(40,t-last);last=t;
  const speed=+$r('rxRate').value;
  extent=Math.min(1,extent+dt/1000*(.035+speed*.018));
  status();render();
  if(extent>=1){pause();return}
  raf=requestAnimationFrame(tick);
 }
 function play(){if(extent>=1)reset();if(running)return;running=true;last=0;$r('rxPlay').textContent='Ⅱ إيقاف التشغيل';raf=requestAnimationFrame(tick)}
 function pause(){running=false;cancelAnimationFrame(raf);$r('rxPlay').textContent='▶ تشغيل تلقائي'}
 function reset(){
  pause();extent=0;bubbles=[];seed();status();render();
  $r('rxDrop').classList.remove('fall');
 }
 function choose(){
  model=models[$r('rxChoice').value];$r('rxLiquid').style.setProperty('--rx-liquid',model.color);
  $r('rxIonA').textContent=model.ionA||'أيون موجب';$r('rxIonB').textContent=model.ionB||'أيون سالب';
  $r('rxIonAColor').style.background='#438fca';$r('rxIonBColor').style.background='#e4a34b';reset();
 }
 $r('rxChoice').addEventListener('change',choose);
 $r('rxAdd').addEventListener('click',()=>{pause();step(.13)});
 $r('rxPlay').addEventListener('click',()=>running?pause():play());
 $r('rxPause').addEventListener('click',pause);
 $r('rxReset').addEventListener('click',reset);
 $r('rxStir').addEventListener('click',()=>{stir=!stir;$r('rxStir').setAttribute('aria-pressed',String(stir));$r('rxStir').textContent=stir?'⟳ إيقاف التقليب':'⟳ تشغيل التقليب';render()});
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas.parentElement);else window.addEventListener('resize',resize);
 const QM={cu:['CuSO₄','NaOH',1,2,97.56,'Cu(OH)₂',.1,50,.1,50],ag:['AgNO₃','NaCl',1,1,143.32,'AgCl',.1,50,.1,50],lime:['CO₂','Ca(OH)₂',1,1,100.09,'CaCO₃',.1,50,.1,50],acid:['HCl','NaOH',1,1,18,'H₂O',.1,50,.1,50],carbonate:['Na₂CO₃','HCl',1,2,44,'CO₂',.1,25,.1,50]};
function qcalc(){const k=$r('rxChoice').value,m=QM[k],q=$r('rxq');if(!m){q.dataset.k='';q.innerHTML='<b>🧮 ملاحظة حسابية:</b> هذا النموذج تفاعل غازي أو عضوي أو أكسدة واختزال، لذلك لا تنطبق عليه حاسبة تركيز محلولين المائية الحالية. راجع معاملات المعادلة الموزونة ونوع التفاعل في الشرح.';return}
if(q.dataset.k!==k){q.dataset.k=k;const I=(id,v)=>`<input id="${id}" type="number" step="any" min="0" value="${v}" style="width:5em">`;q.innerHTML=`<b>🧮 احسب قبل ما تجرّب</b><br>${m[0]}: ${I('qc1',m[6])} M × ${I('qv1',m[7])} mL<br>${m[1]}: ${I('qc2',m[8])} M × ${I('qv2',m[9])} mL<div id="qo2" style="margin-top:6px"></div>`;q.querySelectorAll('input').forEach(i=>i.oninput=qcalc)}
const g=id=>+$r(id).value,c1=g('qc1'),v1=g('qv1'),c2=g('qc2'),v2=g('qv2'),a=c1*v1/1e3,b=c2*v2/1e3,ratioA=a/m[2],ratioB=b/m[3],x=Math.min(ratioA,ratioB),A=ratioA<=ratioB,tie=Math.abs(ratioA-ratioB)<1e-9;window.__rxCalcState={key:k,limitingMoles:x,productMass:x*m[4],limiting:tie?'متكافئان':A?m[0]:m[1],reactantMoles:[a,b]};
$r('qo2').innerHTML=x>0?`1) n(${m[0]}) = C×V/1000 = ${c1}×${v1}/1000 = <b>${a.toFixed(5)} mol</b><br>2) n(${m[1]}) = C×V/1000 = ${c2}×${v2}/1000 = <b>${b.toFixed(5)} mol</b><br>3) نقسم على المعامل: ${m[0]}: ${a.toFixed(5)}/${m[2]} = ${ratioA.toFixed(5)}؛ ${m[1]}: ${b.toFixed(5)}/${m[3]} = ${ratioB.toFixed(5)}.<br>4) ${tie?'المتفاعلان موجودان بنسبة تكافؤية تقريبًا.':`المادة المحددة: <b>${A?m[0]:m[1]}</b>.`}<br>5) مولات ${m[5]} النظرية = ${x.toFixed(5)} mol؛ الكتلة = n×Mr = ${x.toFixed(5)}×${m[4]} = <b>${(x*m[4]).toFixed(3)} g</b>.<br>6) المتبقي من المتفاعل الزائد = ${(tie?0:(A?b-x*m[3]:a-x*m[2])).toFixed(5)} mol.`:'أدخل تركيزًا وحجمًا موجبين لكل متفاعل.'};render();
$r('rxChoice').addEventListener('change',qcalc);
resize();choose();qcalc();
})();

