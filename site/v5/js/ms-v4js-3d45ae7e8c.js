
(function(){function st(){try{var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Brussels',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};f.forEach(function(p){o[p.type]=p.value});var d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday),m=(+o.hour%24)*60+(+o.minute),open=d>=1&&d<=5&&m>=420&&m<1020;
var L=(document.documentElement.lang||'nl').slice(0,2),D={nl:['Nu open','Gesloten','Open','Gesloten','Open morgen 07:00','Open maandag 07:00','Open vandaag 07:00','U spreekt meteen met MELSON','Buiten de uren? Plan online of stuur een WhatsApp.'],fr:['Ouvert','Fermé','Ouvert','Fermé','Ouvert demain 07:00','Ouvert lundi 07:00','Ouvert aujourd’hui 07:00','Vous parlez directement à MELSON','En dehors des heures ? Planifiez en ligne ou envoyez un WhatsApp.'],en:['Open now','Closed','Open','Closed','Open tomorrow 07:00','Open Monday 07:00','Open today 07:00','You speak to MELSON directly','Outside hours? Book online or send a WhatsApp.']},T=D[L]||D.nl;
var nx=(d>=1&&d<=5&&m<420)?T[6]:((d>=1&&d<=4)?T[4]:T[5]);
document.querySelectorAll('.nf').forEach(function(n){n.classList.toggle('nf-open',open);n.querySelectorAll('[data-nf-live]').forEach(function(e){e.textContent=open?T[0]:nx});n.querySelectorAll('[data-nf-sub]').forEach(function(e){e.textContent=open?'Ma–vr 07:00–17:00 · '.replace('Ma–vr',L==='fr'?'Lu–ve':L==='en'?'Mon–Fri':'Ma–vr')+T[7]:T[8]});n.querySelectorAll('[data-nf-live2]').forEach(function(e){e.textContent=open?T[2]:T[3]});n.querySelectorAll('.nf-week i').forEach(function(e){e.classList.toggle('now',+e.getAttribute('data-d')===d)})})}catch(e){}}
st();setInterval(st,60000);new MutationObserver(st).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})})();

