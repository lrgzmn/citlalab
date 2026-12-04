/* Guarda la app en el teléfono para que abra sin internet.
   Cuando cambies algo (por ejemplo, al agregar una ficha), sube el número de VERSION
   para que todos reciban la actualización. El avance de los alumnos NO se borra al actualizar. */
var VERSION = 'repaso-v9-38';
var ARCHIVOS = ['./', 'index.html', 'css/styles.css', 'js/core.js', 'js/catalogo.js', 'js/art.js', 'js/personajes.js', 'js/sfx.js', 'js/store.js', 'js/app.js', 'js/lectura.js', 'js/extras.js', 'js/juegos2.js', 'js/juegos3.js', 'js/mascota_viva.js', 'js/juegos4.js', 'js/album.js', 'js/duelo.js', 'js/paseo.js', 'js/sensores.js', 'js/bolsillo.js', 'js/musica.js', 'js/cielo.js', 'js/cientificas.js', 'js/grupo.js', 'js/recorrido.js', 'js/creditos.js', 'maestro.html',
  'data/lista.js', 'data/semana.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-latin-700-normal.woff2', 'fonts/opendyslexic-latin-400-normal.woff2', 'fonts/opendyslexic-latin-700-normal.woff2', 'fonts/nunito-latin-700-normal.woff2', 'fonts/nunito-latin-800-normal.woff2', 'fonts/nunito-latin-900-normal.woff2'];
self.addEventListener('install', function (e) {
  /* Se guarda todo de una vez, incluido el contenido de las fichas (se lee de data/lista.js): así la app abre completa sin internet
     desde la primera vez, sin tener que abrirla dos veces con conexión. Si algún archivo de contenido falla, los demás se guardan igual. */
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(ARCHIVOS).then(function () {
      return fetch('data/lista.js', { cache: 'no-cache' }).then(function (r) { return r.text(); }).then(function (t) {
        var fs = (t.match(/'data\/[^']+\.js'/g) || []).map(function (x) { return x.slice(1, -1); });
        return Promise.all(fs.map(function (u) { return c.add(u).catch(function () {}); }));
      }).catch(function () {});
    });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Primero intenta la red (para ver cambios nuevos; "no-cache" evita que el navegador sirva una copia vieja por unos minutos); si no hay internet, usa lo guardado.
   Las fichas de data/ ya se guardan al instalar; si agregas algún archivo nuevo, se guarda al abrirlo con internet. */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r && r.ok) { var copia = r.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copia); }); }
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
