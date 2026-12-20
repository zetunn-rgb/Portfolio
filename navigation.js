(()=>{
const bar=document.querySelector('.topbar'), buttons=[...bar.querySelectorAll('button')],menu=b=>document.getElementById(b.getAttribute('aria-controls'))
function close(){buttons.forEach(b=>{b.setAttribute('aria-expanded','false');menu(b).hidden=true})}
buttons.forEach(b=>b.onclick=()=>{let open=menu(b).hidden;close();if(open){menu(b).hidden=false;b.setAttribute('aria-expanded','true')}})
document.addEventListener('click',e=>{if(!bar.contains(e.target)||e.target.closest('a'))close()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){buttons.find(b=>!menu(b).hidden)?.focus();close()}})
bar.onfocusin=()=>bar.classList.remove('hide')
bar.onfocusout=e=>{if(!bar.contains(e.relatedTarget))close()}
let prev=scrollY
const toc=document.querySelector('.contents'),links=toc?[...toc.children]:[]
function mark(){let current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.34).pop()||links[0];if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=links.at(-1)
links.forEach(a=>{if(a===current){if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','location');if(toc.scrollWidth>toc.clientWidth)toc.scrollLeft=a.offsetLeft-toc.clientWidth/2+a.offsetWidth/2}}else a.removeAttribute('aria-current')})}
function size(){document.documentElement.style.setProperty('--bar',bar.offsetHeight+'px');mark()}
addEventListener('resize',size);size()
addEventListener('scroll',()=>{if(Math.abs(scrollY-prev)>5||scrollY<5){bar.classList.toggle('hide',scrollY>prev&&scrollY>110&&buttons.every(b=>menu(b).hidden));prev=scrollY}mark()},{passive:true})
})()