(function(){var sec=document.getElementById('bouw');if(!sec)return;if(window.__msV4h)return;window.__msV4h=1;
/* tellers */
var ns=[].slice.call(sec.querySelectorAll('.hx-n')),done=false;function count(){if(done)return;done=true;ns.forEach(function(n){var t=+n.getAttribute('data-n'),t0=performance.now(),D=1600;if(t<5)return;(function f(now){var k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);n.textContent=Math.round(t*e);if(k<1)requestAnimationFrame(f)})(t0)})}
setTimeout(count,600);
/* mobiel verkennen */
var mq=matchMedia('(max-width:760px)'),pin=sec.querySelector('.mh__pin'),stage=sec.querySelector('.mh__stage'),v=document.getElementById('mhV'),pins=document.getElementById('mhPins');if(!pin||!stage||!pins)return;
window.MHPX=0;var strip=document.createElement('div');strip.className='mx-strip';strip.innerHTML='<button class="mx-ar" type="button" aria-label="Vorige ruimte">‹</button><div class="mx-chips"></div><button class="mx-ar" type="button" aria-label="Volgende ruimte">›</button>';pin.appendChild(strip);
var hint=document.createElement('div');hint.className='mx-hint';hint.innerHTML='<i></i><span></span>';pin.appendChild(hint);
var chips=strip.querySelector('.mx-chips'),cur=-1;
function L(){var l=(document.documentElement.lang||'nl').slice(0,2);return l==='fr'||l==='en'?l:'nl'}
function rooms(){var D=window.MELSON_ROOMS||{rooms:[]};return D.rooms.filter(function(r){return r.f===0})}
function geo(){var W=stage.getBoundingClientRect(),sc=Math.max(W.width/1280,W.height/720);return {W:W,max:Math.max(0,(1280*sc-W.width)/2)}}
function apply(){if(!mq.matches){window.MHPX=0;if(v)v.style.objectPosition='';return}var g=geo();window.MHPX=Math.max(-g.max,Math.min(g.max,window.MHPX));if(v)v.style.objectPosition='calc(50% + '+window.MHPX.toFixed(1)+'px) 50%';window.dispatchEvent(new Event('resize'))}
function build(){var l=L();hint.querySelector('span').textContent={nl:'Sleep om de woning te verkennen',fr:'Glissez pour explorer la maison',en:'Drag to explore the house'}[l];chips.innerHTML=rooms().map(function(r,i){return '<button type="button" data-i="'+i+'">'+r.n[l]+'</button>'}).join('')}
function go(i){var R=rooms();if(!R.length)return;i=(i+R.length)%R.length;cur=i;var r=R[i],g=geo();window.MHPX+=g.W.width/2-(g.W.width/2+(r.x-.5)*1280*Math.max(g.W.width/1280,g.W.height/720)+window.MHPX);apply();
 setTimeout(function(){var b=[].filter.call(pins.children,function(p){return p._r===r})[0];if(b)b.click()},60);
 [].forEach.call(chips.children,function(c,k){c.classList.toggle('on',k===i);if(k===i&&c.scrollIntoView)chips.scrollTo({left:c.offsetLeft-chips.clientWidth/2+c.offsetWidth/2,behavior:'smooth'})})}
chips.addEventListener('click',function(e){var b=e.target.closest('button');if(b)go(+b.getAttribute('data-i'))});
strip.children[0].onclick=function(){go(cur<0?0:cur-1)};strip.children[2].onclick=function(){go(cur+1)};
var d=null;pin.addEventListener('pointerdown',function(e){if(!mq.matches||!sec.classList.contains('is-plan')||e.target.closest('button,a,.mh__panel,.mx-strip'))return;d={x:e.clientX,y:e.clientY,p:window.MHPX,h:false}});
addEventListener('pointermove',function(e){if(!d)return;var dx=e.clientX-d.x,dy=e.clientY-d.y;if(!d.h&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy))d.h=true;if(d.h){window.MHPX=d.p+dx;apply();hint.classList.add('gone')}},{passive:true});
addEventListener('pointerup',function(){d=null});addEventListener('pointercancel',function(){d=null});
pin.addEventListener('touchmove',function(e){if(d&&d.h)e.preventDefault()},{passive:false});
new MutationObserver(function(){var pn=document.getElementById('mhPanel');sec.classList.toggle('mx-po',!!(pn&&pn.classList.contains('on')))}).observe(document.getElementById('mhPanel')||sec,{attributes:true,attributeFilter:['class']});
pins.addEventListener('click',function(e){var b=e.target.closest('.mh__spot');if(!b||!b._r)return;var i=rooms().indexOf(b._r);if(i>=0){cur=i;[].forEach.call(chips.children,function(c,k){c.classList.toggle('on',k===i)})}});
var c0=sec.querySelector('.mh__cap');if(c0){var u0=function(){sec.classList.toggle('mx-c0',c0.classList.contains('is-on'))};u0();new MutationObserver(u0).observe(c0,{attributes:true,attributeFilter:['class']})}
build();new MutationObserver(function(){build();apply()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
new MutationObserver(function(){if(sec.classList.contains('is-plan'))setTimeout(apply,30)}).observe(sec,{attributes:true,attributeFilter:['class']});
mq.addEventListener&&mq.addEventListener('change',apply);
})();

(function(){var vs=[].slice.call(document.querySelectorAll('.wv video'));if(!vs.length)return;var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){if(v.preload==='none'){v.preload='auto'}var p=v.play();p&&p.catch&&p.catch(function(){})}else v.pause()})},{rootMargin:'150px'}):null;vs.forEach(function(v){v.muted=true;io?io.observe(v):v.play()})})();

