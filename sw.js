// Service Worker: hält die App offline verfügbar.
// Bei neuen Versionen lädt er im Hintergrund nach; die Änderungen erscheinen beim nächsten Öffnen.
// Wer sofort eine saubere Neuinstallation erzwingen will, erhöht VERSION.
const VERSION = 'v1';
const CACHE = 'periodenlabor-' + VERSION;
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "fonts.css",
  "jetbrains-mono-greek-300-normal.woff2",
  "jetbrains-mono-greek-400-normal.woff2",
  "jetbrains-mono-greek-500-normal.woff2",
  "jetbrains-mono-greek-700-normal.woff2",
  "jetbrains-mono-greek-800-normal.woff2",
  "jetbrains-mono-latin-300-normal.woff2",
  "jetbrains-mono-latin-400-normal.woff2",
  "jetbrains-mono-latin-500-normal.woff2",
  "jetbrains-mono-latin-700-normal.woff2",
  "jetbrains-mono-latin-800-normal.woff2",
  "jetbrains-mono-latin-ext-300-normal.woff2",
  "jetbrains-mono-latin-ext-400-normal.woff2",
  "jetbrains-mono-latin-ext-500-normal.woff2",
  "jetbrains-mono-latin-ext-700-normal.woff2",
  "jetbrains-mono-latin-ext-800-normal.woff2",
  "apple-touch-icon.png",
  "favicon-32.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "vb-192.png"
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('periodenlabor-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stale-while-revalidate: sofort aus dem Cache antworten, parallel aus dem Netz aktualisieren.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const key = req.mode === 'navigate' ? 'index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: true });
    const network = fetch(req).then(res => {
      if (res && res.ok) cache.put(key, res.clone());
      return res;
    }).catch(() => cached);
    return cached || network;
  }));
});
