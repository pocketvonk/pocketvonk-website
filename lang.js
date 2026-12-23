(function(){
  var L=document.documentElement.lang||'nl';
  try{
    var box=document.querySelector('.pv-lang');
    if(box){var b=box.querySelector('button');b.addEventListener('click',function(e){e.stopPropagation();var o=box.classList.toggle('open');b.setAttribute('aria-expanded',o)});document.addEventListener('click',function(){box.classList.remove('open');b.setAttribute('aria-expanded','false')});
      box.querySelectorAll('a[hreflang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('pv-lang',a.getAttribute('hreflang'))}catch(e){}})});}
    var saved=null;try{saved=localStorage.getItem('pv-lang')}catch(e){}
    if(saved||L!=='nl')return;
    var n=(navigator.language||'').slice(0,2).toLowerCase();
    var T={en:['This page in English?','Yes','No, thanks'],de:['Diese Seite auf Deutsch?','Ja','Nein, danke'],fr:['Cette page en français ?','Oui','Non, merci']};
    if(!T[n])return;
    var alt=document.querySelector('link[rel=alternate][hreflang="'+n+'"]');if(!alt)return;
    var bar=document.createElement('div');bar.className='pv-langbar';
    bar.innerHTML='<span>'+T[n][0]+'</span><a href="'+alt.href+'">'+T[n][1]+'</a><button type="button">'+T[n][2]+'</button>';
    bar.querySelector('a').addEventListener('click',function(){try{localStorage.setItem('pv-lang',n)}catch(e){}});
    bar.querySelector('button').addEventListener('click',function(){try{localStorage.setItem('pv-lang','nl')}catch(e){}bar.remove()});
    document.body.appendChild(bar);
  }catch(e){}
})();
