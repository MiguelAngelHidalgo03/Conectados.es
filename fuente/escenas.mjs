// Escenas en coordenadas de 480 × 300. Los controles modifican los grupos SVG.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rocks=[2,7,10,15,19,23,27];
const grid=`<rect width="480" height="300" fill="#c6efdf"/>
${repeat(30,i=>`<g data-square="${i}" transform="translate(${40+i%6*80} ${30+Math.floor(i/6)*60})">
 <rect x="-37" y="-27" width="74" height="54" rx="14" fill="${rocks.includes(i)?'#8fd5ac':'#fffdf3'}"/>
 ${rocks.includes(i)?`<g class="tree17"><ellipse cy="21" rx="18" ry="5" fill="#60b088"/><rect x="-5" y="0" width="10" height="21" fill="#915037"/><circle cy="-5" r="20" fill="#16856e"/><circle cy="-11" cx="-4" r="15" fill="#32b483"/><circle cy="-15" cx="-9" r="5" fill="#87e0a0"/></g>`:''}</g>`)}
<path d="M432 9h8v45h-8z" fill="#193853"/><path d="M440 9l22 10-22 11z" fill="#ed6040"/>
<path class="star18" transform="translate(200 150)" d="M0 -23 7 -8 23 -6 11 5 14 21 0 13 -14 21 -11 5 -23 -6 -7 -8Z" fill="#ffce30" stroke="#b65c0b" stroke-width="2.5"/>
<polyline class="trail17" fill="none" stroke="#408ac6" stroke-dasharray="2 13" stroke-linecap="round" stroke-width="7"/>
<g class="bot17" transform="translate(40 270)">
 <ellipse cy="22" rx="28" ry="6" fill="#173a5525"/>
 <rect x="-28" y="-4" width="56" height="22" rx="7" fill="#162745"/>
 <path d="M0 -12V-26" stroke="#172f4e" stroke-width="4"/><circle cy="-26" r="5" fill="#fb6346"/>
 <rect x="-22" y="-19" width="44" height="40" rx="12" fill="#ffbe30"/>
 <rect x="-18" y="-13" width="36" height="22" rx="8" fill="#14345a"/>
 <path d="M-8 -5v5M8 -5v5" stroke="white" stroke-width="5" stroke-linecap="round"/>
 <path d="M-5 13q5 6 10 0" fill="none" stroke="#152945" stroke-width="2.5"/>
</g>`;
function wheel18(id,x,n,color){
 const r=6*n,offset=n===8?22.5:0;
 return `<g transform="translate(${x} 135)"><g class="${id}" fill="${color}">
 ${repeat(n,i=>`<rect transform="rotate(${i*360/n+offset})" x="-8" y="-${r+8}" width="16" height="22" rx="4"/>`)}
 <circle r="${r-8}"/><circle r="${r*.64}" fill="#173955"/>
 ${repeat(4,i=>`<rect transform="rotate(${90*i})" x="-6" y="-${r*.7}" width="12" height="${r*.7}"/>`)}
 <circle r="13"/><circle r="7" fill="#152940"/>
 <circle cy="-${r-17}" r="6" fill="#152940" stroke="white" stroke-width="3"/>
 </g></g>`;
}
const gears=`<rect width="480" height="300" fill="#113653"/>
<defs><pattern id="dots18" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.25" fill="#a5daea" opacity=".23"/></pattern></defs>
<rect width="480" height="300" fill="url(#dots18)"/>
${wheel18('big18',161,16,'#ffcc42')}${wheel18('small18',305,8,'#49e0c3')}
<g font-size="21" font-weight="700" fill="white" text-anchor="middle"><text x="157" y="276">16 dientes</text><text x="313" y="276">8 dientes</text><text x="305" y="51" class="turns18" fill="#70fce0"></text></g>`;
const board=`<rect width="480" height="300" fill="#0f304b"/>
<path d="M102 107V239Q102 284 205 268T338 194 M120 117V229Q120 248 208 246T321 199" fill="none" stroke="#ffc53d" stroke-width="6"/>
<path d="M84 114V249Q84 303 231 280T360 195" stroke="#f0664c" stroke-width="6" fill="none"/>
<rect x="30" y="20" width="420" height="136" rx="8" fill="#06776b"/>
<rect x="49" y="32" width="382" height="110" rx="5" fill="#071326"/>
<rect x="60" y="43" width="360" height="88" rx="3" fill="#bcf58a"/>
<g text-anchor="middle" font-family="monospace" font-size="29" font-weight="bold" fill="#123d32">
<text class="read16" x="240" y="80">45 cm</text><text class="joke16" x="240" y="115">¿Hay alguien?</text></g>
<rect x="267" y="174" width="176" height="105" rx="9" fill="#008da4"/>
<rect x="252" y="189" width="49" height="39" fill="#c7dce5"/>
<rect x="263" y="240" width="41" height="26" fill="#13243a"/>
<rect x="329" y="226" width="89" height="20" fill="#13243a"/>
${repeat(17,i=>`<path d="M${313+i*7} 190v-9m0 89v-9" stroke="#19253a" stroke-width="6"/>`)}
<circle cx="320" cy="212" r="5" fill="#ffdf53"/>
<text x="342" y="216" font-size="18" font-weight="700" fill="white">UNO</text>
<rect x="21" y="176" width="134" height="74" rx="5" fill="#2360a7"/>
${[57,119].map(x=>`<circle cx="${x}" cy="213" r="25" fill="#152538" stroke="#d7e2e8" stroke-width="7"/><circle cx="${x}" cy="213" r="13" fill="#33465b"/>`).join('')}`;
const level=`<rect width="480" height="300" fill="#335ba1"/>
<circle cx="360" cy="82" r="45" fill="#ffdf7b"/>
<path fill="#709bc5" d="M0 155 85 60 196 175 269 95 375 180 480 78V300H0"/>
<path fill="#194b67" d="M0 167 88 126 222 201 358 134 480 189V300H0"/>
${[0,40,80,120,320,360,400,440].map(x=>`<g transform="translate(${x} 200)"><rect width="40" height="100" fill="#6d4547" stroke="#463342"/><path fill="#a06b49" d="M0 12h40v19H25v11H5v-8H0Z"/><path fill="#6add74" d="M0 0h40v15H28v8H18v-8H0Z"/><path d="M0 0h40" stroke="#c6fa79" stroke-width="6"/></g>`).join('')}
<path d="M437 198v-88" stroke="white" stroke-width="5"/><path fill="#ffb332" d="M437 110h-49l13 16-13 16h49Z"/>
<g class="hero16" transform="translate(128 152)"><path fill="#ffcd3c" d="M4 0h24v4h5v7H0V4h4Z"/><path fill="#fff" d="M4 11h26v14H4Z"/><path fill="#102540" d="M20 14h5v7h-5ZM4 39h10v9H4zm16 0h10v9H20Z"/><path fill="#ff6239" d="M0 25h34v10h-5v5H5v-5H0Z"/></g>`;
export function escena(id){
 const [label,body]={peque:['Robot abajo a la izquierda. Bandera arriba a la derecha. Recoge la estrella en la tercera fila, tercera columna.',grid],mini:['Dos engranajes de 16 y 8 dientes',gears],creative:['Sensor y pantalla de mensajes conectados a Arduino',board],professional:['Personaje frente a un hueco de cuatro bloques',level]}[id];
 return `<svg class="lab16" viewBox="0 0 480 300" role="img" aria-label="${label}">${body}</svg>`;
}
