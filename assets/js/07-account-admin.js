
/* Reliability, backup, and install helpers */
(()=>{
 const $=id=>document.getElementById(id);
 const KEYS=['kareemBank','kareemStudentStats','kareemStudentName','kareemStudentTasks','kareemStudentNotes','kareemFocusCompleted','kareemTheme'];
 const status=$('backupStatus');
 $('backupExport')?.addEventListener('click',()=>{
  const data={format:'kareem-chemistry-backup',version:1,createdAt:new Date().toISOString(),data:{}};
  try{KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data.data[k]=v});
   const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=url;a.download='kareem-chemistry-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
   status.textContent='تم تجهيز نسخة احتياطية من البيانات الموجودة على هذا الجهاز.';
  }catch(e){status.textContent='تعذر إنشاء النسخة الاحتياطية.'}
 });
 $('backupImportBtn')?.addEventListener('click',()=>$('backupImport').click());
 $('backupImport')?.addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{
   if(file.size>1024*1024)throw Error('حجم الملف أكبر من 1 ميجابايت.');
   const data=JSON.parse(await file.text());
   if(data.format!=='kareem-chemistry-backup'||data.version!==1||!data.data||typeof data.data!=='object')throw Error('ملف النسخة الاحتياطية غير صالح.');
   const entries=Object.entries(data.data).filter(([k,v])=>KEYS.includes(k)&&typeof v==='string');
   if(!entries.length)throw Error('الملف لا يحتوي على بيانات معروفة.');
   if(!confirm('استيراد النسخة سيستبدل البيانات المحلية الموجودة بالمفاتيح المتطابقة. هل تريد المتابعة؟'))return;
   entries.forEach(([k,v])=>{if(k==='kareemTheme'&&!['dark','light'].includes(v))return;localStorage.setItem(k,v)});
   if(['dark','light'].includes(localStorage.getItem('kareemTheme')))document.documentElement.dataset.theme=localStorage.getItem('kareemTheme');
   window.refreshStudentDashboard?.();$('backupStatus').textContent='تم استيراد '+entries.length+' عناصر. أعد تحميل الصفحة لتحديث كل الأقسام.';
  }catch(err){status.textContent=err.message||'تعذر قراءة ملف النسخة الاحتياطية.'}
  finally{e.target.value=''}
 });
 // Stop a running focus session when the page is backgrounded; do not count unattended time.
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){const pause=$('focusPause');if(pause&&typeof pause.click==='function')pause.click()}
 });
 // Register the offline worker only on secure hosted origins. It is unavailable on file://.
 if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
 }
})();

