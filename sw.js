// ===== Service worker: keeps a copy of the app on the phone =====
// The mountain often has weak or no cell signal. This little helper saves
// the app's files the first time you open it, then serves those saved copies
// whenever the network isn't available. (GPS itself never needs the internet.)

const CACHE = 'snowbowl-v6';                       // change the number when you update the app
const TILES = 'snowbowl-tiles';                    // satellite photos (kept across app updates)
const FILES = ['./', 'index.html', 'manifest.json', 'icon.png', 'trailmap.jpg'];

// When installed: download and save all the app files.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

// When activated: throw away saved copies from older app versions (but keep the photos).
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== TILES).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;

  // Satellite photos never change, so use the saved copy first (saves data and works offline).
  // If we don't have it yet, download it and save it for next time.
  if (url.includes('arcgisonline.com')) {
    e.respondWith(
      caches.open(TILES).then(c => c.match(url).then(hit => hit || fetch(e.request).then(res => { c.put(url, res.clone()); return res; })))
    );
    return;
  }

  // Everything else: try the network first (to get updates), fall back to the saved copy.
  e.respondWith(
    fetch(e.request)
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
