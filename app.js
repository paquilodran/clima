// Códigos de clima según estándar WMO — mapea código a icono, texto y tema
const WMO = {
  0:  { label: 'Despejado',            icon: '☀️',  theme: 'sunny'  },
  1:  { label: 'Mayormente despejado', icon: '🌤️', theme: 'sunny'  },
  2:  { label: 'Parcialmente nublado', icon: '⛅',  theme: 'cloudy' },
  3:  { label: 'Nublado',              icon: '☁️',  theme: 'cloudy' },
  45: { label: 'Niebla',               icon: '🌫️', theme: 'fog'    },
  48: { label: 'Niebla escarchada',    icon: '🌫️', theme: 'fog'    },
  51: { label: 'Llovizna leve',        icon: '🌦️', theme: 'rainy'  },
  53: { label: 'Llovizna moderada',    icon: '🌦️', theme: 'rainy'  },
  55: { label: 'Llovizna intensa',     icon: '🌧️', theme: 'rainy'  },
  61: { label: 'Lluvia leve',          icon: '🌧️', theme: 'rainy'  },
  63: { label: 'Lluvia moderada',      icon: '🌧️', theme: 'rainy'  },
  65: { label: 'Lluvia intensa',       icon: '🌧️', theme: 'rainy'  },
  71: { label: 'Nevada leve',          icon: '🌨️', theme: 'snowy'  },
  73: { label: 'Nevada moderada',      icon: '❄️',  theme: 'snowy'  },
  75: { label: 'Nevada intensa',       icon: '❄️',  theme: 'snowy'  },
  80: { label: 'Chubascos leves',      icon: '🌦️', theme: 'rainy'  },
  81: { label: 'Chubascos moderados',  icon: '🌧️', theme: 'rainy'  },
  82: { label: 'Chubascos intensos',   icon: '⛈️', theme: 'stormy' },
  85: { label: 'Nevadas leves',        icon: '🌨️', theme: 'snowy'  },
  86: { label: 'Nevadas intensas',     icon: '❄️',  theme: 'snowy'  },
  95: { label: 'Tormenta eléctrica',   icon: '⛈️', theme: 'stormy' },
  96: { label: 'Tormenta con granizo', icon: '⛈️', theme: 'stormy' },
  99: { label: 'Tormenta severa',      icon: '🌩️', theme: 'stormy' },
};

// V4 — Temas con gradiente dinámico de fondo
const THEMES = {
  sunny:  { accent: '#FBBF24', accent2: '#F97316', bg: '#1a0f00', grad: 'rgba(251,191,36,0.18)',  gradTop: '#2a1800', gradBot: '#1a0f00' },
  cloudy: { accent: '#94a3b8', accent2: '#7dd3fc', bg: '#111827', grad: 'rgba(148,163,184,0.12)', gradTop: '#1e2d3d', gradBot: '#111827' },
  rainy:  { accent: '#60a5fa', accent2: '#818cf8', bg: '#0c1a2e', grad: 'rgba(96,165,250,0.18)',  gradTop: '#0d2140', gradBot: '#0c1a2e' },
  stormy: { accent: '#a78bfa', accent2: '#f472b6', bg: '#0f0a1e', grad: 'rgba(167,139,250,0.18)', gradTop: '#1a0f30', gradBot: '#0f0a1e' },
  snowy:  { accent: '#e0f2fe', accent2: '#bae6fd', bg: '#0a1628', grad: 'rgba(224,242,254,0.12)', gradTop: '#102035', gradBot: '#0a1628' },
  fog:    { accent: '#9ca3af', accent2: '#d1d5db', bg: '#111827', grad: 'rgba(156,163,175,0.10)', gradTop: '#1a2030', gradBot: '#111827' },
  night:  { accent: '#818cf8', accent2: '#a78bfa', bg: '#07090f', grad: 'rgba(129,140,248,0.14)', gradTop: '#0d1020', gradBot: '#07090f' },
};

