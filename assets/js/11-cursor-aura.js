
(function(){
  var media=window.matchMedia&&window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)');
  if(!media||!media.matches)return;
  var aura=document.createElement('div');
  aura.className='desktop-cursor-aura';
  aura.setAttribute('aria-hidden','true');
  document.body.appendChild(aura);
  var visible=false;
  window.addEventListener('pointermove',function(event){
    if(event.pointerType==='touch')return;
    aura.style.transform='translate3d('+event.clientX+'px,'+event.clientY+'px,0) translate(-50%,-50%)';
    if(!visible){visible=true;aura.classList.add('is-visible');}
  },{passive:true});
  document.addEventListener('pointerleave',function(){
    visible=false;aura.classList.remove('is-visible');
  });
  window.addEventListener('blur',function(){
    visible=false;aura.classList.remove('is-visible');
  });
})();
