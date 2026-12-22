import { grupos } from './contenido.mjs';

const names = {a:'Cuaderno', b:'Galería', c:'Laboratorio'};
const photos = ['Robot sobre una pista','Impresión de una pieza azul','Circuito con LED','Videojuego de plataformas'];
const topics = ['Robótica','Impresión 3D','Electrónica','Videojuegos'];
const questions = ['¿Dónde tiene que girar?', '¿Encaja en el chasis?', '¿Cuándo se enciende la luz?', '¿Se puede llegar a la meta?'];
const learning = ['Ordenar instrucciones', 'Pasar del dibujo a la pieza', 'Programar con sensores', 'Diseñar un nivel jugable'];
const examples = ['Elegir en qué casilla gira el robot y comprobar si llega a la meta.', 'Medir el chasis antes de imprimir un soporte y comprobar si coinciden los agujeros.', 'Leer un sensor y programar la luz para que se encienda al anochecer.', 'Colocar las plataformas y ajustar el salto para poder salvar el primer hueco.'];
const choice = k => `<nav class="chooser" aria-label="Comparar diseños">${Object.entries(names).map(([v,n])=>`<a href="../${v}/index.html" ${k===v?'aria-current="page"':''}>${v.toUpperCase()} · ${n}</a>`).join('')}<a href="../../index.html">Ver web</a></nav>`;
const photo = (n,alt) => `<img src="../../assets/taller/${n}.webp" alt="${alt}">`;
const ageLink = g => `<a class="button" href="../../edades/${g.id}/index.html">Ver ${g.nombre}</a>`;
const fold = (g,i) => `<details name="grupo" ${i===1?'open':''}><summary><span>${g.edad} años</span> ${g.nombre}</summary>
  <div class="inside"><h3>${questions[i]}</h3><p>${examples[i]}</p>${ageLink(g)}</div></details>`;

function cuaderno(){
  const stages = [['medir','Medir','¿Dónde va el tornillo?'],['disenar','Diseñar','Dibuja el hueco en 3D.'],['probar','Probar','¿Coinciden los agujeros?']];
  return `<section class="sheet"><div class="container">
    <div class="mast"><b>Cuaderno de taller</b><span>Mini Maker &nbsp; / &nbsp; 8–10 años</span></div>
    <h1>¿Y si la pieza no encaja?</h1>
    <p>En impresión 3D, un milímetro puede dejar el tornillo fuera.</p>
    <div class="triptych">${stages.map(([file,step,caption])=>`<figure>${photo(file,step+' una pieza del robot')}<figcaption><b>${step}</b> ${caption}</figcaption></figure>`).join('')}</div>
  </div></section>
  <section class="container spread" id="edades"><div><h2>¿Qué edad tiene?</h2><p>Una pregunta de taller para cada grupo.</p></div><div>${grupos.map(fold).join('')}</div></section>`;
}
function galeria(){
  return `<section class="container exhibition">
    <h1>¿Qué le gustaría crear?</h1><p>Un ejemplo por grupo. Elige un proyecto o una edad para verlo.</p>
    <div class="gallery">${grupos.map((g,i)=>`<button type="button" data-pick="${i}" aria-pressed="${i===0}" aria-controls="edades">${photo('mesa-'+i,photos[i])}<span>${topics[i]}</span></button>`).join('')}</div>
  </section>
  <section class="container byage" id="edades"><h2>¿Qué edad tiene?</h2>
  <div class="years">${grupos.map((g,i)=>`<button type="button" data-pick="${i}" aria-pressed="${i===0}">${g.edad} años</button>`).join('')}</div>
  <div aria-live="polite">${grupos.map((g,i)=>`<article data-detail="${i}" ${i?'hidden':''}><div><h3>${questions[i]}</h3><p>${examples[i]}</p></div>${ageLink(g)}</article>`).join('')}</div></section>`;
}
function laboratorio(){
  return `<section class="lab"><div class="container labgrid">
    <div><p class="label">Electrónica · Creative Maker</p><h1>¿Y si la luz se enciende sola?</h1>
    <p>Simula un sensor. Baja la luz de la habitación hasta que se encienda el LED.</p>
    <label for="light">Luz ambiente <output for="light" id="level">70 %</output></label>
    <input id="light" type="range" min="0" max="100" value="70">
    <p id="state" role="status">LED apagado</p></div>
    <div class="experiment">${photo('mesa-2',photos[2])}<small>Montaje con el LED encendido</small><div class="reading"><span>Si hay menos del 35 % de luz</span><strong>Encender LED</strong></div></div>
  </div></section>
  <section class="container path" id="edades"><h2>¿Qué edad tiene?</h2>
  <div>${grupos.map((g,i)=>`<a href="../../edades/${g.id}/index.html"><strong>${g.edad} años</strong><span>${g.nombre}</span><b>${learning[i]}</b></a>`).join('')}</div></section>`;
}
function activities(k,formats){
  const title={a:'¿Cuándo podéis venir?',b:'Actividades del taller',c:'¿Por dónde empezar?'};
  const purpose=['Seguir un curso','Aprovechar las vacaciones','Probar un día'];
  const descriptions=['Revisar el proyecto cada semana y añadir una función nueva.','Dedicar varias mañanas a construir y probar un proyecto.','Conocer el taller con una actividad puntual.'];
  return `<section class="container formats" id="actividades"><h2>${title[k]}</h2><div>${formats.map((f,i)=>`<a href="../../actividades/${f.id}/index.html">
  ${k==='b'?photo(['mesa-4','pista','sensor'][i],['Material del taller','Robot de ruedas','Sensor de distancia'][i]):''}
  <b>${k==='c'?purpose[i]:f.momento}</b><h3>${f.titulo}</h3><p>${descriptions[i]}</p></a>`).join('')}</div><a class="text-link" href="../../actividades/index.html">Todas las actividades</a></section>`;
}
export function registrar(add,formats){
  for(const [k,view] of Object.entries({a:cuaderno,b:galeria,c:laboratorio})){
    add('propuestas/'+k, names[k], 'Comparativa de diseño de Conectados',()=>`${choice(k)}<div class="concept ${k}">${view()}${activities(k,formats)}</div>`);
  }
}
