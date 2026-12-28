/* Studio-voorbeeld vastzetten op gsm/tablet (zoals de kleurstudio van Pure Perfection).
 Tijdens het vastzitten position:fixed (trilt niet op iOS), met een plaatshouder in de layout. */
(function(){if(window.__msPin)return;window.__msPin=1;
var MQ=matchMedia('(max-width:980px)'),L=[],seen=typeof WeakSet!=='undefined'?new WeakSet():null,CH=0,busy=0;
function px(v){v=parseFloat(v);return isNaN(v)?0:v}
function hdTop(){var h=document.querySelector('#kd-root .hd,.hd'),b=0;if(h){var r=h.getBoundingClientRect();if(r.bottom>0&&r.bottom<200)b=r.bottom}document.documentElement.style.setProperty('--ms-pt',Math.round((b||84)+8)+'px')}
function badAncestor(el){for(var a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){var c=getComputedStyle(a);if(c.transform!=='none'||c.filter!=='none'||c.perspective!=='none'||/transform|filter/.test(c.willChange))return true}return false}
function add(el){if(seen&&seen.has(el))return;if(badAncestor(el))return;if(seen)seen.add(el);var ph=document.createElement('div');ph.setAttribute('aria-hidden','true');ph.className='ms-pin-ph';ph.style.cssText='display:none;pointer-events:none;visibility:hidden';L.push({el:el,ph:ph,cb:el.parentElement,st:'',rel:0,T:px(getComputedStyle(el).top)})}
function scan(){var n=document.querySelectorAll('.ms-cfg .cf-cv');for(var i=0;i<n.length;i++)add(n[i])}
function clear(p){var s=p.el.style;['position','top','left','width','height','margin','transition'].forEach(function(k){s.removeProperty(k)});if(p.ph.parentNode)p.ph.parentNode.removeChild(p.ph);p.st='';p.rel=0}
function setRel(p,v){var e=p.el.style;e.setProperty('position','relative','important');e.setProperty('top',v+'px','important');e.removeProperty('left');e.removeProperty('width');e.removeProperty('height');e.removeProperty('margin');e.removeProperty('transition');if(p.ph.parentNode)p.ph.parentNode.removeChild(p.ph);p.rel=v}
function setFix(p,r){var e=p.el,cs=getComputedStyle(e),ph=p.ph.style;ph.width=r.width+'px';ph.height=r.height+'px';ph.marginTop=cs.marginTop;ph.marginBottom=cs.marginBottom;ph.display='block';ph.boxSizing='border-box';ph.gridColumn=cs.gridColumnStart+' / '+cs.gridColumnEnd;ph.gridRow=cs.gridRowStart+' / '+cs.gridRowEnd;ph.alignSelf=cs.alignSelf;
 e.parentNode.insertBefore(p.ph,e.nextSibling);var s=e.style;s.setProperty('position','fixed','important');s.setProperty('top',p.T+'px','important');s.setProperty('left',r.left+'px','important');s.setProperty('width',r.width+'px','important');s.setProperty('height',r.height+'px','important');s.setProperty('margin','0','important');s.setProperty('transition','top .22s ease')}
function upd(p){var el=p.el;if(!el.isConnected)return;var flowTop;
 if(p.st==='fix'){flowTop=p.ph.getBoundingClientRect().top}else{var r=el.getBoundingClientRect();flowTop=r.top-p.rel}
 var pr=p.cb.getBoundingClientRect(),pc=getComputedStyle(p.cb),h=el.offsetHeight;
 var max=(pr.bottom-px(pc.paddingBottom))-h-flowTop;if(max<0)max=0;var off=p.T-flowTop,st;
 if(off<=0){st='pre';off=0}else if(off>=max){st='post';off=max}else st='fix';
 if(st==='fix'){if(p.st!=='fix'){var b=el.getBoundingClientRect();setFix(p,{width:el.offsetWidth,height:el.offsetHeight,left:b.left});CH=1}}
 else if(p.st!==st||Math.abs(p.rel-off)>.5){if(p.st==='fix'||p.st!==st)CH=1;setRel(p,off)}
 p.st=st}
function curT(){var h=document.querySelector('#kd-root .hd,.hd'),b=0;if(h){var r=h.getBoundingClientRect();if(r.bottom>0&&r.bottom<200&&getComputedStyle(h).visibility!=='hidden'&&getComputedStyle(h).opacity!=='0')b=r.bottom}return Math.round(b+8)}
function all(){if(busy)return;if(!MQ.matches){for(var i=0;i<L.length;i++)if(L[i].st)clear(L[i]);return}CH=0;var t=curT();for(var j=0;j<L.length;j++){var q=L[j];if(Math.abs(q.T-t)>.5){q.T=t;if(q.st==='fix'){q.el.style.setProperty('top',t+'px','important')}}upd(q)}}
var raf=0,until=0;function kick(){until=Date.now()+700;if(!raf){raf=requestAnimationFrame(function loop(){all();if(Date.now()<until)raf=requestAnimationFrame(loop);else raf=0})}}
function reset(){hdTop();for(var i=0;i<L.length;i++){clear(L[i]);L[i].T=curT()}all()}
function start(){hdTop();scan();reset()}
addEventListener('scroll',function(){all();kick()},{passive:true});
var lw=innerWidth,rt;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;clearTimeout(rt);rt=setTimeout(reset,150)}else all()});
addEventListener('orientationchange',function(){setTimeout(reset,400)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
addEventListener('load',function(){scan();reset()});
[800,2000,4000].forEach(function(t){setTimeout(function(){scan();reset()},t)});
setInterval(all,400);
})();