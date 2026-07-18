# 🌤️ Climeando — Panel del Clima Inteligente

Climeando es una aplicación web moderna, interactiva y ultra rápida para consultar el clima de cualquier ciudad del mundo en tiempo real. 

Está construida 100% con **tecnologías web puras (HTML, CSS y JavaScript)**, sin dependencias pesadas, sin necesidad de compilación y sin requerir API keys complejas de configurar.

👉 **Puedes ver la aplicación en vivo aquí:** [climeandocl.netlify.app](https://climeandocl.netlify.app/)

---

## ✨ Características Principales

* 🔍 **Búsqueda Avanzada:** Autocompletado de ciudades del mundo en tiempo real.
* 📍 **Geolocalización Automática:** Detecta tu ubicación al iniciar para darte el clima local al instante.
* ⏱️ **Historial Reciente:** Guarda tus últimas ciudades buscadas en el dispositivo para accesos rápidos.
* 📊 **Pronóstico por Hora Interactivo:** Gráfico visual en formato SVG con la variación de temperatura y probabilidad de precipitaciones para las próximas 24 horas.
* 📅 **Pronóstico Ampliado:** Clima detallado de los próximos 5 días con temperaturas máximas y mínimas.
* 🖱️ **Detalle por Día:** Haz clic en cualquier día del pronóstico para ver sus horas específicas y actualizar el gráfico.
* 🎨 **Temas Visuales Dinámicos:** Los colores de la interfaz y las partículas de fondo (lluvia, nieve, estrellas, sol) cambian en tiempo real adaptándose al clima y al horario (modo noche automático).
* 🗺️ **Mapa Integrado:** Mapa interactivo que muestra la ubicación exacta de la ciudad buscada utilizando Leaflet.js.
* 📶 **Soporte Offline (PWA):** Instalable como aplicación móvil o de escritorio con Service Worker para funcionar sin conexión.
* ⚡ **Optimización SEO:** Preparado al 100% para indexar en Google (etiquetas Open Graph, Schema.org estructurado, Sitemap.xml y robots.txt).

---

## 🛠️ Tecnologías y APIs Utilizadas

Este proyecto demuestra que no se necesitan frameworks pesados para crear una experiencia web moderna y fluida:
* **HTML5 Semántico** y **CSS3 nativo** (con gradientes CSS dinámicos).
* **JavaScript (Vanilla JS)** para el manejo de estado, renderizado y animaciones.
* **Canvas API** para renderizar las partículas del clima en tiempo real a 60 FPS.
* **APIs Gratuitas utilizadas:**
  * [Open-Meteo](https://open-meteo.com/): Datos del clima actuales y pronósticos.
  * [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api): Buscador con sugerencias de ciudades.
  * [Nominatim (OpenStreetMap)](https://nominatim.org/): Geocodificación inversa para obtener el nombre de la ciudad vía coordenadas.
  * [Leaflet.js](https://leafletjs.com/): Visualización del mapa interactivo con capa oscura de CartoDB.

---

## 🚀 Instalación y Desarrollo Local

Al ser un desarrollo estático puro, no necesitas instalar paquetes de `npm`.

1. Clona este repositorio en tu computadora:
   ```bash
   git clone https://github.com/paquilodran/clima.git
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd clima
   ```
3. Abre el archivo `index.html` en tu navegador web de preferencia. ¡Eso es todo!

---

## 📦 Estructura del Proyecto

```
clima/
├── index.html                  # Layout y estructura HTML5 optimizada con SEO
├── style.css                   # Diseño responsivo, temas dinámicos y tooltips
├── app.js                      # Lógica principal, gráficos SVG, mapas y llamadas de APIs
├── sw.js                       # Service Worker para almacenamiento en caché y offline
├── manifest.json               # Configuración de Aplicación Web Progresiva (PWA)
├── sitemap.xml                 # Sitemap para indexación en motores de búsqueda
├── robots.txt                  # Instrucciones para rastreadores web (SEO)
├── icon-192.png / icon-512.png # Iconografía oficial de la app
├── og-image.png                # Vista previa al compartir en redes sociales
└── google*.html                # Archivo de verificación de propiedad de Google Search Console
```

---

## 🔒 Privacidad y Seguridad

* **Sin almacenamiento de datos:** La aplicación funciona completamente en el lado del cliente (navegador).
* **Sin claves expuestas:** Al utilizar APIs totalmente abiertas y gratuitas, no hay riesgo de robo de API keys en el código público.

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Puedes usarlo, modificarlo y distribuirlo libremente.
