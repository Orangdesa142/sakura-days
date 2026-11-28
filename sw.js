const CACHE = "sakura-days-v1";
const ASSETS = ["./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./img-05e77eecde.webp", "./img-20ae3eed95.webp", "./img-2e56fcc7f4.webp", "./img-3ccb8fdcf7.webp", "./img-4941d1ce8c.webp", "./img-549a6a8b78.webp", "./img-869d86f16b.webp", "./img-a471d5dd76.webp", "./img-a6539807be.webp", "./img-c0a8a273a9.webp", "./img-c0c7bde010.webp", "./img-e894a6bab0.webp", "./img-e94e919d12.png", "./img-ed3dd9f191.webp", "./img-f22e2aa0df.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))); });
