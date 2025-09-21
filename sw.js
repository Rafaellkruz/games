const CACHE_NAME = 'arcade-pwa-v1';
// Lista de arquivos que compõem o "app shell"
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/assets/icons/icon-192x192.png',
    '/assets/icons/icon-512x512.png'
];

// Evento de Instalação: Salva os arquivos em cache
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Cache aberto');
                return cache.addAll(urlsToCache);
            })
    );
});

// Evento de Fetch: Intercepta as requisições
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Se o recurso estiver no cache, retorna ele.
                if (response) {
                    return response;
                }
                // Senão, busca na rede.
                return fetch(event.request);
            })
    );
});