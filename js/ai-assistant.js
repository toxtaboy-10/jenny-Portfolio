(()=>{const A={who:'Kamola is a 14-year-old beginner frontend developer.',skills:'HTML, CSS, JavaScript, responsive design, UI/UX, Git.',projects:'Projects are samples for now; real ones will be added.',contact:'Use the contact form at the bottom of the page.'},m=document.getElementById('aimsg'),i=document.getElementById('aiin');
function add(s,c){const p=document.createElement('p');p.className=c;p.textContent=s;m.appendChild(p);m.scrollTop=1e5}
function send(){const v=i.value.trim();if(!v)return;i.value='';add(v,'me');const l=v.toLowerCase();
 const k=l.includes('skill')?'skills':l.includes('project')?'projects':l.includes('contact')?'contact':'who';add(A[k],'')}
add('Hi! Ask about Kamola, skills, projects or contact.','');
document.getElementById('aisend').onclick=send;i.onkeydown=e=>e.key=='Enter'&&send()})();
