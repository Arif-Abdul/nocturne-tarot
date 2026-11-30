/* NOCTURNE service worker — makes the site installable and fully offline. */
const VERSION = "nocturne-v1";
const SHELL = [
  "./favicon.png",
  "./fonts/cinzel-400-500.woff2",
  "./fonts/cormorant-400-500.woff2",
  "./fonts/cormorant-italic-400.woff2",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./images/card-back.webp",
  "./images/chariot.webp",
  "./images/cups-01.webp",
  "./images/cups-02.webp",
  "./images/cups-03.webp",
  "./images/cups-04.webp",
  "./images/cups-05.webp",
  "./images/cups-06.webp",
  "./images/cups-07.webp",
  "./images/cups-08.webp",
  "./images/cups-09.webp",
  "./images/cups-10.webp",
  "./images/cups-11.webp",
  "./images/cups-12.webp",
  "./images/cups-13.webp",
  "./images/cups-14.webp",
  "./images/death.webp",
  "./images/devil.webp",
  "./images/emperor.webp",
  "./images/empress.webp",
  "./images/fool.webp",
  "./images/hanged-man.webp",
  "./images/hermit.webp",
  "./images/hierophant.webp",
  "./images/high-priestess.webp",
  "./images/judgement.webp",
  "./images/justice.webp",
  "./images/lovers.webp",
  "./images/magician.webp",
  "./images/moon.webp",
  "./images/pentacles-01.webp",
  "./images/pentacles-02.webp",
  "./images/pentacles-03.webp",
  "./images/pentacles-04.webp",
  "./images/pentacles-05.webp",
  "./images/pentacles-06.webp",
  "./images/pentacles-07.webp",
  "./images/pentacles-08.webp",
  "./images/pentacles-09.webp",
  "./images/pentacles-10.webp",
  "./images/pentacles-11.webp",
  "./images/pentacles-12.webp",
  "./images/pentacles-13.webp",
  "./images/pentacles-14.webp",
  "./images/star.webp",
  "./images/strength.webp",
  "./images/sun.webp",
  "./images/swords-01.webp",
  "./images/swords-02.webp",
  "./images/swords-03.webp",
  "./images/swords-04.webp",
  "./images/swords-05.webp",
  "./images/swords-06.webp",
  "./images/swords-07.webp",
  "./images/swords-08.webp",
  "./images/swords-09.webp",
  "./images/swords-10.webp",
  "./images/swords-11.webp",
  "./images/swords-12.webp",
  "./images/swords-13.webp",
  "./images/swords-14.webp",
  "./images/temperance.webp",
  "./images/tower.webp",
  "./images/wands-01.webp",
  "./images/wands-02.webp",
  "./images/wands-03.webp",
  "./images/wands-04.webp",
  "./images/wands-05.webp",
  "./images/wands-06.webp",
  "./images/wands-07.webp",
  "./images/wands-08.webp",
  "./images/wands-09.webp",
  "./images/wands-10.webp",
  "./images/wands-11.webp",
  "./images/wands-12.webp",
  "./images/wands-13.webp",
  "./images/wands-14.webp",
  "./images/wheel-of-fortune.webp",
  "./images/world.webp",
  "./manifest.webmanifest",
  "./index.html",
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => Promise.allSettled(SHELL.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", event => {
  if (event.data === "skip-waiting") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(VERSION).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => hit);
    })
  );
});
