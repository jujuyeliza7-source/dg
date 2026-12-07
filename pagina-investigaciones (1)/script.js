// Separa los títulos en palabras y letras (para la animación de entrada)
let i=0;document.querySelectorAll('.t').forEach(t=>{i=0;t.querySelectorAll('[data-s]').forEach(e=>{
e.innerHTML=e.textContent.split(' ').map(w=>'<span class="w">'+[...w].map(c=>'<span class="l" style="--i:'+(i++)+'">'+c+'</span>').join('')+'</span>').join(' ')})});

const v=document.getElementById('v'),st=document.getElementById('stage'),hint=document.getElementById('hint'),
      T=[...document.querySelectorAll('.t')],dots=[...document.querySelectorAll('#prog i')],
      quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('touchstart',()=>v.play().then(()=>v.pause()).catch(()=>{}),{once:true});

// Posición del mouse/dedo (-0.5 a 0.5)
let tx=0,ty=0,px=0,py=0;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});

let cur=0;
(function loop(){
  // --- Video avanzando con el scroll ---
  const p=Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight||1)));
  cur+=(p-cur)*.12;
  if(v.duration&&!v.seeking){const t=cur*(v.duration-.05);if(Math.abs(v.currentTime-t)>.03)v.currentTime=t}
  const n=p<.33?0:p<.7?1:2;T.forEach((e,k)=>e.classList.toggle('on',k===n));
  hint.style.opacity=p>.05?0:1;
  st.style.setProperty('--p',cur.toFixed(3));
  dots.forEach((d,k)=>d.classList.toggle('on',k<=n));

  // --- Efecto 3D: el texto se inclina y el relieve cambia de dirección ---
  if(!quieto){
    const s=performance.now()/1000;
    // balanceo suave automático para que el volumen se note aunque no muevas nada
    const gx=tx+Math.sin(s*.7)*.18, gy=ty+Math.cos(s*.5)*.1;
    px+=(gx-px)*.07; py+=(gy-py)*.07;
    st.style.setProperty('--ry',(px*20).toFixed(2)+'deg');
    st.style.setProperty('--rx',(-py*12).toFixed(2)+'deg');
    // el relieve se estira del lado contrario a la inclinación
    st.style.setProperty('--ex',(.014-px*.022).toFixed(4)+'em');
    st.style.setProperty('--ey',(.018-py*.022).toFixed(4)+'em');
  }
  requestAnimationFrame(loop)})();

// Carga el video completo para poder avanzarlo suavemente con el scroll
if(location.protocol.startsWith('http'))fetch('video.mp4').then(r=>r.blob()).then(b=>v.src=URL.createObjectURL(b));
