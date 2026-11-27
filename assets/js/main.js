(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* Mobile menu */
var mb=$('.menu-btn'),menu=$('#menu');
function setMenu(o){menu.hidden=!o;mb.setAttribute('aria-expanded',String(o));mb.textContent=o?'Close':'Menu'}
mb.addEventListener('click',function(){setMenu(menu.hidden)});
$$('a',menu).forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden){setMenu(false);mb.focus()}});
window.addEventListener('resize',function(){if(window.innerWidth>=980)setMenu(false)});

/* Reveal on scroll (skipped for reduced motion) */
var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var rv=$$('.rv');
if(rm||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('in')})}
else{
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
  rv.forEach(function(e){io.observe(e)});
}

/* Project screens dialog */
var G={
 ae:{name:'A&E Plumbing & Gas 24/7',label:'Unofficial concept',note:'Unofficial concept. Not commissioned by or affiliated with the business.',href:'work/ae/index.html',
  alt:'A&E Plumbing & Gas concept',d:['ae-d1','ae-d2','ae-d3'],m:['ae-m1','ae-m2']},
 km:{name:'Kestrel Mews Detailing',label:'Fictional concept',note:'Fictional concept. Not a real business.',href:'work/km/index.html',
  alt:'Kestrel Mews Detailing concept',d:['km-d1','km-d2','km-d3'],m:['km-m1','km-m2']},
 fm:{name:'FORME®',label:'Creative design concept',note:'Fictional creative concept. Not client work.',href:'work/fm/index.html',
  alt:'FORME creative studio concept',d:['fm-d1','fm-d2','fm-d3'],m:['fm-m1','fm-m2']}
};
var dlg=$('#gallery'),body=$('#g-body'),cur=null,last=null,tabs=$$('.tab',dlg);
function render(mode){
  var p=G[cur],list=mode==='mobile'?p.m:p.d;
  body.innerHTML='';body.setAttribute('data-mode',mode);
  list.forEach(function(n,i){
    var im=new Image();
    if(mode==='mobile'){im.src='assets/img/'+n+'.webp';im.width=780;im.height=1688}
    else{im.src='assets/img/'+n+'.webp';im.srcset='assets/img/'+n+'-sm.webp 720w, assets/img/'+n+'.webp 1440w';im.sizes='(min-width:900px) 960px, 92vw';im.width=1440;im.height=900}
    im.alt=p.alt+', '+mode+' view '+(i+1)+' of '+list.length;im.decoding='async';
    body.appendChild(im);
  });
  tabs.forEach(function(t){var on=t.getAttribute('data-mode')===mode;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;if(on)body.setAttribute('aria-labelledby',t.id)});
  body.scrollTop=0;
}
function open(k,b){
  cur=k;last=b;var p=G[k];
  $('#g-name').textContent=p.name;$('#g-label').textContent=p.label;$('#g-note').textContent=p.note;$('#g-link').href=p.href;
  render('desktop');
  if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','');
  $('#g-close').focus();
}
function close(){if(typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open');if(last)last.focus()}
$$('[data-gallery]').forEach(function(b){b.addEventListener('click',function(){open(b.getAttribute('data-gallery'),b)})});
$('#g-close').addEventListener('click',close);
dlg.addEventListener('click',function(e){if(e.target===dlg)close()});
dlg.addEventListener('close',function(){body.innerHTML='';if(last)last.focus()});
tabs.forEach(function(t,i){
  t.addEventListener('click',function(){render(t.getAttribute('data-mode'))});
  t.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=tabs[(i+1)%tabs.length];n.focus();render(n.getAttribute('data-mode'))}
  });
});

/* Copy an enquiry template (no data is sent anywhere) */
var T="Hello, I'd like to talk about a website project.\n\nBusiness name:\nWhat your business does:\nWhere you work (town or area):\nDo you have a website now? (link, if yes):\nWhat you need (new website or redesign):\nBest way to reach you:\n";
var cb=$('#copy-brief'),st=$('#copy-status');
cb.addEventListener('click',function(){
  function ok(){st.textContent='Template copied. Paste it into WhatsApp or an email.'}
  function no(){st.textContent='Copying is not available in this browser. Please write a few lines about your business instead.'}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(T).then(ok,no)}
  else{try{var ta=document.createElement('textarea');ta.value=T;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var r=document.execCommand('copy');document.body.removeChild(ta);r?ok():no()}catch(e){no()}}
});
})();
