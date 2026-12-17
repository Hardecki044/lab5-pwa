const CACHE_NAME = 'my-pwa-v1';

// Список файлов для кэширования при установке
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/main.js',
  './manifest.json',
  './images/logo.png',
  './images/icon-192x192.png',
  './images/icon-512x512.png'
];

// Установка: кэшируем все статические ресурсы
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
});

// Активация: удаляем старые версии кэша
self.addEventListener('activate', (event) => {
  const validCaches = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !validCaches.includes(key))
          .map((key) => caches.delete(key))
      )
    )
  );
});

// Перехват запросов (Cache First): сначала кэш, при отсутствии — сеть
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});