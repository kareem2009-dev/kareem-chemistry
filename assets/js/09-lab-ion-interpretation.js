
(function(){
 var root=document.getElementById('v-labs'),io=document.getElementById('io'),sel=document.getElementById('is');
 if(!root||!io||!sel)return;
 var notes=[
  ['يتفاعل CO₃²⁻ مع الحمض مطلقًا CO₂. تعكير ماء الجير ينتج من راسب CaCO₃، وقد يختفي التعكير مع فائض CO₂ بسبب تكوّن البيكربونات الذائبة.','CO₃²⁻ + 2H⁺ → CO₂↑ + H₂O','CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O'],
  ['SO₂ عامل مختزل؛ يختزل ثنائي الكرومات الحمضي من Cr(VI) البرتقالي إلى Cr(III) الأخضر. الغاز سام ومهيّج ولا يُستنشق.','SO₃²⁻ + 2H⁺ → SO₂↑ + H₂O','Cr₂O₇²⁻ + 3SO₂ + 2H⁺ → 2Cr³⁺ + 3SO₄²⁻ + H₂O'],
  ['يتكون H₂S من الكبريتيد مع الحمض، ثم يعطي مع Pb²⁺ راسب PbS الأسود. H₂S شديد السمية ولا يُشم مطلقًا.','S²⁻ + 2H⁺ → H₂S↑','Pb²⁺ + H₂S → PbS↓ + 2H⁺'],
  ['Ba²⁺ وSO₄²⁻ يكوّنان BaSO₄ أبيض شديد الانخفاض في الذوبانية؛ عدم ذوبانه في الحمض المخفف يدعم الاستدلال على الكبريتات.','Ba²⁺ + SO₄²⁻ → BaSO₄↓',''],
  ['AgCl راسب أبيض يذوب في النشادر الزائد بسبب تكوّن معقد الفضة ثنائي الأمين الذائب؛ هذه علامة تأكيدية للكلوريد.','Ag⁺ + Cl⁻ → AgCl↓','AgCl + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻'],
  ['في اختبار الحلقة البنية تُختزل النترات إلى NO، ثم يرتبط NO بأيون الحديد الثنائي مكوّنًا معقدًا بنيًا عند الحد الفاصل بين الطبقتين.','NO₃⁻ + 3Fe²⁺ + 4H⁺ → NO + 3Fe³⁺ + 2H₂O','[Fe(H₂O)₆]²⁺ + NO ⇌ [Fe(H₂O)₅(NO)]²⁺ + H₂O'],
  ['Cu(OH)₂ راسب أزرق. في فائض NH₃ يتكون معقد نحاس ثنائي أزرق داكن؛ اختفاء الراسب وظهور اللون الداكن يوضح تكوّن المعقد.','Cu²⁺ + 2OH⁻ → Cu(OH)₂↓','Cu²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄]²⁺'],
  ['Fe³⁺ يعطي Fe(OH)₃ بنيًا محمرًا مع OH⁻؛ اللون والراسب قرينة على الحديد الثلاثي.','Fe³⁺ + 3OH⁻ → Fe(OH)₃↓',''],
  ['Fe²⁺ يعطي Fe(OH)₂ أخضر، ثم يتأكسد بالأكسجين إلى Fe(OH)₃ البني المحمر؛ لذلك قد يتغير لون الراسب مع الزمن.','Fe²⁺ + 2OH⁻ → Fe(OH)₂↓','4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓'],
  ['Al(OH)₃ راسب أبيض أمفوتيري؛ يذوب في زيادة NaOH مكونًا أيون الألومينات الذائب. الذوبان في الزيادة يميزه عن رواسب أخرى.','Al³⁺ + 3OH⁻ → Al(OH)₃↓','Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻'],
  ['يتحرر NH₃ من NH₄⁺ في الوسط القاعدي. النشادر تجعل ورقة عباد الشمس الحمراء المبللة زرقاء؛ لا يُستنشق الغاز.','NH₄⁺ + OH⁻ → NH₃↑ + H₂O',''],
  ['PbCl₂ راسب أبيض تزداد ذوبانيته في الماء الساخن؛ التغير مع الحرارة يساعد على تمييزه. مركبات الرصاص سامة.','Pb²⁺ + 2Cl⁻ → PbCl₂↓','']
 ];
 var make=function(t,c,v){var n=document.createElement(t);if(c)n.className=c;if(v)n.textContent=v;return n};
 var observer=new MutationObserver(function(records){records.forEach(function(rec){rec.addedNodes.forEach(function(n){if(n.nodeType!==1||!n.classList.contains('msg')||n.querySelector('.ion-detail'))return;var i=sel.value==='?'?-1:+sel.value,txt=n.textContent||'';if(i<0||!notes[i]||!/(حمض|محلول|ورقة|زيادة|التسخين|تمرير|H2SO4)/i.test(txt))return;var d=make('div','ion-detail');d.appendChild(make('b','','ليه ظهرت النتيجة دي؟'));d.appendChild(make('p','',notes[i][0]));notes[i].slice(1).filter(Boolean).forEach(function(eq){d.appendChild(make('div','lab-guide-eq',eq))});n.appendChild(d)})})});
 observer.observe(io,{childList:true});
 
})();
