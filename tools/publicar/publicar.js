// Publica en Instagram lo que toca según tools/publicar/calendario/*.json, con la API oficial de Instagram (gratis).
// Lo ejecuta GitHub Actions (.github/workflows/publicar-instagram.yml). Necesita el secreto IG_TOKEN
// (identificador de "API de Instagram con inicio de sesión unificado", el sistema de Meta para apps nuevas desde
// finales de octubre de 2026). También acepta los antiguos de "inicio de sesión de Instagram". Sin token, no hace nada.
// Uso local: IG_TOKEN=... node tools/publicar/publicar.js [--prueba] [--renovar]
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '../..');
const DIR_CAL = path.join(__dirname, 'calendario');
const F_ESTADO = path.join(__dirname, 'estado.json');
let HOST = process.env.IG_HOST || 'https://graph.facebook.com';
const HOST_ANTIGUO = 'https://graph.instagram.com';
const CUENTA = (process.env.IG_CUENTA || 'puntalapp').toLowerCase(); // solo se publica en esta cuenta
const VER = process.env.IG_VERSION || 'v27.0';
const TOKEN = (process.env.IG_TOKEN || '').trim();
const PRUEBA = process.argv.includes('--prueba');
const RENOVAR = process.argv.includes('--renovar');
const VENTANA_H = 12; // lo que lleve más de 12 h de retraso no se publica (se marca como caducado)
const PAGES = 'https://partidapresupuestos-cloud.github.io/Puntal/';
const RAW = 'https://raw.githubusercontent.com/partidapresupuestos-cloud/Puntal/main/';

const leer = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const estado = leer(F_ESTADO, { publicado: {}, errores: {}, caducado: {} });
estado.publicado = estado.publicado || {}; estado.errores = estado.errores || {}; estado.caducado = estado.caducado || {};
const guardar = () => fs.writeFileSync(F_ESTADO, JSON.stringify(estado, null, 1) + '\n');
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(new Date().toISOString(), ...a);

async function api(metodo, ruta, params = {}) {
  const url = new URL(`${HOST}/${VER}/${ruta}`);
  const cuerpo = new URLSearchParams({ ...params, access_token: TOKEN });
  let r;
  if (metodo === 'GET') { cuerpo.forEach((v, k) => url.searchParams.set(k, v)); r = await fetch(url); }
  else r = await fetch(url, { method: 'POST', body: cuerpo });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error((j.error && (j.error.error_user_msg || j.error.message)) || `HTTP ${r.status}`);
  return j;
}

