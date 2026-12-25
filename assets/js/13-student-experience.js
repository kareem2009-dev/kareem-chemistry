
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const safeRead=(key,fallback)=>{try{const v=localStorage.getItem(key);return v==null?fallback:JSON.parse(v)}catch(_){return fallback}};
 const safeWrite=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch(_){return false}};
 function makeDialog(id,title,body){
  let node=$(id);if(node)return node;
  node=document.createElement('div');node.id=id;node.className='site-dialog';node.setAttribute('role','presentation');
  const panel=document.createElement('section');panel.className='site-dialog-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby',id+'Title');
  const head=document.createElement('div');head.className='site-dialog-head';
  const h=document.createElement('h3');h.id=id+'Title';h.textContent=title;
  const close=document.createElement('button');close.className='site-dialog-close';close.type='button';close.textContent='×';close.setAttribute('aria-label','إغلاق');
  head.append(h,close);panel.append(head,body);node.append(panel);document.body.append(node);
  close.addEventListener('click',()=>node.classList.remove('open'));
  node.addEventListener('click',e=>{if(e.target===node)node.classList.remove('open')});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')node.classList.remove('open')});
  return node;
 }
 const searchBody=document.createElement('div');
 const searchInput=document.createElement('input');searchInput.id='globalSearchInput';searchInput.type='search';searchInput.placeholder='ابحث عن درس، معادلة، عنصر، أداة أو سؤال...';searchInput.setAttribute('aria-label','بحث في كل الموقع');
 const searchResults=document.createElement('div');searchResults.className='global-search-results';searchResults.setAttribute('aria-live','polite');
 searchBody.append(searchInput,searchResults);
 const searchDialog=makeDialog('globalSearchDialog','البحث الشامل في الموقع',searchBody);
 function collectSearchItems(){
  return Array.from(document.querySelectorAll('main.wrap .view')).flatMap(view=>{
   const section=view.id.replace(/^v-/,'');
   return Array.from(view.querySelectorAll('h2,h3,.card,.hubtile,.f,button')).map(el=>{
    const text=(el.innerText||el.textContent||'').replace(/\s+/g,' ').trim();
    if(text.length<3||text.length>900)return null;
    return {section,title:(el.matches('h2,h3')?text:(el.querySelector('h3,h2')?.textContent||text.slice(0,85))),text,element:el};
   }).filter(Boolean);
  });
 }
 let searchItems=[];
 function renderSearch(){
  const q=searchInput.value.trim().toLocaleLowerCase('ar');
  searchResults.textContent='';
  if(!q){const hint=document.createElement('p');hint.className='student-muted';hint.textContent='اكتب كلمة أو جزءًا من اسم الموضوع لعرض النتائج من أقسام الموقع.';searchResults.append(hint);return}
  const found=searchItems.filter(x=>(x.title+' '+x.text).toLocaleLowerCase('ar').includes(q)).slice(0,10);
  if(!found.length){const empty=document.createElement('p');empty.className='student-muted';empty.textContent='ملقيناش نتيجة مطابقة. جرّب كلمة أبسط أو صيغة مختلفة.';searchResults.append(empty);return}
  found.forEach(item=>{
   const b=document.createElement('button');b.type='button';b.className='global-search-result';
   const title=document.createElement('b');title.textContent=item.title;
   const detail=document.createElement('small');detail.textContent=item.text.slice(0,170);
   b.append(title,detail);b.addEventListener('click',()=>{
    const hash='#'+item.section;if(location.hash!==hash)history.pushState({view:item.section},' ',hash);
    if(typeof window.route==='function')window.route(item.section);else{document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+item.section));}
    searchDialog.classList.remove('open');
    requestAnimationFrame(()=>{if(item.element&&item.element.isConnected)item.element.scrollIntoView({behavior:document.body.classList.contains('reduce-site-motion')?'auto':'smooth',block:'center'})});
   });searchResults.append(b);
  });
 }
 searchInput.addEventListener('input',renderSearch);
 $('globalSearchOpen')?.addEventListener('click',()=>{searchItems=collectSearchItems();searchDialog.classList.add('open');searchInput.focus();renderSearch()});
 const noticeBody=document.createElement('div');
 const noticeDialog=makeDialog('noticeDialog','مركز إشعارات الطالب',noticeBody);
 function renderNotices(){
  noticeBody.textContent='';
  const stats=safeRead('kareemStudentStats',{}),tasks=safeRead('kareemStudentTasks',{});
  const today=new Date().toLocaleDateString('sv');
  const done=tasks.date===today?Object.values(tasks.items||{}).filter(Boolean).length:0;
  const notices=[];
  if(!(stats.attempts>0))notices.push(['ابدأ أول تدريب','حل مجموعة أسئلة من بنك الأسئلة علشان يبدأ سجل تقدمك في الظهور.']);
  else if((stats.attempts-stats.correct)>0)notices.push(['مراجعة ذكية','راجع الأسئلة اللي أخطأت فيها من نتائج آخر اختبار وثبّت المعلومة.']);
  if(done<5)notices.push(['خطة مذاكرة اليوم','أنجزت '+done+' من 5 مهام. ارجع للوحة الطالب وكمل خطتك براحتك.']);
  if(stats.lastStudy&&stats.lastStudy!==today)notices.push(['وقت مراجعة خفيفة','آخر نشاط مذاكرة مسجل كان في يوم سابق؛ جلسة مراجعة قصيرة هتساعدك تستعيد تركيزك.']);
  notices.push(['تلميحة المنصة','تقدمك وملاحظاتك محفوظة محليًا على هذا الجهاز؛ استخدم النسخ الاحتياطي للاحتفاظ بنسخة منها.']);
  notices.forEach(([title,desc])=>{const item=document.createElement('article');item.className='notice-item';const b=document.createElement('b');b.textContent=title;const p=document.createElement('p');p.textContent=desc;item.append(b,p);noticeBody.append(item)});
 }
 $('noticeOpen')?.addEventListener('click',()=>{renderNotices();noticeDialog.classList.add('open')});
 const settingsBody=document.createElement('div');
 const themeRow=document.createElement('label');themeRow.className='setting-row';const themeText=document.createElement('span');themeText.textContent='مظهر الموقع';const themeSelect=document.createElement('select');themeSelect.innerHTML='<option value="system">حسب الجهاز</option><option value="light">فاتح</option><option value="dark">داكن</option>';themeRow.append(themeText,themeSelect);
 const compactRow=document.createElement('label');compactRow.className='setting-row';const compactText=document.createElement('span');compactText.textContent='عرض مدمج للكروت';const compactCheck=document.createElement('input');compactCheck.type='checkbox';compactRow.append(compactText,compactCheck);
 const motionRow=document.createElement('label');motionRow.className='setting-row';const motionText=document.createElement('span');motionText.textContent='تقليل الحركات والمؤثرات';const motionCheck=document.createElement('input');motionCheck.type='checkbox';motionRow.append(motionText,motionCheck);
 settingsBody.append(themeRow,compactRow,motionRow);
 const settingsDialog=makeDialog('siteSettingsDialog','تخصيص تجربة الموقع',settingsBody);
 const prefs=safeRead('kareemExperiencePrefs',(()=>{let old='dark';try{old=localStorage.getItem('kareemTheme')||'dark'}catch(_){}return {theme:['dark','light'].includes(old)?old:'dark',compact:false,reduceMotion:false}})());if(prefs.theme==='system')prefs.theme='dark';
 themeSelect.value=prefs.theme;compactCheck.checked=!!prefs.compact;motionCheck.checked=!!prefs.reduceMotion;
 function applyPrefs(){
  const p={theme:themeSelect.value,compact:compactCheck.checked,reduceMotion:motionCheck.checked};
  document.documentElement.dataset.theme=p.theme==='system'?'':p.theme;
  document.body.classList.toggle('compact-mode',p.compact);
  document.body.classList.toggle('reduce-site-motion',p.reduceMotion);
  safeWrite('kareemExperiencePrefs',p);
  if(p.theme==='system'){try{localStorage.removeItem('kareemTheme')}catch(_){}}
  else {try{localStorage.setItem('kareemTheme',p.theme)}catch(_){}}
 }
 themeSelect.addEventListener('change',applyPrefs);compactCheck.addEventListener('change',applyPrefs);motionCheck.addEventListener('change',applyPrefs);
 applyPrefs();
 $('siteSettingsOpen')?.addEventListener('click',()=>settingsDialog.classList.add('open'));
})();
