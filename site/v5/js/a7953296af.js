
(function(){
  var KEY='kd_cookie_v1', box=document.getElementById('kdc');
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
  function apply(c){
    window.kdConsent=c||{media:false,marketing:false};
    document.querySelectorAll('iframe[data-consent]').forEach(function(f){
      var ok=window.kdConsent[f.getAttribute('data-consent')], wrap=f.parentElement, ph=wrap.querySelector('.kdc-ph');
      if(ok){ if(!f.src && f.getAttribute('data-src')) f.src=f.getAttribute('data-src'); if(ph) ph.remove(); }
      else if(!ph && !f.src){ ph=document.createElement('div'); ph.className='kdc-ph';
        var T=window.KDT||String;ph.innerHTML='<b data-kn>'+T('Kaart laden?')+'</b><span data-kn>'+T('Deze kaart komt van Google Maps. Google kan hierbij cookies plaatsen.')+'</span><button type="button" data-kn>'+T('Kaart tonen')+'</button>';
        ph.querySelector('button').onclick=function(){var c=read()||{};c.media=true;save(c)};
        if(getComputedStyle(wrap).position==='static') wrap.style.position='relative'; wrap.appendChild(ph); }
    });
    try{document.dispatchEvent(new CustomEvent('pp:consent',{detail:window.kdConsent}))}catch(e){}
  }
  function save(c){c.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){} box.classList.remove('is-on','is-open'); apply(c)}
  function open(adv){var c=read()||{};document.getElementById('kdcMedia').checked=!!c.media;document.getElementById('kdcMkt').checked=!!c.marketing;box.classList.add('is-on');box.classList.toggle('is-open',!!adv)}
  box.addEventListener('click',function(e){var b=e.target.closest('[data-kdc]');if(!b)return;var a=b.getAttribute('data-kdc');
    if(a==='all')save({media:true,marketing:true});
    else if(a==='none')save({media:false,marketing:false});
    else if(a==='save')save({media:document.getElementById('kdcMedia').checked,marketing:document.getElementById('kdcMkt').checked});
    else if(a==='set')box.classList.toggle('is-open');});
  document.addEventListener('click',function(e){var t=e.target.closest('[data-cookie-open]');if(t){e.preventDefault();open(true)}});
  window.kdCookies={open:open};
  var c=read(); apply(c);
  var fresh=c&&c.ts&&(Date.now()-c.ts<365*864e5);
  if(!fresh) setTimeout(function(){open(false)},document.querySelector('#ld,#kdLd,#kdLd')?3300:900);
})();
