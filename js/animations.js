const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
 e.target.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');
 const n=e.target.dataset.count?e.target:e.target.querySelector('[data-count]');
 if(n&&!n.done){n.done=1;const to=+n.dataset.count;let v=0;const s=setInterval(()=>{n.textContent=v=Math.min(to,v+Math.ceil(to/30));v>=to&&clearInterval(s)},40)}
 io.unobserve(e.target)}),{threshold:.2});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
// active nav
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{threshold:.5});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));
// typing
let ti=0,ci=0,del=0;(function tick(){const w=t('typed')[ti%3];if(RM){typed.textContent=w;return setTimeout(()=>{ti++;tick()},3000)}
 ci+=del?-1:1;typed.textContent=w.slice(0,ci);let d=del?35:80;if(!del&&ci>=w.length){del=1;d=1600}else if(del&&ci<=0){del=0;ti++}setTimeout(tick,d)})();
// tilt
function initTilt(){if(RM)return;document.querySelectorAll('.tilt:not([data-t])').forEach(c=>{c.dataset.t=1;
 c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`};
 c.onmouseleave=()=>c.style.transform=''})}
initTilt();
const hh=document.getElementById('tilt-hero');if(!RM)document.addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;hh.style.transform=`rotateY(${x*12}deg) rotateX(${-y*12}deg)`});
// particles
(function(){const c=document.getElementById('bg'),g=c.getContext('2d'),cols=['#ffffff','#bdbdbd','#8a8a8a','#e6e6e6','#fff'];let P=[];
 function rs(){c.width=innerWidth;c.height=innerHeight}rs();addEventListener('resize',rs);
 for(let i=0;i<(innerWidth<700?30:70);i++)P.push({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2+.5,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,c:cols[i%5]});
 (function f(){g.clearRect(0,0,c.width,c.height);P.forEach(p=>{if(!RM){p.x=(p.x+p.vx+c.width)%c.width;p.y=(p.y+p.vy+c.height)%c.height}g.globalAlpha=.6;const k=document.documentElement.dataset.theme=='light'?'#000':p.c;g.fillStyle=k;g.shadowBlur=10;g.shadowColor=k;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()});if(!RM)requestAnimationFrame(f)})()})();
