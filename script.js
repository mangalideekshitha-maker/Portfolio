const theme=document.getElementById('theme'),menu=document.getElementById('menu'),nav=document.getElementById('nav');
theme.onclick=()=>{document.body.classList.toggle('dark');theme.textContent=document.body.classList.contains('dark')?'☀':'☾';localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')};
if(localStorage.getItem('theme')==='dark'){document.body.classList.add('dark');theme.textContent='☀'}
menu.onclick=()=>nav.classList.toggle('open');nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));