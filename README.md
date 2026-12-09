# Landings en código

Cada carpeta es una landing o tienda hecha en código puro (HTML + CSS + JS).

```
gclothex-tienda/   (v1)
  _markup.html   ← estructura (secciones, textos)
  _estilos.css   ← diseño
  _app.js        ← lógica: catálogo, ficha, pedido, envío al POS
  build.py       ← arma tienda.js y tienda.css (python3 build.py)
  tienda.js      ← archivo final que carga Webcake
  tienda.css
  img/           ← fotos optimizadas (.webp)
  index.html     ← vista previa local
```

## Cómo se publica
1. La página vive en Webcake (para tener píxel, dominio y ecosistema Pancake).
2. Webcake carga el código desde este repositorio por CDN:
   `https://cdn.jsdelivr.net/gh/juanesg16-web/landings@<versión>/gclothex-tienda/tienda.js`
3. Los pedidos llegan a la función de Supabase `tienda-api`, que los crea en el POS (bodega CONFIRMACIONES).

Nunca pongas claves ni tokens en este repositorio: es público.

## gclothex-tienda-v3
Fusión de la tienda v2 (ficha, pedido, inventario, upsell) con el diseño estilo Nix (ProfitizeBuild):
hero que cambia de color con un círculo, "¿Cómoda o arreglada?", etiquetas sobre el conjunto,
números de la tela y lookbook en columnas. Se arma igual: `python3 build.py`.
