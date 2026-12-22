'use strict';

const lesson = document.querySelector('.lesson');
if (lesson) {
  const selector = lesson.querySelector('.time-switch');
  const times = selector.querySelectorAll('button');
  function setTime(time) {
    const night = time === 'night';
    const value = night ? 12 : 80;
    const on = value < 35;
    lesson.classList.toggle('night', night);
    lesson.classList.toggle('lit', on);
    times.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.time === time)));
    lesson.querySelector('#reading').textContent = on
      ? 'El sensor marca un 12 % de luz. La farola se enciende y alumbra la calle.'
      : 'El sensor marca un 80 % de luz. La farola sigue apagada. Prueba «Noche».';
  }
  times.forEach(b => b.addEventListener('click', () => setTime(b.dataset.time)));
  setTime('day');
  selector.hidden = false;
}

// Retos de las fichas de edad.
const reduced16 = matchMedia('(prefers-reduced-motion: reduce)');

function run16(duration, paint) {
  const start = performance.now();
  let frame;
  function tick(now) {
    const p = reduced16.matches ? 1 : Math.min(1,Math.max(0,(now-start)/duration));
    paint(p);
    if (p<1) frame = requestAnimationFrame(tick);
  }
  tick(start);
  return () => cancelAnimationFrame(frame);
}
function jump(root,n) {
  const hero=root.querySelector('.hero16');
  return run16(1050,t=>{
    const p=Math.min(1,t/.8);
    const fall=n===3?Math.max(0,(t-.8)*5)**2*116:0;
    hero.setAttribute('transform',`translate(${128+40*n*p} ${152-392*p*(1-p)+fall})`);
  });
}
function message(root,d) {
  const text=d<=10?'¡Eh, mi nariz!':d<=30?'¡Choca esos 5!':'¿Hay alguien?';
  root.querySelector('.read16').textContent=d+' cm';
  root.querySelector('.joke16').textContent=text;
  return d+' cm · '+text;
}
function playRoute(root,controls,status){
  const bot=root.querySelector('.bot17'), trail=root.querySelector('.trail17');
  const blocks=new Set([...root.querySelectorAll('.tree17')].map(t=>Number(t.parentNode.dataset.square)));
  const directions={ArrowLeft:-1,ArrowRight:1,ArrowDown:6,ArrowUp:-6};
  const point=i=>[40+i%6*80,30+Math.floor(i/6)*60];
  const path=[24];
  const star=root.querySelector(".star18");
  function step(action){
    const from=path.at(-1), next=from+directions[action];
    if(action==='reset') path.length=1;
    else if(action==='undo'){if(path.length>1) path.pop()}
    else if(from===5) return;
    else if(next<0||next>=30||Math.abs(next%6-from%6)>1||blocks.has(next)){
      status.textContent=blocks.has(next)?'¡Un árbol! Prueba por otro lado.':'Por ahí se acaba el mapa. Prueba otra flecha.';
      return;
    }else if(next===5&&!path.includes(14)){
      status.textContent='¡Falta la estrella! Recógela antes de entrar en la meta.';
      return;
    }else path.push(next);
    const pos=path.at(-1), n=path.length-1;
    trail.setAttribute('points',path.map(i=>point(i).join(',')).join(' '));
    bot.setAttribute('transform','translate('+point(pos).join(' ')+')');
    const won=pos===5, collected=path.includes(14);
    star.setAttribute('visibility',collected?'hidden':'visible');
    root.classList.toggle('won17',won);
    controls.querySelectorAll('[data-move]').forEach(b=>b.disabled=won);
    controls.querySelector('output').textContent=n+(n===1?' paso':' pasos');
    status.textContent=won?(n===9?'¡Enhorabuena! 9 pasos. ¡Es el camino más corto!':
      '¡Has llegado en '+n+' pasos! ¿Puedes ahorrar algún paso?'):
      collected?'¡Estrella conseguida! Ahora ve a la bandera.':'¡Primero, la estrella!';
  }
  controls.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>step(b.value)));
  controls.addEventListener('keydown',e=>{
    if(Object.hasOwn(directions,e.key)){e.preventDefault();step(e.key)}
  });
}
const demo=document.querySelector('.demo9');
if(demo){
  const root=document.querySelector('.story15');
  const controls=demo.querySelector('.try9'), status=controls.querySelector('[role=status]');
  const input=controls.querySelector('input'), id=demo.dataset.demo;
  let cancel=()=>{};
  if(id==='creative') input.addEventListener('input',()=>{
    controls.querySelector('output').textContent=input.value+' cm';
    status.textContent=message(root,+input.value);
  });
  if(id==='peque') playRoute(root,controls,status);
  const buttons=controls.querySelectorAll('.moves9 button');
  buttons.forEach(b=>b.addEventListener('click',()=>{
    const n=Number(b.value);
    cancel();
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    if(id==='professional'){
      cancel=jump(root,n);
      status.textContent={3:'Falta un bloque para llegar.',4:'Llegas justo al borde, sin margen.',5:'¡Buen salto! Te sobra un bloque para aterrizar.'}[n];
    }else if(id==='mini'){
      const big=root.querySelector('.big18'), small=root.querySelector('.small18');
      const counter=root.querySelector('.turns18');
      status.textContent='Sigue los puntos blancos y cuenta las vueltas.';
      cancel=run16(2800,t=>{
        const angle=360*(.5-.5*Math.cos(Math.PI*t));
        big.setAttribute('transform','rotate('+angle+')');
        small.setAttribute('transform','rotate('+(-2*angle)+')');
        counter.textContent=angle>=360?'2 vueltas':angle>=180?'1 vuelta':'';
        if(t===1) status.textContent=(n===2?'¡Exacto! ':'Fíjate en la rueda pequeña. ')+
          'Da dos vueltas en sentido contrario porque tiene la mitad de dientes.';
      });
    }
  }));
  controls.hidden=false;
}
const detail = document.querySelector('.detail15');
if (detail?.showModal) {
  const prop = detail.querySelector('.scene15 div');
  const go = detail.querySelector('a');
  const back = detail.querySelector('button');
  for (const link of document.querySelectorAll('.tools13 a')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      prop.className=link.className;
      prop.replaceChildren(link.querySelector('span').cloneNode(true));
      const { group, age, info } = link.dataset;
      detail.querySelector('h2').textContent = link.querySelector('b').textContent;
      detail.querySelector('#info15').textContent = info;
      detail.querySelector('.age15').textContent = 'Grupo orientativo · ' + age + ' años';
      go.href = link.href;
      go.textContent = 'Ver ' + group + ' →';
      link.focus({ preventScroll: true });
      detail.showModal();
      detail.scrollTop = 0;

    });
  }
  back.addEventListener('click', () => detail.close());
  detail.addEventListener('click', event => {
    if (event.target === detail) detail.close();
  });
}
