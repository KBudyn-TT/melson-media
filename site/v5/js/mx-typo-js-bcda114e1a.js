(function(){
var BLK='p,li,h1,h2,h3,h4,h5,h6,dd,dt,blockquote,figcaption,small,b,strong,label,em,a,span[data-ln],button,td,th';
function lastText(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement&&n.parentElement.closest('svg,script,style,textarea')?2:(/\S/.test(n.data)?1:2)}}),n,l=null;while(n=w.nextNode())l=n;return l}
function glue(root){
 (root||document).querySelectorAll(BLK).forEach(function(el){
  if(el.closest('svg,script,style,textarea,.ms-fit,[contenteditable]'))return;
  var t=lastText(el);if(!t||t.__mxg)return;
  var s=t.data.replace(/\s+$/,'');var m=s.match(/^([\s\S]*\S)[ \t\n]+(\S{1,11})$/);
  if(!m){return}
  var words=(el.textContent||'').trim().split(/\s+/).length;if(words<3)return;
  var prev=m[1].match(/(\S+)$/);if(prev&&(prev[1].length+m[2].length)>24)return;
  t.data=m[1]+'\u00A0'+m[2]+t.data.slice(s.length);t.__mxg=1;
 });
}
function lines(el){var r=document.createRange();r.selectNodeContents(el);var rs=r.getClientRects(),tops=[];for(var i=0;i<rs.length;i++){var y=Math.round(rs[i].top);if(rs[i].width>1&&!tops.some(function(q){return Math.abs(q-y)<4}))tops.push(y)}return tops.length}
var leads=[];
function fit(){
 leads.forEach(function(el){el.style.maxWidth=el.__mxmw||''});
 leads=[];
 document.querySelectorAll('p,h1+p,h2+p').forEach(function(el){
  if(el.closest('svg,.ms-fit'))return;var cs=getComputedStyle(el);if(cs.textAlign!=='center'||cs.display==='none'||el.offsetWidth<200)return;
  var txt=(el.innerText||'').trim();if(txt.length<30||txt.length>140)return;
  if(lines(el)!==2)return;
  var par=el.parentElement,pw=par.clientWidth-parseFloat(getComputedStyle(par).paddingLeft)-parseFloat(getComputedStyle(par).paddingRight);
  var ws=el.style.whiteSpace,mw=el.style.maxWidth;el.style.whiteSpace='nowrap';el.style.maxWidth='none';var need=el.scrollWidth;
  el.style.whiteSpace=ws;el.style.maxWidth=mw;
  if(need<=Math.min(pw*0.97,920)){el.__mxmw=mw;el.style.maxWidth=Math.ceil(need+6)+'px';el.style.marginLeft='auto';el.style.marginRight='auto';leads.push(el)}
  else el.style.textWrap='balance';
 });
}
function pills(){document.querySelectorAll('.dv-cards em,.vl-cards em').forEach(function(e){e.classList.remove('mx-tight');var p=e.parentElement;e.classList.remove('mx-wrap');var over=function(){return e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().width>p.getBoundingClientRect().width-24};if(over()){e.classList.add('mx-tight');if(over())e.classList.add('mx-wrap')}})}
function callouts(){document.querySelectorAll('.dv-cards svg.ms-iso,.vl-cards svg.ms-iso').forEach(function(s){if(s.__mxc||!s.querySelector('polyline'))return;s.__mxc=1;s.querySelectorAll('polyline').forEach(function(p){p.style.display='none';var c=p.nextElementSibling;if(c&&c.tagName==='circle')c.style.display='none';var g=c&&c.nextElementSibling;if(g&&g.tagName==='g'&&g.querySelector('text'))g.style.display='none'});try{var b=s.getBBox(),vb=s.viewBox.baseVal,ar=vb.width/vb.height,pad=Math.max(b.width,b.height)*.08,w=b.width+pad*2,h=b.height+pad*2;if(w/h>ar)h=w/ar;else w=h*ar;var cx=b.x+b.width/2,cy=b.y+b.height/2;s.setAttribute('viewBox',(cx-w/2).toFixed(1)+' '+(cy-h/2).toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1))}catch(e){}})}
function run(){glue();fit();pills();callouts()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){fit();pills()});
var to;addEventListener('resize',function(){clearTimeout(to);to=setTimeout(function(){fit();pills()},180)});
new MutationObserver(function(ms){ms.forEach(function(m){if(m.attributeName==='lang'){setTimeout(fit,60)}})}).observe(document.documentElement,{attributes:true});
})();