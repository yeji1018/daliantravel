// 대련 여행 페이지 오프라인 보관용: 한 번 열어두면 인터넷이 끊겨도 마지막으로 받은 페이지를 보여줌
const CACHE = "dalian-v1";
const PAGE = "dalian.html";
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.add(PAGE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !url.pathname.endsWith(PAGE)) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(PAGE, copy)); return r; }).catch(() => caches.match(PAGE)));
});