(function(){function init(){var nav=document.querySelector('#kk .menu .menu__nav');if(!nav)return;if(nav.querySelector('.mx-hl'))return;var hl=document.createElement('i');hl.className='mx-hl';hl.setAttribute('aria-hidden','true');nav.insertBefore(hl,nav.firstChild);var cur=null,t=0;
function go(a){clearTimeout(t);if(cur&&cur!==a)cur.classList.remove('mx-on');cur=a;a.classList.add('mx-on');nav.classList.add('mx-act');var nr=nav.getBoundingClientRect(),r=a.getBoundingClientRect();hl.style.transform='translateY('+(r.top-nr.top)+'px)';hl.style.height=r.height+'px';hl.classList.add('on')}
function off(){t=setTimeout(function(){if(cur)cur.classList.remove('mx-on');cur=null;nav.classList.remove('mx-act');hl.classList.remove('on')},80)}
[].forEach.call(nav.querySelectorAll('a'),function(a){a.addEventListener('mouseenter',function(){go(a)});a.addEventListener('focus',function(){go(a)});a.addEventListener('blur',off)});nav.addEventListener('mouseleave',off)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();

(function(){var D=window.MELSON_FAQ;if(!D)return;function nrm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
D.q.forEach(function(x){x.n=nrm(x[1]+' '+x[2])});
[].forEach.call(document.querySelectorAll('[data-fx]'),function(R){var inp=R.querySelector('input'),list=R.querySelector('.fx-list'),cats=R.querySelector('.fx-cats'),more=R.querySelector('.fx-more'),cnt=R.querySelector('.fx-count'),none=R.querySelector('.fx-none'),cat='pop',home=R.classList.contains('fx--home'),lim=R.classList.contains('fx--page')?20:8,shown=lim;
 var chips=[['pop','Populair',D.p.length],['all','Alles',D.q.length]].concat(D.c.map(function(c,i){return [String(i),c[1],D.q.filter(function(x){return x[0]===i}).length]}));
 cats.innerHTML=chips.map(function(c){return '<button type="button" data-c="'+c[0]+'"'+(c[0]===cat?' class="on"':'')+'>'+c[1]+'<i>'+c[2]+'</i></button>'}).join('');
 function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
 function hl(s,t){if(!t)return esc(s);var ns=nrm(s),out='',i=0,words=t.split(/\s+/).filter(function(w){return w.length>1});if(!words.length)return esc(s);var re=new RegExp('('+words.map(function(w){return w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')','g'),m,last=0;while((m=re.exec(ns))){out+=esc(s.slice(last,m.index))+'<mark>'+esc(s.slice(m.index,m.index+m[0].length))+'</mark>';last=m.index+m[0].length}return out+esc(s.slice(last))}
 function run(){var t=nrm(inp.value.trim()),res;if(t){var w=t.split(/\s+/);res=D.q.filter(function(x){return w.every(function(k){return x.n.indexOf(k)>=0})});res.sort(function(a,b){return (nrm(b[1]).indexOf(w[0])>=0)-(nrm(a[1]).indexOf(w[0])>=0)})}
  else if(cat==='pop')res=D.p.map(function(q){return D.q.filter(function(x){return x[1]===q})[0]}).filter(Boolean);else if(cat==='all')res=D.q;else res=D.q.filter(function(x){return String(x[0])===cat});
  list.innerHTML=res.slice(0,shown).map(function(x){return '<details><summary><span>'+hl(x[1],t)+'<small>'+esc(D.c[x[0]][1])+'</small></span><i aria-hidden="true"></i></summary><div class="fx-a"><p>'+hl(x[2],t)+'</p></div></details>'}).join('');
  more.hidden=home||res.length<=shown;none.hidden=res.length>0;cnt.textContent=t?(res.length+(res.length===1?' antwoord':' antwoorden')+' gevonden'):(res.length+' vragen'+(cat==='all'?'':' in deze categorie'))}
 cats.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cat=b.getAttribute('data-c');shown=lim;inp.value='';[].forEach.call(cats.children,function(x){x.classList.toggle('on',x===b)});run()});
 var tm;inp.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){shown=lim;[].forEach.call(cats.children,function(x){x.classList.toggle('on',!inp.value&&x.getAttribute('data-c')===cat)});run()},120)});
 more.addEventListener('click',function(){shown+=lim;run()});
 document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'&&R.getBoundingClientRect().top<innerHeight&&R.getBoundingClientRect().bottom>0){e.preventDefault();inp.focus()}});
 run()})})();

