# Publicador gratuito de Instagram

GitHub Actions publica solo en Instagram lo que haya en `calendario/*.json`, con la API oficial de Instagram. Es gratis y no tiene el límite de 20 publicaciones al mes de Metricool. No pone música (la API no lo permite): los reels con música van por Metricool.

## Puesta en marcha (una vez)
Desde finales de octubre de 2026 Meta ya no ofrece a las apps nuevas la "Configuración de la API con el inicio de sesión de Instagram". Se usa el **inicio de sesión unificado** (Unified login).
1. App "Puntal publicador" en https://developers.facebook.com (id 2391050171732071), caso de uso **"Gestionar mensajes y contenido en Instagram"**, vinculada a la cartera comercial Airdropgaming (Meta exige una cartera). Ya está creada.
2. Dentro de la app: **Casos de uso → Personalizar → API setup with Unified login → 2. Generate access tokens → Add account**, rol **Instagram Tester** para `puntalapp`. La invitación se acepta entrando en Instagram como @puntalapp: https://www.instagram.com/accounts/manage_access/ → invitaciones de evaluador.
3. En ese mismo apartado, genera el identificador de @puntalapp y cópialo. Necesita los permisos `instagram_basic` e `instagram_content_publish`. No lo pegues en ningún chat ni correo.
4. En GitHub: https://github.com/partidapresupuestos-cloud/Puntal/settings/secrets/actions → **New repository secret**. Nombre: `IG_TOKEN`. Valor: el identificador. Guardar.
5. Prueba: https://github.com/partidapresupuestos-cloud/Puntal/actions/workflows/publicar-instagram.yml → **Run workflow** → modo `prueba`. Si sale en verde y `estado.json` dice `"token": "ok (@puntalapp)"`, ya está.

## Cada semana
El departamento de marketing añade `calendario/semana-AAAA-SS.json` con las publicaciones de Instagram que no van por Metricool. El robot arranca varias veces al día; si hay algo para las próximas 4 horas, espera y lo publica a su hora. GitHub puede retrasar los arranques, así que alguna publicación puede salir más tarde. Lo que lleve más de 12 horas de retraso no se publica.

## El token
La duración la fija Meta al generarlo; mírala en ese momento. El robot no puede alargar los del inicio de sesión unificado. Si caduca o se anula, `estado.json` pasa a decir `"token": "error: …"`: repite los pasos 3 y 4. Los identificadores antiguos (inicio de sesión de Instagram, 60 días) siguen funcionando y esos sí se alargan los lunes (`token_caduca`, `token_aviso`).

## Formato del calendario
```json
{"publicaciones": [
  {"id": "s52-reel3", "fecha": "2026-12-25T12:30:00+01:00", "tipo": "reel", "media": ["media/s52/video3.mp4"], "portada_ms": 2000, "texto": "…"},
  {"id": "s52-carrusel2", "fecha": "2026-12-27T19:30:00+01:00", "tipo": "carrusel", "media": ["media/s52/2-…-01.jpg", "…"], "texto": "…"}
]}
```
Tipos: `reel`, `carrusel` (2 a 10 imágenes JPG) e `imagen`. Cada `id` se publica una sola vez.
