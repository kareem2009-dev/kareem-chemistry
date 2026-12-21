
(function(){
 'use strict';
 var correctLines=[
  'الله عليك! الذرات متوزنة وفخورة بيك 👏',
  'إجابة مظبوطة… واضح إنك صاحي للكيمياء النهارده 😎',
  'تمام التمام! نقطة في صالح فريق الفهم مش الحفظ 😂',
  'برافو! كده التفاعل مشي على أصوله.'
 ];
 var retryLines=[
  'ولا يهمك، الغلطة هنا تدريب مجاني. راجع الفكرة وجرب تاني 😄',
  'قربت! الكيمياء عايزة تركيز زيادة نص درجة بس.',
  'مش مشكلة؛ حتى المعادلات بتحتاج إعادة وزن أحيانًا 😂',
  'راجع السبب بهدوء، والمحاولة الجاية ممكن تكون الصح.'
 ];
 var siteLines=[
  'أهلاً بيك في المعمل! هنا بنفهم الكيمياء… مش بنخوف من الجدول الدوري 😄',
  'نصيحة المعمل: افهم الفكرة الأول، والحفظ هييجي أسهل.',
  'خلي بالك: الاستراحة القصيرة جزء من خطة المذاكرة، مش تهريب من المنهج 😂',
  'كل سؤال بتحله بيقربك خطوة. يلا نخلّي الذرات تتفاهم!'
 ];
 function pick(a){return a[Math.floor(Math.random()*a.length)]}
 function addNote(target,line){
  if(!target||target.querySelector('.humor-note'))return;
  var n=document.createElement('span');n.className='humor-note';n.textContent='😄 '+line;target.appendChild(n);
 }
 /* 2) تعليق لطيف مرتبط بالعنصر المختار في الجدول الدوري */
 var pi=document.getElementById('pi');
 var elementJokes={
  H:'الهيدروجين خفيف لدرجة إنه أول واحد وصل الجدول الدوري 😄',
  He:'الهيليوم غاز نبيل… حتى في الجدول عامل نفسه مش سامع حد.',
  Li:'الليثيوم صغير وخفيف، بس بطارياته شايلة شغل كتير.',
  C:'الكربون اجتماعي جدًا؛ بيكوّن روابط مع عناصر كتير.',
  N:'النيتروجين مالي الجو حوالينا، بس هادي ومش بيحب يدخل تفاعلات بسهولة.',
  O:'الأكسجين مهم للتنفس والاحتراق… بس مش معنى كده إنه بيولّعها لوحده!',
  Na:'الصوديوم نشيط جدًا؛ بيحب يدخل التفاعلات بسرعة.',
  Mg:'الماغنسيوم لما يحترق يدي ضوء أبيض قوي… نجم العرض من غير مبالغة.',
  Al:'الألومنيوم خفيف ومفيد، عامل زي الطالب اللي شايل حاجات كتير ومش باين عليه.',
  Si:'السيليكون أساس شرائح إلكترونية كتير؛ عنصر تقني من الدرجة الأولى.',
  P:'الفوسفور له صور مختلفة وخواص مختلفة؛ نفس العنصر بأكتر من شخصية.',
  S:'الكبريت معروف بلونه الأصفر… حضوره في المعمل صعب يتفوت.',
  Cl:'الكلور نشيط، فخليك فاكر خواصه من غير تجارب منزلية.',
  Fe:'الحديد عملي جدًا؛ داخل في الصناعة والهيموجلوبين كمان.',
  Cu:'النحاس موصل ممتاز، وكمان ألوان مركباته بتخلي الكيمياء ملونة.',
  Zn:'الزنك بيحمي الحديد من الصدأ… صاحب وقت الشدة.',
  Ag:'الفضة موصل ممتاز، وراسب كلوريدها الأبيض علامة مشهورة.',
  Au:'الذهب قليل التفاعل نسبيًا؛ مش كل اللي بيلمع بيحب يتفاعل.',
  Hg:'الزئبق فلز سائل في درجة حرارة الغرفة، ومركباته تحتاج تعاملًا متخصصًا.',
  Pb:'الرصاص كثيف وسام؛ معلومة للحفظ مش للتجربة.',
  Be:'البريليوم خفيف وصلب، بس التعامل مع مركباته محتاج احتياطات متخصصة.',
  B:'البورون شبه فلز؛ واقف في النص بين عالم الفلزات واللافلزات.',
  F:'الفلور شديد النشاط الكيميائي؛ خليك مع خواصه في الكتاب مش في تجارب البيت.',
  Ne:'النيون من الغازات النبيلة؛ هادي ومستقر، لكن لمباته بتحب تخطف النظر.',
  Ar:'الأرجون غاز نبيل وخامل نسبيًا؛ موجود في الجو ومش بيحب يدخل في دوشة التفاعلات.',
  K:'البوتاسيوم من الفلزات القلوية؛ نشاطه الكيميائي عالي جدًا.',
  Ca:'الكالسيوم مهم للعظام، وكمان ليه دور أساسي في مركبات كتير.',
  Sc:'السكانديوم فلز انتقالي؛ اسمه مش مشهور زي الحديد لكنه عضو أصيل في العيلة.',
  Ti:'التيتانيوم قوي وخفيف نسبيًا؛ اختيار ممتاز لتطبيقات تحتاج متانة.',
  V:'الفاناديوم بيكوّن مركبات بأكثر من حالة أكسدة؛ عنده أكتر من وضع تشغيل.',
  Cr:'الكروم مشهور بمركباته الملونة؛ الكيمياء معاه مش أبيض وأسود.',
  Mn:'المنجنيز له حالات أكسدة متعددة؛ عنصر بيغيّر أدواره حسب التفاعل.',
  Co:'الكوبالت يدخل في مركبات ملونة وتطبيقات صناعية مهمة.',
  Ni:'النيكل يدخل في السبائك والبطاريات؛ عنصر متعدد المواهب.',
  Ga:'الجاليوم فلز درجة انصهاره منخفضة نسبيًا؛ بيحب الدفا أكتر من غيره.',
  Ge:'الجرمانيوم شبه موصل؛ واقف في المنطقة اللي بتخدم الإلكترونيات.',
  As:'الزرنيخ سام؛ خليك مع معلوماته العلمية فقط ومن غير أي تعامل عملي.',
  Se:'السيلينيوم عنصر له أهمية حيوية بكميات ضئيلة، والزيادة منه ضارة.',
  Br:'البروم لافلز سائل في درجة حرارة الغرفة؛ حالة مميزة وسط عناصر كتير.',
  Kr:'الكريبتون غاز نبيل؛ اسمه سينمائي بس هو عنصر حقيقي 😄',
  Sn:'القصدير معروف باستخدامه في الطلاء والسبائك؛ عنصر عملي من زمان.',
  I:'اليود هالوجين، ومركباته مهمة في تطبيقات طبية وغذائية محددة.',
  Ba:'الباريوم من الفلزات القلوية الأرضية؛ مركباته تختلف خواصها حسب نوعها.'
 };
 if(pi){var elementObserver=new MutationObserver(function(){
  var symbol=pi.querySelector('b')?.textContent?.trim();if(!symbol||pi.dataset.jokeSymbol===symbol)return;
  pi.dataset.jokeSymbol=symbol;var old=pi.querySelector('.element-humor');if(old)old.remove();
  var note=document.createElement('div');note.className='humor-note element-humor';note.textContent='🧪 '+(elementJokes[symbol]||'عنصر جديد في الجولة! ركّز في عدده الذري وموقعه وخواصه 😄');pi.appendChild(note);
 });elementObserver.observe(pi,{childList:true,subtree:true});}
 /* 4) رسائل وقت المذاكرة مرتبطة بالمؤقت وبوقت اليوم */
 var focusStatus=document.getElementById('focusStatus');
 var studyLines={
  morning:['صباح النشاط! خُد معلومة واحدة وابدأ بيها ☀️','التركيز الصبح لطيف… بس القهوة مش داخلة في المعادلة 😄'],
  afternoon:['منتصف اليوم؟ لسه في وقت لإنجاز حلو.','خدها بهدوء؛ خطوة ثابتة أحسن من عشر خطوات مستعجلة.'],
  evening:['مساء الفهم! خلّي كل سؤال يوضحلك نقطة جديدة.','المذاكرة مش سباق سرعة… المهم توصل فاهم.'],
  night:['لو الوقت اتأخر، خليك في مراجعة هادية وخد راحتك.','الراحة جزء من الخطة؛ المخ مش مفاعل شغال 24 ساعة 😄']
 };
 function timeLine(){var h=new Date().getHours();return pick(h<11?studyLines.morning:h<16?studyLines.afternoon:h<21?studyLines.evening:studyLines.night)}
 if(focusStatus){
  var focusObserver=new MutationObserver(function(){
   var current=focusStatus.textContent.trim();if(!current||focusStatus.dataset.humorFor===current)return;
   focusStatus.dataset.humorFor=current;var old=focusStatus.querySelector('.humor-note');if(old)old.remove();
   var line=/انتهت جلسة/.test(current)?'جلسة كاملة اتقفلت بنجاح! تستاهل راحة قصيرة 👏':/شغالة/.test(current)?timeLine():/متوقف/.test(current)?'خد نفس وارجع لما تكون جاهز؛ مفيش استعجال.':null;
   if(line)addNote(focusStatus,line);if(window.refreshHumorAchievements)window.refreshHumorAchievements();
  });
  focusObserver.observe(focusStatus,{childList:true,characterData:true,subtree:true});
 }
 /* 5) إنجازات مرحة محسوبة من بيانات الطالب الموجودة بالفعل */
 var statsNode=document.querySelector('.student-stats');
 if(statsNode){
  var achievements=document.createElement('section');achievements.className='humor-achievements card';achievements.id='humorAchievements';
  achievements.innerHTML='<h3>🏅 إنجازاتك الكيميائية</h3><p class="student-muted">الشارات بتتفتح تلقائيًا مع تقدمك، من غير نقاط وهمية.</p><div class="humor-badges" id="humorBadges"></div>';
  statsNode.insertAdjacentElement('afterend',achievements);
  function renderAchievements(){
   var readNum=function(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}};
   var st=readNum('kareemStudentStats',{}),tasks=readNum('kareemStudentTasks',{}),done=tasks.date===new Date().toLocaleDateString('sv')?Object.values(tasks.items||{}).filter(Boolean).length:0,focus=+(localStorage.getItem('kareemFocusCompleted')||0);
   var all=[
    ['🧠','أول خطوة','حلّيت أول سؤال',+(st.attempts||0)>=1],
    ['⚗️','عقلية كيميائي','جمعت 10 إجابات صحيحة',+(st.correct||0)>=10],
    ['🔥','سلسلة تركيز','وصلت إلى 5 إجابات صحيحة متتالية',+(st.bestStreak||0)>=5],
    ['⏱️','جلسة مكتملة','أنهيت جلسة تركيز كاملة',focus>=1],
    ['🎯','منجز اليوم','أكملت مهام المذاكرة الخمس اليوم',done===5]
   ];
   var host=document.getElementById('humorBadges');if(!host)return;host.textContent='';
   all.forEach(function(a){var item=document.createElement('div');item.className='humor-badge'+(a[3]?' earned':'');var icon=document.createElement('span');icon.textContent=a[0];var title=document.createElement('b');title.textContent=a[1];var desc=document.createElement('small');desc.textContent=a[2];var state=document.createElement('em');state.textContent=a[3]?'مفتوحة':'لسه مقفولة';item.append(icon,title,desc,state);host.appendChild(item)});
  }
  window.refreshHumorAchievements=renderAchievements;
  renderAchievements();
  var achievementObserver=new MutationObserver(renderAchievements);
  ['stAttempts','stCorrect','stStreak','studentTaskCount'].forEach(function(id){var node=document.getElementById(id);if(node)achievementObserver.observe(node,{childList:true,characterData:true,subtree:true})});
  window.addEventListener('storage',renderAchievements);
 }

 var qf=document.getElementById('qf');
 if(qf){
  var qObserver=new MutationObserver(function(){
   var feedback=qf.querySelector('.msg');
   if(!feedback||feedback.dataset.humored)return;
   feedback.dataset.humored='1';
   var ok=/صح!|إجابة صحيحة|ممتاز/i.test(feedback.textContent);
   addNote(feedback,ok?pick(correctLines):pick(retryLines));
  });
  qObserver.observe(qf,{childList:true,subtree:true});
 }
 document.querySelectorAll('.lab-quiz').forEach(function(quiz){
  var feedback=quiz.querySelector('.lab-quiz-feedback');if(!feedback)return;
  var observer=new MutationObserver(function(){
   if(!feedback.textContent.trim()||feedback.dataset.humored)return;
   feedback.dataset.humored='1';
   addNote(feedback,/إجابة صحيحة|صحيح/i.test(feedback.textContent)?pick(correctLines):pick(retryLines));
  });
  observer.observe(feedback,{childList:true,characterData:true,subtree:true});
 });
 function showSiteToast(){
  if(document.getElementById('siteHumorToast'))return;
  var toast=document.createElement('div');toast.id='siteHumorToast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');
  var msg=document.createElement('span');msg.textContent='😄 '+pick(siteLines);
  var close=document.createElement('button');close.type='button';close.setAttribute('aria-label','إغلاق');close.textContent='×';close.onclick=function(){toast.remove()};
  toast.append(msg,close);document.body.appendChild(toast);
  window.setTimeout(function(){if(toast.isConnected)toast.remove()},6500);
 }
 if(!window.matchMedia||!window.matchMedia('(prefers-reduced-motion: reduce)').matches)window.setTimeout(showSiteToast,900);
 else window.setTimeout(showSiteToast,900);
})();
