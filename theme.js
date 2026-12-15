(function(){var d=document.documentElement,s=localStorage.getItem('theme');
if(!s)s=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';d.dataset.theme=s;
addEventListener('DOMContentLoaded',function(){var b=document.getElementById('tg');
if(!b){var w=document.querySelector('nav .wrap');if(w){b=document.createElement('button');b.id='tg';b.setAttribute('aria-label','Toggle theme');w.appendChild(b)}}
if(b){var u=function(){b.textContent=d.dataset.theme==='dark'?'☀':'☾'};u();
b.onclick=function(){d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',d.dataset.theme);u()}}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
[].forEach.call(document.querySelectorAll('.rv'),function(x){io.observe(x)});
setTimeout(function(){[].forEach.call(document.querySelectorAll('.rv'),function(x){x.classList.add('in')})},2000)})})();
(function(){addEventListener('DOMContentLoaded',function(){
var P=document.createElement('div');P.id='prog';document.body.appendChild(P);
var nv=document.querySelector('nav');
addEventListener('scroll',function(){var h=document.documentElement,m=h.scrollHeight-innerHeight;P.style.width=(m>0?scrollY/m*100:0)+'%';if(nv)nv.classList.toggle('sc',scrollY>10)},{passive:true});
// stagger reveal
['.tile','.stats .tile','article > *','.hero + * h2'].forEach(function(s){[].forEach.call(document.querySelectorAll(s),function(x,i){if(!x.classList.contains('rv')){x.classList.add('rv')}x.style.setProperty('--d',(i%4)*.08+'s')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
[].forEach.call(document.querySelectorAll('.rv'),function(x){io.observe(x)});
// spotlight
[].forEach.call(document.querySelectorAll('.tile'),function(t){t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect();t.style.setProperty('--mx',e.clientX-r.left+'px');t.style.setProperty('--my',e.clientY-r.top+'px')})});
// count-up
[].forEach.call(document.querySelectorAll('.stats strong'),function(el){var m=el.textContent.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);if(!m)return;var to=parseFloat(m[2]),d=m[2].indexOf('.')>-1?1:0,o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(t){var k=Math.min((t-t0)/1200,1),v=to*(1-Math.pow(1-k,3));el.textContent=m[1]+v.toFixed(d)+m[3];if(k<1)requestAnimationFrame(f)})(t0)});o.observe(el)});
})})();
