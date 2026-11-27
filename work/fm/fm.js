/* Minimal, dependency-free behaviour. Nothing here sends data anywhere. */
(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  /* Mobile menu */
  var btn=$('.menu-btn'),panel=$('#panel');
  function setMenu(o){panel.classList.toggle('open',o);document.body.classList.toggle('lock',o);btn.setAttribute('aria-expanded',String(o));btn.textContent=o?'Close':'Menu'}
  btn.addEventListener('click',function(){setMenu(!panel.classList.contains('open'))});
  $$('a',panel).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&panel.classList.contains('open')){setMenu(false);btn.focus()}});
  addEventListener('resize',function(){if(innerWidth>=900)setMenu(false)});

  /* Scroll reveal */
  var rv=$$('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}

  /* Project dialog (all content fictional) */
  var P={
    ostara:{t:'Ostara Ceramics',y:'2026',d:'A fictional ceramics maker needed an identity and an online shop that felt as tactile as the work. The concept pairs a single bold form with a calm, image-led storefront.',disc:'Identity, e-commerce',scope:'Logo, type system, shop design, product page templates',art:'#art-ostara'},
    halden:{t:'Halden Audio',y:'2025',d:'A launch site for an imaginary hi-fi brand. Sound is shown as pattern: a restrained layout where one detail is allowed to be loud.',disc:'Web design, art direction',scope:'Product site, launch visuals, interaction concepts',art:'#art-halden'},
    tidewell:{t:'Tidewell',y:'2025',d:'A concept for a mobile app that helps coastal swimmers read the water. Tide data becomes an elegant, glanceable line.',disc:'Product design',scope:'App concept, data visual language, onboarding flow',art:'#art-tidewell'},
    marrow:{t:'Marrow & Co.',y:'2024',d:'Brand and booking site for a fictional neighbourhood restaurant. Oversized typography carries the personality, and booking stays simple.',disc:'Brand, web design',scope:'Identity, menu design, booking page concept',art:'#art-marrow'}
  };
  var dlg=$('#dlg'),last=null;
  function open(k,b){var p=P[k];last=b;
    $('#dlg-title').textContent=p.t;$('#dlg-year').textContent=p.y;$('#dlg-desc').textContent=p.d;$('#dlg-disc').textContent=p.disc;$('#dlg-scope').textContent=p.scope;
    var art=$('#dlg-art');art.innerHTML='';var c=$(p.art).cloneNode(true);c.removeAttribute('id');art.appendChild(c);
    if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');
    $('.dlg__x').focus();}
  function close(){if(typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open');if(last)last.focus()}
  $$('.proj').forEach(function(b){b.addEventListener('click',function(){open(b.getAttribute('data-p'),b)})});
  $('.dlg__x').addEventListener('click',close);
  dlg.addEventListener('click',function(e){if(e.target===dlg)close()});
  dlg.addEventListener('close',function(){if(last)last.focus()});

  /* Copy the (fictional) address */
  var status=$('#status');
  $('#copy').addEventListener('click',function(){
    var t=$('#mail').textContent;
    function done(m){status.textContent=m}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){done('Copied '+t+' (fictional address).')},function(){done('Could not copy automatically. Select the address above.')})}
    else{done('Copy is not available here. Select the address above.')}
  });
})();
