// Semana 50: luz y calor antes de las fiestas (Dictar y Croquis en iluminación LED y cambio de split) + calculadoras. Zona segura de TikTok: textos fuera de los 150 px de arriba, 400 px de abajo y 150 px de la derecha.
(()=>{const s=document.createElement('style');s.textContent=`#cap{top:170px;height:290px;right:150px}#cap div{font-size:84px}.card{padding:170px 150px 420px 90px}.card h1{font-size:112px}.card h2{font-size:92px}.card p{font-size:48px}.num{font-size:190px}`;document.head.appendChild(s);})();
// Carga solo los paquetes completos (sin el banco básico) para que el dictado saque los códigos EL-/CL-.
async function full(){A('S.banco=[];save();');const t=await (await fetch('/socios-ptl26/index.html')).text();const m=t.match(/const SOCIOS_BANCOS = (\[.*?\]);\n/);fr().contentWindow.__B=JSON.parse(m[1]);A('__B.forEach(t=>importBanco(t));save();');}
async function nuevo(cliente,cap0){A('ACTS.nuevo();cur().cliente=cur().cliente||{};');await wait(300);
 A(`const b=cur();b.caps[0].nombre=${JSON.stringify(cap0)};save();go("editor");`);await wait(400);
 const e=D().querySelector('#f-cliente-nombre');if(e){e.value=cliente;e.dispatchEvent(new Event('input',{bubbles:true}));}A('window.scrollTo(0,0)');await wait(300);}
async function dictar(frase){A('openDictado(0)');await wait(600);await type('#dpt',frase,14);await wait(300);
 await tap('#dgo');await wait(400);await see('#dres','start');}
function pe(t,p){const W=fr().contentWindow,c=D().querySelector('#dc'),r=c.getBoundingClientRect();
 c.dispatchEvent(new W.PointerEvent(t,{clientX:r.left+p[0]*r.width/c.width,clientY:r.top+p[1]*r.height/c.height,pointerId:1,bubbles:true,isPrimary:true,pointerType:'touch'}));}
async function stroke(pts){const j=()=>(Math.random()-.5)*5;pe('pointerdown',pts[0]);
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n=8;for(let k=1;k<=n;k++){pe('pointermove',[a[0]+(b[0]-a[0])*k/n+j(),a[1]+(b[1]-a[1])*k/n+j()]);await wait(16);}}pe('pointerup',pts[pts.length-1]);await wait(150);}
async function quick(pts){pe('pointerdown',pts[0]);for(let i=1;i<pts.length;i++){pe('pointermove',pts[i]);await wait(12);}pe('pointerup',pts[pts.length-1]);await wait(80);}
async function texto(t,p){await type('#dtx',t,30);await tap('#dtxt');await wait(200);pe('pointerdown',p);pe('pointerup',p);await wait(250);}
function circ(cx,cy,r){const p=[];for(let i=0;i<=14;i++){const a=i/14*2*Math.PI;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}return p;}
const EB=t=>`<p style="font-family:Mono;color:#F2C200;font-size:40px;letter-spacing:.12em">${t}</p>`;
window.T={
// 1 · Dictar partidas (electricidad): local a LED
'1':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Iluminación LED');
 card(EB('ELECTRICISTAS')+`<h1>Local a LED antes de Navidad. <em>Dilo en voz alta…</em></h1><p>“Doce downlights, cuatro estancas, dos detectores y diez metros de línea”</p>`);
 await wait(3200);uncard();await cap('…y Puntal <em>lo escribe</em>');
 await dictar('doce downlights en el local, cuatro luminarias estancas en el trastero, dos detectores de movimiento en el aseo, diez metros de línea de alumbrado en el local');
 await cap('Partida, cantidad <em>y zona</em>');await wait(2400);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(3800);},
// 2 · Croquis del techo: dónde van los downlights
'2':async()=>{await setup();await nuevo('Cliente de ejemplo','Iluminación salón');
 card(EB('CROQUIS · ELECTRICISTAS')+`<h1>¿Dónde van los downlights? <em>Dibújalo</em></h1><p>El techo, los puntos y las medidas. En la visita.</p>`);
 await wait(2500);uncard();A('ACTS.croquis()');await wait(900);await see('#dc');
 await cap('El techo, <em>con el dedo</em>');
 await stroke([[200,170],[1000,170],[1000,670],[200,670],[200,170]]);
 await cap('Los <em>puntos de luz</em>');
 for(const y of [300,540])for(const x of [340,600,860]){await quick(circ(x,y,26));}
 await cap('Y las <em>medidas</em>');
 await texto('4,80 m',[520,140]);await texto('3,20 m',[1010,420]);await texto('6 × 18 W',[470,430]);
 await wait(400);await cap('Queda en el <em>presupuesto</em>');await tap('#dok');await wait(600);await see('.fotos .foto','center');await wait(1500);
 card(END);await wait(3800);},
// 3 · Dictar partidas (climatización): cambiar el split viejo
'3':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Cambio de split');
 card(EB('FRIGORISTAS')+`<h1>El split viejo ya no calienta. <em>Dilo en voz alta…</em></h1><p>“Desmontaje del equipo, un split de 3,5, dos metros de línea y la prueba de estanqueidad”</p>`);
 await wait(3400);uncard();await cap('Lo dices <em>en la visita</em>');
 await dictar('desmontaje del equipo existente en el dormitorio, un split de tres coma cinco en el dormitorio, dos metros de línea frigorífica en el dormitorio, una prueba de estanqueidad en el dormitorio');
 await cap('Cuatro partidas <em>de tu banco</em>');await wait(2400);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(3800);},
// 4 · Calculadoras (tema secundario): sección de cable y potencia de climatización
'4':async()=>{await setup();
 card(EB('CALCULADORAS')+`<h1>25 metros al garaje: <em>¿4 o 6 mm²?</em></h1><p>Sin libreta y sin tablas, en la visita.</p>`);
 await wait(2800);uncard();A('go("calc");window.scrollTo(0,0)');await wait(600);
 await cap('Sección por <em>caída de tensión</em>');await see('#cc-c-p','start');
 await type('#cc-c-p','7360',120);await cap('Potencia <em>y metros</em>');await type('#cc-c-l','25',160);
 await see('#cc-c-l','start');await cap('Te da <em>la sección</em>');await wait(3000);
 await cap('Y el aire, <em>por m²</em>');await type('#cc-k-m2','25',160);await see('#res-clima','center');await wait(2600);
 card(`<h2>Orientativas, <em>para la visita</em></h2><p>Sección de cable, potencia de climatización y diámetro de tubería.</p>`);await wait(2600);
 card(END);await wait(3800);}
};
