/* MELSON live-fixes: wordt geladen door alle pagina's */
/* 28/12 · canonical/og:url naar de echte pagina (platform zet ze soms terug naar de hoofdpagina) */
(function(){try{
var p=location.pathname.replace(/\/+$/,'');if(!p||p==='/')return;var want=location.origin+p;
function fix(){var c=document.querySelector('link[rel=canonical]');if(c){try{var u=new URL(c.href,location.href);if((u.pathname==='/'||u.pathname==='')&&c.href!==want)c.href=want}catch(e){}}
var o=document.querySelector('meta[property="og:url"]');if(o){try{var v=new URL(o.content,location.href);if(v.pathname==='/'||v.pathname==='')o.setAttribute('content',want)}catch(e){}}}
fix();if(document.readyState!=='complete')addEventListener('load',fix);setTimeout(fix,1500);setTimeout(fix,4000);
if(window.MutationObserver){var mo=new MutationObserver(fix);mo.observe(document.head,{childList:true,subtree:true,attributes:true,attributeFilter:['href','content']});setTimeout(function(){mo.disconnect()},10000)}
}catch(e){}})();
/* 28/12 · gsm-hero: bouwvideo start meteen (zonder 3 s wachten) zodra ze speelbaar is */
(function(){try{
if(!matchMedia('(max-width:760px)').matches)return;var v=document.getElementById('mhV'),sec=document.getElementById('bouw');if(!v||!sec)return;
var t0=Date.now(),started=0,LITE='https://kbudyn-tt.github.io/melson-media/site/v5/img/melson-hero-gsm-1228.mp4',ORIG='',swapped=0;
function swap(){var s=v.getAttribute('src')||'';if(swapped||!s||s.indexOf('melson-hero-v3-gsm')<0||v.currentTime>.05)return;swapped=1;ORIG=s;v.addEventListener('error',function(){if(v.getAttribute('src')===LITE){v.src=ORIG;v.load()}},{once:true});v.src=LITE;v.load()}
swap();if(!swapped&&window.MutationObserver){var mo=new MutationObserver(function(){swap();if(swapped)mo.disconnect()});mo.observe(v,{attributes:true,attributeFilter:['src']});setTimeout(function(){mo.disconnect()},15000)}
function vis(){var r=sec.getBoundingClientRect();return r.top<innerHeight*.7&&r.bottom>innerHeight*.3}
function go(){if(started||v.ended)return;if(Date.now()-t0>20000)return;if(v.readyState>=2&&v.paused&&vis()){try{v.muted=true;v.playbackRate=.62}catch(e){}var p=v.play();started=1;if(p&&p.catch)p.catch(function(){started=0})}}
['loadeddata','canplay','canplaythrough'].forEach(function(e){v.addEventListener(e,function(){setTimeout(go,60)})});
var iv=setInterval(function(){go();if(started||Date.now()-t0>20000)clearInterval(iv)},250);
}catch(e){}})();
