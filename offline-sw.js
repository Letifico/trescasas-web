const CACHE = 'trescasas-offline-20261224030218';
const ARCHIVOS = ["/index.html","/main.dart.js","/flutter_bootstrap.js","/flutter.js","/manifest.json","/favicon.png","/canvaskit/canvaskit.js","/canvaskit/canvaskit.wasm","/assets/AssetManifest.bin","/assets/AssetManifest.bin.json","/assets/FontManifest.json","/assets/NOTICES","/assets/assets/agenda-2026.json","/assets/assets/autobus.json","/assets/assets/avisos.json","/assets/assets/ayuntamiento.json","/assets/assets/cab-cambrones.jpg","/assets/assets/cab-patronales.jpg","/assets/assets/cambrones-2026.json","/assets/assets/fondo-acuarela.jpg","/assets/assets/fondo-inicio.jpg","/assets/assets/fondo-interior.jpg","/assets/assets/fondo-liso.jpg","/assets/assets/iglesia-acuarela.webp","/assets/assets/info-pueblo.json","/assets/assets/patronales-2026.json","/assets/assets/portada.jpg","/assets/assets/verano-cultural-2026.json","/assets/assets/agenda/actividades-octubre.jpg","/assets/assets/agenda/atm-cartel-2026-27.jpg","/assets/assets/agenda/atm-futbol-sala-jornada1.jpg","/assets/assets/agenda/aulas-sociales-memoria.jpg","/assets/assets/agenda/bachata.jpg","/assets/assets/agenda/coro-despertar.jpg","/assets/assets/agenda/costura.jpg","/assets/assets/agenda/cuenteria.jpg","/assets/assets/agenda/donacion-sangre.jpg","/assets/assets/agenda/manualidades.jpg","/assets/assets/agenda/pena-lisa-cuota.jpg","/assets/assets/agenda/pleno-2026-10-01.jpg","/assets/assets/agenda/roller-aparcamiento.jpg","/assets/assets/agenda/roller-cartel.jpg","/assets/assets/agenda/roller-cortes.jpg","/assets/assets/agenda/tertulias.jpg","/assets/assets/agenda/voleibol.jpg","/assets/fonts/MaterialIcons-Regular.otf","/assets/packages/cupertino_icons/assets/CupertinoIcons.ttf","/assets/packages/flutter_map/lib/assets/flutter_map_logo.png","/assets/shaders/ink_sparkle.frag","/assets/shaders/stretch_effect.frag","/icons/Icon-192.png","/icons/Icon-512.png","/icons/Icon-maskable-192.png","/icons/Icon-maskable-512.png"];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ARCHIVOS.map(url =>
      new Request(url, {cache: 'reload'})
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const claves = await caches.keys();
    await Promise.all(claves
      .filter(k => k.startsWith('trescasas-offline-') && k !== CACHE)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  const ruta = url.pathname === '/' ? '/index.html' : url.pathname;
  if (!ARCHIVOS.includes(ruta)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(ruta)) || fetch(req);
  })());
});
