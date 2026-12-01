const root=document.documentElement,zones=[...document.querySelectorAll('.build-zone')];
const progress=()=>{const m=document.documentElement.scrollHeight-innerHeight;root.style.setProperty('--scroll',m>0?scrollY/m:0)};addEventListener('scroll',progress,{passive:true});progress();
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('is-built')}),{threshold:.14,rootMargin:'0px 0px -12% 0px'});zones.forEach(z=>observer.observe(z));document.querySelector('.hero')?.classList.add('is-built');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&innerWidth>900){
 const colors=['#c7ff39','#60e7ff','#a98bff','#ff9f66','#6df0ad','#ff77b7'],names=['layout.agent','copy.agent','research.agent','motion.agent','qa.agent','deploy.agent'],swarm=document.querySelector('.cursor-swarm');
 const agents=names.map((name,i)=>{const el=document.createElement('div');el.className='agent-cursor';el.style.setProperty('--agent',colors[i]);el.innerHTML=`<div class="cursor-tip"></div><div class="cursor-label">${name}</div>`;swarm.appendChild(el);return{el,phase:i*.86,speed:.75+i*.035}});
 let mx=innerWidth*.74,my=innerHeight*.35,active=false;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;active=true},{passive:true});setTimeout(()=>agents.forEach(a=>a.el.classList.add('visible')),500);
 const tick=t=>{const ratio=scrollY/(document.documentElement.scrollHeight-innerHeight||1);agents.forEach((a,i)=>{const o=55+i*9,x=(active?mx:innerWidth*.72)+Math.cos(t*.001*a.speed+a.phase)*o+(i-2.5)*11,y=(active?my:innerHeight*.35)+Math.sin(t*.0011*a.speed+a.phase)*o*.7+(ratio-.5)*120;a.el.style.transform=`translate3d(${x}px,${y}px,0)`});requestAnimationFrame(tick)};requestAnimationFrame(tick)
}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const t=document.querySelector(a.getAttribute('href'));t?.classList.add('is-built')}));
