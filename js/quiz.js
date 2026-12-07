const QZ=[{q:"HTML nima?|What does HTML stand for?",a:["HyperText Markup Language","High Tech Modern Language","Home Tool Markup Language","Hyper Transfer Mode Link"],c:0},
{q:"Rangni o'zgartirish xususiyati?|Which CSS property changes text color?",a:["font-color","color","text-style","fg"],c:1},
{q:"JS da o'zgaruvchi e'lon qilish?|Which keyword declares a block-scoped variable?",a:["var only","let","int","dim"],c:1},
{q:"Moslashuvchan dizayn uchun?|Which meta tag helps responsive design?",a:["viewport","charset","author","robots"],c:0},
{q:"Veb-sahifa stili qaysi tilda?|Which language styles web pages?",a:["SQL","CSS","Python","C++"],c:1}];
let qi=0,sc=0;const qz=document.getElementById('quiz');
function qtext(s){const p=s.split('|');return LANG=='uz'?p[0]:p[1]}
function renderQ(){if(qi>=QZ.length){qz.innerHTML=`<h3>${t('q_score')}: ${sc} ${t('q_of')} ${QZ.length}</h3><button class="btn" id="qr">${t('q_again')}</button>`;qr.onclick=()=>{qi=sc=0;renderQ()};return}
 const q=QZ[qi];qz.innerHTML=`<small>${qi+1} ${t('q_of')} ${QZ.length}</small><div class="prog"><i style="width:${qi/QZ.length*100}%"></i></div><h3>${qtext(q.q)}</h3>`+q.a.map((a,i)=>`<button class="opt" data-i="${i}">${a}</button>`).join('');
 qz.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{qz.querySelectorAll('.opt').forEach(x=>x.disabled=true);const ok=+b.dataset.i==q.c;if(ok)sc++;b.classList.add(ok?'ok':'no');qz.querySelectorAll('.opt')[q.c].classList.add('ok');setTimeout(()=>{qi++;renderQ()},900)})}
document.addEventListener('langchange',renderQ);renderQ();
