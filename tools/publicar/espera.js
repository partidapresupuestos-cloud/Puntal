// Dice cuántos segundos faltan para la próxima publicación del calendario, si toca en las próximas horas (0 si no).
// GitHub ejecuta las tareas programadas con horas de retraso: el flujo arranca antes, espera aquí y publica a su hora.
// Uso: node tools/publicar/espera.js [horas máximas, por defecto 4]
const fs = require('fs'), path = require('path');
const MAX = (Number(process.argv[2]) || 4) * 3600e3, MARGEN = 12 * 3600e3;
const leer = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const e = leer(path.join(__dirname, 'estado.json'), {}), dir = path.join(__dirname, 'calendario');
const ahora = process.env.AHORA ? Date.parse(process.env.AHORA) : Date.now();
const fechas = fs.readdirSync(dir).filter((f) => f.endsWith('.json'))
  .flatMap((f) => leer(path.join(dir, f), {}).publicaciones || [])
  .filter((p) => !(e.publicado || {})[p.id] && !(e.caducado || {})[p.id] && ((e.errores || {})[p.id] || {}).intentos !== 3)
  .map((p) => Date.parse(p.fecha)).filter((t) => t && t > ahora - MARGEN).sort((a, b) => a - b);
const t = fechas[0]; // si ya hay algo atrasado, no se espera
console.log(t && t > ahora && t - ahora <= MAX ? Math.ceil((t - ahora) / 1000) + 5 : 0);
