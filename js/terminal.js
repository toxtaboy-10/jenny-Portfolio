(()=>{const out=document.getElementById('tout'),inp=document.getElementById('tin'),H=[];let hi=0;
const C={help:'Commands: help, about, skills, projects, contact, github, clear',about:'Kamoladdinova Kamola — 14, beginner Frontend Developer.',skills:'HTML5, CSS3, JavaScript, Responsive Design, UI/UX, Git & GitHub',projects:'Sample projects only. Real ones coming soon.',contact:'Use the contact form below (frontend-only demo).',github:'Set your username in the GitHub section.'};
function p(s){const e=document.createElement('pre');out.appendChild(e);let i=0;(function w(){e.textContent=s.slice(0,i+=3);document.querySelector('.term').scrollTop=1e5;if(i<s.length)setTimeout(w,8)})()}
p('Welcome to KAMOLA.DEV terminal. Type "help".');
inp.onkeydown=e=>{if(e.key=='Enter'){const v=inp.value.trim().toLowerCase();inp.value='';if(!v)return;H.push(v);hi=H.length;
 if(v=='clear')out.innerHTML='';else{p('$ '+v);p(C[v]||'Command not found: '+v.slice(0,30))}}
 else if(e.key=='ArrowUp'){hi=Math.max(0,hi-1);inp.value=H[hi]||''}else if(e.key=='ArrowDown'){hi=Math.min(H.length,hi+1);inp.value=H[hi]||''}}})();
