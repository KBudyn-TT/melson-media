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
/* iPhone in energiebesparingsmodus blokkeert autoplay: dan starten we bij de eerste aanraking, en tonen we tot dan een normaal (niet donker) beeld */
v.classList.add('ms-wait');v.addEventListener('playing',function(){v.classList.remove('ms-wait');off()});
v.addEventListener('pause',function(){if(!v.ended&&v.currentTime<.2)v.classList.add('ms-wait')});
function kick(){if(!v.paused||v.ended)return;try{v.muted=true;v.playbackRate=.62}catch(e){}var p=v.play();if(p&&p.catch)p.catch(function(){})}
var EV=['touchstart','touchend','pointerdown','click','keydown'];function off(){EV.forEach(function(e){document.removeEventListener(e,kick,true)})}
EV.forEach(function(e){document.addEventListener(e,kick,{capture:true,passive:true})});
}catch(e){}})();

/* 28/12 · Droomhuis Studio: op gsm melden dat de 3D-studio het best werkt op computer of tablet */
(function(){try{
if(!/droomhuis-studio/.test(location.pathname)||innerWidth>=768)return;
function note(cls){var d=document.createElement('div');d.className='ms-dev-note '+cls;d.setAttribute('role','note');
d.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>'+
'<p><b><span data-ln="nl">Tip:</span><span data-ln="fr">Astuce :</span><span data-ln="en">Tip:</span></b> '+
'<span data-ln="nl">de 3D-studio werkt het best op een computer of tablet. Op een gsm is het scherm te klein om vlot te ontwerpen.</span>'+
'<span data-ln="fr">le studio 3D fonctionne au mieux sur ordinateur ou tablette. Sur smartphone, l\u2019\u00e9cran est trop petit pour concevoir confortablement.</span>'+
'<span data-ln="en">the 3D studio works best on a computer or tablet. On a phone the screen is too small to design comfortably.</span></p>';return d}
function put(){if(document.querySelector('.ms-dev-note'))return;
var a=document.querySelector('a[href*="studio-app"]');var row=a&&a.parentElement;if(row&&row.parentElement)row.parentElement.insertBefore(note('ms-dev-note--hero'),row.nextSibling);
var w=document.querySelector('#studio-app .dhs-wrap');if(w)w.insertBefore(note('ms-dev-note--app'),w.firstChild)}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',put);else put();
}catch(e){}})();
/* ms-cal: kalender-widget mee laten groeien (iframe-resizer na lazy-load) */
(function(){try{
var S='iframe[src*="widget/booking"],iframe[data-ms-src*="widget/booking"],iframe[data-src*="widget/booking"]';
function go(f){if(f.__msRs||f.iFrameResizer||!f.getAttribute('src')||typeof window.iFrameResize!=='function')return false;
 f.__msRs=1;try{window.iFrameResize({log:false,checkOrigin:false,warningTimeout:0},f)}catch(e){}return true}
function hook(f){if(f.__msH)return;f.__msH=1;
 if(f.getAttribute('src')){var u=f.getAttribute('src');if(go(f)){f.src='about:blank';setTimeout(function(){f.src=u},50)}}
 else new MutationObserver(function(m,o){if(f.getAttribute('src')){o.disconnect();go(f)}}).observe(f,{attributes:true,attributeFilter:['src']})}
function all(){document.querySelectorAll(S).forEach(hook)}
function wait(n){if(typeof window.iFrameResize==='function')all();else if(n<40)setTimeout(function(){wait(n+1)},250)}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',function(){wait(0)});else wait(0);
}catch(e){}})();

/* 29/12 · woonkamer-animatie: deur niet meer achter de zetel (deur naar de rechtermuur, naast het raam) */
(function(){try{var OD="-64.4,37.6 -90.9,52.9 -90.9,-18.5 -64.4,-33.8",ND="25.0,14.9 51.5,30.1 51.5,-41.3 25.0,-56.5",OK="-86.5,18.1 -88.8,19.4 -88.8,17.1 -86.5,15.7",NK="47.0,-4.7 49.3,-3.3 49.3,-5.7 47.0,-7.1";
function fix(){document.querySelectorAll('svg.ms-iso').forEach(function(s){if(s.__msDoor)return;if(!s.querySelector('polygon[fill="#F9F3E5"]'))return;s.__msDoor=1;s.querySelectorAll('polygon').forEach(function(p){var v=p.getAttribute('points');if(v===OD)p.setAttribute('points',ND);else if(v===OK)p.setAttribute('points',NK)})})}
fix();if(document.readyState==='loading')addEventListener('DOMContentLoaded',fix);addEventListener('load',fix);setTimeout(fix,1500);
}catch(e){}})();

