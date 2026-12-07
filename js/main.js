const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let LANG=localStorage.getItem('lang')||'en';
const t=k=>(I18N[LANG]&&I18N[LANG][k])||I18N.en[k];
function setLang(l){LANG=l;try{localStorage.setItem('lang',l)}catch(e){}
 document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';$('#lang').value=l;
 $$('[data-i18n]').forEach(e=>{const v=t(e.dataset.i18n);if(v)e.textContent=v});
 document.dispatchEvent(new Event('langchange'))}
function setTheme(m){document.documentElement.dataset.theme=m;try{localStorage.setItem('theme',m)}catch(e){}}
setTheme((()=>{try{return localStorage.getItem('theme')}catch(e){}})()||'dark');
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme=='dark'?'light':'dark');
$('#lang').onchange=e=>setLang(e.target.value);
$('#burger').onclick=e=>{const o=$('#menu').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
window.addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),500));
// skills
const SK=[['HTML5',85,'var(--r)'],['CSS3',75,'var(--b)'],['JavaScript',60,'var(--g)'],['Responsive Design',70,'var(--p)'],['UI/UX',55,'var(--b)'],['Git & GitHub',45,'var(--g)']];
$('#skillgrid').innerHTML=SK.map(s=>`<article class="card tilt reveal"><h3 style="color:${s[2]}">${s[0]}</h3><div class="bar"><i data-w="${s[1]}"></i></div></article>`).join('');
// projects
const PR=[['Sample: Landing Page','web','Responsive landing page demo.',['HTML','CSS'],'var(--g)'],['Sample: UI Kit','ui','Buttons and cards collection.',['CSS','Figma'],'var(--p)'],['Sample: To-Do App','js','Simple task manager.',['JS','LocalStorage'],'var(--b)'],['Sample: Weather UI','ui','Weather card concept.',['HTML','CSS','JS'],'var(--r)']];
function drawProj(f='all'){$('#projgrid').innerHTML=PR.map((p,i)=>f=='all'||p[1]==f?`<article class="card tilt" tabindex="0" data-p="${i}"><div class="pimg" style="background:linear-gradient(135deg,${p[4]},#050505)"></div><h3>${p[0]}</h3><p>${p[2]}</p>${p[3].map(x=>`<span class="tag">${x}</span>`).join('')}</article>`:'').join('');
 $$('#projgrid .card').forEach(c=>{c.onclick=()=>openModal(`<h3>${PR[c.dataset.p][0]}</h3><p>${PR[c.dataset.p][2]}</p><p class="note">Sample project — no real Live Demo or GitHub link yet.</p>`);c.onkeydown=e=>e.key=='Enter'&&c.click()});initTilt()}
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');drawProj(c.dataset.f)});
// gallery (generated SVG placeholders)
const GC=['#ffffff','#9a9a9a','#555555','#cfcfcf'],GH=[160,220,190,250,170,210];
const gs=(i)=>`<svg viewBox="0 0 300 ${GH[i%6]}" role="img" aria-label="Sample visual ${i+1}"><defs><linearGradient id="gg${i}"><stop offset="0" stop-color="${GC[i%4]}"/><stop offset="1" stop-color="${GC[(i+1)%4]}"/></linearGradient></defs><rect width="300" height="${GH[i%6]}" fill="url(#gg${i})" opacity=".5"/><text x="20" y="40" fill="#fff" font-family="monospace" font-size="22">&lt;sample ${i+1}/&gt;</text></svg>`;
$('#galgrid').innerHTML=[1,3,2,7,4,5,8,6].map(n=>`<img src="assets/images/kamola-${n}.webp" alt="Kamola photo ${n}" loading="lazy">`).join('');
$$('#galgrid>*').forEach(s=>s.onclick=()=>openModal(s.outerHTML));
function openModal(h){$('#mbody').innerHTML=h;$('#modal').classList.add('open')}
$('#mclose').onclick=()=>$('#modal').classList.remove('open');$('#modal').onclick=e=>e.target.id=='modal'&&e.target.classList.remove('open');
document.addEventListener('keydown',e=>e.key=='Escape'&&$('#modal').classList.remove('open'));
// contact
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target,m=$('#fmsg');
 if(![f.n,f.e,f.m].every(x=>x.value.trim()))return m.className='err',m.textContent=t('v_req');
 if(!/^\S+@\S+\.\S+$/.test(f.e.value))return m.className='err',m.textContent=t('v_mail');
 m.className='',m.textContent=t('ok')};
drawProj();setLang(LANG);
