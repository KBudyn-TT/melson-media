/* MELSON live-fixes: wordt geladen door alle pagina's */
/* 28/12 · canonical/og:url naar de echte pagina (platform zet ze soms terug naar de hoofdpagina) */
(function(){try{
var p=location.pathname.replace(/\/+$/,'');if(!p||p==='/')return;var want=location.origin+p;
function fix(){var c=document.querySelector('link[rel=canonical]');if(c){try{var u=new URL(c.href,location.href);if((u.pathname==='/'||u.pathname==='')&&c.href!==want)c.href=want}catch(e){}}
var o=document.querySelector('meta[property="og:url"]');if(o){try{var v=new URL(o.content,location.href);if(v.pathname==='/'||v.pathname==='')o.setAttribute('content',want)}catch(e){}}}
fix();if(document.readyState!=='complete')addEventListener('load',fix);setTimeout(fix,1500);setTimeout(fix,4000);
if(window.MutationObserver){var mo=new MutationObserver(fix);mo.observe(document.head,{childList:true,subtree:true,attributes:true,attributeFilter:['href','content']});setTimeout(function(){mo.disconnect()},10000)}
}catch(e){}})();
