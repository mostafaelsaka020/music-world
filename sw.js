/* =========================================================
   MUSIC WORLD - SERVICE WORKER
   ---------------------------------------------------------
   بيخلّي الموقع يتحفظ على الموبايل ويشتغل حتى لو النت قطع،
   وبيخلّي التطبيق يفتح أسرع.
   الاستراتيجية: الأحدث الأول (من النت)، ولو مفيش نت بيجيب النسخة المحفوظة.
   يعني لما تعدّل الموقع، التعديل بيظهر بعد التحديث العادي من غير تعقيد.
   لو غيّرت الكاش بالكامل، غيّر رقم VERSION تحت.
========================================================= */

const VERSION = 'v1';
const CORE_CACHE = 'music-world-core-' + VERSION;
const RUNTIME_CACHE = 'music-world-runtime-' + VERSION;

const CORE_FILES = [
    "about.html",
    "contact.html",
    "faq.html",
    "gallery.html",
    "index.html",
    "instruments.html",
    "learn.html",
    "pricing.html",
    "register.html",
    "store.html",
    "teachers.html",
    "thank-you.html",
    "style.css",
    "layout.js",
    "app.js",
    "instruments.js",
    "knowledge.js",
    "products.js",
    "manifest.webmanifest",
    "icons/icon-192.png",
    "icons/icon-512.png",
    "icons/apple-touch-icon.png",
    "icons/favicon-32.png"
];

// مواقع خارجية بنحفظ منها (الخطوط والأيقونات والصور)
const RUNTIME_HOSTS = [
    'images.unsplash.com',
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'cdnjs.cloudflare.com'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CORE_CACHE).then(cache =>
            Promise.all(CORE_FILES.map(file => cache.add(file).catch(() => null)))
        ).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys
                .filter(key => key.indexOf('music-world-') === 0 && key !== CORE_CACHE && key !== RUNTIME_CACHE)
                .map(key => caches.delete(key)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    // ملفات الموقع نفسه: الأحدث الأول، وبعدين المحفوظ
    if (url.origin === self.location.origin) {
        event.respondWith(
            fetch(request)
                .then(response => {
                    if (response && response.ok) {
                        const copy = response.clone();
                        caches.open(CORE_CACHE).then(cache => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() =>
                    caches.match(request).then(cached => {
                        if (cached) return cached;
                        if (request.mode === 'navigate') return caches.match('index.html');
                        return Response.error();
                    })
                )
        );
        return;
    }

    // الخطوط والأيقونات والصور من الخارج: المحفوظ الأول وبيتحدّث في الخلفية
    if (RUNTIME_HOSTS.indexOf(url.hostname) !== -1) {
        event.respondWith(
            caches.open(RUNTIME_CACHE).then(cache =>
                cache.match(request).then(cached => {
                    const network = fetch(request).then(response => {
                        if (response && (response.ok || response.type === 'opaque')) {
                            cache.put(request, response.clone());
                        }
                        return response;
                    }).catch(() => cached);
                    return cached || network;
                })
            )
        );
    }
});