// URL pública del archivo: GitHub Pages (sirve los vídeos como video/mp4) y, si no responde, raw.githubusercontent.
async function urlPublica(rel) {
  for (const base of [PAGES, RAW]) {
    try { const r = await fetch(base + rel, { method: 'HEAD' }); const t = r.headers.get('content-type') || '';
      if (r.ok && (/^video\//.test(t) || /^image\//.test(t) || base === RAW)) return base + rel; } catch {}
  }
  throw new Error('No encuentro el archivo publicado: ' + rel);
}

// Devuelve { id, username } de la cuenta de Instagram a la que da acceso el token.
async function cuenta() {
  let error;
  try {
    const { data = [] } = await api('GET', 'me/assigned_instagram_accounts', { fields: 'id,username' });
    const c = data.find((x) => (x.username || '').toLowerCase() === CUENTA);
    if (c) return c;
    error = new Error(`el identificador no da acceso a @${CUENTA}`);
  } catch (e) { error = e; }
  if (process.env.IG_HOST) throw error;
  // Identificador antiguo (inicio de sesión de Instagram): otra dirección y otra consulta.
  const nuevo = HOST; HOST = HOST_ANTIGUO;
  try {
    const me = await api('GET', 'me', { fields: 'user_id,username' });
    if ((me.username || '').toLowerCase() === CUENTA) return { id: me.user_id || me.id, username: me.username };
  } catch {}
  HOST = nuevo; throw error;
}

async function esperar(contenedor, maxMin) {
  for (let i = 0; i < maxMin * 6; i++) {
    const s = await api('GET', contenedor, { fields: 'status_code,status' });
    if (s.status_code === 'FINISHED') return;
    if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error('Instagram no aceptó el archivo: ' + (s.status || s.status_code));
    await dormir(10000);
  }
  throw new Error('Instagram tarda demasiado en procesar el archivo');
}

async function publicar(ig, p) {
  let creacion;
  if (p.tipo === 'reel') {
    const params = { media_type: 'REELS', video_url: await urlPublica(p.media[0]), caption: p.texto, share_to_feed: 'true' };
    if (p.portada_ms != null) params.thumb_offset = String(p.portada_ms);
    creacion = (await api('POST', `${ig}/media`, params)).id;
    await esperar(creacion, 8);
  } else if (p.tipo === 'carrusel') {
    if (p.media.length < 2 || p.media.length > 10) throw new Error('Un carrusel lleva de 2 a 10 imágenes');
    const hijos = [];
    for (const m of p.media) { const h = (await api('POST', `${ig}/media`, { image_url: await urlPublica(m), is_carousel_item: 'true' })).id; hijos.push(h); }
    for (const h of hijos) await esperar(h, 3);
    creacion = (await api('POST', `${ig}/media`, { media_type: 'CAROUSEL', children: hijos.join(','), caption: p.texto })).id;
    await esperar(creacion, 3);
  } else if (p.tipo === 'imagen') {
    creacion = (await api('POST', `${ig}/media`, { image_url: await urlPublica(p.media[0]), caption: p.texto })).id;
    await esperar(creacion, 3);
  } else throw new Error('Tipo desconocido: ' + p.tipo);
  const pub = await api('POST', `${ig}/media_publish`, { creation_id: creacion });
  let enlace = ''; try { enlace = (await api('GET', pub.id, { fields: 'permalink' })).permalink || ''; } catch {}
  return { media_id: pub.id, enlace };
}

(async () => {
  if (!TOKEN) { estado.token = 'falta: añade el secreto IG_TOKEN en GitHub'; log(estado.token); guardar(); return; }
  let ig;
  try { const c = await cuenta(); ig = c.id; estado.token = `ok (@${c.username})`; }
  catch (e) { estado.token = 'error: ' + e.message; log('Token no válido:', e.message); guardar(); process.exitCode = 1; return; }

  if (RENOVAR && HOST !== HOST_ANTIGUO) log('Los identificadores del inicio de sesión unificado no se renuevan aquí');
  else if (RENOVAR) { // alarga el token 60 días más (el token tiene que tener al menos 24 h)
    try { const r = await (await fetch(`${HOST}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(TOKEN)}`)).json();
      if (r.error) throw new Error(r.error.message);
      const caduca = new Date(Date.now() + (r.expires_in || 0) * 1000).toISOString().slice(0, 10);
      estado.token_caduca = caduca;
      estado.token_aviso = r.access_token && r.access_token !== TOKEN ? 'Meta ha dado un token nuevo: genera uno en Meta y actualiza el secreto IG_TOKEN' : '';
      log('Token renovado hasta', caduca);
    } catch (e) { estado.token_aviso = 'No se pudo renovar el token: ' + e.message; log(estado.token_aviso); }
  }

  const ahora = Date.now(), lista = [];
  for (const f of fs.existsSync(DIR_CAL) ? fs.readdirSync(DIR_CAL).filter((x) => x.endsWith('.json')).sort() : [])
    for (const p of leer(path.join(DIR_CAL, f), { publicaciones: [] }).publicaciones || []) lista.push(p);
  for (const p of lista) {
    if (estado.publicado[p.id] || estado.caducado[p.id]) continue;
    const t = Date.parse(p.fecha); if (isNaN(t) || t > ahora) continue;
    if (ahora - t > VENTANA_H * 3600e3) { estado.caducado[p.id] = p.fecha; log('Caducado, no se publica:', p.id); continue; }
    if (PRUEBA) { log('[prueba] tocaría publicar', p.id, p.tipo); continue; }
    if ((estado.errores[p.id] || {}).intentos >= 3) continue;
    try { const r = await publicar(ig, p); estado.publicado[p.id] = { fecha: new Date().toISOString(), ...r }; delete estado.errores[p.id]; log('Publicado', p.id, r.enlace); }
    catch (e) { const n = ((estado.errores[p.id] || {}).intentos || 0) + 1; estado.errores[p.id] = { intentos: n, error: e.message, fecha: new Date().toISOString() }; log('Error en', p.id, e.message); process.exitCode = 1; }
    guardar();
  }
  guardar();
})();
