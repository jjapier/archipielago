/* Juego sin conexión. Al publicar cambios, sube el número de VERSION. */
const VERSION = 'an-6';
const ARCHIVOS = ['./', 'index.html', 'icono.svg', 'manifest.webmanifest', 'css/estilo.css', 'fuentes/londrina.woff2', 'fuentes/atkinson.woff2', 'fuentes/atkinson-mono.woff2',
  'js/datos/teclado.js', 'js/datos/islas.js', 'js/nucleo/motor.js', 'js/nucleo/generador.js', 'js/nucleo/progreso.js', 'js/ui/arte.js', 'js/ui/sonido.js', 'js/ui/teclado.js',
  'js/ui/vistas.js', 'js/ui/leccion.js', 'js/juegos/comun.js', 'js/juegos/practica.js', 'js/juegos/puente.js', 'js/juegos/burbujas.js', 'js/juegos/trepa.js', 'js/juegos/veta.js', 'js/juegos/carrera.js', 'js/juegos/globo.js', 'js/juegos/guardianes.js', 'js/app.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('an-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
});
