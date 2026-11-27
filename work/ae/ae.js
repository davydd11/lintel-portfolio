(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* mobile menu */
var mb=$('.menu'),mn=$('#mnav');
mb.addEventListener('click',function(){var o=mb.getAttribute('aria-expanded')==='true';mb.setAttribute('aria-expanded',String(!o));mb.textContent=o?'Menu':'Close';mn.hidden=o});
$$('a',mn).forEach(function(a){a.addEventListener('click',function(){mb.setAttribute('aria-expanded','false');mb.textContent='Menu';mn.hidden=true})});
/* problem picker */
var opts=$$('.opt');
opts.forEach(function(b){b.addEventListener('click',function(){
 opts.forEach(function(o){o.setAttribute('aria-pressed',String(o===b))});
 $$('.answer').forEach(function(a){a.hidden=a.getAttribute('data-a')!==b.getAttribute('data-k')});
})});
/* demo form */
var f=$('#demo-form'),ok=$('#demo-ok');
f.addEventListener('submit',function(e){e.preventDefault();f.hidden=true;ok.hidden=false;ok.focus&&ok.setAttribute('tabindex','-1');ok.focus()});
$('#demo-back').addEventListener('click',function(){ok.hidden=true;f.hidden=false;f.reset()});
/* motion: reveal + progress */
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var bar=document.createElement('div');bar.className='prog';document.body.appendChild(bar);
var hd=$('header.top'),tk=false;
function on(){if(tk)return;tk=true;requestAnimationFrame(function(){var m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')';hd.classList.toggle('sc',scrollY>8);tk=false})}
addEventListener('scroll',on,{passive:true});on();
if(!rm&&'IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
 $$('.proof li,.sec h2,.sec .lead,.svc,.steps li,.rev,.card,.areas li,.final h2,details').forEach(function(el){el.classList.add('rv');io.observe(el)});
}
})();
