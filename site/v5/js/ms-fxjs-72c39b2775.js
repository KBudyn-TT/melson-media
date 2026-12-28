(function(){var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
var L=document.documentElement.lang||'nl';var TG={nl:['Werf','Af'],fr:['Chantier','Fini'],en:['Site','Done']};
function tag(el,t){var s=el.querySelector('.ms-tg');if(!s){s=document.createElement('span');s.className='ms-tg';el.appendChild(s)}s.textContent=t}
var W=[].slice.call(document.querySelectorAll('.ms-wsc,.ms-phf'));
W.forEach(function(el,i){var two=el.querySelectorAll('img').length>1;if(!two)return;var lg=(TG[(document.documentElement.lang||'nl').slice(0,2)]||TG.nl);tag(el,lg[0]);el._i=i;
 var t=null,on=false;function cyc(){el.classList.add('ms-go');on=!on;el.classList.toggle('ms-on',on);tag(el,lg[on?1:0]);t=setTimeout(cyc,on?3600:2400)}
 el._start=function(){if(t||red)return;t=setTimeout(cyc,500+(i%4)*450)};el._stop=function(){clearTimeout(t);t=null}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){var el=e.target;if(el._start){e.isIntersecting?el._start():el._stop()}if(e.isIntersecting&&el.classList.contains('ms-rv'))el.classList.add('ms-in')})},{threshold:.25});
W.forEach(function(el){io.observe(el)});
[].forEach.call(document.querySelectorAll('.rule,.who__c,.ms-ph'),function(c,i){c.classList.add('ms-rv');c.style.transitionDelay=((i%3)*.12)+'s';io.observe(c)});
var P=document.querySelector('.ft__px');if(P){[].forEach.call(P.querySelectorAll('rect'),function(r,i){r.style.setProperty('--x',((Math.random()-.5)*900).toFixed(0)+'px');r.style.setProperty('--y',(200+Math.random()*500).toFixed(0)+'px');r.style.setProperty('--r',((Math.random()-.5)*180).toFixed(0)+'deg');r.style.transitionDelay=(Math.random()*.7).toFixed(2)+'s'});
 new IntersectionObserver(function(es){es.forEach(function(e){P.classList.toggle('ms-in',e.isIntersecting)})},{threshold:.35}).observe(P)}
})();
