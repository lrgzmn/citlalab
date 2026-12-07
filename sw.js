/* Guarda la app en el teléfono para que abra sin internet.
   Cuando cambies algo (por ejemplo, al agregar una ficha), sube el número de VERSION
   para que todos reciban la actualización. El avance de los alumnos NO se borra al actualizar. */
var VERSION = 'repaso-v9-56';
var ARCHIVOS = ['./', 'index.html', 'css/styles.css', 'js/core.js', 'js/catalogo.js', 'js/art.js', 'js/personajes.js', 'js/sfx.js', 'js/store.js', 'js/app.js', 'js/lectura.js', 'js/extras.js', 'js/juegos2.js', 'js/juegos3.js', 'js/mascota_viva.js', 'js/juegos4.js', 'js/album.js', 'js/duelo.js', 'js/paseo.js', 'js/sensores.js', 'js/bolsillo.js', 'js/musica.js', 'js/cielo.js', 'js/cientificas.js', 'js/grupo.js', 'js/recorrido.js', 'js/creditos.js', 'js/aurora_vida.js', 'js/aurora_sonido.js', 'js/arte3d.js', 'maestro.html', 'data/lista.js', 'data/semana.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-latin-700-normal.woff2', 'fonts/opendyslexic-latin-400-normal.woff2', 'fonts/opendyslexic-latin-700-normal.woff2', 'fonts/nunito-latin-700-normal.woff2', 'fonts/nunito-latin-800-normal.woff2', 'fonts/nunito-latin-900-normal.woff2', 'fonts/lexend-latin-400-normal.woff2', 'fonts/lexend-latin-500-normal.woff2', 'fonts/lexend-latin-700-normal.woff2', 'fonts/atkinson-hyperlegible-next-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-next-latin-700-normal.woff2', 'img3d/a1.webp', 'img3d/a1b.webp', 'img3d/a1f.webp', 'img3d/a2.webp', 'img3d/a2b.webp', 'img3d/a2f.webp', 'img3d/a3.webp', 'img3d/a3b.webp', 'img3d/a3f.webp', 'img3d/ao1.webp', 'img3d/ao2.webp', 'img3d/ao3.webp', 'img3d/ao_cohete.webp', 'img3d/ao_f_foco.webp', 'img3d/ao_f_iman.webp', 'img3d/ao_pizarra.webp', 'img3d/ao_planeta.webp', 'img3d/ao_reloj.webp', 'img3d/ao_telescopio.webp', 'img3d/ar_audifonos.webp', 'img3d/ar_aureola.webp', 'img3d/ar_bata.webp', 'img3d/ar_calavera.webp', 'img3d/ar_corona.webp', 'img3d/ar_cosmo.webp', 'img3d/ar_gafas.webp', 'img3d/ar_gorro.webp', 'img3d/ar_heroeB.webp', 'img3d/ar_heroeF.webp', 'img3d/ar_lucha.webp', 'img3d/ar_matri.webp', 'img3d/ar_monito.webp', 'img3d/ar_mono.webp', 'img3d/ar_ushanka.webp', 'img3d/m1.webp', 'img3d/m1b.webp', 'img3d/m2.webp', 'img3d/m2b.webp', 'img3d/m3.webp', 'img3d/m3b.webp', 'img3d/mo1.webp', 'img3d/mo2.webp', 'img3d/mo3.webp', 'img3d/mo_q_balanza.webp', 'img3d/mo_q_cristales.webp', 'img3d/mo_q_molecula.webp', 'img3d/mo_q_pizarra.webp', 'img3d/mo_q_tabla.webp', 'img3d/mo_q_tubos.webp', 'img3d/mo_q_vaso.webp', 'img3d/mr_audifonos.webp', 'img3d/mr_aureola.webp', 'img3d/mr_bata.webp', 'img3d/mr_calavera.webp', 'img3d/mr_corona.webp', 'img3d/mr_cosmo.webp', 'img3d/mr_gafas.webp', 'img3d/mr_gorro.webp', 'img3d/mr_heroeB.webp', 'img3d/mr_heroeF.webp', 'img3d/mr_lucha.webp', 'img3d/mr_matri.webp', 'img3d/mr_monito.webp', 'img3d/mr_mono.webp', 'img3d/mr_ushanka.webp', 'img3d/mt1.webp', 'img3d/mt2.webp', 'img3d/mt3.webp', 'img3d/n1.webp', 'img3d/n1b.webp', 'img3d/n2.webp', 'img3d/n2b.webp', 'img3d/n3.webp', 'img3d/n3b.webp', 'img3d/no1.webp', 'img3d/no2.webp', 'img3d/no3.webp', 'img3d/o_b_cerebro.webp', 'img3d/o_b_corazon.webp', 'img3d/o_b_libro.webp', 'img3d/o_b_manzana.webp', 'img3d/o_b_pizarra.webp', 'img3d/o_microscopio.webp', 'img3d/o_planta.webp', 'img3d/o_trofeo.webp', 'img3d/r_audifonos.webp', 'img3d/r_aureola.webp', 'img3d/r_bata.webp', 'img3d/r_calavera.webp', 'img3d/r_corona.webp', 'img3d/r_cosmo.webp', 'img3d/r_gafas.webp', 'img3d/r_gorro.webp', 'img3d/r_heroeB.webp', 'img3d/r_heroeF.webp', 'img3d/r_lucha.webp', 'img3d/r_matri.webp', 'img3d/r_monito.webp', 'img3d/r_mono.webp', 'img3d/r_ushanka.webp', 'img3d/room_bio.webp', 'img3d/room_fis.webp', 'img3d/room_qui.webp'];
self.addEventListener('install', function (e) {
  /* Se guarda todo de una vez, incluido el contenido de las fichas (se lee de data/lista.js): así la app abre completa sin internet
     desde la primera vez, sin tener que abrirla dos veces con conexión. Si algún archivo de contenido falla, los demás se guardan igual. */
  e.waitUntil(caches.open(VERSION).then(function (c) {
    /* Los archivos de la app deben guardarse todos; las imágenes 3D se intentan una por una, para que una imagen que falte no frene la actualización. */
    var base = ARCHIVOS.filter(function (u) { return u.indexOf('img3d/') !== 0; }), imgs = ARCHIVOS.filter(function (u) { return u.indexOf('img3d/') === 0; });
    return c.addAll(base).then(function () { return Promise.all(imgs.map(function (u) { return c.add(u).catch(function () {}); })); }).then(function () {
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
