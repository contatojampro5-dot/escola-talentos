// Tourinho sem internet. Busca sempre a versão nova na rede; sem rede, usa a última guardada.
const V = "talentos-v10", BASE = ["./", "index.html", "art.js", "touro.js", "motor.js", "cpa.js", "cpa2.js", "cpa3.js", "cpaq.js", "cpaq2.js", "cpam.js", "cpam2.js", "cpak.js", "cpak2.js", "cpat.js", "cpat2.js", "simulados.js", "mapa.js", "cpror.js", "cpror2.js", "cproi.js", "itens.js", "exerc.js", "loop.js", "arisco.js", "sons.js", "app.js", "manifest.json", "tourinho-512.png", "nunito.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("talentos-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === "opaque") { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
