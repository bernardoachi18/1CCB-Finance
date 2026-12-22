// Guarda la interfaz para abrir sin conexión. Nunca guarda respuestas con datos.
const V = 'finanzas-12';
const F = ['./', 'index.html', 'app.css', 'motor.js', 'app.js', 'manifest.json', 'icono.png', 'icono-180.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(F.map((x) => new Request(x, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) =>
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('finanzas-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())),
);
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    // Pregunta siempre si hay versión nueva: GitHub permite reutilizar archivos viejos diez minutos.
    fetch(e.request, { cache: 'no-cache' })
      .then((r) => {
        if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then((k) => k.put(e.request, c))); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
