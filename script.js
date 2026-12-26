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

// меню на телефоне
const menu=document.getElementById('menu'),burger=document.querySelector('.burger');
const toggle=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.onclick=()=>toggle(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.closest('a'))toggle(false)};
// окно записи на консультацию
const dlg=document.getElementById('book'),form=document.getElementById('f');
$('[data-book]').forEach(x=>x.addEventListener('click',e=>{e.preventDefault();const l=R.dataset.l;
form.querySelectorAll('option[data-en]').forEach(o=>o.textContent=o.dataset[l]);
form.interest.placeholder=form.interest.dataset[l];
form.pack.selectedIndex=+x.dataset.book;dlg.showModal()}));
dlg.querySelector('.x').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
form.onsubmit=e=>{e.preventDefault();const d=form.elements;
const text=`Hello Lumos! I'd like a free consultation.\nName: ${d.name.value}\nPhone: ${d.code.value} ${d.phone.value}\nEmail: ${d.email.value}\nStudy: ${d.interest.value}\nPackage: ${d.pack.value}`+(d.message.value?`\nNote: ${d.message.value}`:'');
window.open('https://wa.me/971544105105?text='+encodeURIComponent(text),'_blank','noopener');dlg.close()};

// экран загрузки: прячем, когда страница готова (не раньше чем через 0,7 с и не позже 4 с)
const loader=document.getElementById('loader'),t0=Date.now();
const hide=()=>setTimeout(()=>loader.classList.add('done'),Math.max(0,700-(Date.now()-t0)));
if(document.readyState==='complete')hide();else addEventListener('load',hide);
setTimeout(hide,4000);
