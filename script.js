const R=document.documentElement,$=s=>document.querySelectorAll(s);
$('[data-s]').forEach(x=>x.onclick=()=>{const l=x.dataset.s;R.dataset.l=R.lang=l;R.dir=l=='ar'?'rtl':'ltr';$('[data-s]').forEach(y=>y.setAttribute('aria-pressed',y==x))});
$('[role=tab]').forEach(x=>x.onclick=()=>{$('[role=tab]').forEach(y=>y.setAttribute('aria-selected',y==x));$('.plan').forEach(p=>p.hidden=p.id!=x.dataset.p)});
$('[data-pick]').forEach(x=>x.onclick=()=>f.p.value=x.dataset.pick);
f.onsubmit=e=>{e.preventDefault();location.href="https://wa.me/971544105105?text="+encodeURIComponent(`Hello Lumos! Name: ${f.n.value}. Study: ${f.s.value||'-'}. Package: ${f.p.value}.`)};
