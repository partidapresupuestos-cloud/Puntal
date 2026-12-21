# Publicador gratuito de Instagram

GitHub Actions publica solo en Instagram lo que haya en `calendario/*.json`, con la API oficial de Instagram. Es gratis y no tiene el límite de 20 publicaciones al mes de Metricool. No pone música (la API no lo permite): los reels con música van por Metricool.

## Puesta en marcha (una vez, unos 15 minutos)
1. Entra en https://developers.facebook.com con tu cuenta de Facebook → **Mis apps → Crear app**. Caso de uso: **"Gestionar mensajes y contenido en Instagram"**. Nombre: "Puntal publicador".
2. Dentro de la app: **Instagram → Configuración de la API con el inicio de sesión de Instagram**.
3. En el paso 1, **Generar identificadores de acceso → Añadir cuenta**, entra con @puntalapp y acepta los permisos. Si te pide que la cuenta sea "evaluador de Instagram": **Roles de la app → Roles → Añadir personas → Evaluador de Instagram → puntalapp**, y acepta la invitación en la app de Instagram (Configuración → Apps y sitios web → Invitaciones de evaluador).
4. Pulsa **Generar identificador** junto a @puntalapp y copia el token. No lo pegues en ningún chat ni correo.
5. En GitHub: https://github.com/partidapresupuestos-cloud/Puntal/settings/secrets/actions → **New repository secret**. Nombre: `IG_TOKEN`. Valor: el token. Guardar.
6. Prueba: https://github.com/partidapresupuestos-cloud/Puntal/actions/workflows/publicar-instagram.yml → **Run workflow** → modo `prueba`. Si sale en verde y `estado.json` dice `"token": "ok (@puntalapp)"`, ya está.

## Cada semana
El departamento de marketing añade `calendario/semana-AAAA-SS.json` con las publicaciones de Instagram que no van por Metricool. El robot se ejecuta hacia las 12:30 y las 19:30 (hora de Madrid) y publica lo que ya toca (puede tardar hasta media hora). Lo que lleve más de 12 horas de retraso no se publica.

## El token
Dura 60 días. Los lunes el robot intenta alargarlo; `estado.json` dice hasta cuándo vale (`token_caduca`) y si hay que generar otro (`token_aviso`). Para cambiarlo: repite los pasos 4 y 5.

## Formato del calendario
```json
{"publicaciones": [
  {"id": "s52-reel3", "fecha": "2026-12-25T12:30:00+01:00", "tipo": "reel", "media": ["media/s52/video3.mp4"], "portada_ms": 2000, "texto": "…"},
  {"id": "s52-carrusel2", "fecha": "2026-12-27T19:30:00+01:00", "tipo": "carrusel", "media": ["media/s52/2-…-01.jpg", "…"], "texto": "…"}
]}
```
Tipos: `reel`, `carrusel` (2 a 10 imágenes JPG) e `imagen`. Cada `id` se publica una sola vez.
