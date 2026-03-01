const CACHE_NAME = 'sahl-erp-v3';
const ASSETS_TO_CACHE = [
    'index.html',
    'manifest.json',
    'libs/tailwindcss.js',
    'libs/chart.js',
    'libs/html2pdf.bundle.min.js',
    'libs/xlsx.full.min.js',
    'libs/fontawesome/css/all.min.css',
    'libs/css/tajawal.css',
    'libs/fonts/tajawal-regular.woff2',
    'libs/fonts/tajawal-bold.woff2'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        }).catch(() => {
            return caches.match('index.html');
        })
    );
});
