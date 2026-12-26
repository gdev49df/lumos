const R=document.documentElement,$=s=>document.querySelectorAll(s);
$('[data-s]').forEach(x=>x.onclick=()=>{const l=x.dataset.s;R.dataset.l=R.lang=l;R.dir=l=='ar'?'rtl':'ltr';$('[data-s]').forEach(y=>y.setAttribute('aria-pressed',y==x))});
$('[role=tab]').forEach(x=>x.onclick=()=>{$('[role=tab]').forEach(y=>y.setAttribute('aria-selected',y==x));$('.plan').forEach(p=>p.hidden=p.id!=x.dataset.p)});
