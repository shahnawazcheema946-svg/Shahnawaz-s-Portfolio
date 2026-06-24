const CACHE_NAME = "v1_portfolio";

self.addEventListener('install', e => {
    //console.log('installing service worker!!');
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll([
                './3d/3d_stephane.glb'
            ])
            .then(() => self.skipWaiting());
        })
    );
});

self.addEventListener('activate', event => {
    //console.log('activating service worker');
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
