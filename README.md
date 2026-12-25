# 🎅 Santa en Vivo

Animación en vertical (9:16) para transmitir en Nochebuena: Santa vuela sobre imágenes satelitales y pasa por cada zona horaria justo cuando allí dan las 12:00 a.m. del 25 de diciembre.

Hecho por [@whynot.dereck](https://www.instagram.com/whynot.dereck/).

## Qué incluye

- Cámara de vuelo en tercera persona sobre el globo, con relieve y luces nocturnas.
- Trineo con renos animados en WebGL.
- Cuenta regresiva a la próxima medianoche, con todos los países de esa zona.
- Saludo hablado "¡Feliz Navidad!" al llegar a cada país.
- Villancicos sintetizados y contador (de fantasía) de regalos.

## Cómo usarlo

Necesita conexión a internet para cargar el mapa.

- **Navegador:** abre `index.html`. Un clic activa o silencia la música.
- **App de escritorio:**

  ```bash
  npm install
  npm start        # ejecutar
  npm run build    # generar el .exe en dist/
  ```

  F11 pantalla completa, Esc salir, F5 recargar.
- **Ensayo:** `index.html?t=2026-12-24T23:59:30-05:00` simula una hora; `?speed=600` acelera.

La fecha está fijada en la Navidad de 2026 (constante `XMAS` en `index.html`). La ruta está en `lib/ruta.js`.

`mapa.html` es la primera versión, con un mapa ilustrado que funciona sin conexión.

## Créditos

- Imágenes satelitales: Esri, Maxar, Earthstar Geographics (sujetas a los términos de Esri).
- Luces nocturnas: NASA Black Marble (GIBS).
- Relieve: Terrain Tiles en AWS Open Data.
- Fronteras: [world-atlas](https://github.com/topojson/world-atlas) / Natural Earth.
- Librerías: [MapLibre GL JS](https://github.com/maplibre/maplibre-gl-js), [D3](https://d3js.org), [TopoJSON](https://github.com/topojson/topojson-client).
- Imagen del trineo: generada con IA.
