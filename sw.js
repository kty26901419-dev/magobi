/* 마고비 · 마사지비교앱 PWA — Service Worker
 * - 앱 셸(index.html·manifest)은 network-first로 최신 파일을 우선 받고, 오프라인일 때 캐시를 씁니다.
 * - 아이콘·분위기 이미지(icons/*, assets/mood_*.jpg)는 cache-first로 미리 받아 둔 파일을 바로 씁니다.
 * - 외부 호스트(매장 사진 등 다른 출처 이미지)는 가로채지 않고 그대로 통과(pass-through)시킵니다.
 * - 앱을 새로 배포할 때는 아래 CACHE_NAME 버전을 올려 주세요 (예: magobi-v3-1).
 */
const CACHE_NAME = 'magobi-v7-0';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './assets/mood_thai.jpg',
  './assets/mood_viet.jpg',
  './assets/mood_china.jpg',
  './assets/mood_aroma.jpg',
  './assets/mood_swedish.jpg',
  './assets/mood_couple.jpg',
  './assets/mood_foot.jpg',
  './assets/mood_sports.jpg'
];
/* 새 버전 설치 중 미리 받을 때는 HTTP 캐시(max-age=600)보다 네트워크를 우선해 최신 파일을 받는다 */
const PRECACHE_REQUESTS = PRECACHE_URLS.map(function (url) {
  return new Request(url, { cache: 'reload' });
});

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE_REQUESTS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(
          keys.filter(function (key) { return key !== CACHE_NAME; })
              .map(function (key) { return caches.delete(key); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

function isShellRequest(request, url) {
  if (request.mode === 'navigate') return true;
  const path = url.pathname;
  return path.endsWith('/') || path.endsWith('/index.html') || path.endsWith('/manifest.webmanifest');
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  /* 다른 호스트(외부 매장 사진 등)는 가로채지 않고 그대로 통과 */
  if (url.origin !== self.location.origin) return;

  /* network-first: HTML 셸과 manifest */
  if (isShellRequest(request, url)) {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match('./index.html');
        });
      })
    );
    return;
  }

  /* cache-first: 아이콘·분위기 이미지 등 같은 출처 정적 자산 */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;

      return fetch(request).then(function (response) {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return Response.error();
      });
    })
  );
});
