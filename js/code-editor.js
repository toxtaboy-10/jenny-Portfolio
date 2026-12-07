(()=>{const D={h:'<h1>Hello, Kamola!</h1>\n<button id="b">Click me</button>',c:'body{font-family:sans-serif;text-align:center;background:#111;color:#fff}\nbutton{padding:10px 20px}',j:'document.getElementById("b").onclick=()=>alert("Hi!")'};
const $=id=>document.getElementById(id);
function reset(){$('ehtml').value=D.h;$('ecss').value=D.c;$('ejs').value=D.j;run()}
function run(){$('prev').srcdoc=`<style>${$('ecss').value}</style>${$('ehtml').value}<script>${$('ejs').value}<\/script>`}
$('run').onclick=run;$('reset').onclick=reset;reset()})();