(function(){var S=document.getElementById('laag-ms');if(!S||!S.classList.contains('lx'))return;var lis=[].slice.call(S.querySelectorAll('.lx-list li')),el=S.querySelector('.lx-m3'),hn=S.querySelector('.lx-hn'),hm=S.querySelector('.lx-hm'),bar=S.querySelector('.lx-bar'),scl=S.querySelector('.lx-scl i'),scn=S.querySelector('.lx-scn b'),mm=[15,140,120,30,90],order=[0,1,2,3,4,99],cur=null,user=0,vis=false;
bar.innerHTML=mm.map(function(v){return '<i style="flex:'+v+'"></i>'}).join('');var bi=[].slice.call(bar.children);
function pinned(){return getComputedStyle(S.querySelector('.lx-pin')).position==='sticky'}
function set(i){if(cur===i)return;cur=i;var di=order.indexOf(i);lis.forEach(function(li,k){li.classList.toggle('on',k===di);li.classList.toggle('done',k<di)});var b=lis[di].querySelector('button');hn.innerHTML=b.querySelector('.lx-n').innerHTML;hm.textContent=b.querySelector('.lx-mm').textContent;bi.forEach(function(x,k){x.classList.toggle('on',i===99||k===i);x.classList.toggle('done',i!==99&&k<i)});if(scn)scn.textContent=('0'+(di+1)).slice(-2);S.classList.toggle('is-end',i===99);if(window.M3)M3.go(el,i)}
function onScroll(){if(!pinned())return;var r=S.getBoundingClientRect(),tot=S.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/tot));if(scl)scl.style.transform='scaleX('+p.toFixed(3)+')';set(order[Math.min(order.length-1,Math.floor(p*order.length*.999))])}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
lis.forEach(function(li,k){li.querySelector('button').addEventListener('click',function(){user=Date.now();if(pinned()){var tot=S.offsetHeight-innerHeight,y=S.getBoundingClientRect().top+scrollY+tot*(k+.5)/order.length;scrollTo({top:y,behavior:'smooth'})}else set(order[k])})});
el.addEventListener('pointerdown',function(){user=Date.now()});
new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.3}).observe(S);
setInterval(function(){if(pinned()||!vis||Date.now()-user<9000)return;var k=order.indexOf(cur);set(order[(k+1)%order.length])},3600);
var w=setInterval(function(){if(el._m3&&el._m3.inited){clearInterval(w);var c=cur;cur=null;set(c==null?0:c)}},200);set(0);onScroll()})();

(function(){var w=document.querySelector('.sx-win');if(!w)return;var v=w.querySelector('video');if(v){v.muted=true;var p=v.play();p&&p.catch&&p.catch(function(){})}
function f(){var r=w.getBoundingClientRect(),h=innerHeight,t=Math.max(0,Math.min(1,(r.top-h*.18)/(h*.6)));w.style.setProperty('--t',t.toFixed(3))}addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
w.addEventListener('click',function(e){var a=document.getElementById('studio-app');if(a){e.preventDefault();a.scrollIntoView({behavior:'smooth',block:'start'})}})})();

(function(){var vs=[].slice.call(document.querySelectorAll('.wvx video,.sx-f video'));if(!vs.length)return;var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.preload='auto';var p=v.play();p&&p.catch&&p.catch(function(){})}else v.pause()})},{rootMargin:'150px'}):null;vs.forEach(function(v){v.muted=true;io?io.observe(v):v.play()})})();

(function(){var vs=[].slice.call(document.querySelectorAll('.dx-t video,.dx-cv video'));if(!vs.length||!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.preload='auto';var p=v.play();p&&p.catch&&p.catch(function(){})}else v.pause()})},{rootMargin:'120px'});vs.forEach(function(v){v.muted=true;io.observe(v)})})();

