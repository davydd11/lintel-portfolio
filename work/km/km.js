
/* Small, dependency-free behaviour. Everything here is demo-only. */
(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('mobile-nav');
  btn.addEventListener('click',function(){var open=nav.hidden;nav.hidden=!open;btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'Close':'Menu'});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.hidden=true;btn.setAttribute('aria-expanded','false');btn.textContent='Menu'}});

  var chips=[].slice.call(document.querySelectorAll('.chip')),tiles=[].slice.call(document.querySelectorAll('.tile'));
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.setAttribute('aria-pressed',String(x===c))});
    var f=c.getAttribute('data-filter');tiles.forEach(function(t){t.hidden=f!=='all'&&t.getAttribute('data-cat')!==f});
  })});

  var select=document.getElementById('service');
  [].forEach.call(document.querySelectorAll('[data-service]'),function(a){a.addEventListener('click',function(){select.value=a.getAttribute('data-service')})});

  var form=document.getElementById('enquiry-form'),ok=document.getElementById('form-ok');
  form.addEventListener('submit',function(e){e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();return}
    ok.hidden=false;form.reset();ok.focus&&ok.setAttribute('tabindex','-1');ok.focus();
  });

  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){
    [].forEach.call(document.querySelectorAll('animateTransform'),function(a){a.parentNode.removeChild(a)});
  }
})();
