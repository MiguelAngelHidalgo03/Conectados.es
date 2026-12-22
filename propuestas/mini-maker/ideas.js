const el=id=>document.getElementById(id);
function gear(id,n,color){
 const r=5*n;
 el(id).innerHTML=Array.from({length:n},(_,i)=>'<rect x="-7" y="'+(-r-6)+'" rx="2" width="14" height="15" fill="'+color+'" transform="rotate('+(360*i/n+(n===8?22.5:0))+')"/>').join('')+
 '<circle r="'+(r-6)+'" fill="'+color+'"/><circle r="'+(r*.55)+'" fill="#123d66"/><circle r="8" fill="white"/><path d="M0 -7V-'+(r-10)+'" stroke="white" stroke-width="7"/>';
}
gear('big',16,'#ffcb36');gear('small',8,'#5de3cc');
const frames={};
function play(id,paint){
 cancelAnimationFrame(frames[id]);
 const start=performance.now();el(id).textContent='';
 function draw(now){
   const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,Math.max(0,(now-start)/2100));
   paint(t);if(t<1)frames[id]=requestAnimationFrame(draw);
 }draw(start);
}
el('turn').onclick=()=>play('gears',t=>{
 el('big').setAttribute('transform','rotate('+360*t+')');
 el('small').setAttribute('transform','rotate('+(-720*t)+')');
 el('gears').textContent=t===1?'¡Dos vueltas y en sentido contrario!':'Vueltas de la pequeña · '+(2*t).toFixed(1);
});
for(const id of ['flat','strong'])el(id).onclick=()=>play('bridge',t=>{
 const flat=id==='flat',fall=flat?Math.max(0,2*t-1)**2*130:0;
 el('truss').setAttribute('opacity',flat?'0':'1');
 el('span').setAttribute('transform','translate(0 '+fall+')');
 el('van').setAttribute('transform','translate('+(8+292*(flat?Math.min(.5,t):t))+' '+(65+fall)+')');
 if(t===1)el('bridge').textContent=flat?'Esta pasarela cede. Prueba a reforzarla.':'¡Ha cruzado! Los triángulos ayudan a mantener la forma.';
});
for(const id of ['up','down'])el(id).onclick=()=>play('track',t=>{
 const down=id==='down',x=30+274*t;
 el('ramp').setAttribute('d',down?'M126 79L230 116':'M126 79L230 42');
 const y=x<126?33+(x-30)*.313:x<230?63+(x-126)*(down ? .356:-.356):100+(x-230)*.322;
 el('ball').setAttribute('cx',down?x:Math.min(x,161)-Math.max(0,x-161)*.31);
 el('ball').setAttribute('cy',down||x<126?y:63-(Number(el('ball').getAttribute('cx'))-126)*.356);
 if(t===1)el('track').textContent=down?'¡En la meta! Los dos extremos encajan.':'Esta subida frena la canica. Prueba la otra pieza.';
});