(function(){if(window.__mxcur)return;window.__mxcur=1;var fine=matchMedia('(hover:hover) and (pointer:fine)').matches,red=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!fine)return;
var c=document.createElement('div');c.className='mx-cur';c.setAttribute('aria-hidden','true');c.innerHTML='<div class="mx-cur__ring"><i class="k-drag"><svg width="24.0" height="24.0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 0 1-14.3 4.9"/><path d="M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3v4.2h-4.2"/><path d="M5.5 21v-4.2h4.2"/></svg></i><i class="k-view"><svg width="24.0" height="24.0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></i><i class="k-plan"><svg width="24.0" height="24.0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg></i></div><div class="mx-cur__dot"></div>';
function mount(){if(!document.body)return setTimeout(mount,50);document.body.appendChild(c);document.documentElement.classList.add('mx-cur-on')}mount();
var ring=c.firstChild,dot=c.lastChild,x=-100,y=-100,rx=-100,ry=-100,raf=0;
function L(){var l=(document.documentElement.lang||'nl').slice(0,2);return l==='fr'||l==='en'?l:'nl'}
var T={drag:{nl:'Sleep',fr:'Glisser',en:'Drag'},view:{nl:'Bekijk',fr:'Voir',en:'View'},plan:{nl:'Plan',fr:'Planifier',en:'Book'}};
function tick(){rx+=(x-rx)*(red?1:.2);ry+=(y-ry)*(red?1:.2);ring.style.transform='translate3d('+rx.toFixed(1)+'px,'+ry.toFixed(1)+'px,0)';if(Math.abs(x-rx)+Math.abs(y-ry)>.2)raf=requestAnimationFrame(tick);else raf=0}
addEventListener('pointermove',function(e){if(e.pointerType&&e.pointerType!=='mouse')return;x=e.clientX;y=e.clientY;dot.style.transform='translate3d('+x+'px,'+y+'px,0)';c.classList.add('on');if(!raf)raf=requestAnimationFrame(tick);
 var t=e.target,k='',lb='';if(t&&t.closest){if(t.closest('input,textarea,select,[contenteditable],.dhs canvas'))k='text';else if(t.tagName==='CANVAS'&&t.closest('.m3,[data-cursor="drag"]'))k='label',lb='drag';else if(t.closest('a[href*="plaatsbezoek"],a[href="#plan"]'))k='label',lb='plan';else if(t.closest('a.who__c,a.ms-card2,a.ms-ph,a.card'))k='label',lb='view';else if(t.closest('a,button,summary,[role=button],label,select'))k='link'}
 c.classList.toggle('is-text',k==='text');c.classList.toggle('is-link',k==='link');c.classList.toggle('is-label',k==='label');if(c.dataset.k!==lb)c.dataset.k=lb},{passive:true});
addEventListener('pointerdown',function(){c.classList.add('is-down')});addEventListener('pointerup',function(){c.classList.remove('is-down')});
document.addEventListener('mouseleave',function(){c.classList.remove('on')});addEventListener('blur',function(){c.classList.remove('on')});
})();

