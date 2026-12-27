// 특급 소방안전관리자 맞춤형 학습 플랫폼 오프라인 캐시 서비스 워커
// 본 파일은 정적 학습 페이지와 문제은행 JSON을 브라우저 캐시에 저장하여
// 오프라인 환경에서도 정상적으로 학습할 수 있도록 지원하는 표준 PWA 스크립트입니다.
const CACHE_NAME = "fire-safety-lms-js-d2cc15bc42";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./data/qbank_v2_1.js",
  "./data/qbank_v2_1.json",
  "./manifest.webmanifest",
  "./assets/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === "basic") {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
