
(function(){const g=id=>document.getElementById(id),f=(x,d=3)=>(+x.toFixed(d)).toString(),L=t=>`<span dir="ltr">${t}</span>`;
function tab(n){[1,2].forEach(i=>{g('cp'+i).hidden=i!==n;g('ctab'+i).classList.toggle('p',i===n);g('ctab'+i).setAttribute('aria-selected',i===n)})}
g('ctab1').onclick=()=>tab(1);g('ctab2').onclick=()=>tab(2);
g('hgo').onclick=()=>{const m1=+g('hm1').value,m2=+g('hm2').value,Mr=+g('hmr').value,nm=g('hnm').value.trim()||'الملح',o=g('hout');
if(!(m1>0&&m2>0&&Mr>0)){o.textContent='ادخل قيم موجبة في الخانات الثلاث.';return}
if(m2>=m1){o.textContent='لازم m₁ تكون أكبر من m₂ (العينة بتفقد ماء عند التسخين).';return}
const w=m1-m2,pc=w/m1*100,nw=w/18,ns=m2/Mr,x=nw/ns,xr=Math.round(x),ok=Math.abs(x-xr)<.15&&xr>0,xs=ok?xr:f(x,2);
o.innerHTML=`<b>خطوات الحل:</b><br>1) كتلة الماء = m₁ − m₂ = ${L(`${f(m1)} − ${f(m2)} = <b>${f(w)} g</b>`)}<br>
2) النسبة المئوية للماء = (كتلة الماء ÷ m₁) × 100 = ${L(`${f(w)} ÷ ${f(m1)} × 100 = <b>${f(pc,2)}%</b>`)}<br>
3) مولات الماء = ${L(`${f(w)} ÷ 18 = ${f(nw,4)} mol`)}<br>
4) مولات الملح الجاف = m₂ ÷ Mr = ${L(`${f(m2)} ÷ ${f(Mr)} = ${f(ns,4)} mol`)}<br>
5) x = مولات الماء ÷ مولات الملح = ${L(`${f(nw,4)} ÷ ${f(ns,4)} = <b>${f(x,2)}</b>`)}${ok?` ≈ ${xr}`:' (القيمة مش قريبة من عدد صحيح — راجع القياسات)'}<br>
<b>الصيغة النهائية:</b> ${L(`${nm}·${xs}H<sub>2</sub>O`)}`};
const ids=['tMa','tVa','tna','tMb','tVb','tnb'],nmz=['Mₐ','Vₐ','nₐ','M_b','V_b','n_b'],un=['mol/L','mL','','mol/L','mL',''];
g('tclr').onclick=()=>{ids.forEach(i=>g(i).value='');g('tout').textContent=''};
g('tgo').onclick=()=>{const o=g('tout'),v=ids.map(i=>g(i).value.trim()),e=v.map((x,i)=>x===''?i:-1).filter(i=>i>=0);
if(e.length!==1){o.textContent='اترك خانة واحدة فقط فاضية.';return}
const k=e[0],n=v.map(x=>x===''?null:+x);if(n.some((x,i)=>i!==k&&!(x>0))){o.textContent='كل القيم المدخلة لازم تكون أكبر من صفر.';return}
const[Ma,Va,na,Mb,Vb,nb]=n;let r;
if(k<3){const R=Mb*Vb/nb;r=[Ma*0+R*na/Va,R*na/Ma,Ma*Va/R][k]}else{const Lh=Ma*Va/na;r=[Lh*nb/Vb,Lh*nb/Mb,Mb*Vb/Lh][k-3]}
const w=n.slice();w[k]=r;g(ids[k]).value=f(r,4);
const sh=i=>i===k?`<b>${nmz[i]}</b>`:f(w[i],4);
o.innerHTML=`<b>المجهول: ${nmz[k]}</b><br>القانون: ${L('Mₐ·Vₐ / nₐ = M_b·V_b / n_b')}<br>بالتعويض: ${L(`(${sh(0)} × ${sh(1)}) / ${sh(2)} = (${sh(3)} × ${sh(4)}) / ${sh(5)}`)}<br><b>${nmz[k]} = ${L(f(r,4)+' '+un[k])}</b>`};
})();
