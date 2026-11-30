// Semana 49: invierno, termos y cuadros (Dictar y Croquis en fontanería y electricidad) + firma del cliente. Zona segura de TikTok: textos fuera de los 150 px de arriba, 400 px de abajo y 150 px de la derecha.
(()=>{const s=document.createElement('style');s.textContent=`#cap{top:170px;height:290px;right:150px}#cap div{font-size:84px}.card{padding:170px 150px 420px 90px}.card h1{font-size:112px}.card h2{font-size:92px}.card p{font-size:48px}.num{font-size:190px}`;document.head.appendChild(s);})();
async function full(){const t=await (await fetch('/socios-ptl26/index.html')).text();const m=t.match(/const SOCIOS_BANCOS = (\[.*?\]);\n/);fr().contentWindow.__B=JSON.parse(m[1]);A('__B.forEach(t=>importBanco(t));save();');}
async function nuevo(cliente,cap0){A('ACTS.nuevo();cur().cliente=cur().cliente||{};');await wait(300);
 A(`const b=cur();b.caps[0].nombre=${JSON.stringify(cap0)};save();go("editor");`);await wait(400);
 const e=D().querySelector('#f-cliente-nombre');if(e){e.value=cliente;e.dispatchEvent(new Event('input',{bubbles:true}));}A('window.scrollTo(0,0)');await wait(300);}
async function dictar(frase){A('openDictado(0)');await wait(600);await type('#dpt',frase,30);await wait(300);
 await tap('#dgo');await wait(400);await see('#dres','start');}
function pe(t,p){const W=fr().contentWindow,c=D().querySelector('#dc'),r=c.getBoundingClientRect();
 c.dispatchEvent(new W.PointerEvent(t,{clientX:r.left+p[0]*r.width/c.width,clientY:r.top+p[1]*r.height/c.height,pointerId:1,bubbles:true,isPrimary:true,pointerType:'touch'}));}
async function stroke(pts){const j=()=>(Math.random()-.5)*5;pe('pointerdown',pts[0]);
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n=8;for(let k=1;k<=n;k++){pe('pointermove',[a[0]+(b[0]-a[0])*k/n+j(),a[1]+(b[1]-a[1])*k/n+j()]);await wait(16);}}pe('pointerup',pts[pts.length-1]);await wait(150);}
async function texto(t,p){await type('#dtx',t,40);await tap('#dtxt');await wait(200);pe('pointerdown',p);pe('pointerup',p);await wait(250);}
function sp(t,p){const W=fr().contentWindow,c=D().querySelector('#sigc'),r=c.getBoundingClientRect();
 c.dispatchEvent(new W.PointerEvent(t,{clientX:r.left+p[0]*r.width,clientY:r.top+p[1]*r.height,pointerId:2,bubbles:true,isPrimary:true,pointerType:'touch'}));}
async function firma(pts){sp('pointerdown',pts[0]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];for(let k=1;k<=6;k++){sp('pointermove',[a[0]+(b[0]-a[0])*k/6,a[1]+(b[1]-a[1])*k/6]);await wait(14);}}sp('pointerup',pts[pts.length-1]);}
const EB=t=>`<p style="font-family:Mono;color:#F2C200;font-size:40px;letter-spacing:.12em">${t}</p>`;
window.T={
// 1 · Dictar partidas (fontanería): cambio de termo
'1':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Cambio de termo');
 card(EB('FONTANEROS')+`<h1>Termo roto. <em>Dilo en voz alta…</em></h1><p>“Un termo eléctrico, dos llaves de corte, tres metros de multicapa de 16 y el desmontaje del viejo”</p>`);
 await wait(3500);uncard();await cap('…y Puntal <em>lo escribe</em>');
 await dictar('un termo eléctrico en la galería, dos llaves de corte en la galería, tres metros de multicapa de dieciséis en la galería, desmontaje del aparato en la galería');
 await cap('Partida, cantidad <em>y zona</em>');await wait(2200);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(4200);},
// 2 · Croquis del cuadro antes de cambiarlo
'2':async()=>{await setup();await nuevo('Cliente de ejemplo','Cambio de cuadro');
 card(EB('CROQUIS · ELECTRICISTAS')+`<h1>Antes de quitar el cuadro, <em>dibújalo</em></h1><p>Qué hay, qué falta y qué vas a poner.</p>`);
 await wait(2700);uncard();A('ACTS.croquis()');await wait(900);await see('#dc');
 await cap('El cuadro, <em>con el dedo</em>');
 await stroke([[220,170],[980,170],[980,690],[220,690],[220,170]]);await stroke([[220,430],[980,430]]);
 await cap('Los <em>módulos</em> que hay');
 for(const x of [340,480,620,760]){await stroke([[x,200],[x,400]]);}
 for(const x of [340,480]){await stroke([[x,460],[x,660]]);}
 await cap('Y lo que <em>apuntas</em>');
 await texto('IGA + ID 40 A',[250,150]);await texto('5 circuitos',[560,470]);await texto('Sin tierra: medir',[560,590]);
 await wait(400);await cap('Queda en el <em>presupuesto</em>');await tap('#dok');await wait(600);await see('.fotos .foto','center');await wait(1800);
 card(END);await wait(4200);},
// 3 · Dictar partidas (electricidad): cuadro nuevo
'3':async()=>{await setup();await full();await nuevo('Cliente de ejemplo','Cuadro eléctrico');
 card(EB('ELECTRICISTAS')+`<h1>El cuadro nuevo, <em>dictado</em></h1><p>“Un cuadro de nueve circuitos, dos diferenciales, un protector de sobretensiones, una toma de tierra y el certificado”</p>`);
 await wait(3800);uncard();await cap('Lo dices <em>en la visita</em>');
 await dictar('un cuadro de nueve circuitos, dos diferenciales, un protector de sobretensiones, una toma de tierra, un certificado de instalación');
 await cap('Cinco partidas <em>de tu banco</em>');await wait(2200);
 await cap('Revisas <em>y añades</em>');await tap('#dok');await wait(500);await see('.part');await wait(2200);
 card(END);await wait(4200);},
// 4 · Firma del cliente con el dedo (tema secundario)
'4':async()=>{await setup();A('S.activo=S.presupuestos[0].id;save();go("editor");');await wait(400);
 card(EB('CERRAR EL TRABAJO')+`<h1>Que te lo firme <em>antes de irte</em></h1><p>Sin imprimir y sin esperar al correo.</p>`);
 await wait(2800);uncard();await tap('nav [data-view="documento"]');await wait(700);
 await cap('El presupuesto, <em>en tu móvil</em>');await see('.d-cap','start');await wait(1800);
 await cap('Firma <em>con el dedo</em>');await tap('[data-act="firmar"][data-w="cliente"]');await wait(600);await see('#sigc');
 await firma([[.12,.62],[.2,.3],[.27,.7],[.34,.35],[.4,.66],[.48,.4],[.55,.6],[.63,.45],[.72,.55],[.86,.42]]);await wait(500);
 await tap('#sigok');await wait(700);await cap('Aceptado, <em>con fecha</em>');
 await see('.d-firmas','center');await wait(2800);
 card(`<h2>Y el PDF, <em>por WhatsApp</em></h2><p>Con su firma y la tuya, al momento.</p>`);await wait(2600);
 card(END);await wait(4200);}
};
