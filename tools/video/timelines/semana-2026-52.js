// Semana 52: lo que te piden entre fiestas (Dictar y Croquis: el baño del familiar, la terraza para Nochevieja, el aire por conductos) + precios de 2027 en un toque. Zona segura de TikTok: textos fuera de los 150 px de arriba, 400 px de abajo y 150 px de la derecha.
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
const FR1='un plato de ducha en el baño, un punto de agua para ducha en el baño, un lavabo con grifería en el baño, colocación de un inodoro en el baño';
const FR3='cuatro luminarias estancas en la terraza, un detector de movimiento en la terraza, doce metros de tubo en superficie en la terraza, doce metros de línea de alumbrado en la terraza';

// Comprueba el dictado sin grabar: deja el texto de los resultados en window.OUT
async function probe(frases){await setup();await full();await nuevo('Cliente de ejemplo','Prueba');const out=[];
 await dictar(frases[0]);out.push([...D().querySelectorAll("#dres select")].map(s=>{const r=s.closest("div,tr,li");return (s.selectedOptions[0]||{}).text+" | "+[...r.querySelectorAll("input")].map(i=>i.value).join(",");}));
 window.OUT=out;}
window.T={
'p':async()=>{await probe([new URLSearchParams(location.search).get('f')]);},
// 1 · Dictar partidas (fontanería): el baño que te piden en la comida de Navidad
'1':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Reforma de baño');
 card(EB('COMIDA DE NAVIDAD')+`<h1>“¿Y cuánto me cobrarías por el baño?” <em>Dilo en voz alta…</em></h1><p>“Plato de ducha, su punto de agua, lavabo e inodoro”</p>`);
 await wait(3600);uncard();await cap('Lo dices <em>allí mismo</em>');
 await dictar(FR1);
 await cap('Cuatro partidas, <em>en el baño</em>');await wait(2400);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(`<h2>Y en enero, <em>el PDF por WhatsApp</em></h2><p>Sin apuntes en una servilleta.</p>`);await wait(2400);
 card(END);await wait(3800);},
// 2 · Croquis (climatización): aire por conductos, dónde van las rejillas
'2':async()=>{await setup();await nuevo('Cliente de ejemplo','Aire por conductos');
 card(EB('CROQUIS · FRIGORISTAS')+`<h1>Aire por conductos: <em>¿dónde van las rejillas?</em></h1><p>Dibújalo en la visita, no de memoria.</p>`);
 await wait(2800);uncard();A('ACTS.croquis()');await wait(900);await see('#dc');
 await cap('La planta, <em>con el dedo</em>');
 await stroke([[160,160],[1020,160],[1020,700],[160,700],[160,160]]);
 await stroke([[160,420],[1020,420]]);await stroke([[600,160],[600,420]]);
 await cap('La máquina y <em>el conducto</em>');
 await stroke([[220,450],[380,450],[380,540],[220,540],[220,450]]);
 await stroke([[380,495],[900,495]]);await stroke([[480,495],[480,300]]);await stroke([[800,495],[800,300]]);
 await cap('Una marca <em>por rejilla</em>');
 for(const [x,y] of [[480,280],[800,280],[640,580],[900,580]])await quick(sq(x,y,22));
 await texto('Máquina',[230,610]);await texto('14 m conducto',[560,470]);await texto('4 rejillas',[650,680]);
 await wait(400);await cap('Queda en el <em>presupuesto</em>');await tap('#dok');await wait(600);await see('.fotos .foto','center');await wait(1500);
 card(END);await wait(3800);},
// 3 · Dictar partidas (electricidad): la terraza, con luz para Nochevieja
'3':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Terraza');
 card(EB('ELECTRICISTAS')+`<h1>La terraza, con luz para Nochevieja. <em>Dilo en voz alta…</em></h1><p>“Cuatro estancas, un detector, doce metros de tubo y doce de línea”</p>`);
 await wait(3400);uncard();await cap('Lo dices <em>en la terraza</em>');
 await dictar(FR3);
 await cap('Partida, cantidad <em>y zona</em>');await wait(2400);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(3800);},
// 4 · Precios de 2027: ajuste en % (tema secundario)
'4':async()=>{await setup();await full();A('go("banco")');await wait(700);
 card(EB('PRECIOS 2027')+`<h1>¿Subes precios en enero? <em>No los toques uno a uno</em></h1>`);
 await wait(3000);uncard();A('window.scrollTo(0,0)');
 await cap('Banco de precios → <em>Ajustar</em>');await see('#adj-pct','center');await wait(900);
 await type('#adj-pct','4',120);await wait(300);
 A('const s=document.querySelector("#adj-cat");s.value="Fontanería";s.dispatchEvent(new Event("change",{bubbles:true}));');await wait(600);
 await cap('Todo, o <em>solo una categoría</em>');await wait(1600);
 await tap('[data-act="ajustar"]');await wait(700);await cap('Confirmas <em>y listo</em>');await tap('[data-act="ajustar"]');await wait(1600);
 await cap('Y si te pasas, <em>deshacer</em>');await see('[data-act="deshacerAjuste"]','center');await wait(2000);
 card(`<h2>Las plantillas de trabajo <em>se actualizan solas</em></h2><p>Precios orientativos: pon siempre los tuyos.</p>`);await wait(2800);
 card(END);await wait(3800);}
};
