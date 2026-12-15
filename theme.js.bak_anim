(function(){var d=document.documentElement,s=localStorage.getItem('theme');
if(!s)s=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';d.dataset.theme=s;
addEventListener('DOMContentLoaded',function(){var b=document.getElementById('tg');
if(!b){var w=document.querySelector('nav .wrap');if(w){b=document.createElement('button');b.id='tg';b.setAttribute('aria-label','Toggle theme');w.appendChild(b)}}
if(b){var u=function(){b.textContent=d.dataset.theme==='dark'?'☀':'☾'};u();
b.onclick=function(){d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',d.dataset.theme);u()}}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
[].forEach.call(document.querySelectorAll('.rv'),function(x){io.observe(x)});
setTimeout(function(){[].forEach.call(document.querySelectorAll('.rv'),function(x){x.classList.add('in')})},2000)})})();
