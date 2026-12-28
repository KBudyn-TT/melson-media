(function(){if(window.__msShade)return;window.__msShade=1;
var NS='http://www.w3.org/2000/svg',defs,cache={},n=0;
function root(){if(defs)return defs;var s=document.createElementNS(NS,'svg');s.setAttribute('width','0');s.setAttribute('height','0');s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';defs=document.createElementNS(NS,'defs');s.appendChild(defs);(document.body||document.documentElement).appendChild(s);return defs}
function hx(c){c=(c||'').trim().toLowerCase();if(c[0]!=='#')return null;if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];if(c.length!==7)return null;return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}
function mix(r,f){return 'rgb('+r.map(function(v){return Math.max(0,Math.min(255,Math.round(f>1?v+(255-v)*(f-1):v*f)))}).join(',')+')'}
function grad(type,c,r){var k=type+c;if(cache[k])return cache[k];var id='msg'+(n++),d=root(),g;
 if(type==='o'){g=document.createElementNS(NS,'radialGradient');g.setAttribute('cx','.36');g.setAttribute('cy','.3');g.setAttribute('r','.78');g.setAttribute('fx','.32');g.setAttribute('fy','.26');
  [[0,1.22],[.45,1.0],[1,.78]].forEach(function(s){var e=document.createElementNS(NS,'stop');e.setAttribute('offset',s[0]);e.setAttribute('stop-color',mix(r,s[1]));g.appendChild(e)})}
 else{g=document.createElementNS(NS,'linearGradient');var st;
  if(type==='t'){g.setAttribute('x1','0');g.setAttribute('y1','0');g.setAttribute('x2','1');g.setAttribute('y2','1');st=[[0,1.09],[.55,1.0],[1,.95]]}
  else if(type==='l'){g.setAttribute('x1','0');g.setAttribute('y1','0');g.setAttribute('x2','0');g.setAttribute('y2','1');st=[[0,1.05],[.7,.97],[1,.84]]}
  else if(type==='r'){g.setAttribute('x1','0');g.setAttribute('y1','0');g.setAttribute('x2','.25');g.setAttribute('y2','1');st=[[0,1.0],[.7,.92],[1,.8]]}
  else {g.setAttribute('x1','0');g.setAttribute('y1','0');g.setAttribute('x2','0');g.setAttribute('y2','1');st=[[0,1.05],[1,.93]]}
  st.forEach(function(s){var e=document.createElementNS(NS,'stop');e.setAttribute('offset',s[0]);e.setAttribute('stop-color',mix(r,s[1]));g.appendChild(e)})}
 g.id=id;d.appendChild(g);cache[k]='url(#'+id+')';return cache[k]}
function cls(pts){if(pts.length!==4)return 'g';var v=0,sl=[];for(var i=0;i<4;i++){var a=pts[i],b=pts[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1];if(Math.abs(dx)<.6){v++;continue}sl.push(dy/dx)}
 if(v>=2){var s=sl[0]||0;return s>0?'l':'r'}if(v===0&&sl.length===4){var p=0,m=0;sl.forEach(function(s){if(s>.3&&s<.9)p++;else if(s<-.3&&s>-.9)m++});if(p===2&&m===2)return 't'}return 'g'}
function shadeSvg(svg){
 svg.querySelectorAll('polygon,path,rect,circle,ellipse').forEach(function(el){
  if(el.closest('defs,clipPath,mask,pattern,text'))return;var f=el.getAttribute('fill');if(!f){return}var r=hx(f);if(!r)return;
  var op=parseFloat(el.getAttribute('opacity')||el.getAttribute('fill-opacity')||'1');if(op<.6)return;
  var lum=(r[0]*299+r[1]*587+r[2]*114)/1000;var tag=el.tagName.toLowerCase(),t;
  if(tag==='circle'||tag==='ellipse'){var rr=+(el.getAttribute('r')||el.getAttribute('rx')||0);if(rr<1.2)return;t='o'}
  else if(tag==='polygon'){var pts=(el.getAttribute('points')||'').trim().split(/\s+/).map(function(p){return p.split(',').map(Number)});t=cls(pts);
   if(!el.getAttribute('stroke')||el.getAttribute('stroke')==='none'){el.setAttribute('stroke',mix(r,lum<60?1.25:.78));el.setAttribute('stroke-width','.5');el.setAttribute('stroke-opacity','.55');el.setAttribute('vector-effect','non-scaling-stroke');el.setAttribute('stroke-linejoin','round')}}
  else if(tag==='path'){if(el.getAttribute('fill')==='none')return;t='g'}
  else if(tag==='rect'){var w=+el.getAttribute('width'),h=+el.getAttribute('height');if(!(w>3&&h>3))return;t='g'}
  el.setAttribute('fill',grad(t,f,r))})}
function run(){document.querySelectorAll('svg.ms-iso,.ms-anim svg,.ms-hx svg,.ms-cfg svg,.mf svg').forEach(shadeSvg)}
var tm;function soon(){clearTimeout(tm);tm=setTimeout(run,60)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
try{new MutationObserver(function(m){for(var i=0;i<m.length;i++){if(m[i].addedNodes.length){soon();break}}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();
