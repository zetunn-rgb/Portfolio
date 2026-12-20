const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],box=q('dialog')
all('main img').forEach(im=>{im.tabIndex=0;im.setAttribute('role','button');im.onclick=()=>{box.querySelector('img').src=im.src;box.querySelector('img').alt=im.alt;box.querySelector('img').className='';box.showModal()};im.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();im.click()}}})
box.onclick=e=>e.target.tagName==='IMG'?e.target.classList.toggle('large'):box.close()
function tabs(selector,fn){let items=all(selector+' button');items.forEach((b,i)=>b.onclick=()=>{items.forEach(a=>a.setAttribute('aria-pressed',a===b));fn(i)})}
if(q('.story')){
let steps=all('.step'),im=q('.sticky img');function update(){let idx=steps.reduce((n,e,i)=>e.getBoundingClientRect().top<innerHeight*.53?i:n,0);if(im.src!==steps[idx].querySelector('img').src){im.src=steps[idx].querySelector('img').src;im.alt=steps[idx].querySelector('img').alt}}addEventListener('scroll',update,{passive:true});update()}
if(q('.lab'))tabs('.lab',i=>{q('#results').hidden=false;q('#answer').hidden=false;q('#choice').textContent='You picked the '+(i?'friendly':'formal')+' version.';q('#answer').scrollIntoView({behavior:'smooth'})})
if(q('.fare')){let calc=()=>q('output').textContent='$'+all('input:checked').reduce((v,b)=>v+Number(b.value),500);all('input').forEach(b=>b.onchange=calc);tabs('.flight .tabs',i=>{q('#amount').textContent=i?'$500':'$390';q('#note').textContent=i?'Includes $110 in taxes and fees':'Taxes shown at checkout'})}
if(q('.desk')){tabs('.desk .tabs',i=>{all('.flow').forEach((f,j)=>f.hidden=i!==j)});tabs('.workspace .tabs',i=>{all('.study').forEach((f,j)=>f.hidden=i!==j)})}
