'use strict';
(()=>{
 const form=document.querySelector('#quote-form');
 const type=form.elements.namedItem('tipo');
 const choices=Array.from(document.querySelectorAll('.types19 button'));
 const cards=Array.from(document.querySelectorAll('#catalog19 article'));
 const selection=new Set();
 const suggestions=[
   [1,'Para un público que va y viene, prueba con un visor por turnos y un circuito de robots que también se pueda seguir desde fuera.'],
   [2,'Para una jornada escolar, divide la clase en grupos. Mientras uno diseña una pieza en 3D, otro programa la ruta del robot.'],
   [0,'Para una celebración, plantea una misión en equipo. Cada pareja guía al robot por una parte del circuito y pasa el turno.'],
   [-1,'Elige lo que te interesa o cuéntanos qué público esperas y cómo es el espacio.']
 ];
 function recommend(){
   const i=choices.findIndex(b=>b.value===type.value);
   choices.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
   const [index,description]=suggestions[i]||[-1,'Elige un formato para ver una propuesta de actividades.'];
   document.querySelector('#suggest19').textContent=description;
   cards.forEach((c,k)=>c.classList.toggle('recommended19',k===index));
 }
 function refresh(){
   const names=Array.from(selection).join(' · ');
   const box=document.querySelector('#chosen19');
   box.hidden=!selection.size;
   box.querySelector('p').textContent=names;
   document.querySelector('#selection19').textContent=names||'Puedes pedir orientación sin elegir una actividad.';
   form.dispatchEvent(new Event('input',{bubbles:true}));
 }
 choices.forEach(b=>b.addEventListener('click',()=>{
   type.value=b.value;
   type.dispatchEvent(new Event('input',{bubbles:true}));
   recommend();
 }));
 type.addEventListener('change',recommend);
 cards.forEach(c=>{
   const button=c.querySelector('button'), name=c.dataset.kind;
   button.addEventListener('click',()=>{
     const add=!selection.has(name);
     if(add) selection.add(name);else selection.delete(name);
     button.setAttribute('aria-pressed',String(add));
     button.textContent=(add?'Quitar ':'Añadir ')+name.replace(/^./,ch=>ch.toLowerCase());
     refresh();
   });
 });
 form.addEventListener('formdata',e=>{
   if(selection.size) e.formData.set('mensaje',['Me interesa consultar: '+[...selection].join(', ')+'.',e.formData.get('mensaje')].filter(Boolean).join('\n'));
 });
 recommend();refresh();
})();
