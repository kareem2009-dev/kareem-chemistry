
(function(){
 var canvas=document.getElementById('organicCanvas');if(!canvas)return;
 var ctx=canvas.getContext('2d');if(!ctx)return;
 var $=function(id){return document.getElementById(id)};
 var models={
 methane:{name:'الميثان',formula:'CH₄',bond:'أحادية',shape:'رباعي الأوجه',atoms:[['C',0,0,0],['H',1,1,1],['H',-1,-1,1],['H',-1,1,-1],['H',1,-1,-1]],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]},
 ethane:{name:'الإيثان',formula:'C₂H₆',bond:'أحادية',shape:'حول كل كربون رباعي الأوجه',atoms:[['C',-.65,0,0],['C',.65,0,0],['H',-1.1,1,.7],['H',-1.1,-1,.7],['H',-1.1,0,-1],['H',1.1,1,-.7],['H',1.1,-1,-.7],['H',1.1,0,1]],bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]]},
 ethene:{name:'الإيثين',formula:'C₂H₄',bond:'رابطة مزدوجة C=C',shape:'مستوٍ حول كل كربون',atoms:[['C',-.65,0,0],['C',.65,0,0],['H',-1.2,.9,0],['H',-1.2,-.9,0],['H',1.2,.9,0],['H',1.2,-.9,0]],bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]},
 ethyne:{name:'الإيثاين',formula:'C₂H₂',bond:'رابطة ثلاثية C≡C',shape:'خطي',atoms:[['C',-.65,0,0],['C',.65,0,0],['H',-1.6,0,0],['H',1.6,0,0]],bonds:[[0,1,3],[0,2,1],[1,3,1]]},
 ethanol:{name:'الإيثانول',formula:'C₂H₆O',bond:'أحادية',shape:'تركيب غير مستوٍ',atoms:[['C',-.8,0,0],['C',.5,0,0],['O',1.35,.65,0],['H',1.9,.35,0],['H',-1.2,1,.7],['H',-1.2,-1,.7],['H',-1.2,0,-1],['H',.6,-.9,.7],['H',.6,.9,-.7]],bonds:[[0,1,1],[1,2,1],[2,3,1],[0,4,1],[0,5,1],[0,6,1],[1,7,1],[1,8,1]]},
 acetone:{name:'البروبانون (الأسيتون)',formula:'C₃H₆O',bond:'رابطة مزدوجة C=O وأحادية',shape:'مستوٍ تقريبًا حول مجموعة الكربونيل',atoms:[['C',-1,0,0],['C',0,0,0],['O',0,1.1,0],['C',1,0,0],['H',-1.5,.8,.5],['H',-1.5,-.8,.5],['H',-1.5,0,-.8],['H',1.5,.8,-.5],['H',1.5,-.8,-.5],['H',1.5,0,.8]],bonds:[[0,1,1],[1,2,2],[1,3,1],[0,4,1],[0,5,1],[0,6,1],[3,7,1],[3,8,1],[3,9,1]]},
 acetic:{name:'حمض الإيثانويك',formula:'CH₃COOH',bond:'رابطة مزدوجة C=O وأحادية',shape:'مجموعة الكربوكسيل مستوية تقريبًا',atoms:[['C',-.7,0,0],['C',.55,0,0],['O',1.1,1,0],['O',1.35,-.85,0],['H',2.15,-.65,0],['H',-1.1,1,.7],['H',-1.1,-1,.7],['H',-1.25,0,-.9]],bonds:[[0,1,1],[1,2,2],[1,3,1],[3,4,1],[0,5,1],[0,6,1],[0,7,1]]},
 benzene:{name:'البنزين',formula:'C₆H₆',bond:'روابط متبادلة/إلكترونات π غير متمركزة',shape:'حلقة سداسية مستوية',atoms:[],bonds:[]}
 };
 for(var k=0;k<6;k++){var a=k*Math.PI/3;models.benzene.atoms.push(['C',Math.cos(a),Math.sin(a),0]);models.benzene.atoms.push(['H',1.65*Math.cos(a),1.65*Math.sin(a),0]);models.benzene.bonds.push([2*k,2*((k+1)%6),1],[2*k,2*k+1,1]);}
 var selected='methane',style='ball',rx=-.35,ry=.65,zoom=1,auto=true,drag=null,raf=0,last=0,w=0,h=0,dpr=1;
 function resize(){var r=canvas.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);w=Math.max(1,r.width);h=Math.max(1,r.height);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
 function rotate(p){var x=p[0],y=p[1],z=p[2],c=Math.cos(ry),s=Math.sin(ry),x1=x*c-z*s,z1=x*s+z*c,cy=Math.cos(rx),sy=Math.sin(rx);return [x1,y*cy-z1*sy,y*sy+z1*cy];}
 function draw(){
  if(!w||!h)return;ctx.clearRect(0,0,w,h);
  var m=models[selected],max=Math.max.apply(null,m.atoms.map(function(a){return Math.hypot(a[1],a[2],a[3]);}))||1;
  var scale=Math.min(w,h)*.34/max;
  var pts=m.atoms.map(function(a){var p=rotate([a[1],a[2],a[3]]),depth=5/(5-p[2]*.32);return {x:w/2+p[0]*scale*zoom*depth,y:h/2+p[1]*scale*zoom*depth,z:p[2],el:a[0],depth:depth};});
  // Subtle molecular viewport grid and illuminated platform
  ctx.save();ctx.strokeStyle='rgba(100,220,210,.075)';ctx.lineWidth=1;
  for(var gx=w*.12;gx<w*.9;gx+=34){ctx.beginPath();ctx.moveTo(gx,h*.12);ctx.lineTo(gx,h*.88);ctx.stroke();}
  for(var gy=h*.12;gy<h*.9;gy+=34){ctx.beginPath();ctx.moveTo(w*.08,gy);ctx.lineTo(w*.92,gy);ctx.stroke();}
  var halo=ctx.createRadialGradient(w/2,h/2,8,w/2,h/2,Math.min(w,h)*.48);halo.addColorStop(0,'rgba(52,211,190,.13)');halo.addColorStop(1,'rgba(52,211,190,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
  ctx.restore();
  // Soft shadow beneath the molecular model
  ctx.save();ctx.translate(w/2,h*.78);ctx.scale(1,.22);var sh=ctx.createRadialGradient(0,0,5,0,0,Math.min(w,h)*.32);sh.addColorStop(0,'rgba(0,0,0,.48)');sh.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=sh;ctx.beginPath();ctx.arc(0,0,Math.min(w,h)*.32,0,Math.PI*2);ctx.fill();ctx.restore();
  var edges=m.bonds.map(function(b){return {a:pts[b[0]],b:pts[b[1]],n:b[2],z:(pts[b[0]].z+pts[b[1]].z)/2};}).sort(function(a,b){return a.z-b.z;});
  edges.forEach(function(e){
   var dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,len=Math.hypot(dx,dy)||1,px=-dy/len,py=dx/len;
   for(var j=0;j<e.n;j++){
    var off=(j-(e.n-1)/2)*(e.n===1?0:5),ax=e.a.x+px*off,ay=e.a.y+py*off,bx=e.b.x+px*off,by=e.b.y+py*off;
    var width=style==='wire'?1.8:style==='space'?3.5:6.5*Math.min(e.a.depth,e.b.depth);
    var grad=ctx.createLinearGradient(ax,ay,bx,by);grad.addColorStop(0,'#607482');grad.addColorStop(.48,'#e2edf0');grad.addColorStop(1,'#738b98');
    ctx.save();ctx.lineCap='round';ctx.strokeStyle=style==='wire'?'#8cb9c2':grad;ctx.lineWidth=width;ctx.shadowColor='#5eead4';ctx.shadowBlur=style==='wire'?3:7;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.restore();
   }
  });
  pts.slice().sort(function(a,b){return a.z-b.z;}).forEach(function(p){
   var radius=(p.el==='H'?8:p.el==='O'?13:p.el==='N'?12:13)*Math.min(p.depth,1.35);
   if(style==='space')radius*=1.72;
   var colors={C:['#d7dce2','#747e8b','#252d39'],H:['#ffffff','#dce7ef','#8495a4'],O:['#fff0f0','#ff666d','#9c1f2d'],N:['#e2f1ff','#5ba8f4','#173c79']},co=colors[p.el]||colors.C;
   if(style==='wire'){ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.strokeStyle=co[1];ctx.lineWidth=2;ctx.shadowColor=co[1];ctx.shadowBlur=9;ctx.stroke();ctx.shadowBlur=0;return;}
   ctx.save();ctx.shadowColor=co[1];ctx.shadowBlur=style==='space'?18:12;ctx.shadowOffsetY=3;
   var g=ctx.createRadialGradient(p.x-radius*.38,p.y-radius*.43,1,p.x,p.y,radius*1.08);g.addColorStop(0,co[0]);g.addColorStop(.42,co[1]);g.addColorStop(1,co[2]);
   ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;
   ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.1;ctx.stroke();
   ctx.beginPath();ctx.ellipse(p.x-radius*.28,p.y-radius*.36,radius*.22,radius*.11,-.55,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.48)';ctx.fill();ctx.restore();
  });
  // Arabic name tag for every atom, with a fine pointer to its exact position
  pts.forEach(function(p){
   var names={C:'كربون',H:'هيدروجين',O:'أكسجين',N:'نيتروجين'};
   var label=(names[p.el]||'ذرة')+' ('+p.el+')';
   var vx=p.x-w/2,vy=p.y-h/2,vl=Math.hypot(vx,vy)||1;
   var lx=p.x+(vx/vl)*22,ly=p.y+(vy/vl)*22-13;
   var fs=Math.max(8,Math.min(10.5,w/42));
   ctx.save();ctx.font='700 '+fs+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
   var tw=ctx.measureText(label).width,pad=6,bw=tw+pad*2,bh=19;
   lx=Math.max(bw/2+5,Math.min(w-bw/2-5,lx));ly=Math.max(bh/2+5,Math.min(h-bh/2-5,ly));
   ctx.strokeStyle='rgba(140,220,220,.62)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(lx,ly+bh/2);ctx.stroke();
   ctx.fillStyle='rgba(5,18,29,.88)';ctx.strokeStyle='rgba(125,220,214,.55)';
   ctx.beginPath();ctx.roundRect(lx-bw/2,ly-bh/2,bw,bh,6);ctx.fill();ctx.stroke();
   ctx.fillStyle='#f2fbff';ctx.fillText(label,lx,ly+.5);ctx.restore();
  });
 }
 function frame(t){if(!auto)return;if(t-last>28){ry+=.003;last=t;draw();}raf=requestAnimationFrame(frame);}
 function setModel(){var m=models[selected];$('organicName').textContent=m.name;$('organicFormula').textContent=m.formula;$('organicBond').textContent=m.bond;$('organicShape').textContent=m.shape;draw();}
 $('organicMolecule').addEventListener('change',function(e){selected=e.target.value;setModel();});
 $('organicStyle').addEventListener('change',function(e){style=e.target.value;draw();});
 $('organicRotate').addEventListener('click',function(){auto=!auto;this.textContent=auto?'⏸ إيقاف الدوران':'▶ تشغيل الدوران';if(auto){last=0;raf=requestAnimationFrame(frame);}else cancelAnimationFrame(raf);});
 $('organicReset').addEventListener('click',function(){rx=-.35;ry=.65;zoom=1;draw();});
 $('organicZoomIn').addEventListener('click',function(){zoom=Math.min(2.2,zoom*1.15);draw();});
 $('organicZoomOut').addEventListener('click',function(){zoom=Math.max(.55,zoom/1.15);draw();});
 canvas.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',function(e){if(!drag)return;ry+=(e.clientX-drag.x)*.009;rx=Math.max(-1.5,Math.min(1.5,rx+(e.clientY-drag.y)*.009));drag={x:e.clientX,y:e.clientY};draw();});
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){canvas.addEventListener(n,function(){drag=null;});});
 canvas.addEventListener('wheel',function(e){e.preventDefault();zoom=Math.max(.55,Math.min(2.2,zoom*(e.deltaY<0?1.08:.92)));draw();},{passive:false});
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else window.addEventListener('resize',resize);
 setModel();resize();if(auto)raf=requestAnimationFrame(frame);
 document.addEventListener('visibilitychange',function(){if(document.hidden)cancelAnimationFrame(raf);else if(auto)raf=requestAnimationFrame(frame);});
})();
