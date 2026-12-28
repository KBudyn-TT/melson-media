/* pp-pin: vaste (sticky) blokken op gsm/tablet rotsvast maken.
   iOS Safari laat position:sticky enkele pixels trillen tijdens het scrollen zodra er animaties meelopen.
   position:fixed trilt niet (zie de vaste knoppenbalk). Dit script laat elk sticky-blok exact hetzelfde
   gedrag houden, maar zet het tijdens het "vastzitten" op position:fixed, met een lege plaatshouder
   in de layout. Voor en na het vastzitten staat het blok op zijn normale plaats (relative). */
(function(){
if(window.__ppPin)return;window.__ppPin=1;
if(!matchMedia('(pointer:coarse)').matches)return;
var L=[],seen=typeof WeakSet!=='undefined'?new WeakSet():null,q=0;
function px(v){v=parseFloat(v);return isNaN(v)?0:v}
var blind=false;
function selectors(){var out=[];function walk(rules){for(var i=0;i<rules.length;i++){var r=rules[i];
  try{if(r.cssRules&&(r.media||r.conditionText)){if(!r.media||matchMedia(r.media.mediaText).matches)walk(r.cssRules)}
  else if(r.style&&r.selectorText&&/sticky/.test(r.style.position||''))out.push(r.selectorText)}catch(e){}}}
 for(var i=0;i<document.styleSheets.length;i++){var sh=document.styleSheets[i],rs=null;try{rs=sh.cssRules}catch(e){blind=true}if(rs)walk(rs)}return out}
function badAncestor(el){for(var a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){var c=getComputedStyle(a);
  if(c.transform!=='none'||c.filter!=='none'||c.perspective!=='none'||/transform|filter/.test(c.willChange)||/paint|strict|content/.test(c.contain))return true;
  if(a!==document.body&&/(auto|scroll|hidden)/.test(c.overflowY+' '+c.overflowX))return true;
  if(c.position==='sticky'&&c.display!=='contents')return true;}return false}
function add(el){if(el.closest&&el.closest('.ms-cfg'))return;if(el.offsetHeight>innerHeight*.6)return;if(seen&&seen.has(el))return;var c=getComputedStyle(el);if(c.position!=='sticky'||c.top==='auto'||c.display==='none'||c.display==='contents')return;
 if(badAncestor(el))return;if(seen)seen.add(el);
 var ph=document.createElement('div');ph.setAttribute('aria-hidden','true');ph.className='pp-pin-ph';ph.style.cssText='display:none;pointer-events:none;visibility:hidden';
 var cb=el.parentElement;while(cb&&getComputedStyle(cb).display==='contents')cb=cb.parentElement;if(!cb)return;
 L.push({el:el,ph:ph,cb:cb,st:'',rel:0,T:px(c.top),left:0})}
function scan(){var s=selectors();for(var i=0;i<s.length;i++){var n;try{n=document.querySelectorAll(s[i])}catch(e){continue}for(var j=0;j<n.length;j++)add(n[j])}
 var inl=document.querySelectorAll('[style*="sticky"]');for(var k=0;k<inl.length;k++)add(inl[k]);}
function deep(){if(!blind)return;var a=document.body.getElementsByTagName('*');for(var i=0;i<a.length;i++){if(getComputedStyle(a[i]).position==='sticky')add(a[i])}}
function setRel(p,v){var e=p.el.style;e.setProperty('position','relative','important');e.setProperty('top',v+'px','important');e.removeProperty('left');e.removeProperty('width');e.removeProperty('height');e.removeProperty('margin');if(p.ph.parentNode)p.ph.parentNode.removeChild(p.ph);p.rel=v}
function setFix(p,r){var e=p.el,cs=getComputedStyle(e),ph=p.ph.style;
 ph.width=r.width+'px';ph.height=r.height+'px';ph.marginTop=cs.marginTop;ph.marginBottom=cs.marginBottom;ph.marginLeft=cs.marginLeft;ph.marginRight=cs.marginRight;
 ph.flex='0 0 auto';ph.alignSelf=cs.alignSelf;ph.justifySelf=cs.justifySelf;ph.order=cs.order;ph.gridColumn=cs.gridColumnStart+' / '+cs.gridColumnEnd;ph.gridRow=cs.gridRowStart+' / '+cs.gridRowEnd;ph.boxSizing='border-box';
 ph.display=(cs.display==='inline'||cs.display==='inline-block')?'inline-block':'block';
 e.parentNode.insertBefore(p.ph,e.nextSibling);

 var s=e.style;s.setProperty('position','fixed','important');s.setProperty('top',p.T+'px','important');s.setProperty('left',r.left+'px','important');s.setProperty('width',r.width+'px','important');s.setProperty('height',r.height+'px','important');s.setProperty('margin','0','important');
 p.left=r.left}
function upd(p){var el=p.el;if(!el.isConnected){return}
 var flowTop,r;
 if(p.st==='fix'){r=p.ph.getBoundingClientRect();flowTop=r.top;}
 else{var op=el.offsetParent;if(op){var orc=op.getBoundingClientRect();flowTop=orc.top+op.clientTop+el.offsetTop-p.rel;}else{r=el.getBoundingClientRect();flowTop=r.top-p.rel;}}
 var par=p.cb,pr=par.getBoundingClientRect(),pc=getComputedStyle(par),cs=getComputedStyle(el);
 var h=cs.transform==='none'?el.getBoundingClientRect().height:el.offsetHeight;
 var max=(pr.bottom-px(pc.paddingBottom)-px(pc.borderBottomWidth))-px(cs.marginBottom)-h-flowTop;
 if(max<0)max=0;
 var off=p.T-flowTop,st;
 if(off<=0){st='pre';off=0}else if(off>=max){st='post';off=max}else st='fix';
 if(st==='fix'){if(p.st!=='fix'){var sz={width:el.offsetWidth,height:el.offsetHeight};var bb=el.getBoundingClientRect(),m=cs.transform==='none'?[1,0,0,1]:(cs.transform.match(/^matrix\(([^)]+)\)/)||[0,''])[1].split(',').map(parseFloat);sz.left=bb.left;if(m.length>=4&&!m[1]&&!m[2]&&m[0]>0&&m[3]>0){sz.width=bb.width/m[0];sz.height=bb.height/m[3];sz.left=bb.left-sz.width*(1-m[0])/2-(m[4]||0)}setFix(p,sz);CH=1}}
 else if(p.st!==st||Math.abs(p.rel-off)>.5){if(p.st!==st)CH=1;setRel(p,off)}
 p.st=st}
var CH=0,busy=0;
function all(){if(busy)return;q=0;CH=0;for(var i=0;i<L.length;i++)upd(L[i]);if(CH){busy=1;try{dispatchEvent(new Event('scroll'))}catch(e){}busy=0}}
function req(){all()}
function reset(){for(var i=0;i<L.length;i++){var p=L[i],s=p.el.style;['position','top','left','width','height','margin'].forEach(function(k){s.removeProperty(k)});if(p.ph.parentNode)p.ph.parentNode.removeChild(p.ph);p.st='';p.rel=0;p.T=px(getComputedStyle(p.el).top)}all()}
function start(){scan();deep();all()}
addEventListener('scroll',req,{passive:true});
var lw=innerWidth,rt;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;clearTimeout(rt);rt=setTimeout(reset,150)}else all()});
addEventListener('orientationchange',function(){setTimeout(reset,400)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
addEventListener('load',function(){scan();deep();reset()});
[800,2000,4000,8000].forEach(function(t){setTimeout(function(){scan();deep();all()},t)});
var sc=0;addEventListener('scroll',function(){var n=Date.now();if(n-sc>1500){sc=n;setTimeout(function(){scan();all()},60)}},{passive:true});
setInterval(all,400);
})();
