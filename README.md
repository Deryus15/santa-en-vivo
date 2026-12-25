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

La ruta está en `lib/ruta.js`.

## ⚠️ Actualizar el año antes de usarlo

La fecha está fija en la Navidad de **2026**. Para usarlo otro año:

1. En `index.html`, cambia el año en `XMAS = Date.UTC(2026,11,25)`. El `11` es diciembre (los meses empiezan en 0), así que solo cambia `2026`.
2. Haz el mismo cambio en `mapa.html` si vas a usar esa versión.
3. Usa el año nuevo en la dirección de ensayo (`?t=...`).
4. Si usas la app de escritorio, vuelve a generar el `.exe` con `npm run build`.

Conviene revisar también los desfases horarios de `lib/ruta.js` (y la copia que hay en `mapa.html`), porque algunos países cambian su zona horaria.

`mapa.html` es la primera versión, con un mapa ilustrado que funciona sin conexión.

## Licencia

[MIT](LICENSE). La licencia cubre el código de este proyecto; las librerías, los mapas y las imágenes de terceros conservan sus propios términos.

## Créditos

- Imágenes satelitales: Esri, Maxar, Earthstar Geographics (sujetas a los términos de Esri).
- Luces nocturnas: NASA Black Marble (GIBS).
- Relieve: Terrain Tiles en AWS Open Data.
- Fronteras: [world-atlas](https://github.com/topojson/world-atlas) / Natural Earth.
- Librerías: [MapLibre GL JS](https://github.com/maplibre/maplibre-gl-js), [D3](https://d3js.org), [TopoJSON](https://github.com/topojson/topojson-client).
- Imagen del trineo: generada con IA.
