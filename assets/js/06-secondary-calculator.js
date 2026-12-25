
(function(){const g=id=>document.getElementById(id),r=x=>(+x.toPrecision(4)).toString();
const t3=()=>{['cp1','cp2'].forEach(i=>g(i).hidden=true);g('cp3').hidden=false;[1,2,3].forEach(i=>{g('ctab'+i).classList.toggle('p',i===3);g('ctab'+i).setAttribute('aria-selected',i===3)})};
g('ctab3').onclick=t3;[1,2].forEach(i=>g('ctab'+i).addEventListener('click',()=>{g('cp3').hidden=true;g('ctab3').classList.remove('p');g('ctab3').setAttribute('aria-selected',false)}));
g('kgo').onclick=()=>{const v=id=>+g(id).value,A=v('kA'),B=v('kB'),C=v('kC'),D=v('kD');if(!(A>0&&B>0&&C>0&&D>0)){g('kout').textContent='كل التراكيز لازم تكون أكبر من صفر (ما عدا المواد الصلبة: اكتب 1).';return}
const K=C**v('kc')*D**v('kd')/(A**v('ka')*B**v('kb'));g('kout').innerHTML='<span dir="ltr">Kc = '+r(K)+'</span><br>'+(K>1?'K أكبر من 1: النواتج مفضّلة عند الاتزان.':K<1?'K أصغر من 1: المتفاعلات مفضّلة.':'K = 1.')};
g('lgo').onclick=()=>{const v=id=>+g(id).value,a=v('lA')/v('la'),b=v('lB')/v('lb2');if(!(a>0&&b>0)){g('lout').textContent='ادخل قيمًا موجبة.';return}
g('lout').innerHTML=a===b?'المادتان متكافئتان تمامًا.':'المادة المحددة: <b>'+(a<b?'A':'B')+'</b> (مولات/معامل: '+r(Math.min(a,b))+' مقابل '+r(Math.max(a,b))+'). الفائض: '+(a<b?'B':'A')+'.'};})();
