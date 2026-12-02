/* Neshamá · Música con alma: funciona sin conexión (menos el ranking).
   - La página: primero la red (así llegan las versiones nuevas) y, si no hay conexión, la copia guardada.
   - Sonidos e iconos (no cambian): la copia guardada y, si falta, la red.
   - Otros archivos propios (partitura.js…): primero la red, para que los cambios lleguen a la primera; sin conexión, la copia guardada.
   - Letras y librerías de fuera: la copia guardada al momento y se renueva por detrás.
   - Las llamadas al ranking (Google) no se tocan. */
const V = 'neshama-0a4da613';
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function fromCache(req) {
  return caches.match(req, { ignoreSearch: true });
}
async function pageFirstNetwork(req) {
  const c = await caches.open(V);
  const net = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res && res.ok) c.put('./', res.clone());
    return res;
  });
  const timeout = new Promise(res => setTimeout(() => res(null), 4000));
  try {
    const first = await Promise.race([net, timeout]);
    if (first) return first;
    const cached = await c.match('./');
    return cached || net;
  } catch (e) {
    const cached = await c.match('./');
    if (cached) return cached;
    throw e;
  }
}
async function networkFirst(req) {
  const c = await caches.open(V);
  try {
    const res = await Promise.race([fetch(req, { cache: 'no-cache' }), new Promise((_, ko) => setTimeout(() => ko(new Error('lento')), 5000))]);
    if (res && res.ok) c.put(req, res.clone());
    return res;
  } catch (e) {
    const hit = await c.match(req) || await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    throw e;
  }
}
async function cacheFirst(req) {
  const hit = await fromCache(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && res.ok) (await caches.open(V)).put(req, res.clone());
  return res;
}
async function staleWhileRevalidate(req) {
  const c = await caches.open(V);
  const hit = await c.match(req);
  const net = fetch(req).then(res => {
    if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
    return res;
  }).catch(() => hit);
  return hit || net;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === self.location.origin) {
    if (req.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('/index.html')) {
      e.respondWith(pageFirstNetwork(req));
    } else if (/\/(sounds|icons)\//.test(u.pathname)) {
      e.respondWith(cacheFirst(req));
    } else if (!u.pathname.endsWith('/sw.js')) {
      e.respondWith(networkFirst(req));
    }
    return;
  }
  if (/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname)) {
    e.respondWith(staleWhileRevalidate(req));
  }
});
