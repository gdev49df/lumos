const R=document.documentElement,$=s=>document.querySelectorAll(s);
$('[data-s]').forEach(x=>x.onclick=()=>{const l=x.dataset.s;R.dataset.l=R.lang=l;R.dir=l=='ar'?'rtl':'ltr';$('[data-s]').forEach(y=>y.setAttribute('aria-pressed',y==x))});
$('[role=tab]').forEach(x=>x.onclick=()=>{$('[role=tab]').forEach(y=>y.setAttribute('aria-selected',y==x));$('.plan').forEach(p=>p.hidden=p.id!=x.dataset.p)});

// свечение за пальцем/курсором на первом экране
const hero=document.querySelector('.hero');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--x',e.clientX-r.left+'px');hero.style.setProperty('--y',e.clientY-r.top+'px')});
// компактная шапка при прокрутке
const head=document.querySelector('header');
addEventListener('scroll',()=>{if(scrollY>160)head.classList.add('s');else if(scrollY<20)head.classList.remove('s')},{passive:true});
// плавное появление блоков и «зажигающиеся» шаги
if('IntersectionObserver' in window){
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -12% 0px'});
$('.cards article,.who,.chips').forEach(x=>{x.classList.add('rv');io.observe(x)});$('ol li').forEach(x=>io.observe(x))}
