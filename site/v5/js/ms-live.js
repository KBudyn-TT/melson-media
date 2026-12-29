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

/* 29/12 · 404-pagina: nieuw MELSON-busje, rijdt vooruit de werf op (van rechtsonder naar de kegels) */
(function(){try{var V="<polygon points=\"240.7,227.0 329.1,278.0 296.2,297.0 207.8,246.0\" fill=\"#000\" opacity=\"0.12\"/><polygon points=\"213.9,239.5 236.4,252.5 236.4,228.5 222.5,220.5 213.9,225.5\" fill=\"#EEEBE4\"/><polygon points=\"249.4,205.0 263.3,213.0 236.4,228.5 222.5,220.5\" fill=\"#F7F5F0\"/><polygon points=\"240.7,210.0 249.4,205.0 222.5,220.5 213.9,225.5\" fill=\"#E6E2DA\"/><polygon points=\"215.6,227.5 230.3,236.0 230.3,228.0 222.1,223.2 218.2,225.5\" fill=\"#AFC9D6\" stroke=\"#2E3430\" stroke-width=\"0.8\" stroke-linejoin=\"round\"/><line x1=\"232.9\" y1=\"249.5\" x2=\"232.9\" y2=\"228.5\" stroke=\"#2E3430\" stroke-opacity=\".25\" stroke-width=\"0.7\"/><polygon points=\"224.3,236.5 227.7,238.5 227.7,237.5 224.3,235.5\" fill=\"#2E3430\" opacity=\".5\"/><polygon points=\"213.0,239.0 214.8,240.0 214.8,237.0 213.0,236.0\" fill=\"#2E3430\"/><polygon points=\"235.5,253.0 296.2,288.0 296.2,254.0 235.5,219.0\" fill=\"#EEEBE4\"/><polygon points=\"264.1,202.5 324.7,237.5 296.2,254.0 235.5,219.0\" fill=\"#F7F5F0\"/><polygon points=\"324.7,271.5 296.2,288.0 296.2,254.0 324.7,237.5\" fill=\"#DCD7CD\"/><line x1=\"310.4\" y1=\"277.8\" x2=\"310.4\" y2=\"247.8\" stroke=\"#2E3430\" stroke-opacity=\".3\" stroke-width=\"0.7\"/><polygon points=\"321.3,255.5 319.1,256.8 319.1,248.8 321.3,247.5\" fill=\"#2E3430\" opacity=\".55\"/><polygon points=\"301.8,266.8 299.6,268.0 299.6,260.0 301.8,258.8\" fill=\"#2E3430\" opacity=\".55\"/><polygon points=\"323.9,269.0 321.3,270.5 321.3,264.5 323.9,263.0\" fill=\"#C8443A\"/><polygon points=\"299.6,283.0 297.0,284.5 297.0,278.5 299.6,277.0\" fill=\"#C8443A\"/><polygon points=\"324.7,272.5 326.0,273.2 297.5,289.8 296.2,289.0\" fill=\"#2E3430\"/><polygon points=\"324.7,272.5 296.2,289.0 296.2,286.5 324.7,270.0\" fill=\"#3A403C\"/><text transform=\"matrix(0.866 -0.5 0 1 300.5 261.5)\" font-family=\"Archivo,Geist,sans-serif\" font-weight=\"800\" font-size=\"6\" textLength=\"22\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#1F2421\">MELSON</text><polygon points=\"235.5,248.0 296.2,283.0 296.2,281.0 235.5,246.0\" fill=\"#E2A23B\"/><polygon points=\"213.9,234.5 236.4,247.5 236.4,245.5 213.9,232.5\" fill=\"#E2A23B\"/><polygon points=\"324.7,266.5 296.2,283.0 296.2,281.5 324.7,265.0\" fill=\"#E2A23B\"/><line x1=\"235.5\" y1=\"219.0\" x2=\"296.2\" y2=\"254.0\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"296.2\" y1=\"254.0\" x2=\"296.2\" y2=\"288.0\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"324.7\" y1=\"237.5\" x2=\"296.2\" y2=\"254.0\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"264.1\" y1=\"202.5\" x2=\"235.5\" y2=\"219.0\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><line x1=\"222.5\" y1=\"220.5\" x2=\"236.4\" y2=\"228.5\" stroke=\"#FBFAF8\" stroke-width=\"0.6\" stroke-linecap=\"round\" opacity=\"0.8\"/><text transform=\"matrix(0.866 0.5 0 1 241.6 240.5)\" font-family=\"Archivo,Geist,sans-serif\" font-weight=\"800\" font-size=\"12.5\" textLength=\"56\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#1F2421\">MELSON</text><text transform=\"matrix(0.866 0.5 0 1 241.6 246.5)\" font-family=\"Geist Mono,monospace\" font-weight=\"600\" font-size=\"4.6\" textLength=\"56\" lengthAdjust=\"spacingAndGlyphs\" fill=\"#A85A34\">TOTAALRENOVATIE</text><circle r=\"8.6\" transform=\"matrix(0.866 0.5 0 1 224.1 245.6)\" fill=\"#2E3430\" opacity=\".35\"/><g transform=\"matrix(0.866 0.5 0 1 223.8 245.8)\"><circle r=\"7\" fill=\"#1F2421\"/><circle r=\"3.2\" fill=\"#8A918C\"/><circle r=\"1.1\" fill=\"#1F2421\"/></g><circle r=\"8.6\" transform=\"matrix(0.866 0.5 0 1 283.0 279.6)\" fill=\"#2E3430\" opacity=\".35\"/><g transform=\"matrix(0.866 0.5 0 1 282.6 279.8)\"><circle r=\"7\" fill=\"#1F2421\"/><circle r=\"3.2\" fill=\"#8A918C\"/><circle r=\"1.1\" fill=\"#1F2421\"/></g>";
function fx(){var g=document.querySelector('svg.nf5 g.vn');if(!g||g.__msVan)return;g.__msVan=1;g.innerHTML=V}
fx();if(document.readyState==='loading')addEventListener('DOMContentLoaded',fx);addEventListener('load',fx);
}catch(e){}})();
