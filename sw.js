const CACHE = "minifox-v12-jyotish";
const CORE = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./support.html",
  "./changelog.html",
  "./privacy.html",
  "./terms.html",
  "./favicon.png",
  "./assets/ai-studio-icon.png",
  "./og-image.jpg",
  "./ai-studio/",
  "./ai-studio.css",
  "./ai-studio.js",
  "./studio-content.js",
  "./keity-content.js",
  "./keity.html",
  "./keity-privacy.html",
  "./keity.css",
  "./nutricheck-content.js",
  "./nutricheck.html",
  "./nutricheck-privacy.html",
  "./nutricheck.css",
  "./assets/nutricheck-icon.png",
  "./jyotish.html", "./jyotish-privacy.html", "./jyotish-content.js", "./jyotish.css", "./assets/jyotish-icon.png"
];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE)).catch(() => Promise.resolve())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if ((url.pathname === "/updates/keity.json" || url.pathname === "/updates/nutricheck.json" || url.pathname === "/updates/jyotish.json")) { event.respondWith(fetch(event.request, {cache:"no-store"})); return; }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        if (response.ok) caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});



