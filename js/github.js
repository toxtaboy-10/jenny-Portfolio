(()=>{const l=document.getElementById('ghlist');
async function load(){const u=encodeURIComponent(document.getElementById('ghuser').value.trim());l.innerHTML='<li>Loading…</li>';
 try{const r=await fetch(`https://api.github.com/users/${u}/repos?per_page=6&sort=updated`);if(!r.ok)throw 0;const d=await r.json();
 l.innerHTML=d.length?d.map(x=>`<li><a href="${x.html_url}" target="_blank" rel="noopener">${x.name.replace(/</g,'&lt;')}</a> ★${x.stargazers_count}</li>`).join('')+`<li><a href="https://github.com/${u}" target="_blank" rel="noopener">Profile →</a></li>`:'<li>No public repositories.</li>'}
 catch(e){l.innerHTML='<li>Could not load GitHub data. Check the username or try later.</li>'}}
document.getElementById('ghgo').onclick=load})();
