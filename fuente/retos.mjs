const choices=(values,unit)=>`<div class="moves9">${values.map(n=>`<button type="button" value="${n}">${n} ${unit}${n===1?'':'s'}</button>`).join('')}</div>`;
export const retos={
 peque:{
 title:'¡A por la bandera!',
 method:'Dibujan un mapa en el suelo y colocan árboles de cartón. Por parejas, preparan una ruta con tarjetas de flechas y la prueban con un robot.',
 prompt:'Recoge la estrella y llega a la bandera. Cada flecha mueve al robot una casilla. ¿Cuál será el camino más corto?',
 control:`<div class="map17"><div class="pad17" role="group" aria-label="Mover el robot">
 ${[['Up','Arriba','↑'],['Left','Izquierda','←'],['Down','Abajo','↓'],['Right','Derecha','→']].map(([dir,name,arrow])=>`<button data-move type="button" value="Arrow${dir}" aria-label="${name}">${arrow}</button>`).join('')}</div>
 <div><output>0 pasos</output><button type="button" value="undo">Deshacer</button><button type="button" value="reset">Reiniciar</button></div></div>`,
 result:'¡Primero, la estrella!',
 skill:'Aprenden a organizarse y a detectar qué paso se han saltado sin empezar de cero. Pueden practicarlo al preparar la mochila o al seguir una receta.'
 },
 mini:{
 title:'La caja de cambios',
 method:'Diseñan dos ruedas dentadas en 3D, las imprimen y las montan sobre dos ejes. Una marca en cada rueda les ayuda a contar las vueltas.',
 prompt:'La rueda amarilla tiene 16 dientes y la verde, 8. Si la amarilla gira una vuelta, ¿cuántas dará la verde?',
 control:choices([1,2,3],'vuelta'),
 result:'Elige tu respuesta para poner en marcha los engranajes.',
 skill:'Aprenden a hacer una predicción, comprobarla y cambiar de idea si el resultado les sorprende. Ese hábito les ayuda a comparar opciones antes de decidir, por ejemplo, qué marcha usar en la bici al subir una cuesta.'
 },
 creative:{
 title:'El sensor que pide espacio',
 method:'Conectan un sensor de distancia y una pantalla a Arduino. Prueban el sensor con la mano y programan tres mensajes según lo cerca que esté.',
 prompt:'Acerca la mano al sensor con el deslizador. ¿Puedes encontrar el mensaje que aparece entre 11 y 30 cm?',
 control:'<label for="cm16">Distancia <output for="cm16">45 cm</output></label><input id="cm16" type="range" min="2" max="60" value="45">',
 result:'45 cm · ¿Hay alguien?',
 skill:'Aprenden a tomar decisiones con datos y a preguntarse si una medición es fiable. Pueden aplicar ese criterio al comparar consumos en casa o al interpretar una gráfica en un trabajo de clase.'
 },
 professional:{
 title:'Un salto difícil, pero posible',
 method:'En Unity colocan dos plataformas y ajustan el impulso del personaje. Un compañero prueba el nivel sin pistas. Si solo llega saltando desde el último píxel, revisan la distancia.',
 prompt:'Hay cuatro bloques de hueco. ¿Qué salto permite aterrizar con un bloque de margen?',
 control:choices([3,4,5],'bloque'),
 result:'Elige la distancia de salto.',
 skill:'Al ver dónde se atasca otra persona, aprenden a escuchar críticas, revisar su trabajo y explicar por qué lo han cambiado. Les servirá en proyectos de equipo y en su primer empleo.'
 }
};
export function ejemplo(group){
 const r=retos[group.id];
 return `<div class="group-example demo9" data-demo="${group.id}">
 <p class="project-label">Proyecto de ejemplo</p><h2>${r.title}</h2><p>${r.method}</p>
 <div class="try9" hidden><h3>Ahora te toca</h3><p>${r.prompt}</p>
 <div class="actions16">${r.control}</div><p role="status">${r.result}</p></div></div>`;
}
