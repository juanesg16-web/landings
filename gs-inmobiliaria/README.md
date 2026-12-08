# GS Inmobiliaria

Sitio de proyectos inmobiliarios en código puro (HTML + CSS + JS, sin librerías).

```
gs-inmobiliaria/
  index.html      ← estructura, cabecera, contacto
  css/styles.css  ← diseño editorial
  js/data.js      ← propiedades: precios, pisos, fotos, zonas del plano, WhatsApp
  js/app.js       ← portada, página de proyecto, recorrido cinematográfico, 360°, galería, simulador
  img/            ← fotos .webp (versión grande y versión -m para celular)
```

## Editar contenido
Todo lo que cambia por proyecto está en `js/data.js` (precio, estrato, piso que se ilumina, link de Matterport, fotos).
Cambia también `whatsapp` por el número real.

## Publicar en Cloudflare Pages
1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → `juanesg16-web/landings`.
2. Production branch: `main`. Build command: vacío. Build output directory: `gs-inmobiliaria`.
3. Guardar. Cada cambio en `main` se publica solo.

El recorrido 360° (Matterport) se ve incrustado cuando la página está publicada en su propio dominio.
