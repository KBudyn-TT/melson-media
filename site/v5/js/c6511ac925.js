(function(){
var L=window.kdLang||'nl';var T={nl:['vraag gevonden','vragen gevonden','Gekopieerd!','gids gevonden','gidsen gevonden'],fr:['question trouvée','questions trouvées','Copié !','guide trouvé','guides trouvés'],en:['question found','questions found','Copied!','guide found','guides found']}[L]||[];
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
/* ---- FAQ zoeken ---- */
var q=document.getElementById('kbQ'),cnt=document.getElementById('kbCount'),none=document.getElementById('kbNone');
var items=[].slice.call(document.querySelectorAll('.kb-cat details'));
items.forEach(function(d){d._t=norm(d.textContent);d._s=d.querySelector('summary span');d._o=d._s?d._s.innerHTML:''});
function hl(d,ws){if(!d._s)return;var h=d._o;ws.forEach(function(w){if(w.length<2)return;var re=new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');h=h.replace(/(<[^>]+>)|([^<]+)/g,function(m,tag,txt){return tag?tag:txt.replace(re,'<mark class="kb-hl">$1</mark>')})});d._s.innerHTML=h}
function run(){if(!q)return;var v=norm(q.value.trim()),ws=v.split(/\s+/).filter(Boolean),n=0;
items.forEach(function(d){var ok=!ws.length||ws.every(function(w){return d._t.indexOf(w)>-1});d.hidden=!ok;if(ok)n++;hl(d,ws.length?q.value.trim().split(/\s+/):[])});
document.querySelectorAll('.kb-cat').forEach(function(c){c.hidden=!c.querySelector('details:not([hidden])')});
if(cnt)cnt.textContent=ws.length?(n+' '+(n===1?T[0]:T[1])):'';if(none)none.classList.toggle('on',ws.length>0&&n===0);
if(ws.length&&n<=4)items.forEach(function(d){if(!d.hidden)d.open=true})}
if(q){q.addEventListener('input',run);document.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){q.value=b.textContent.trim();run();q.focus()})})}
document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();var u=location.href.split('#')[0]+'#'+b.getAttribute('data-copy');try{navigator.clipboard.writeText(u)}catch(x){}var s=b.querySelector('span'),o=s.textContent;s.textContent=T[2];setTimeout(function(){s.textContent=o},1600)})});
function openHash(){var h=decodeURIComponent(location.hash.slice(1));if(!h)return;var d=document.getElementById(h);if(d&&d.tagName==='DETAILS'){d.open=true;setTimeout(function(){d.scrollIntoView({block:'center'})},60)}}
openHash();addEventListener('hashchange',openHash);
/* ---- actieve categorie-chip ---- */
var chips=[].slice.call(document.querySelectorAll('.kb-chips a'));
if(chips.length&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){chips.forEach(function(c){var on=c.getAttribute('href')==='#'+e.target.id;c.classList.toggle('on',on);if(on&&c.scrollIntoView&&c.parentNode.scrollWidth>c.parentNode.clientWidth)c.parentNode.scrollTo({left:c.offsetLeft-c.parentNode.offsetLeft-16,behavior:'smooth'})})}})},{rootMargin:'-45% 0px -50% 0px'});document.querySelectorAll('.kb-cat').forEach(function(c){io.observe(c)})}
/* ---- gidsen filter + zoeken ---- */
var gq=document.getElementById('kbG'),cards=[].slice.call(document.querySelectorAll('.kb-card[data-cat]')),fb=[].slice.call(document.querySelectorAll('.kb-filter button')),cat='',gc=document.getElementById('kbGCount');
cards.forEach(function(c){c._t=norm(c.textContent+' '+(c.getAttribute('data-kw')||''))});
function grun(){var ws=gq?norm(gq.value.trim()).split(/\s+/).filter(Boolean):[],n=0;cards.forEach(function(c){var ok=(!cat||c.getAttribute('data-cat')===cat)&&ws.every(function(w){return c._t.indexOf(w)>-1});c.hidden=!ok;if(ok)n++});
if(gc)gc.textContent=(ws.length||cat)?(n+' '+(n===1?T[3]:T[4])):''}
fb.forEach(function(b){b.addEventListener('click',function(){cat=b.getAttribute('data-c');fb.forEach(function(x){x.classList.toggle('on',x===b)});grun()})});
if(gq)gq.addEventListener('input',grun);
/* ---- inhoudstafel ---- */
var toc=document.querySelector('.gd-toc');if(toc){if(innerWidth>1000)toc.open=true;var ls=[].slice.call(toc.querySelectorAll('ol a'));
toc.querySelector('summary').addEventListener('click',function(e){if(innerWidth>1000)e.preventDefault()});
ls.forEach(function(a){a.addEventListener('click',function(){if(innerWidth<=1000)toc.open=false})});
if('IntersectionObserver' in window){var hs=ls.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}).filter(Boolean);
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ls.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-20% 0px -70% 0px'});hs.forEach(function(h){io2.observe(h)})}}
})();