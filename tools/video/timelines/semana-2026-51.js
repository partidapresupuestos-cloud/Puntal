// Semana 51: las llamadas de antes de Navidad (Dictar y Croquis en calentador, fuga y cocina) + documento en catalán. Zona segura de TikTok: textos fuera de los 150 px de arriba, 400 px de abajo y 150 px de la derecha.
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
const FR1='un calentador de gas estanco en la galería, dos llaves de corte en la galería, tres metros de multicapa de dieciséis en la galería, tres metros de aislamiento en la galería';
const FR3='una toma de veinticinco amperios en la cocina, ocho metros de línea de seis en la cocina, cuatro enchufes en la cocina';
const FR4='seis puntos de luz en el salón, ocho enchufes en el salón, quince metros de tubo en el pasillo';

// Comprueba el dictado sin grabar: deja el texto de los resultados en window.OUT
async function probe(frases){await setup();await full();await nuevo('Cliente de ejemplo','Prueba');const out=[];
 await dictar(frases[0]);out.push([...D().querySelectorAll("#dres select")].map(s=>{const r=s.closest("div,tr,li");return (s.selectedOptions[0]||{}).text+" | "+[...r.querySelectorAll("input")].map(i=>i.value).join(",");}));
 window.OUT=out;}
window.T={
'p':async()=>{await probe([new URLSearchParams(location.search).get('f')]);},
// 1 · Dictar partidas (fontanería): el calentador que no enciende
'1':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Cambio de calentador');
 card(EB('FONTANEROS')+`<h1>El calentador no enciende. <em>Dilo en voz alta…</em></h1><p>“Un calentador estanco, dos llaves de corte, tres metros de multicapa y su aislamiento”</p>`);
 await wait(3400);uncard();await cap('Lo dices <em>delante del aparato</em>');
 await dictar(FR1);
 await cap('Partida, cantidad <em>y zona</em>');await wait(2400);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(3800);},
// 2 · Croquis: dónde estaba la fuga
'2':async()=>{await setup();await nuevo('Cliente de ejemplo','Fuga en el baño');
 card(EB('CROQUIS · FONTANEROS')+`<h1>La fuga, ¿dónde estaba? <em>Dibújalo</em></h1><p>Para el presupuesto, el seguro y la próxima vez.</p>`);
 await wait(2600);uncard();A('ACTS.croquis()');await wait(900);await see('#dc');
 await cap('El baño, <em>con el dedo</em>');
 await stroke([[220,170],[980,170],[980,680],[220,680],[220,170]]);
 await cap('Por dónde va <em>la tubería</em>');
 await stroke([[240,620],[700,620],[700,260]]);
 await cap('Y <em>dónde estaba</em>');
 await quick([[660,400],[740,480]]);await quick([[740,400],[660,480]]);
 await texto('Fuga',[760,440]);await texto('1,20 m',[440,600]);await texto('Bajo el plato',[300,300]);
 await wait(400);await cap('Queda en el <em>presupuesto</em>');await tap('#dok');await wait(600);await see('.fotos .foto','center');await wait(1500);
 card(END);await wait(3800);},
// 3 · Dictar partidas (electricidad): la placa de la cocina, antes de las cenas
'3':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Cocina');
 card(EB('ELECTRICISTAS')+`<h1>La placa salta antes de las cenas. <em>Dilo en voz alta…</em></h1><p>“Una toma de 25 amperios, ocho metros de línea de seis y cuatro enchufes”</p>`);
 await wait(3400);uncard();await cap('Lo dices <em>en la cocina</em>');
 await dictar(FR3);
 await cap('Tres partidas <em>de tu banco</em>');await wait(2400);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(3800);},
// 4 · Documento en catalán (tema secundario)
'4':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Instal·lació elèctrica');
 card(EB('CATALUNYA')+`<h1>¿El cliente lo quiere <em>en catalán?</em></h1><p>El mismo presupuesto, en un toque.</p>`);
 A('openDictado(0)');await wait(500);A(`const t=document.querySelector('#dpt');t.value=${JSON.stringify(FR4)};t.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#dgo').click();`);
 await wait(1200);A("document.querySelector('#dok').click()");await wait(1300);A('const st=document.createElement("style");st.textContent=".panel.fact{display:none!important}";document.head.appendChild(st);');uncard();await tap('nav [data-view="documento"]');await wait(700);
 await cap('El documento, <em>en castellano</em>');await see('.d-emp','start');await wait(1800);
 await cap('Idioma: <em>Català</em>');await see('#doclang','center');
 A('const s=document.querySelector("#doclang");s.value="ca";s.dispatchEvent(new Event("change",{bubbles:true}));');await wait(800);
 await see('.d-emp','start');await cap('<em>Client</em>, codi i amidament');await wait(2400);
 card(`<h2>Las descripciones, <em>como las tengas</em></h2><p>Cabeceras, totales y condiciones, en catalán.</p>`);await wait(2600);
 card(END);await wait(3800);}
};
