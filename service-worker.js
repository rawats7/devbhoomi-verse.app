const CACHE_NAME = 'devbhoomi-tunes-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/songs/bedu.mp3',   // add all your songs here
  '/songs/chaita.mp3',
  '/images/bedu.jpg',
  '/images/chaita.jpg',
  '/images/icon-192.png',
  '/images/icon-512.png'
];

// Install SW & cache files
self.addEventListener('install', e=>{
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache=>{
      return cache.addAll(urlsToCache);
    })
  );
});

// Fetch from cache first, then network
self.addEventListener('fetch', e=>{
  e.respondWith(
    caches.match(e.request).then(res=>{
      return res || fetch(e.request);
    })
  );
});

// Activate & cleanup old caches
self.addEventListener('activate', e=>{
  e.waitUntil(
    caches.keys().then(keys=>{
      return Promise.all(keys.map(key=>{
        if(key!==CACHE_NAME) return caches.delete(key);
      }))
    })
  );
});