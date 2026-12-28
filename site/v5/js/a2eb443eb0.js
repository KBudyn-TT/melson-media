(function(){
var mob=matchMedia('(hover:none),(pointer:coarse)').matches,red=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.getElementById('kd-root')||document.body;
/* scroll-voortgang + ghost parallax */
var bar=document.createElement('div');bar.className='sv-prog';root.appendChild(bar);
var tops=document.querySelectorAll('.sv-top');function sc(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.setProperty('--p',h>0?Math.min(1,scrollY/h):0);tops.forEach(function(t){t.style.setProperty('--sy',scrollY)})}
addEventListener('scroll',sc,{passive:true});sc();
/* marquee met scroll-snelheid */
var mqs=[].slice.call(document.querySelectorAll('.sv-mq .tr')),last=scrollY,boost=0;
mqs.forEach(function(t){t._x=0;t._d=+t.getAttribute('data-dir')||-1});
(function loop(){var v=scrollY-last;last=scrollY;boost=boost*.9+Math.abs(v)*.12;mqs.forEach(function(t){var w=t.scrollWidth/2;if(!w)return;t._x+=t._d*(red?0:(.55+boost));if(t._x<-w)t._x+=w;if(t._x>0)t._x-=w;t.style.transform='translate3d('+t._x+'px,0,0)'});requestAnimationFrame(loop)})();
/* tellers */
var st=document.querySelector('.sv-stats');if(st){var go=function(){st.classList.add('in');st.querySelectorAll('b[data-n]').forEach(function(b){var n=parseFloat(b.getAttribute('data-n')),dec=+b.getAttribute('data-dec')||0,suf=b.querySelector('small'),t0=null,dur=1600;var sep=(window.kdLang==='en')?'.':',';
function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-p,3),v=(n*e).toFixed(dec).replace('.',sep);b.firstChild.nodeValue=v;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})};
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();go()}},{threshold:.4});io.observe(st)}else go();
st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();st.style.setProperty('--mx',(e.clientX-r.left)+'px');st.style.setProperty('--my',(e.clientY-r.top)+'px')})}
/* FAQ vloeiend open/dicht */
document.querySelectorAll('.sv-faq details').forEach(function(d){var s=d.querySelector('summary'),a=d.querySelector('.ans');s.addEventListener('click',function(e){if(red||!a.animate)return;e.preventDefault();
if(d.open){var h=a.offsetHeight;a.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:320,easing:'cubic-bezier(.65,0,.35,1)'}).onfinish=function(){d.open=false}}
else{d.open=true;var h2=a.offsetHeight;a.animate([{height:'0px',opacity:0},{height:h2+'px',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.9,.2,1)'})}})});
if(mob||red)return;
/* tilt + magnetische knoppen */
document.querySelectorAll('[data-tilt]').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform='perspective(900px) rotateX('+((.5-y)*9).toFixed(2)+'deg) rotateY('+((x-.5)*11).toFixed(2)+'deg) translateY(-6px)';c.style.setProperty('--gx',(x*100)+'%');c.style.setProperty('--gy',(y*100)+'%')});
c.addEventListener('pointerleave',function(){c.style.transform=''})});
document.querySelectorAll('[data-mag]').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.28).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.4).toFixed(1)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
/* zwevende stalen volgen de muis */
var art=document.querySelector('.sw-art');if(art)addEventListener('pointermove',function(e){art.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));art.style.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3))});
})();