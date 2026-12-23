/* Leadership Academy courses: offline support.
   SHELL: the App itself (pages, data, images, fonts), saved on install and refreshed when online.
   MEDIA: videos and posters, saved when the learner presses "Download for offline use". */
const VERSION = '4c0ecaad35';
const SHELL = 'wls-shell-' + VERSION;
const MEDIA = 'wls-media-v2';
const SHELL_FILES = ["./", "index.html", "app.css", "app.js", "i18n.js", "toolkit.js", "data/toolkit.js", "data/sync.js", "manifest.webmanifest", "data/catalog.json", "data/catalog.ar.json", "data/media.json", "data/m/F1.ar.json", "data/m/F1.json", "data/m/F2.ar.json", "data/m/F2.json", "data/m/F3.ar.json", "data/m/F3.json", "data/m/F4.ar.json", "data/m/F4.json", "data/m/R1.json", "data/m/R2.json", "data/m/R3.json", "data/m/R4.json", "data/m/S1.1.ar.json", "data/m/S1.1.json", "data/m/S1.2.ar.json", "data/m/S1.2.json", "data/m/S1.3.ar.json", "data/m/S1.3.json", "data/m/S1.4.ar.json", "data/m/S1.4.json", "data/m/S1.5.ar.json", "data/m/S1.5.json", "data/m/S1.6.ar.json", "data/m/S1.6.json", "data/m/S2.1.ar.json", "data/m/S2.1.json", "data/m/S2.2.ar.json", "data/m/S2.2.json", "data/m/S2.3.ar.json", "data/m/S2.3.json", "data/m/S2.4.ar.json", "data/m/S2.4.json", "data/m/S2.5.ar.json", "data/m/S2.5.json", "data/m/S2.6.ar.json", "data/m/S2.6.json", "data/m/S2.7.ar.json", "data/m/S2.7.json", "data/m/S3.1.ar.json", "data/m/S3.1.json", "data/m/S3.2.ar.json", "data/m/S3.2.json", "data/m/S3.3.ar.json", "data/m/S3.3.json", "data/m/S3.4.ar.json", "data/m/S3.4.json", "data/m/S3.5.ar.json", "data/m/S3.5.json", "data/m/S3.6.ar.json", "data/m/S3.6.json", "data/m/S3.7.ar.json", "data/m/S3.7.json", "data/m/S3.8.ar.json", "data/m/S3.8.json", "data/m/S4.1.ar.json", "data/m/S4.1.json", "data/m/S4.2.ar.json", "data/m/S4.2.json", "data/m/S4.3.ar.json", "data/m/S4.3.json", "data/m/S4.4.ar.json", "data/m/S4.4.json", "data/m/S4.5.ar.json", "data/m/S4.5.json", "data/m/S5.1.ar.json", "data/m/S5.1.json", "data/m/S5.2.ar.json", "data/m/S5.2.json", "data/m/S5.3.ar.json", "data/m/S5.3.json", "data/m/S5.4.ar.json", "data/m/S5.4.json", "data/m/S5.5.ar.json", "data/m/S5.5.json", "data/m/START.ar.json", "data/m/START.json", "img/averroes.png", "img/cover_F.jpg", "img/cover_R.jpg", "img/cover_S1.jpg", "img/cover_S2.jpg", "img/cover_S3.jpg", "img/cover_S4.jpg", "img/cover_S5.jpg", "img/cover_start.jpg", "img/icon-192.png", "img/icon-512.png", "img/m_F1.jpg", "img/m_F2.jpg", "img/m_F3.jpg", "img/m_F4.jpg", "img/m_R1.jpg", "img/m_R2.jpg", "img/m_R3.jpg", "img/m_R4.jpg", "img/m_S1.1.jpg", "img/m_S1.2.jpg", "img/m_S1.3.jpg", "img/m_S1.4.jpg", "img/m_S1.5.jpg", "img/m_S1.6.jpg", "img/m_S2.1.jpg", "img/m_S2.2.jpg", "img/m_S2.3.jpg", "img/m_S2.4.jpg", "img/m_S2.5.jpg", "img/m_S2.6.jpg", "img/m_S2.7.jpg", "img/m_S3.1.jpg", "img/m_S3.2.jpg", "img/m_S3.3.jpg", "img/m_S3.4.jpg", "img/m_S3.5.jpg", "img/m_S3.6.jpg", "img/m_S3.7.jpg", "img/m_S3.8.jpg", "img/m_S4.1.jpg", "img/m_S4.2.jpg", "img/m_S4.3.jpg", "img/m_S4.4.jpg", "img/m_S4.5.jpg", "img/m_S5.1.jpg", "img/m_S5.2.jpg", "img/m_S5.3.jpg", "img/m_S5.4.jpg", "img/m_S5.5.jpg", "img/m_START.jpg", "img/wls.png", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", "fonts/instrument-serif-latin-400-italic.woff2", "fonts/instrument-serif-latin-400-normal.woff2", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-500-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/inter-latin-700-normal.woff2", "fonts/noto-naskh-arabic-arabic-500-normal.woff2", "fonts/noto-naskh-arabic-arabic-600-normal.woff2", "fonts/playfair-digits.woff2"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith('wls-shell-') && k !== SHELL) || (k.startsWith('wls-media-') && k !== MEDIA)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function rangeFrom(cached, range) {
  const buf = await cached.arrayBuffer(); const size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range || '') || [];
  let start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : size - 1;
  if (!m[1] && m[2]) { start = size - +m[2]; end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': cached.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${size}`,
    'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  const path = url.pathname;
  // Videos: play the saved copy if there is one (with range support), otherwise stream from the web.
  if (/\.mp4$/i.test(path)) {
    e.respondWith((async () => {
      const hit = await caches.match(path, { ignoreSearch: true });
      if (hit) return req.headers.get('range') ? rangeFrom(hit, req.headers.get('range')) : hit;
      return fetch(req);
    })());
    return;
  }
  // Pages, code and data: use the web when online so updates arrive; fall back to the saved copy offline.
  if (req.mode === 'navigate' || /\.(html|js|css|json)$/i.test(path) || path.endsWith('/')) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok) { const c = await caches.open(SHELL); c.put(req.mode === 'navigate' ? './' : req, res.clone()); }
        return res;
      } catch (x) {
        return (await caches.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? caches.match('./') : Response.error());
      }
    })());
    return;
  }
  // Images, fonts, documents: saved copy first.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok && !/\.(jpg|docx|vtt)$/i.test(path)) caches.open(SHELL).then(c => c.put(req, res.clone()));
    return res;
  })));
});
