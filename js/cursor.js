(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const d=document.querySelector('.cursor-dot'),r=document.querySelector('.cursor-ring');document.body.classList.add('cur');let x=0,y=0,rx=0,ry=0;
addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;d.style.transform=`translate(${x-4}px,${y-4}px)`;r.classList.toggle('hov',!!e.target.closest('a,button,.card,select,input'))});
(function f(){rx+=(x-rx)*.15;ry+=(y-ry)*.15;r.style.transform=`translate(${rx-18}px,${ry-18}px)`;requestAnimationFrame(f)})();
document.querySelectorAll('.magnet').forEach(b=>{b.addEventListener('mousemove',e=>{const q=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-q.left-q.width/2)*.25}px,${(e.clientY-q.top-q.height/2)*.25}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')})})();
