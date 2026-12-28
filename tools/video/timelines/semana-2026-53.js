// Semana 53: arranque de 2027 (Dictar y Croquis: la bomba de calor que no calienta, la reforma eléctrica del piso antiguo) + presupuestos sin respuesta de antes de fiestas.
(()=>{const s=document.createElement('style');s.textContent=`#cap{top:170px;height:290px;right:150px}#cap div{font-size:84px}.card{padding:170px 150px 420px 90px}.card h1{font-size:112px}.card h2{font-size:92px}.card p{font-size:48px}.num{font-size:190px}`;document.head.appendChild(s);})();
// Carga solo los paquetes completos (sin el banco básico) para que el dictado saque los códigos EL-/FO-/CL-.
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
function sq(cx,cy,r){return [[cx-r,cy-r],[cx+r,cy-r],[cx+r,cy+r],[cx-r,cy+r],[cx-r,cy-r]];}
const EB=t=>`<p style="font-family:Mono;color:#F2C200;font-size:40px;letter-spacing:.12em">${t}</p>`;
const FR1='una prueba de estanqueidad con nitrógeno en el salón, dos kilos de carga de refrigerante en el salón, un mantenimiento preventivo de split en el salón, una hora de oficial frigorista en el salón';
const FR4='un cuadro de nueve circuitos, una toma de tierra con pica, el desmontaje de la instalación existente, un boletín y legalización';
async function probe(frases){await setup();await full();await nuevo('Cliente de ejemplo','Prueba');const out=[];
 await dictar(frases[0]);out.push([...D().querySelectorAll("#dres select")].map(s=>{const r=s.closest("div,tr,li");return (s.selectedOptions[0]||{}).text+" | "+[...r.querySelectorAll("input")].map(i=>i.value).join(",");}));
 window.OUT=out;}
window.T={
'p':async()=>{await probe([new URLSearchParams(location.search).get('f')]);},
// Capturas para los carruseles (sin tarjetas): k1 dictado bomba de calor, k2 pendientes, k3 dictado reforma
'k1':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Avería bomba de calor');await dictar(FR1);await wait(500);},
'k2':async()=>{await setup();A('const b=S.presupuestos[0];b.estado="enviado";b.fecha=addDays(today(),-14);b.enviadoEl=addDays(today(),-12);S.vista="inicio";save();render();');await wait(500);await see('.pend','center');await wait(300);},
'k3':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Reforma eléctrica');await dictar(FR4);await wait(500);},

// 1 · Dictar partidas (climatización): la bomba de calor que no calienta en enero
'1':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Avería bomba de calor');
 card(EB('FRIGORISTAS · ENERO')+`<h1>“El aire no calienta”. <em>Dilo en voz alta…</em></h1><p>“Prueba de estanqueidad, dos kilos de gas, mantenimiento y una hora”</p>`);
 await wait(3000);uncard();await cap('Lo dices <em>delante del split</em>');
 await dictar(FR1);
 await cap('Cuatro partidas, <em>con los 2 kg</em>');await wait(2600);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(`<h2>Y el PDF, <em>antes de irte</em></h2><p>El cliente sabe lo que paga antes de que cargues el gas.</p>`);await wait(2300);
 card(END);await wait(3800);},
// 2 · Croquis (electricidad): piso antiguo, dónde van los enchufes y el cuadro
'2':async()=>{await setup();await nuevo('Cliente de ejemplo','Reforma eléctrica');
 card(EB('CROQUIS · ELECTRICISTAS')+`<h1>Piso de los 70: <em>¿dónde va cada enchufe?</em></h1><p>Dibújalo en la visita. Las cuentas, en el dibujo.</p>`);
 await wait(2500);uncard();A('ACTS.croquis()');await wait(900);await see('#dc');
 await cap('La planta, <em>con el dedo</em>');
 await stroke([[160,160],[1020,160],[1020,700],[160,700],[160,160]]);
 await stroke([[560,160],[560,700]]);await stroke([[560,430],[1020,430]]);await stroke([[160,470],[560,470]]);
 await cap('El cuadro, <em>en la entrada</em>');
 await stroke([[180,600],[260,600],[260,680],[180,680],[180,600]]);
 await cap('Un punto <em>por enchufe</em>');
 for(const [x,y] of [[200,200],[520,200],[200,430],[520,430],[600,200],[980,200],[600,400],[980,400],[600,470],[980,470],[980,660],[520,660]])await quick(sq(x,y,14));
 await texto('Cuadro',[280,640]);await texto('12 enchufes',[300,320]);await texto('Salón',[760,300]);
 await wait(400);await cap('Queda en el <em>presupuesto</em>');await tap('#dok');await wait(600);await see('.fotos .foto','center');await wait(1200);
 card(END);await wait(3800);},
// 3 · Presupuestos sin respuesta de antes de fiestas (tema secundario)
'3':async()=>{await setup();
 A('const b=S.presupuestos[0];b.estado="enviado";b.fecha=addDays(today(),-14);b.enviadoEl=addDays(today(),-12);S.vista="inicio";save();render();window.scrollTo(0,0);');await wait(700);
 card(EB('ENERO')+`<h1>¿Y los presupuestos que mandaste <em>antes de fiestas?</em></h1>`);
 await wait(3000);uncard();
 await cap('Al abrir, <em>Pendientes</em>');await see('.pend','center');await wait(2200);
 await cap('Enviados hace <em>7 días o más</em>');await wait(1800);
 await tap('[data-act="seguir"]');await wait(700);await see('.seg','center');
 await cap('El mensaje, <em>ya escrito</em>');await wait(2600);
 await cap('Copiar <em>o WhatsApp</em>');await see('.seg .cap-f','center');await wait(2000);
 card(`<h2>Un mensaje a tiempo <em>cierra muchos trabajos</em></h2><p>Aceptado o rechazado, en un toque.</p>`);await wait(2600);
 card(END);await wait(3800);},
// 4 · Dictar partidas (electricidad): la reforma del piso antiguo, sin olvidar el boletín
'4':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Reforma eléctrica');
 card(EB('ELECTRICISTAS · 2027')+`<h1>Piso antiguo, instalación nueva. <em>Dilo en voz alta…</em></h1><p>“Cuadro, toma de tierra, desmontaje y boletín”</p>`);
 await wait(3400);uncard();await cap('Lo dices <em>en la visita</em>');
 await dictar(FR4);
 await cap('Y el <em>boletín</em>, que no se olvida');await wait(2400);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(3800);}
};

