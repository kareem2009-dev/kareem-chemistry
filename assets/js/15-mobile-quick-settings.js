
(function(){
 const root=document.getElementById('mobileQuickSettings'),toggle=document.getElementById('mobileSettingsToggle'),menu=document.getElementById('mobileSettingsMenu');
 if(!root||!toggle||!menu)return;
 function close(){menu.hidden=true;toggle.setAttribute('aria-expanded','false')}
 toggle.addEventListener('click',function(){const opening=menu.hidden;menu.hidden=!opening;toggle.setAttribute('aria-expanded',String(opening))});
 menu.addEventListener('click',function(e){const b=e.target.closest('button[data-action]');if(!b)return;const target=document.getElementById(b.dataset.action);if(target)target.click();close()});
 document.addEventListener('click',function(e){if(!root.contains(e.target))close()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden){close();toggle.focus()}});
})();
