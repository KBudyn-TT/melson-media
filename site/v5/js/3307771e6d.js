/* MELSON render-studio: fotorealistische lagen (Cycles) wisselen per keuze */
(function(){
function lang(){var l=document.documentElement.lang||'';if(!/^(nl|fr|en)/.test(l)){try{l=localStorage.getItem('kk_lang')||''}catch(e){}}return (l||'nl').slice(0,2)}
var TX={nl:['Stap','van','Volgende','Vorige','Klaar — bekijk uw ontwerp'],fr:['Étape','sur','Suivant','Précédent','Terminé — voir votre projet'],en:['Step','of','Next','Previous','Done — view your design']};
var AR='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var IC={vloer:'M3 9h18M3 15h18M3 21h18M3 3h18M9 3v6M16 9v6M7 15v6M14 15v6M19 3v6',
muur:'M3 4h18v16H3zM3 9.3h18M3 14.6h18M9 4v5.3M15 4v5.3M6 9.3v5.3M12 9.3v5.3M18 9.3v5.3M9 14.6V20M15 14.6V20',
accent:'M4 3h16v18H4zM12 6l3 3-3 3-3-3zM12 12l3 3-3 3-3-3z',
plint:'M4 3v18h17M4 16h17M4 18.5h17',
deur:'M6 21V3h12v18M3 21h18M14.5 12.5v.01M9 6h6v4H9z',
licht:'M12 2v6M7 13a5 5 0 0 1 10 0zM10.5 16.5a1.5 1.5 0 0 0 3 0',
wand:'M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16',
meubel:'M3 10h18v8H3zM12 10v8M8 14h1M15 14h1M5 18v2M19 18v2M7 10V7h10v3',
kraan:'M5 21h14M9 21v-7h6v7M12 14V8M12 8h6v3M18 11v1.5M8 5h8',
douche:'M5 21V7a4 4 0 0 1 8 0M10 8h6M11 12v1M13 12.5v1M15 12v1M12 15.5v1M14 16v1',
front:'M3 4h18v16H3zM12 4v16M9 10v4M15 10v4M3 13h0',
blad:'M2 9h20v4H2zM4 13v8M20 13v8M7 9l2-3M15 9l2-3',
spat:'M3 5h18v14H3zM3 9.6h18M3 14.3h18M8 5v4.6M15 5v4.6M11 9.6v4.7M18 9.6v4.7M6 9.6v4.7M8 14.3V19M15 14.3V19',
trap:'M3 21h5v-4h4v-4h4V9h5V3',
gevel:'M3 21V10l9-7 9 7v11zM9 21v-6h6v6M6.5 12h3v2.5h-3zM14.5 12h3v2.5h-3z',
boven:'M4 21V11h16v10M4 11l8-7 8 7M4 15.5h16M8 18v-1M16 18v-1M10 8.5h4',
lamel:'M4 4h16v16H4zM4 7.5h16M4 11h16M4 14.5h16M4 18h16',
ramen:'M5 3h14v18H5zM12 3v18M5 12h14',
veranda:'M2 8l10-4 10 4M4 8v13M20 8v13M12 6v15M2 21h20',
vprofiel:'M4 20V4h16M8 20V8h12M4 4l4 4',
oprit:'M8 21L10 3M16 21L14 3M11.5 7h1M11 12h2M10.5 17h3',
terras:'M3 10h18v11H3zM3 13.7h18M3 17.4h18M8 10v3.7M14 13.7v3.7M10 17.4V21M17 10v3.7M6 3l3 7M18 3l-3 7',
hek:'M5 21V6l1.5-2L8 6v15M11 21V6l1.5-2L14 6v15M17 21V6l1.5-2L20 6v15M3 10h19M3 17h19',
aanbouw:'M2 21V9l7-5 7 5v12M16 13h6v8h-6M2 21h20M7 21v-5h4v5',
dak:'M2 13L12 4l10 9M5 11v9h14v-9M8 13l4-4 4 4',
dakrand:'M2 12L12 4l10 8M3 14h18M5 14v3a1.5 1.5 0 0 0 3 0v-3M19 14v7',
extra:'M3 16l3-10h15l-3 10zM4.5 11h15M10.5 6l-2 10M15.5 6l-2 10M10 20h4M12 16v4',
isolatie:'M4 4h16v16H4zM4 8c2.7 0 2.7 4 5.3 4s2.7-4 5.4-4 2.6 4 5.3 4M4 14c2.7 0 2.7 4 5.3 4s2.7-4 5.4-4 2.6 4 5.3 4'};
function ico(k,s){var d=IC[k]||IC.muur;return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'}
function tabify(el){var ui=el.querySelector('.ms3-ui');if(!ui||ui.__t)return;ui.__t=1;var rows=[].slice.call(ui.querySelectorAll('.dv-row[data-hud]'));
 if(rows.length&&rows[0].querySelector('[data-o="fase"]')){el.classList.add('ms-phase');return}
 if(rows.length<2){el.classList.add('ms-one');return}
 var bar=document.createElement('div');bar.className='ms-tb';bar.setAttribute('role','tablist');
 var sh=document.createElement('div');sh.className='ms-sh';sh.innerHTML='<div class="ms-st"><span class="ms-si"></span><div><small></small><b></b></div></div><div class="ms-nv"><button type="button" class="ms-pv">'+AR+'</button><button type="button" class="ms-nx"><span></span>'+AR+'</button></div>';
 var cur=0,pv=sh.querySelector('.ms-pv'),nx=sh.querySelector('.ms-nx');
 function lab(i){return rows[i].querySelector('span').textContent}
 function slot(i){var o=rows[i].querySelector('[data-o]');return o?o.getAttribute('data-o'):''}
 function head(){var t=TX[lang()]||TX.nl,n=rows.length;sh.querySelector('small').textContent=t[0]+' '+(cur+1)+' '+t[1]+' '+n;sh.querySelector('.ms-st b').textContent=lab(cur);sh.querySelector('.ms-si').innerHTML=ico(slot(cur),26);
  pv.setAttribute('aria-label',t[3]);pv.disabled=cur===0;var last=cur===n-1;nx.classList.toggle('ms-done',last);nx.querySelector('span').textContent=last?t[4]:t[2]+': '+lab(cur+1)}
 function pick(i,f){cur=i;rows.forEach(function(x,j){x.classList.toggle('ms-act',j===i)});[].forEach.call(bar.children,function(x,j){x.classList.toggle('on',j===i);x.setAttribute('aria-selected',j===i);x.tabIndex=j===i?0:-1});head();
  var b=bar.children[i];if(f&&bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:b.offsetLeft-bar.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});
  var r=rows[i];r.classList.remove('ms-in');void r.offsetWidth;r.classList.add('ms-in')}
 rows.forEach(function(r,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML='<span class="ms-th">'+ico(slot(i),18)+'<span class="ms-tl"></span></span><span class="ms-tc"><i></i><b></b></span>';
  function sync(){b.querySelector('.ms-tl').textContent=lab(i);var on=r.querySelector('button.on');b.querySelector('b').textContent=on?on.textContent:'';
   var c=on&&on.style.getPropertyValue('--c');var d=b.querySelector('.ms-tc i');d.style.background=c||'';d.hidden=!c}
  sync();r.__sync=sync;b.addEventListener('click',function(){pick(i,1)});bar.appendChild(b)});
 bar.addEventListener('keydown',function(e){var k=e.key,n=rows.length;if(k!=='ArrowRight'&&k!=='ArrowLeft')return;e.preventDefault();var i=(cur+(k==='ArrowRight'?1:n-1))%n;pick(i,1);bar.children[i].focus()});
 pv.addEventListener('click',function(){if(cur>0)pick(cur-1,1)});
 nx.addEventListener('click',function(){if(cur<rows.length-1)pick(cur+1,1);else{var g=el.querySelector('.dv-go a,.dv-go');(el.querySelector('.ms3-cv')||el).scrollIntoView({behavior:'smooth',block:'center'})}});
 ui.insertBefore(sh,ui.firstChild);ui.insertBefore(bar,ui.firstChild);el.classList.add('ms-tabbed');pick(0);
 ui.addEventListener('click',function(e){if(e.target.closest('[data-o]'))setTimeout(function(){rows.forEach(function(r){r.__sync&&r.__sync()})},10)});
 document.addEventListener('kdlang',function(){setTimeout(function(){rows.forEach(function(r){r.__sync&&r.__sync()});head()},60)})}
function thumbs(el,M,base){if(!M||!M.slots||!M.w)return;var W=M.w,H=M.h;
 [].forEach.call(el.querySelectorAll('.dv-row button[data-o][data-v]'),function(b){var o=b.getAttribute('data-o'),v=b.getAttribute('data-v'),S=M.slots[o];if(!S)return;
  var L=S[v]||S[v.replace(/:/g,'-')]||S[v.replace(/:/g,'')],R=L;if(!R){for(var k in S){R=S[k];break}}if(!R)return;
  if(R[3]>=W-2&&R[4]>=H-2&&!L){}
  var w2=Math.min(R[3],Math.max(R[3]*.5,260)),h2=Math.min(R[4],w2/1.35),x=R[1]+(R[3]-w2)/2,y=R[2]+(R[4]-h2)/2,w=w2,h=h2,bs=(W/w*100).toFixed(1)+'% '+(H/h*100).toFixed(1)+'%',bp=(w>=W?0:x/(W-w)*100).toFixed(1)+'% '+(h>=H?0:y/(H-h)*100).toFixed(1)+'%',ls=(R[3]/w*100).toFixed(1)+'% '+(R[4]/h*100).toFixed(1)+'%',lp=(R[3]<=w?0:(x-R[1])/(R[3]-w)*100).toFixed(1)+'% '+(R[4]<=h?0:(y-R[2])/(R[4]-h)*100).toFixed(1)+'%';
  var i=b.querySelector('i');if(!i){i=document.createElement('i');b.insertBefore(i,b.firstChild)}
  var bg=(L?'url("'+base+L[0]+'") '+lp+'/'+ls+' no-repeat,':'')+'url("'+base+(M.base||'base.jpg')+'") '+bp+'/'+bs+' no-repeat';
  i.style.setProperty('background',bg,'important');b.classList.add('ms-th')})}
function mount(el){tabify(el);var M=JSON.parse(el.querySelector('script[type="application/json"]').textContent),base=el.getAttribute('data-src'),cv=el.querySelector('.ms3-cv'),ui=el.querySelector('.ms3-ui'),hud=el.querySelector('.ms3-hud');thumbs(el,M,base);
 var st={},order=M.order,cur={};M.def&&Object.keys(M.def).forEach(function(k){st[k]=M.def[k]});
 var img=new Image();img.className='rs-base';img.alt='';img.decoding='async';img.src=base+M.base;img.onload=function(){el.classList.add('ms3-on')};cv.insertBefore(img,cv.firstChild);
 var stack=document.createElement('div');stack.className='rs-stack';cv.insertBefore(stack,img.nextSibling);
 var wraps={};order.forEach(function(s,i){var w=document.createElement('div');w.className='rs-slot';w.style.zIndex=i+1;stack.appendChild(w);wraps[s]=w});
 function pct(v,t){return (v/t*100)+'%'}
 function show(slot,first){var v=st[slot],L=(M.slots[slot]||{})[v],w=wraps[slot];var old=[].slice.call(w.children);
  if(!L){old.forEach(function(o){o.classList.remove('in');setTimeout(function(){o.remove()},520)});return}
  if(cur[slot]===v&&old.length)return;cur[slot]=v;
  var i=new Image();i.decoding='async';i.alt='';i.className='rs-l';i.style.left=pct(L[1],M.w);i.style.top=pct(L[2],M.h);i.style.width=pct(L[3],M.w);i.style.height=pct(L[4],M.h);
  i.onload=function(){w.appendChild(i);requestAnimationFrame(function(){requestAnimationFrame(function(){i.classList.add('in')})});old.forEach(function(o){setTimeout(function(){o.remove()},560)})};i.src=base+L[0]}
 function draw(){ui.querySelectorAll('[data-o]').forEach(function(b){b.classList.toggle('on',String(st[b.getAttribute('data-o')])===b.getAttribute('data-v'))});
  if(hud){var h=[];ui.querySelectorAll('[data-o].on').forEach(function(b){if(b.closest('[data-hud]'))h.push('<span>'+b.textContent+'</span>')});hud.innerHTML=h.join('')}}
 ui.addEventListener('click',function(e){var b=e.target.closest('[data-o]');if(!b)return;var o=b.getAttribute('data-o');cur[o]=null;st[o]=b.getAttribute('data-v');draw();show(o)});
 order.forEach(function(s){show(s,true)});draw();function rs(){ui.querySelectorAll('.dv-row').forEach(function(r){r.__sync&&r.__sync()})}rs();setTimeout(rs,50);document.addEventListener('kdlang',function(){draw();setTimeout(rs,80)});
 var pb=el.querySelector('.ms3-play');if(pb){pb.addEventListener('click',function(){var bs=[].slice.call(ui.querySelectorAll('[data-o="fase"]')),i=0;if(el.__pl)clearInterval(el.__pl);function step(){var b=bs[i++];if(!b){clearInterval(el.__pl);el.__pl=null;pb.classList.remove('on');return}b.click()}pb.classList.add('on');step();el.__pl=setInterval(step,1700)})}
 /* voorladen van alle lagen na eerste beeld */
 setTimeout(function(){Object.keys(M.slots).forEach(function(s){Object.keys(M.slots[s]).forEach(function(v){var p=new Image();p.src=base+M.slots[s][v][0]})})},2500);
}
function go(){document.querySelectorAll('.ms3[data-rs]').forEach(function(el){if(el.__m)return;el.__m=1;var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();mount(el)}},{rootMargin:'300px'});io.observe(el)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();


(function(){var S=document.getElementById('laag-ms');if(!S)return;var L=[].slice.call(S.querySelectorAll('.ms-lg__list li')),I=[].slice.call(S.querySelectorAll('.ms-lg__img img')),N=document.getElementById('lgN'),B=document.getElementById('lgBar'),cur=-1;
function set(i){if(i===cur)return;cur=i;L.forEach(function(x,j){x.classList.toggle('on',j===i)});I.forEach(function(x,j){x.classList.toggle('on',j===i)});N.textContent='0'+(i+1)}
function f(){var r=S.getBoundingClientRect(),h=S.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/h));B.style.width=(p*100)+'%';set(Math.min(L.length-1,Math.floor(p*L.length*0.999)))}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
L.forEach(function(x,j){x.addEventListener('click',function(){var h=S.offsetHeight-innerHeight;scrollTo({top:S.getBoundingClientRect().top+scrollY+h*(j+.5)/L.length,behavior:'smooth'})})})})();