/* 29/12 · 404-pagina: nieuw MELSON-busje (wielen in perspectief, tekst binnen de laadruimte) */
(function(){try{var V="<polygon points=\"240.7,227.0 329.9,278.5 297.0,297.5 207.8,246.0\" fill=\"#000\" opacity=\"0.13\"/><polygon points=\"213.0,240.0 273.6,275.0 273.6,241.0 213.0,206.0\" fill=\"#EEEBE4\"/><polygon points=\"241.6,189.5 302.2,224.5 273.6,241.0 213.0,206.0\" fill=\"#F7F5F0\"/><polygon points=\"274.5,274.5 297.0,287.5 297.0,273.5 288.4,258.5 274.5,250.5\" fill=\"#EEEBE4\"/><polygon points=\"323.9,272.0 297.0,287.5 297.0,273.5 323.9,258.0\" fill=\"#DCD7CD\"/><polygon points=\"315.2,243.0 323.9,258.0 297.0,273.5 288.4,258.5\" fill=\"#C9D9E1\"/><polygon points=\"314.3,246.1 321.3,257.9 297.9,271.4 291.0,259.6\" fill=\"#AFC9D6\" stroke=\"#2E3430\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><polygon points=\"301.4,235.0 315.2,243.0 288.4,258.5 274.5,250.5\" fill=\"#F7F5F0\"/><polygon points=\"302.2,234.5 273.6,251.0 273.6,241.0 302.2,224.5\" fill=\"#DCD7CD\"/><polygon points=\"277.1,264.0 293.1,273.2 289.7,262.8 277.1,255.5\" fill=\"#AFC9D6\" stroke=\"#2E3430\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><line x1=\"275.8\" y1=\"274.2\" x2=\"275.8\" y2=\"253.2\" stroke=\"#2E3430\" stroke-opacity=\".25\" stroke-width=\"0.7\"/><polygon points=\"283.2,270.5 286.6,272.5 286.6,271.5 283.2,269.5\" fill=\"#2E3430\" opacity=\".5\"/><polygon points=\"303.1,278.0 298.8,280.5 298.8,277.0 303.1,274.5\" fill=\"#F5D48A\" stroke=\"#2E3430\" stroke-width=\"0.6\"/><polygon points=\"322.1,267.0 317.8,269.5 317.8,266.0 322.1,263.5\" fill=\"#F5D48A\" stroke=\"#2E3430\" stroke-width=\"0.6\"/><polygon points=\"315.2,271.0 305.7,276.5 305.7,273.0 315.2,267.5\" fill=\"#2E3430\" opacity=\".55\"/><polygon points=\"323.9,272.0 325.2,272.8 298.3,288.2 297.0,287.5\" fill=\"#2E3430\"/><polygon points=\"323.9,272.0 297.0,287.5 297.0,285.0 323.9,269.5\" fill=\"#3A403C\"/><polygon points=\"213.0,235.0 273.6,270.0 273.6,268.0 213.0,233.0\" fill=\"#E2A23B\"/><polygon points=\"274.5,269.5 297.0,282.5 297.0,280.5 274.5,267.5\" fill=\"#E2A23B\"/><line x1=\"213.0\" y1=\"206.0\" x2=\"273.6\" y2=\"241.0\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"273.6\" y1=\"241.0\" x2=\"273.6\" y2=\"275.0\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"302.2\" y1=\"224.5\" x2=\"273.6\" y2=\"241.0\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"274.5\" y1=\"250.5\" x2=\"288.4\" y2=\"258.5\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"288.4\" y1=\"258.5\" x2=\"297.0\" y2=\"273.5\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"297.0\" y1=\"273.5\" x2=\"297.0\" y2=\"287.5\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><text transform=\"matrix(0.866 0.5 0 1 219.1 227.5)\" font-family=\"Archivo,Geist,sans-serif\" font-weight=\"800\" font-size=\"12.5\" textLength=\"56\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#1F2421\">MELSON</text><text transform=\"matrix(0.866 0.5 0 1 219.1 233.5)\" font-family=\"Geist Mono,monospace\" font-weight=\"600\" font-size=\"4.6\" textLength=\"56\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#A85A34\">TOTAALRENOVATIE</text><circle r=\"8.6\" transform=\"matrix(0.866 0.5 0 1 225.8 246.6)\" fill=\"#2E3430\" opacity=\".35\"/><g transform=\"matrix(0.866 0.5 0 1 225.5 246.8)\"><circle r=\"7\" fill=\"#1F2421\"/><circle r=\"3.2\" fill=\"#8A918C\"/><circle r=\"1.1\" fill=\"#1F2421\"/></g><circle r=\"8.6\" transform=\"matrix(0.866 0.5 0 1 284.7 280.6)\" fill=\"#2E3430\" opacity=\".35\"/><g transform=\"matrix(0.866 0.5 0 1 284.4 280.8)\"><circle r=\"7\" fill=\"#1F2421\"/><circle r=\"3.2\" fill=\"#8A918C\"/><circle r=\"1.1\" fill=\"#1F2421\"/></g>";
function fx(){var g=document.querySelector('svg.nf5 g.vn');if(!g||g.__msVan)return;g.__msVan=1;g.innerHTML=V}
fx();if(document.readyState==='loading')addEventListener('DOMContentLoaded',fx);addEventListener('load',fx);
}catch(e){}})();
