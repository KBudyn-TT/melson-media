(function(){var D={},DN={};try{var J=JSON.parse(document.getElementById('kdI18n').textContent);D=J.k||{};DN=J.n||{}}catch(e){}
var T=window.KD_TITLE||null,L='nl';
try{var q=new URLSearchParams(location.search).get('lang');L=q||localStorage.getItem('kk_lang')||((navigator.language||'').indexOf('fr')===0?'fr':'nl')}catch(e){}
function apply(l){var i=l==='fr'?0:l==='en'?1:-1;document.documentElement.lang=l;
document.querySelectorAll('[data-k]').forEach(function(e){var t=D[e.getAttribute('data-k')];if(!t)return;if(e.__nl===undefined)e.__nl=e.innerHTML;e.innerHTML=i<0?e.__nl:t[i]});
document.querySelectorAll('[data-kn]').forEach(function(e){if(e.__nl===undefined)e.__nl=e.innerHTML;var t=DN[e.__nl];e.innerHTML=i<0||!t?e.__nl:t[i]});
document.querySelectorAll('*').forEach(function(e){for(var j=0;j<e.attributes.length;j++){var a=e.attributes[j];if(a.name.indexOf('data-ka-')!==0)continue;var n=a.name.slice(8),v=JSON.parse(a.value);if(!e.__ko)e.__ko={};if(!(n in e.__ko))e.__ko[n]=e.getAttribute(n);e.setAttribute(n,i<0?e.__ko[n]:v[i])}});
if(T){if(!T.nl)T.nl=document.title;document.title=i<0?T.nl:T[l]||T.nl}
document.querySelectorAll('[data-lang]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-lang')===l)});
document.dispatchEvent(new CustomEvent('kdlang',{detail:l}))}
document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(){L=b.getAttribute('data-lang');try{localStorage.setItem('kk_lang',L)}catch(e){}apply(L)})});
window.KD_LANG=function(){return L};window.KDT=function(s){var t=DN[s],i=L==='fr'?0:L==='en'?1:-1;return t&&i>=0?t[i]:s};if(L!=='nl')apply(L);})();