// Fondo animado con partículas en canvas
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
let particles    = [];
let currentTheme = 'rainy';
let animFrame;

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles(theme) {
  particles = [];
  const count = theme === 'rainy' || theme === 'stormy' ? 80
              : theme === 'snowy'  ? 60
              : theme === 'sunny'  ? 35
              : 20;

  for (let i = 0; i < count; i++) {
    particles.push({
      x:      Math.random() * canvas.width,
      y:      Math.random() * canvas.height,
      size:   Math.random() * 2.5 + 0.5,
      speedX: theme === 'rainy' || theme === 'stormy' ? (Math.random() - 0.3) * 1.5 : (Math.random() - 0.5) * 0.3,
      speedY: theme === 'rainy'   ? Math.random() * 4 + 2
            : theme === 'stormy'  ? Math.random() * 6 + 3
            : theme === 'snowy'   ? Math.random() * 1 + 0.3
            : Math.random() * 0.5 + 0.1,
      opacity: Math.random() * 0.6 + 0.15,
      color:  theme === 'rainy' || theme === 'stormy' ? '#60a5fa'
            : theme === 'snowy'  ? '#e0f2fe'
            : theme === 'sunny'  ? '#FBBF24'
            : '#94a3b8',
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    ctx.beginPath();
    const isRain = currentTheme === 'rainy' || currentTheme === 'stormy';
    if (isRain) {
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + p.speedX * 3, p.y + p.speedY * 3);
      ctx.strokeStyle = p.color + Math.round(p.opacity * 255).toString(16).padStart(2, '0');
      ctx.lineWidth = p.size * 0.6;
      ctx.stroke();
    } else {
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.round(p.opacity * 255).toString(16).padStart(2, '0');
      ctx.fill();
    }
    p.x += p.speedX;
    p.y += p.speedY;
    if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
    if (p.x > canvas.width)  { p.x = 0; }
    if (p.x < 0)             { p.x = canvas.width; }
  }
  animFrame = requestAnimationFrame(drawParticles);
}

// V4 — Aplica tema y actualiza el gradiente de fondo
function applyTheme(themeName) {
  const isNight = isNightTime();
  const key = isNight && themeName !== 'stormy' ? 'night' : themeName;
  currentTheme = key;
  const t = THEMES[key] || THEMES.rainy;

  const root = document.documentElement;
  root.style.setProperty('--accent',   t.accent);
  root.style.setProperty('--accent2',  t.accent2);
  root.style.setProperty('--bg',       t.bg);
  root.style.setProperty('--grad-top', t.gradTop);
  root.style.setProperty('--grad-bot', t.gradBot);
  document.body.style.background = `linear-gradient(160deg, ${t.gradTop} 0%, ${t.gradBot} 100%)`;

  cancelAnimationFrame(animFrame);
  createParticles(key);
  drawParticles();
}

function isNightTime() {
  const h = new Date().getHours();
  return h < 6 || h >= 20;
}

// Referencias a los elementos del DOM
const $ = id => document.getElementById(id);
const loading        = $('loading');
const errorState     = $('error-state');
const weatherContent = $('weather-content');
const searchInput    = $('search-input');
const suggestions    = $('suggestions');
const geoBtn         = $('geo-btn');
const retryBtn       = $('retry-btn');

let lastCoords        = null;
let currentData       = null;  // datos guardados para reconvertir sin re-llamar a la API
let cityTimezone      = 'auto';
let localTimeInterval = null;
let selectedDayIdx    = 0;  // índice del día seleccionado en el pronóstico

// Estado de la unidad de temperatura
let isCelsius = true;

// T1 — Cache con localStorage (válida 10 minutos)
function getCached(lat, lon) {
  try {
    const key = `wx_${lat.toFixed(2)}_${lon.toFixed(2)}`;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { ts, data } = JSON.parse(raw);
    if (Date.now() - ts < 10 * 60 * 1000) return data;
    localStorage.removeItem(key);
    return null;
  } catch { return null; }
}

function setCache(lat, lon, data) {
  try {
    const key = `wx_${lat.toFixed(2)}_${lon.toFixed(2)}`;
    localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
}

// F5 — Ciudades favoritas en localStorage
function loadFavorites() {
  try { return JSON.parse(localStorage.getItem('skydeck_favs') || '[]'); }
  catch { return []; }
}

function saveFavorite(city) {
  let favs = loadFavorites().filter(f => f.name !== city.name);
  favs.unshift(city);
  if (favs.length > 5) favs = favs.slice(0, 5);
  try { localStorage.setItem('skydeck_favs', JSON.stringify(favs)); } catch {}
}

// Helpers para mostrar u ocultar cada estado de la app
function showLoading() {
  loading.hidden = false;
  errorState.hidden = true;
  weatherContent.hidden = true;
}

function showError(msg) {
  loading.hidden = true;
  errorState.hidden = false;
  weatherContent.hidden = true;
  $('error-msg').textContent = msg;
}

function showWeather() {
  loading.hidden = true;
  errorState.hidden = true;
  weatherContent.hidden = false;
  weatherContent.classList.remove('fade-out');
  weatherContent.classList.add('fade-in');
}

// Geocodificación: buscar ciudad por nombre y obtener nombre desde coordenadas
async function searchCity(query) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=es&format=json`;
  const res  = await fetch(url);
  const data = await res.json();
  return data.results || [];
}

async function reverseGeocode(lat, lon) {
  const url  = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=es`;
  const res  = await fetch(url);
  const data = await res.json();
  return {
    city:    data.address.city || data.address.town || data.address.village || data.address.county || 'Tu ubicación',
    country: data.address.country_code?.toUpperCase() || '',
  };
}

// Consulta el clima actual, por hora y pronóstico a Open-Meteo
async function fetchWeather(lat, lon) {
  const cached = getCached(lat, lon);
  if (cached) return cached;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}`
    + `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,uv_index`
    + `&hourly=temperature_2m,weather_code,precipitation_probability`
    + `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset`
    + `&timezone=auto&forecast_days=6&wind_speed_unit=kmh`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('API error');
  const data = await res.json();
  setCache(lat, lon, data);
  return data;
}

// F1 — Conversión de temperatura
function displayTemp(celsius) {
  return isCelsius ? Math.round(celsius) : Math.round(celsius * 9 / 5 + 32);
}
function tempUnit() { return isCelsius ? '°C' : '°F'; }

// Funciones de render: pintar los datos en el DOM
function formatDay(dateStr, index) {
  if (index === 0) return 'Hoy';
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('es-CL', { weekday: 'short' }).replace('.', '');
}

function formatDate() {
  return new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' });
}

// F4 — Reloj de hora local de la ciudad buscada
function startLocalClock(timezone) {
  clearInterval(localTimeInterval);
  const el = $('local-time');
  if (!el) return;

  function tick() {
    try {
      el.textContent = new Date().toLocaleTimeString('es-CL', {
        timeZone: timezone, hour: '2-digit', minute: '2-digit'
      });
    } catch { el.textContent = ''; }
  }
  tick();
  localTimeInterval = setInterval(tick, 30000);
}

// F6 — Formatear hora de amanecer/atardecer
function formatSunTime(isoStr) {
  if (!isoStr) return '—';
  try {
    return new Date(isoStr).toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
  } catch { return '—'; }
}

// F3 — Mostrar o esconder el banner de alertas meteorológicas
function checkSevereWeather(code) {
  const banner = $('alert-banner');
  if (!banner) return;
  if (code >= 80) {
    const wmo = WMO[code] || {};
    $('alert-text').textContent = `Alerta: ${wmo.label || 'Condición severa'} en la zona`;
    banner.hidden = false;
  } else {
    banner.hidden = true;
  }
}

// F2 — Gráfico SVG de temperatura horaria
function renderTempChart(hourlyTemps, hourlyTimes) {
  const container = $('temp-chart');
  if (!container || !hourlyTemps.length) return;

  const temps  = hourlyTemps.slice(0, 24);
  const W      = container.clientWidth || 820;
  const H      = 90;
  const pad    = { top: 22, bottom: 10, left: 6, right: 6 };
  const min    = Math.min(...temps);
  const max    = Math.max(...temps);
  const range  = max - min || 1;

  const pts = temps.map((t, i) => ({
    x: pad.left + (i / (temps.length - 1)) * (W - pad.left - pad.right),
    y: pad.top  + ((max - t) / range) * (H - pad.top - pad.bottom),
    t,
  }));

  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaD = `${pathD} L${pts[pts.length-1].x.toFixed(1)},${H} L${pts[0].x.toFixed(1)},${H} Z`;

  container.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" xmlns="http://www.w3.org/2000/svg" overflow="visible">
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaD}" fill="url(#cg)"/>
      <path d="${pathD}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      ${pts.filter((_, i) => i % 4 === 0 || i === pts.length - 1).map(p => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="var(--accent)" opacity="0.85"/>
        <text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle"
              font-size="9.5" fill="var(--text-secondary)" font-family="Space Grotesk, sans-serif" font-weight="600">
          ${displayTemp(p.t)}°
        </text>
      `).join('')}
    </svg>`;
}

// V3 — Mapa mini con Leaflet (tile oscuro de CartoDB)
let leafletMap    = null;
let leafletMarker = null;

function renderMap(lat, lon, cityName) {
  if (typeof L === 'undefined') return;
  const mapEl = $('mini-map');
  if (!mapEl) return;

  if (!leafletMap) {
    leafletMap = L.map('mini-map', {
      zoomControl: false, attributionControl: false,
      dragging: false, scrollWheelZoom: false, doubleClickZoom: false,
    });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 13,
    }).addTo(leafletMap);
  }

  leafletMap.setView([lat, lon], 10);

  if (leafletMarker) leafletMarker.remove();
  leafletMarker = L.circleMarker([lat, lon], {
    radius: 8, color: '#ffffff', fillColor: 'var(--accent)',
    fillOpacity: 0.9, weight: 2,
  }).bindPopup(cityName, { className: 'map-popup' }).addTo(leafletMap);

  setTimeout(() => leafletMap.invalidateSize(), 250);
}

function renderWeather(data, location) {
  const c   = data.current;
  const wmo = WMO[c.weather_code] || { label: 'Desconocido', icon: '🌡️', theme: 'cloudy' };

  currentData  = data;
  cityTimezone = data.timezone || 'auto';

  // V1 — Fade out antes de actualizar el DOM
  weatherContent.classList.remove('fade-in');
  weatherContent.classList.add('fade-out');

  setTimeout(() => {
    // Aplica el tema visual según el tipo de clima
    applyTheme(wmo.theme);

    // F3 — Verificar si hay alerta meteorológica
    checkSevereWeather(c.weather_code);

    // Rellena la tarjeta principal con los datos actuales
    $('city-name').textContent       = location.city;
    $('country-code').textContent    = location.country;
    $('date-row').textContent        = formatDate();
    $('temp-value').textContent      = displayTemp(c.temperature_2m);
    $('temp-unit').textContent       = tempUnit();
    $('condition-label').textContent = wmo.label;
    $('weather-icon-large').textContent = wmo.icon;
    $('feels-like').textContent      = `${displayTemp(c.apparent_temperature)}${tempUnit()}`;
    $('humidity').textContent        = `${c.relative_humidity_2m}%`;
    $('wind').textContent            = `${Math.round(c.wind_speed_10m)} km/h`;
    $('uv').textContent              = c.uv_index ?? '—';

    // F6 — Amanecer y atardecer
    $('sunrise').textContent = formatSunTime(data.daily?.sunrise?.[0]);
    $('sunset').textContent  = formatSunTime(data.daily?.sunset?.[0]);

    // F4 — Reloj local de la ciudad
    startLocalClock(cityTimezone);

    // Render horario (siempre empieza en el día actual)
    selectedDayIdx = 0;
    renderHourlyForDay(data, 0);

    // Pronóstico de 5 días (incluye hoy en índice 0)
    const forecastGrid = $('forecast-grid');
    forecastGrid.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const code = data.daily.weather_code[i];
      const fwmo = WMO[code] || { icon: '🌡️' };
      const hi   = data.daily.temperature_2m_max[i];
      const lo   = data.daily.temperature_2m_min[i];
      const rain = data.daily.precipitation_probability_max[i];

      const card = document.createElement('div');
      card.className = `forecast-card${i === selectedDayIdx ? ' selected' : ''}`;
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `Ver horas del ${formatDay(data.daily.time[i], i)}`);
      card.addEventListener('click', () => renderHourlyForDay(data, i));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') renderHourlyForDay(data, i); });
      card.innerHTML = `
        <span class="fc-day${i === 0 ? ' today' : ''}">${formatDay(data.daily.time[i], i)}</span>
        <span class="fc-icon">${fwmo.icon}</span>
        <span class="fc-hi">${displayTemp(hi)}°</span>
        <span class="fc-lo">${displayTemp(lo)}°</span>
        ${rain > 10 ? `<span class="fc-rain">💧 ${rain}%</span>` : ''}
      `;
      forecastGrid.appendChild(card);
    }

    // V3 — Mapa de la ciudad
    if (lastCoords) renderMap(lastCoords.lat, lastCoords.lon, location.city);

    showWeather();
  }, 200);
}

// Renderiza las horas del día seleccionado y actualiza el gráfico y la barra de detalle
function renderHourlyForDay(data, dayIdx) {
  selectedDayIdx = dayIdx;
  const dateStr  = data.daily.time[dayIdx];
  const fwmo     = WMO[data.daily.weather_code[dayIdx]] || { label: 'Desconocido', icon: '🌡️' };
  const hi       = data.daily.temperature_2m_max[dayIdx];
  const lo       = data.daily.temperature_2m_min[dayIdx];
  const dayLabel = formatDay(dateStr, dayIdx);

  // Actualiza el label de la sección con el día activo
  const label = $('hourly-label');
  if (label) {
    label.innerHTML = dayIdx === 0
      ? 'Próximas horas'
      : `Horas &middot; ${dayLabel}
         &nbsp;<button class="back-today-btn" id="back-today-btn" aria-label="Volver a hoy">← Hoy</button>`;
    const backBtn = $('back-today-btn');
    if (backBtn) {
      backBtn.addEventListener('click', e => { e.stopPropagation(); renderHourlyForDay(data, 0); });
    }
  }

  // Muestra u oculta la barra de detalle del día seleccionado
  const bar = $('day-detail-bar');
  if (bar) {
    if (dayIdx === 0) {
      bar.hidden = true;
    } else {
      bar.hidden = false;
      $('ddb-icon').textContent  = fwmo.icon;
      $('ddb-label').textContent = fwmo.label;
      $('ddb-hi').textContent    = `${displayTemp(hi)}°`;
      $('ddb-lo').textContent    = `${displayTemp(lo)}°`;
      $('ddb-date').textContent  = new Date(dateStr + 'T12:00:00').toLocaleDateString('es-CL', {
        weekday: 'long', day: 'numeric', month: 'long'
      });
    }
  }

  // Filtra las horas del día por prefijo de fecha (YYYY-MM-DD)
  const hourlyTrack = $('hourly-track');
  hourlyTrack.innerHTML = '';
  const chartTemps = [];
  const nowHour  = new Date().getHours();
  const todayStr = data.daily.time[0];
  const isToday  = dateStr === todayStr;

  for (let i = 0; i < data.hourly.time.length; i++) {
    if (!data.hourly.time[i].startsWith(dateStr)) continue;

    const dt     = new Date(data.hourly.time[i]);
    const hour   = dt.getHours();

    // Para el día actual, saltar horas pasadas
    if (isToday && hour < nowHour) continue;

    const code   = data.hourly.weather_code[i];
    const hwmo   = WMO[code] || { icon: '🌡️' };
    const isNow  = isToday && hour === nowHour;
    const precip = data.hourly.precipitation_probability[i];
    chartTemps.push(data.hourly.temperature_2m[i]);

    const card = document.createElement('div');
    card.className = `hour-card${isNow ? ' now' : ''}`;
    card.innerHTML = `
      <span class="hour-time">${isNow ? 'Ahora' : hour.toString().padStart(2, '0') + 'h'}</span>
      <span class="hour-icon">${hwmo.icon}</span>
      <span class="hour-temp">${displayTemp(data.hourly.temperature_2m[i])}°</span>
      ${precip > 10
        ? `<span class="hour-precip">💧 ${precip}%</span>`
        : `<span class="hour-precip" style="opacity:0">—</span>`}
    `;
    hourlyTrack.appendChild(card);
  }

  // F2 — Actualiza el gráfico de temperatura para ese día
  renderTempChart(chartTemps, data.hourly.time);

  // Marca la tarjeta del pronóstico como seleccionada
  document.querySelectorAll('.forecast-card').forEach((card, i) => {
    card.classList.toggle('selected', i === dayIdx);
  });

  // Scroll al inicio del track horario
  const scroll = $('hourly-scroll');
  if (scroll) scroll.scrollTo({ left: 0, behavior: 'smooth' });
}

// Carga el clima a partir de coordenadas lat/lon
async function loadByCoords(lat, lon, locationOverride) {
  showLoading();
  try {
    const [weatherData, geoData] = await Promise.all([
      fetchWeather(lat, lon),
      locationOverride ? Promise.resolve(locationOverride) : reverseGeocode(lat, lon),
    ]);
    lastCoords = { lat, lon, location: geoData };

    // F5 — Guardar en ciudades recientes
    saveFavorite({ name: geoData.city, country: geoData.country, lat, lon });

    renderWeather(weatherData, geoData);
  } catch {
    showError('No se pudo obtener el clima. Verifica tu conexión.');
  }
}

// Geolocalización del navegador — si falla, usa Santiago como fallback
function geoLocate() {
  if (!navigator.geolocation) { showError('Tu navegador no soporta geolocalización.'); return; }
  showLoading();
  navigator.geolocation.getCurrentPosition(
    pos => loadByCoords(pos.coords.latitude, pos.coords.longitude),
    ()  => loadByCoords(-33.4569, -70.6483, { city: 'Santiago', country: 'CL' })
  );
}

// F1 — Toggle de unidad de temperatura
$('unit-toggle').addEventListener('click', () => {
  isCelsius = !isCelsius;
  $('unit-toggle').textContent = isCelsius ? '°C' : '°F';
  $('unit-toggle').classList.toggle('active', !isCelsius);
  if (currentData && lastCoords) renderWeather(currentData, lastCoords.location);
});

// Buscador con autocompletado y debounce
let searchTimeout;

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  const q = searchInput.value.trim();
  if (q.length < 2) { closeSuggestions(); return; }
  searchTimeout = setTimeout(async () => {
    const results = await searchCity(q);
    renderSuggestions(results);
  }, 350);
});

// F5 — Al enfocar el campo vacío, mostrar ciudades recientes
searchInput.addEventListener('focus', () => {
  if (searchInput.value.trim().length === 0) {
    const favs = loadFavorites();
    if (favs.length) renderFavSuggestions(favs);
  }
});

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const q = searchInput.value.trim();
    if (q) triggerSearch(q);
  }
  if (e.key === 'Escape') closeSuggestions();
});

$('search-btn').addEventListener('click', () => {
  const q = searchInput.value.trim();
  if (q) triggerSearch(q);
});

async function triggerSearch(q) {
  closeSuggestions();
  const results = await searchCity(q);
  if (results.length === 0) { showError(`No se encontró "${q}".`); return; }
  selectCity(results[0]);
}

function renderSuggestions(results) {
  if (!results.length) { closeSuggestions(); return; }
  suggestions.innerHTML = '';
  results.forEach(r => {
    const li = document.createElement('li');
    li.setAttribute('role', 'option');
    li.innerHTML = `${r.name}<span>${r.admin1 ? r.admin1 + ', ' : ''}${r.country}</span>`;
    li.addEventListener('click', () => selectCity(r));
    suggestions.appendChild(li);
  });
  suggestions.classList.add('open');
}

function renderFavSuggestions(favs) {
  suggestions.innerHTML = '';
  favs.forEach(f => {
    const li = document.createElement('li');
    li.setAttribute('role', 'option');
    li.innerHTML = `<span class="fav-icon">⏱</span>${f.name}<span>${f.country}</span>`;
    li.addEventListener('click', () => {
      searchInput.value = f.name;
      closeSuggestions();
      loadByCoords(f.lat, f.lon, { city: f.name, country: f.country });
    });
    suggestions.appendChild(li);
  });
  suggestions.classList.add('open');
}

function selectCity(r) {
  searchInput.value = r.name;
  closeSuggestions();
  loadByCoords(r.latitude, r.longitude, { city: r.name, country: r.country_code?.toUpperCase() || '' });
}

function closeSuggestions() {
  suggestions.classList.remove('open');
  suggestions.innerHTML = '';
}

document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrapper')) closeSuggestions();
});

// Botón de geolocalización y botón de reintentar
geoBtn.addEventListener('click', geoLocate);
retryBtn.addEventListener('click', () => {
  if (lastCoords) loadByCoords(lastCoords.lat, lastCoords.lon, lastCoords.location);
  else geoLocate();
});

// F3 — Cerrar el banner de alerta manualmente
$('alert-close').addEventListener('click', () => { $('alert-banner').hidden = true; });

// V2 — Flechas de scroll en pronóstico horario
$('scroll-left').addEventListener('click',  () => $('hourly-scroll').scrollBy({ left: -220, behavior: 'smooth' }));
$('scroll-right').addEventListener('click', () => $('hourly-scroll').scrollBy({ left:  220, behavior: 'smooth' }));

// T2 — Registro del Service Worker para modo offline
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

// Inicialización — ajusta canvas y lanza la geolocalización
resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  createParticles(currentTheme);
});

// Intenta geolocalizar; si el usuario lo deniega, carga Santiago por defecto
geoLocate();
