// EcoHeroes Service Worker — Cache-first for assets, network-first for API
const CACHE = 'ecoheroes-v1';

const STATIC_ASSETS = [
    '/',
    '/manifest.json',
];

// Install: pre-cache shell
self.addEventListener('install', (e) => {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE).then(cache => cache.addAll(STATIC_ASSETS))
    );
});

// Activate: wipe old caches
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

// Fetch strategy
self.addEventListener('fetch', (e) => {
    const { request } = e;
    const url = new URL(request.url);

    // Never cache API calls or Next.js internals
    if (url.pathname.startsWith('/api') || url.pathname.startsWith('/_next')) {
        e.respondWith(fetch(request));
        return;
    }

    // Cache-first for everything else (images, fonts, pages)
    e.respondWith(
        caches.match(request).then(cached => {
            if (cached) return cached;
            return fetch(request).then(response => {
                if (!response || response.status !== 200 || response.type === 'opaque') {
                    return response;
                }
                const clone = response.clone();
                caches.open(CACHE).then(cache => cache.put(request, clone));
                return response;
            }).catch(() => caches.match('/'));  // offline fallback to shell
        })
    );
});