(function(){
function init(){
 /* mobiele ruimte-kiezer: nummer per chip */
 var nr=function(){var bs=document.querySelectorAll('#bouw .mx-chips button');for(var i=0;i<bs.length;i++)bs[i].setAttribute('data-nr',(i<9?'0':'')+(i+1)+' / '+(bs.length<10?'0':'')+bs.length)};setTimeout(nr,800);setTimeout(nr,3000);
 /* taalknop mobiel */
 var hd=document.querySelector('.hd'),mb=document.getElementById('menuB'),lg=hd&&hd.querySelector('.lang');
 if(hd&&mb&&lg&&!document.querySelector('.ms-lng')){
  var b=document.createElement('div');b.className='ms-lng';b.setAttribute('role','button');b.setAttribute('tabindex','0');b.setAttribute('aria-label','Taal kiezen');
  var cur=function(){var o=lg.querySelector('button.on');return o?o.getAttribute('data-lang').toUpperCase():'NL'};
  var NM={nl:'Nederlands',fr:'Français',en:'English'};
  var paint=function(){b.innerHTML='<svg width="24.0" height="24.0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg><span>'+cur()+'</span><div class="ms-lng-m">'+['nl','fr','en'].map(function(k){return '<button type="button" data-l="'+k+'"'+(cur().toLowerCase()==k?' class="on"':'')+'>'+NM[k]+'<b>'+k.toUpperCase()+'</b></button>'}).join('')+'</div>'};
  paint();mb.parentNode.insertBefore(b,mb);
  b.addEventListener('click',function(e){var t=e.target.closest('[data-l]');if(t){var o=lg.querySelector('[data-lang="'+t.getAttribute('data-l')+'"]');if(o)o.click();setTimeout(paint,60);b.classList.remove('op');e.stopPropagation();return}b.classList.toggle('op')});
  document.addEventListener('click',function(e){if(!b.contains(e.target))b.classList.remove('op')});
 }
 /* footer */
 var IC={d:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',m:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',k:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',w:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'};
 var keys=['d','m','k','w'];
 [].forEach.call(document.querySelectorAll('footer.ft .nf-col, footer.ft .nf-gem'),function(c,i){var h=c.querySelector('.nf-k');if(!h||h.querySelector('svg'))return;h.insertAdjacentHTML('afterbegin','<svg width="24.0" height="24.0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+IC[keys[Math.min(i,3)]]+'</svg>');h.insertAdjacentHTML('beforeend','<svg width="24.0" height="24.0" class="nf-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>');h.setAttribute('role','button');h.setAttribute('tabindex','0');h.addEventListener('click',function(){if(matchMedia('(max-width:760px)').matches)c.classList.toggle('op')})});
 var fb=document.querySelector('footer.ft .ft__b');
 if(fb&&!document.querySelector('.ms-cr')){
  var lg2=fb.querySelector('.ft__legal');if(lg2){lg2.insertAdjacentHTML('beforeend','<button type="button" class="ms-cr-b">Credits</button>');fb.insertAdjacentHTML('afterend','<p class="ms-cr">3D-modellen via Sketchfab (CC BY 4.0), aangepast door VOCELIX voor MELSON: “Apartment Floor Plan” door SrMonteiro · “White Modern Living Room”, “Minimalistic Modern Office”, “Modern Bathroom” en “Modern Dining Room” door dylanheyes · “Construction site, building site, architecture” door Metazeon · “Brick_House_Construction_site” door vitoremm · “house construction site” door kravchenko51m · “Rowhouses on 29th St. Baltimore” door thoulihan · “abandoned house interior” door sakis259106 · “Construction Dumpster” door jtressle · “Modern Kitchen” door visthetique · “Warmtepomp Panasonic” door scb3d · “Mini Loft Conversion” door hutunelu · “Concrete plastered wall” door mohammadbilal · “Floor Concrete” door 2w · “Driveway Pavers” door likeonions · “Sunroom X2020” door Gamedirection · “VR apartment loft interior” door ida61xq · “Electrical panel” door efimknife · “House Facade (Exterior Front Door)” door city2025 · “House - Stone Cabin - Modern Log Cabin 03” door MarMel-Bali · “Double Storey Gabled House with Timber Deck” door Richard O · “Realistic Tree” door danielpetrov · “House under construction 01 - free sample” door archiwum_xyz · “Timber trusses for a private house in Latvia” door Freimans · “Small Modern Kitchen” door dylanheyes · “Bathroom Interior” door Oguz Kaya</p>');lg2.querySelector('.ms-cr-b').addEventListener('click',function(){document.querySelector('.ms-cr').classList.toggle('on')})}}
 /* vaste knop */
 if(!/\/plaatsbezoek/.test(location.pathname)&&!document.querySelector('.ms-fab')){
  var L={nl:['Gratis','Plaatsbezoek & offerte'],fr:['Gratuit','Visite & devis'],en:['Free','Site visit & quote']};
  var a=document.createElement('a');a.className='ms-fab';a.href='/plaatsbezoek';
  var lang=function(){var o=document.querySelector('.lang button.on');return o?o.getAttribute('data-lang'):'nl'};
  var draw=function(){var t=L[lang()]||L.nl;a.innerHTML='<i><svg width="24.0" height="24.0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg></i><b><small>'+t[0]+'</small>'+t[1]+'</b>'};
  draw();document.body.appendChild(a);
  document.addEventListener('click',function(e){if(e.target.closest('.lang button,.ms-lng-m button'))setTimeout(draw,80)});
  var hero=document.querySelector('#bouw,.mh,.dx-hero,.sx-hero,section');
  var tick=function(){var lim=hero?(hero.offsetTop+hero.offsetHeight-innerHeight*.4):innerHeight;var ft=document.querySelector('footer,.ft');var nearEnd=ft&&ft.getBoundingClientRect().top<innerHeight-40;a.classList.toggle('on',scrollY>Math.max(lim,innerHeight*.9)&&!nearEnd&&!document.querySelector('.menu.on'))};
  addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
