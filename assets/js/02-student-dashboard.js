
(()=>{
 const $=id=>document.getElementById(id),today=()=>new Date().toLocaleDateString('sv');
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}};
 const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}};
 const stats=()=>read('kareemStudentStats',{attempts:0,correct:0,streak:0,bestStreak:0});
 function refresh(){
  const s=stats(),attempts=s.attempts||0,correct=s.correct||0;
  $('stAttempts').textContent=attempts;$('stCorrect').textContent=correct;$('stAccuracy').textContent=attempts?Math.round(correct/attempts*100)+'%':'—';$('stStreak').textContent=s.bestStreak||0;
  const name=read('kareemStudentName','');$('studentName').value=name;$('studentGreeting').textContent=name?`أهلًا يا ${name}، كمّل تقدمك خطوة بخطوة.`:'ابدأ بخطوة صغيرة النهارده، والاستمرارية هي الأهم.';
  const day=read('kareemStudentTasks',{}),done=day.date===today()?day.items||{}:{};document.querySelectorAll('[data-task]').forEach(x=>x.checked=!!done[x.dataset.task]);
  const n=Object.values(done).filter(Boolean).length,p=Math.round(n/5*100);$('studentToday').textContent=p+'%';$('studentTodayBar').style.width=p+'%';$('studentTaskCount').textContent=`${n} من 5 مهام مكتملة`;$('studentTodayText').textContent=n===5?'ممتاز! أنجزت خطة اليوم.':'كمّل المهام المتبقية حسب وقتك.';
  $('studentNotes').value=read('kareemStudentNotes','');
 }
 window.refreshStudentDashboard=refresh;
 $('studentName').addEventListener('input',e=>{try{localStorage.setItem('kareemStudentName',JSON.stringify(e.target.value.trim()))}catch(_){};refreshGreeting()});
 function refreshGreeting(){const n=read('kareemStudentName','');$('studentGreeting').textContent=n?`أهلًا يا ${n}، كمّل تقدمك خطوة بخطوة.`:'ابدأ بخطوة صغيرة النهارده، والاستمرارية هي الأهم.'}
 $('studentTasks').addEventListener('change',e=>{if(!e.target.matches('[data-task]'))return;const old=read('kareemStudentTasks',{}),items=old.date===today()?old.items||{}:{};items[e.target.dataset.task]=e.target.checked;write('kareemStudentTasks',{date:today(),items});refresh()});
 let noteSave; $('studentNotes').addEventListener('input',()=>{try{localStorage.setItem('kareemStudentNotes',JSON.stringify($('studentNotes').value));$('notesStatus').textContent='تم حفظ الملاحظات على هذا الجهاز.'}catch(_){$('notesStatus').textContent='تعذر الحفظ؛ تحقق من مساحة التخزين.'}});
 // Focus timer: interval is active only while the student starts a session.
 let remaining=1500,handle=null,total=1500;
 function clock(){const m=Math.floor(remaining/60),sec=remaining%60;$('focusClock').textContent=String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');$('focusBar').style.width=((total-remaining)/total*100)+'%'}
 function stop(){if(handle){clearInterval(handle);handle=null}}
 $('focusStart').addEventListener('click',()=>{if(handle||remaining<=0)return;$('focusStatus').textContent='جلسة التركيز شغالة… خليك مع مهمة واحدة.';handle=setInterval(()=>{remaining=Math.max(0,remaining-1);clock();if(!remaining){stop();$('focusStatus').textContent='انتهت جلسة التركيز! خُد راحة قصيرة.';try{localStorage.setItem('kareemFocusCompleted',String((+(localStorage.getItem('kareemFocusCompleted')||0))+1))}catch(_){}}},1000)});
 $('focusPause').addEventListener('click',()=>{stop();$('focusStatus').textContent='المؤقت متوقف مؤقتًا.'});
 $('focusReset').addEventListener('click',()=>{stop();remaining=total=1500;clock();$('focusStatus').textContent='اتصفّر المؤقت. جاهز تبدأ من جديد.'});
 addEventListener('hashchange',()=>{if(location.hash==='#student')refresh()});refresh();clock();
})();
