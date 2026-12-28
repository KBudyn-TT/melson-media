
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
