(()=>{const T=[];/* add {title:'Name',src:'assets/audio/file.mp3'} */let n=0;const a=new Audio(),$=id=>document.getElementById(id),ti=$('mtitle');
function load(){if(!T.length)return ti.textContent='No audio files added yet';a.src=T[n].src;ti.textContent=T[n].title}
$('mplay').onclick=()=>{if(!T.length)return;a.paused?(a.play(),$('mplay').textContent='⏸'):(a.pause(),$('mplay').textContent='▶')};
$('mnext').onclick=()=>{if(T.length){n=(n+1)%T.length;load();a.play()}};$('mprev').onclick=()=>{if(T.length){n=(n-1+T.length)%T.length;load();a.play()}};
$('mvol').oninput=e=>a.volume=e.target.value;a.ontimeupdate=()=>$('mprog').value=a.currentTime/(a.duration||1)*100;$('mprog').oninput=e=>a.currentTime=e.target.value/100*(a.duration||0);load()})();
