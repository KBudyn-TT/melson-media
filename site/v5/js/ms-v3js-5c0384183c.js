
(function(){
function fit(){document.querySelectorAll('.ms-fit').forEach(function(h){h.style.removeProperty('font-size');h.classList.remove('ms-nofit');var cs=getComputedStyle(h),f=parseFloat(cs.fontSize),min=window.innerWidth<700?26:34,pc=getComputedStyle(h.parentElement),w=Math.min(document.documentElement.clientWidth-2*Math.max(12,h.getBoundingClientRect().left-(document.documentElement.getBoundingClientRect().left)),h.clientWidth||9999,h.parentElement.clientWidth-parseFloat(pc.paddingLeft)-parseFloat(pc.paddingRight));
  h.classList.toggle('ms-fit-c',cs.textAlign==='center');if(!w)return;
  function need(){var r=document.createRange();r.selectNodeContents(h);var m=0;[].forEach.call(h.getClientRects?h.childNodes:[],function(){});var rs=r.getClientRects();var L=h.getBoundingClientRect().left,R=0;for(var i=0;i<rs.length;i++){R=Math.max(R,rs[i].right-L)}var mk=h.querySelector('mark,em');if(mk)R=Math.max(R,mk.getBoundingClientRect().right-L);return R}
  var g=0;while(need()>w+1&&f>min&&g<80){f-=1;h.style.setProperty('font-size',f+'px','important');g++}
  if(need()>w+1){h.style.removeProperty('font-size');h.classList.add('ms-nofit')}})}
function mark(){var sel='#kk .mh__h, #kk .mh__h2, #kd-root .dv-top h1, #kd-root .kd-hero h1, #kd-root main > section:first-of-type h1, #kd-root h1.kd-h';
  document.querySelectorAll(sel).forEach(function(h){if(h.querySelector('mark,em')&&!h.closest('.ms-studio'))h.classList.add('ms-fit')});fit()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mark);else mark();
addEventListener('resize',function(){clearTimeout(window.__msf);window.__msf=setTimeout(fit,120)});
document.addEventListener('kdlang',function(){setTimeout(fit,30)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