/* Cloud account integration */
(()=>{
 const panel=document.getElementById('accountPanel'); if(!panel)return;
 const $id=id=>document.getElementById(id);
 const msg=(text,isError=false)=>{const el=$id('authMessage');el.textContent=text;el.style.color=isError?'#c43d3d':'var(--tq)'};
 const state=text=>$id('accountState').textContent=text;
 const gate=$id('loginGate');
 const gateForms=$id('gateForms');
 const gateFooter=gateForms.querySelector('.gate-foot');
 gateForms.insertBefore($id('authForms'),gateFooter);
 gateForms.insertBefore($id('authMessage'),gateFooter);
 const gateSwitch=$id('gateSwitch'),gateSwitchPrompt=$id('gateSwitchPrompt'),gateAuthTitle=$id('gateAuthTitle');
 let gateMode='register';
 function setGateMode(mode){
  gateMode=mode;
  const registering=mode==='register';
  $id('registerForm').hidden=!registering;
  $id('loginForm').hidden=registering;
  gateAuthTitle.textContent=registering?'إنشاء حساب طالب مجاني':'أهلًا بعودتك';
  gateSwitchPrompt.textContent=registering?'هل لديك حساب بالفعل؟':'ليس لديك حساب بعد؟';
  gateSwitch.textContent=registering?'تسجيل الدخول':'إنشاء حساب مجاني';
  msg('');
 }
 gateSwitch.addEventListener('click',()=>setGateMode(gateMode==='register'?'login':'register'));
 setGateMode('register');

   const welcomeIntro=$id('welcomeIntro');
 const welcomeIntroVideo=$id('welcomeIntroVideo');
 const welcomeSeenKey='kareemWelcomeSeenV1';
 let welcomeIntroFinished=false;
 const finishWelcomeIntro=(remember=true)=>{
  if(welcomeIntroFinished)return;
  welcomeIntroFinished=true;
  if(remember){try{localStorage.setItem(welcomeSeenKey,'1')}catch(_){}}
  welcomeIntro.classList.add('is-leaving');
  window.setTimeout(()=>{
   welcomeIntro.hidden=true;
   welcomeIntroVideo.pause();
  },350);
 };
  // Load the intro only for a first visit, and skip it for reduced-motion users.
 try{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches||localStorage.getItem(welcomeSeenKey)==='1'){
   welcomeIntro.hidden=true;
  }else{
   welcomeIntroVideo.addEventListener('ended',()=>finishWelcomeIntro(true),{once:true});
   welcomeIntroVideo.addEventListener('error',()=>finishWelcomeIntro(false),{once:true});
   const introPlayback=welcomeIntroVideo.play();
   if(introPlayback&&typeof introPlayback.catch==='function'){
    introPlayback.catch(()=>finishWelcomeIntro(false));
   }
  }
 }catch(_){
  const introPlayback=welcomeIntroVideo.play();
  if(introPlayback&&typeof introPlayback.catch==='function')introPlayback.catch(()=>finishWelcomeIntro(false));
  welcomeIntroVideo.addEventListener('ended',()=>finishWelcomeIntro(false),{once:true});
  welcomeIntroVideo.addEventListener('error',()=>finishWelcomeIntro(false),{once:true});
 }
 const busy=(form,on)=>{form.querySelectorAll('button').forEach(b=>b.disabled=on)};
  const syncKeys=['kareemBank','kareemStudentStats','kareemStudentName','kareemStudentTasks','kareemStudentNotes','kareemFocusCompleted','kq'];
  const syncMetaKey='kareemStudentSyncMeta',syncEnabledKey='kareemAccountSyncEnabled',syncUserKey='kareemAccountSyncUserId';
  const syncKeySet=new Set(syncKeys);
  let activeSyncUserId='',syncTimer=0,syncRunning=false,syncQueued=false,applyingCloud=false;
  const syncToggle=$id('accountSyncToggle'),syncStatus=$id('accountSyncStatus');
  let nativeStorageSet=null,nativeStorageGet=null,localStore=null;
  try{
   localStore=window.localStorage;nativeStorageSet=Storage.prototype.setItem;nativeStorageGet=Storage.prototype.getItem;
   Storage.prototype.setItem=function(key,value){
    const result=nativeStorageSet.call(this,key,value);
    if(this===localStore&&syncKeySet.has(String(key))){
     try{const meta=JSON.parse(nativeStorageGet.call(this,syncMetaKey)||'{}');meta[String(key)]=Date.now();nativeStorageSet.call(this,syncMetaKey,JSON.stringify(meta))}catch(_){}
     if(!applyingCloud)window.dispatchEvent(new CustomEvent('kc:student-data-change'));
    }
    return result;
   };
  }catch(_){nativeStorageSet=null;nativeStorageGet=null}
  function readProgress(){
   const progress={};if(!localStore||!nativeStorageGet)return progress;
   for(const key of syncKeys){try{const value=nativeStorageGet.call(localStore,key);if(value!==null)progress[key]=value}catch(_){}}
   try{const meta=nativeStorageGet.call(localStore,syncMetaKey);if(meta!==null)progress[syncMetaKey]=meta}catch(_){}
   return progress;
  }
  function parseSyncMeta(value){try{const parsed=JSON.parse(value||'{}');return parsed&&typeof parsed==='object'&&!Array.isArray(parsed)?parsed:{}}catch(_){return{}}}
  function mergeProgress(local,remote){
   const localMeta=parseSyncMeta(local[syncMetaKey]),remoteMeta=parseSyncMeta(remote[syncMetaKey]),merged={},meta={...remoteMeta,...localMeta};
   for(const key of syncKeys){
    const hasLocal=typeof local[key]==='string',hasRemote=typeof remote[key]==='string';
    if(!hasLocal&&!hasRemote)continue;
    if(hasLocal&&!hasRemote){merged[key]=local[key];meta[key]=Number(localMeta[key])||Date.now();continue}
    if(hasRemote&&!hasLocal){merged[key]=remote[key];meta[key]=Number(remoteMeta[key])||Date.now();continue}
    const localTime=Number(localMeta[key])||0,remoteTime=Number(remoteMeta[key])||0;
    if(localTime>=remoteTime){merged[key]=local[key];meta[key]=localTime||Date.now()}
    else{merged[key]=remote[key];meta[key]=remoteTime}
   }
   if(Object.keys(merged).length)merged[syncMetaKey]=JSON.stringify(meta);
   return merged;
  }
  function sameProgress(a,b){const keys=Array.from(new Set([...Object.keys(a),...Object.keys(b)])).sort();return keys.every(key=>a[key]===b[key])}
  async function syncRequest(method,progress){
   const response=await fetch('/api/student/data',{method,credentials:'same-origin',headers:progress?{'Content-Type':'application/json'}:{},body:progress?JSON.stringify({progress}):undefined});
   let data={};try{data=await response.json()}catch(_){}
   if(!response.ok)throw new Error(data.error||'تعذرت مزامنة البيانات. حاول مرة أخرى.');
   return data;
  }
  async function syncStudentData(){
   if(!activeSyncUserId||!syncToggle.checked)return;
   if(syncRunning){syncQueued=true;return}
   syncRunning=true;
   try{
    const cloud=await syncRequest('GET'),remote=cloud.progress&&typeof cloud.progress==='object'?cloud.progress:{},merged=mergeProgress(readProgress(),remote);
    if(nativeStorageSet&&localStore){
     applyingCloud=true;
     try{for(const [key,value] of Object.entries(merged))nativeStorageSet.call(localStore,key,value)}finally{applyingCloud=false}
    }
    window.refreshStudentDashboard?.();
    if(Object.keys(merged).length&&!sameProgress(merged,remote))await syncRequest('PUT',merged);
    syncStatus.textContent=Object.keys(merged).length?'تمت مزامنة بيانات المذاكرة مع حسابك.':'المزامنة مفعّلة؛ بياناتك هتتزامن أول ما تبدأ استخدامها.';
   }catch(error){syncStatus.textContent=error.message||'تعذرت المزامنة؛ بياناتك المحلية ما زالت محفوظة.'}
   finally{syncRunning=false;if(syncQueued){syncQueued=false;clearTimeout(syncTimer);syncTimer=setTimeout(syncStudentData,300)}}
  }
  function configureStudentSync(user){
   activeSyncUserId=user?.role==='student'?user.id:'';
   $id('studentSyncControls').hidden=!activeSyncUserId;
   if(!activeSyncUserId)return;
   const enabled=nativeStorageGet?.call(localStore,syncEnabledKey)==='1'&&nativeStorageGet?.call(localStore,syncUserKey)===activeSyncUserId;
   syncToggle.checked=!!enabled;
   if(enabled){syncStatus.textContent='جارٍ تحميل بيانات حسابك…';syncStudentData()}
   else syncStatus.textContent='بياناتك محفوظة على هذا الجهاز فقط حتى تفعّل المزامنة.';
  }
  syncToggle.addEventListener('change',()=>{
   if(!activeSyncUserId){syncToggle.checked=false;return}
   if(syncToggle.checked){
    const previousUser=nativeStorageGet?.call(localStore,syncUserKey)||'';
    if(previousUser!==activeSyncUserId&&!confirm('سيتم إرسال بيانات المذاكرة الموجودة على هذا الجهاز إلى حسابك، بما فيها الملاحظات. هل تريد المتابعة؟')){syncToggle.checked=false;return}
    try{nativeStorageSet.call(localStore,syncUserKey,activeSyncUserId);nativeStorageSet.call(localStore,syncEnabledKey,'1')}catch(_){}
    syncStatus.textContent='جارٍ مزامنة بيانات الجهاز مع حسابك…';syncStudentData();
   }else{
    try{nativeStorageSet.call(localStore,syncEnabledKey,'0')}catch(_){}
    syncStatus.textContent='أوقفت المزامنة. النسخة المحفوظة في حسابك ما زالت موجودة.';
   }
  });
  $id('accountSyncDelete').addEventListener('click',async()=>{
   if(!activeSyncUserId||!confirm('حذف نسخة بيانات المذاكرة المحفوظة في حسابك؟ النسخة المحلية على هذا الجهاز ستبقى.'))return;
   try{await syncRequest('DELETE');syncToggle.checked=false;nativeStorageSet?.call(localStore,syncEnabledKey,'0');syncStatus.textContent='حُذفت نسخة الحساب. بيانات الجهاز ما زالت محفوظة، والمزامنة متوقفة.'}
   catch(error){syncStatus.textContent=error.message||'تعذر حذف نسخة الحساب.'}
  });
  window.addEventListener('kc:student-data-change',()=>{if(!activeSyncUserId||!syncToggle.checked)return;clearTimeout(syncTimer);syncTimer=setTimeout(syncStudentData,900)});
 async function api(path,body){
  const res=await fetch('/api/'+path,{method:body?'POST':'GET',credentials:'same-origin',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
  let data={};try{data=await res.json()}catch(_){}
  if(!res.ok){const error=new Error(data.error||'حدث خطأ في الاتصال. حاول مرة أخرى.');error.status=res.status;throw error;}
  return data;
 }
 function signedOut(){
  gate.hidden=false;
  $id('authForms').hidden=false;$id('accountSignedIn').hidden=true;$id('adminArea').hidden=true;
   configureStudentSync(null);
  state('غير مسجل الدخول');
 }
 function signedIn(user){
  gate.hidden=true;
  $id('authForms').hidden=true;$id('accountSignedIn').hidden=false;
  $id('accountWelcome').textContent='أهلًا '+(user.display_name||user.username)+' — @'+user.username;
  $id('adminArea').hidden=user.role!=='admin';
   configureStudentSync(user);
  state(user.role==='admin'?'مسجل الدخول · مسؤول':'مسجل الدخول · طالب');
 }
 async function refreshSession(){
  try{
   const data=await api('auth/me');
   signedIn(data.user);
   return data.user;
  }catch(error){
   signedOut();
   if(!error.status||error.status>=500)msg('تعذر الاتصال بخدمة الحسابات حاليًا. تحقق من الاتصال ثم حاول مرة أخرى.',true);
   return null;
  }
 }
 $id('loginForm').addEventListener('submit',async e=>{
  e.preventDefault();const form=e.currentTarget;busy(form,true);msg('');
  try{
   await startupSession;
   const result=await api('auth/login',{username:$id('loginUsername').value.trim(),password:$id('loginPassword').value,remember:$id('rememberMe').checked});
   // Admin sign-in should land on the dashboard even if /admin was dropped before login.
   if(result.user?.role==='admin'&&location.pathname.replace(/\/$/,'')!=='/admin')history.replaceState(null,'','/admin');
   signedIn(result.user);msg('تم تسجيل الدخول بنجاح.');
  }catch(err){msg(err.message,true)}finally{busy(form,false)}
 });
 $id('registerForm').addEventListener('submit',async e=>{
  e.preventDefault();const form=e.currentTarget;busy(form,true);msg('');
  try{
   await startupSession;
   const data=await api('auth/register',{display_name:$id('registerName').value.trim(),username:$id('registerUsername').value.trim(),password:$id('registerPassword').value});
   signedIn(data.user);form.reset();msg('تم إنشاء الحساب وتسجيل الدخول. احتفظ باسم المستخدم وكلمة المرور في مكان آمن.');
  }catch(err){msg(err.message,true)}finally{busy(form,false)}
 });
 $id('logoutButton').addEventListener('click',async()=>{
  try{await api('auth/logout',{});}catch(_){}
  signedOut();msg('');
 });
 const dashboard=$id('adminDashboard');
 let adminUser=null,questionCache=[];
 async function adminRequest(path,method="GET",data){
  const res=await fetch('/api/'+path,{method,credentials:'same-origin',headers:data?{'Content-Type':'application/json'}:{},body:data?JSON.stringify(data):undefined});
  let result={};try{result=await res.json()}catch(_){}
  if(!res.ok)throw new Error(result.error||'تعذر تنفيذ العملية.');
  return result;
 }
 function notice(text,error=false){const el=$id('adminNotice');el.textContent=text;el.classList.toggle('error',error)}
 function safeCell(tr,value){const td=document.createElement('td');td.textContent=value??'—';tr.appendChild(td);return td}
 function makeTable(headers,rows){const table=document.createElement('table'),thead=document.createElement('thead'),hr=document.createElement('tr');headers.forEach(h=>safeCell(hr,h));thead.appendChild(hr);table.appendChild(thead);const tbody=document.createElement('tbody');rows.forEach(row=>tbody.appendChild(row));table.appendChild(tbody);return table}
  function appendPagination(container,page,total,pageSize,loadPage){
   const pages=Math.max(1,Math.ceil(total/pageSize)),nav=document.createElement('nav');nav.className='ad-pagination';nav.setAttribute('aria-label','التنقل بين صفحات النتائج');
   const previous=document.createElement('button');previous.type='button';previous.textContent='السابق';previous.disabled=page<=1;previous.addEventListener('click',()=>loadPage(page-1));
   const summary=document.createElement('span');summary.textContent=`صفحة ${page} من ${pages} · ${total} سجل`;
   const next=document.createElement('button');next.type='button';next.textContent='التالي';next.disabled=page>=pages;next.addEventListener('click',()=>loadPage(page+1));
   nav.append(previous,summary,next);container.appendChild(nav);
  }
 function showAdminTab(tab){
  document.querySelectorAll('.ad-nav').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  document.querySelectorAll('.ad-view').forEach(v=>v.classList.toggle('active',v.id==='ad-'+tab));
  $id('adminPageTitle').textContent=({overview:'نظرة عامة',students:'إدارة الطلاب',questions:'بنك الأسئلة',suggestions:'اقتراحات الزوار'})[tab]||'لوحة الإدارة';
 }
 async function loadOverview(){
  const d=await adminRequest('admin/overview');
  $id('statStudents').textContent=d.stats.students;$id('statQuestions').textContent=d.stats.questions;$id('statActive').textContent=d.stats.activeStudents;$id('statTracked').textContent=d.stats.trackedStudents;
  const rows=d.recentStudents.map(s=>{const tr=document.createElement('tr');safeCell(tr,s.display_name);safeCell(tr,'@'+s.username);safeCell(tr,new Date(s.created_at).toLocaleDateString('ar-EG'));return tr});
  $id('recentStudents').replaceChildren(makeTable(['الاسم','اسم المستخدم','تاريخ التسجيل'],rows));
 }
  async function loadStudents(page=1){
   const d=await adminRequest('admin/students?page='+page);
   const validPage=Math.min(page,Math.max(1,Math.ceil(d.total/d.page_size)));if(validPage!==page)return loadStudents(validPage);
  const rows=d.students.map(s=>{
    const tr=document.createElement('tr');safeCell(tr,s.display_name);safeCell(tr,'@'+s.username);safeCell(tr,new Date(s.created_at).toLocaleDateString('ar-EG'));safeCell(tr,s.last_activity?new Date(s.last_activity).toLocaleDateString('ar-EG'):'لا يوجد');
   const actions=safeCell(tr,'');actions.className='ad-actions';
    const edit=document.createElement('button');edit.className='ad-edit';edit.textContent='تعديل الاسم';edit.addEventListener('click',async()=>{const name=prompt('اكتب الاسم الجديد:',s.display_name);if(name===null)return;try{await adminRequest('admin/students/update','POST',{id:s.id,display_name:name});notice('تم تحديث بيانات الطالب.');await loadStudents(page);}catch(e){notice(e.message,true)}});
    const del=document.createElement('button');del.className='ad-delete';del.textContent='حذف الحساب';del.addEventListener('click',async()=>{if(!confirm('حذف حساب '+s.username+' نهائيًا؟ سيتم حذف بياناته المرتبطة أيضًا.'))return;try{await adminRequest('admin/students/delete','POST',{id:s.id});notice('تم حذف الحساب.');await loadStudents(page);await loadOverview();}catch(e){notice(e.message,true)}});
   actions.append(edit,del);return tr;
  });
   const container=$id('adminStudents');container.replaceChildren(makeTable(['الاسم','اسم المستخدم','تاريخ التسجيل','آخر نشاط','إجراءات'],rows));appendPagination(container,d.page,d.total,d.page_size,loadStudents);
 }
  async function loadSuggestions(page=1){
   const d=await adminRequest('admin/suggestions?page='+page);
   const validPage=Math.min(page,Math.max(1,Math.ceil(d.total/d.page_size)));if(validPage!==page)return loadSuggestions(validPage);
   const rows=d.suggestions.map(s=>{const tr=document.createElement('tr');safeCell(tr,s.title);safeCell(tr,({suggestion:'اقتراح تطوير',bug:'مشكلة',content:'طلب محتوى',other:'استفسار'})[s.category]||s.category);safeCell(tr,s.message);safeCell(tr,new Date(s.created_at).toLocaleString('ar-EG'));safeCell(tr,({new:'جديد',reviewing:'قيد المراجعة',done:'تم التنفيذ',declined:'مرفوض'})[s.status]||s.status);const actions=safeCell(tr,'');actions.className='ad-actions';[['reviewing','قيد المراجعة'],['done','تم التنفيذ'],['declined','رفض']].forEach(([status,label])=>{const b=document.createElement('button');b.className=status==='declined'?'ad-delete':'ad-edit';b.textContent=label;b.addEventListener('click',async()=>{try{await adminRequest('admin/suggestions/update','POST',{id:s.id,status});notice('تم تحديث حالة الاقتراح.');await loadSuggestions(page)}catch(e){notice(e.message,true)}});actions.appendChild(b)});return tr});
   const container=$id('adminSuggestions');container.replaceChildren(makeTable(['العنوان','النوع','التفاصيل','تاريخ الإرسال','الحالة','إجراءات'],rows));if(!rows.length)container.firstChild.textContent='لا توجد اقتراحات حتى الآن.';appendPagination(container,d.page,d.total,d.page_size,loadSuggestions);
 }
  async function loadQuestions(page=1){
   const d=await adminRequest('admin/questions?page='+page);const validPage=Math.min(page,Math.max(1,Math.ceil(d.total/d.page_size)));if(validPage!==page)return loadQuestions(validPage);questionCache=d.questions;
  const rows=d.questions.map(q=>{
   const tr=document.createElement('tr');safeCell(tr,q.title);safeCell(tr,q.chapter||'—');safeCell(tr,q.difficulty);safeCell(tr,q.enabled?'مفعّل':'مخفي');
   const actions=safeCell(tr,'');actions.className='ad-actions';
   const edit=document.createElement('button');edit.className='ad-edit';edit.textContent='تعديل';edit.addEventListener('click',()=>editQuestion(q));
   const del=document.createElement('button');del.className='ad-delete';del.textContent='حذف';del.addEventListener('click',async()=>{if(!confirm('حذف السؤال نهائيًا؟'))return;try{await adminRequest('admin/questions/delete','POST',{id:q.id});notice('تم حذف السؤال.');await loadQuestions();await loadOverview()}catch(e){notice(e.message,true)}});
   actions.append(edit,del);return tr;
  });
   const container=$id('adminQuestions');container.replaceChildren(makeTable(['عنوان السؤال','الباب','المستوى','الحالة','إجراءات'],rows));appendPagination(container,d.page,d.total,d.page_size,loadQuestions);
 }
 function editQuestion(q){
  $id('questionEditor').hidden=false;$id('questionEditorTitle').textContent=q?'تعديل السؤال':'إضافة سؤال جديد';
  $id('questionId').value=q?.id||'';$id('questionTitle').value=q?.title||'';$id('questionChapter').value=q?.chapter||'';$id('questionDifficulty').value=q?.difficulty||'متوسط';$id('questionText').value=q?.question||'';$id('questionOptions').value=(q?.options||[]).join('\n');$id('questionCorrect').innerHTML=(q?.options||['','','','']).map((_,i)=>'<option value="'+i+'">'+['الأول','الثاني','الثالث','الرابع','الخامس','السادس'][i]+'</option>').join('');$id('questionCorrect').value=String(q?.correct_answer||0);$id('questionExplanation').value=q?.explanation||'';
  $id('questionEditor').scrollIntoView({behavior:'smooth',block:'start'});
 }
 $id('newQuestion').addEventListener('click',()=>editQuestion(null));
 $id('cancelQuestion').addEventListener('click',()=>{$id('questionEditor').hidden=true;$id('adminQuestionForm').reset()});
 $id('adminQuestionForm').addEventListener('submit',async e=>{
  e.preventDefault();const id=$id('questionId').value,options=$id('questionOptions').value.split('\n').map(x=>x.trim()).filter(Boolean);
  const data={title:$id('questionTitle').value,chapter:$id('questionChapter').value,difficulty:$id('questionDifficulty').value,question:$id('questionText').value,options,correct_answer:Number($id('questionCorrect').value),explanation:$id('questionExplanation').value};
  try{await adminRequest('admin/questions',id?'PUT':'POST',id?{...data,id}:data);notice(id?'تم تحديث السؤال.':'تمت إضافة السؤال.');$id('questionEditor').hidden=true;$id('adminQuestionForm').reset();await loadQuestions();await loadOverview()}catch(e){notice(e.message,true)}
 });
 document.querySelectorAll('.ad-nav').forEach(b=>b.addEventListener('click',()=>{showAdminTab(b.dataset.tab);if(b.dataset.tab==='students')loadStudents().catch(e=>notice(e.message,true));if(b.dataset.tab==='questions')loadQuestions().catch(e=>notice(e.message,true));if(b.dataset.tab==='suggestions')loadSuggestions().catch(e=>notice(e.message,true))}));
 document.querySelectorAll('[data-goto="students"]').forEach(b=>b.addEventListener('click',()=>{showAdminTab('students');loadStudents().catch(e=>notice(e.message,true))}));
 $id('refreshStudents').addEventListener('click',()=>loadStudents().then(()=>notice('تم تحديث القائمة.')).catch(e=>notice(e.message,true)));
 $id('refreshSuggestions').addEventListener('click',()=>loadSuggestions().then(()=>notice('تم تحديث الاقتراحات.')).catch(e=>notice(e.message,true)));
 async function openAdmin(){
  dashboard.hidden=false;$id('adminIdentity').textContent='@'+(adminUser?.username||'admin');showAdminTab('overview');
  try{await loadOverview();}catch(e){notice(e.message,true)}
 }
 $id('adminLogout').addEventListener('click',async()=>{
  try{await api('auth/logout',{})}catch(_){}
  adminUser=null;dashboard.hidden=true;
  history.replaceState(null,'','/');
  signedOut();msg('تم تسجيل الخروج.');
 });
 const oldSignedIn=signedIn;
 signedIn=function(user){
  oldSignedIn(user);
  adminUser=user;
  const onAdminPath=location.pathname.replace(/\/$/,'')==='/admin';
  if(user.role==='admin'){
   // Open the dashboard only on the explicit /admin route.
   // Returning to / keeps the admin session without reopening the dashboard.
   if(onAdminPath){
    dashboard.hidden=false;
    openAdmin();
   }else{
    dashboard.hidden=true;
   }
  }else{
   dashboard.hidden=true;
   if(onAdminPath)history.replaceState(null,'','/');
  }
 };
 // Keep the authentication gate hidden while the existing session is being checked.
 // A signed-in student should never see the login screen flash during refresh.
 gate.hidden=true;
 const initialPath=location.pathname.replace(/\/$/,'');
 // Finish the first session check before allowing login/register requests.
 // This prevents an older unauthenticated check from racing a fresh login.
 const startupSession=refreshSession().then(user=>{
  if(!user&&initialPath==='/admin'){$id('gateTitle').textContent='دخول مسؤول النظام';}
  return user;
 });

})();

