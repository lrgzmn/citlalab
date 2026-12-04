/* =========================================================
   PREMIO: PASEO EN KART (9-29)
   Reemplaza al antiguo "Gran premio de mascotas". Como la app no tiene servidor, las otras mascotas no eran jugadores
   de verdad, así que ya no hay carrera ni rivales: es un paseo libre y tranquilo, un premio por terminar una ronda perfecta.
   - No hay preguntas, ni cronómetro que castigue, ni forma de perder: salirse del camino solo va más lento.
   - Se maneja con los dos botones de abajo, deslizando el dedo sobre la pista o con las flechas del teclado.
   - Se recogen estrellitas (tres seguidas dan un turbo corto). Dura unos 45 segundos y solo da felicidad, no puntos.
   - El camino se dibuja en un lienzo, sin imágenes ni internet. Arte propio; no usa personajes ni elementos de otros juegos.
   ========================================================= */
VISTAS.paseo = { rt: 1 };

var ps = null;
var PS_T = 45;                      /* segundos que dura el paseo */
var PS_ZS = 8;                      /* metros por unidad de profundidad: el camino se ve unos 125 m por delante */

/* curvatura del camino en la distancia s (positiva = a la derecha); siempre igual, suave y sin tramos bruscos */
function psCurv(s) { return .55 * Math.sin(s / 210) + .35 * Math.sin(s / 95 + 1.7) + .15 * Math.sin(s / 41 + .4); }

function psReducido() { try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || !!(ST && ST.cfg && ST.cfg.mov); } catch (e) { return false; } }

/* piloto visto de espaldas: cabeza de color con casco y un detalle propio de cada materia */
function psPiloto(c, l, cr, casco) {
  var ex = '';
  if (cr === 'atomo') ex = '<ellipse cx="20" cy="19" rx="19" ry="6" fill="none" stroke="' + c + '" stroke-width="2" transform="rotate(-18 20 19)" opacity=".9"/><circle cx="36.5" cy="14.5" r="2.4" fill="' + c + '"/>';
  else if (cr === 'matraz') ex = '<circle cx="29" cy="5" r="2.4" fill="none" stroke="' + l + '" stroke-width="1.5"/><circle cx="33" cy="10" r="1.6" fill="none" stroke="' + l + '" stroke-width="1.4"/><circle cx="9" cy="7" r="1.5" fill="none" stroke="' + l + '" stroke-width="1.4"/>';
  else ex = '<path d="M13 9 Q9 6 7 2.5 M9.6 5.6 L6 6.2 M9.6 5.6 L9.2 2" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/><path d="M27 9 Q31 6 33 2.5 M30.4 5.6 L34 6.2 M30.4 5.6 L30.8 2" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/>';
  return '<svg viewBox="0 0 40 36" aria-hidden="true">' + ex + '<circle cx="20" cy="20" r="14" fill="' + c + '"/><ellipse cx="15" cy="14" rx="6" ry="3.6" fill="' + l + '" opacity=".6"/>' +
    '<path d="M6.2 21.5 A14 14 0 0 1 33.8 21.5 Q20 18.5 6.2 21.5Z" fill="' + casco + '"/><path d="M6.2 21.5 Q20 25 33.8 21.5" fill="none" stroke="' + mezclaHex(casco, '#000000', .35) + '" stroke-width="2.2" stroke-linecap="round"/>' +
    '<rect x="18.4" y="6.4" width="3.2" height="13" rx="1.2" fill="#fff" opacity=".6"/><ellipse cx="13.5" cy="11" rx="3.6" ry="1.8" fill="#fff" opacity=".45"/></svg>';
}
/* kart visto desde atrás, con un solo tubo de escape */
function psKart(c) {
  var d = mezclaHex(c, '#000000', .45), l = mezclaHex(c, '#ffffff', .35);
  return '<svg viewBox="0 0 60 40" aria-hidden="true"><rect x="2" y="14" width="11" height="24" rx="4" fill="#1b1d2a"/><rect x="47" y="14" width="11" height="24" rx="4" fill="#1b1d2a"/>' +
    '<rect x="9" y="3" width="42" height="5" rx="2" fill="' + d + '"/><rect x="14" y="7" width="3" height="7" fill="' + d + '"/><rect x="43" y="7" width="3" height="7" fill="' + d + '"/>' +
    '<path d="M10 30 L14 13 Q15 9 20 9 H40 Q45 9 46 13 L50 30 Q50 36 44 36 H16 Q10 36 10 30Z" fill="' + c + '" stroke="' + d + '" stroke-width="1.6"/>' +
    '<rect x="21" y="14" width="18" height="12" rx="6" fill="' + l + '" opacity=".55"/><rect x="26.5" y="30.5" width="7" height="5.5" rx="2.2" fill="#2a2f45"/><ellipse cx="30" cy="31" rx="2.6" ry="1.2" fill="#0f1220"/></svg>';
}

/* estrellas del paseo: grupos de tres en fila (si se recogen las tres, hay turbo) con un pequeño hueco entre grupos */
function psEstrellas() {
  var r = 12345, a = [], s = 70, lane = 0, g = 0;
  function rnd() { r = (r * 1103515245 + 12345) & 0x7fffffff; return r / 0x7fffffff; }
  while (s < 3200) {
    lane = Math.max(-.72, Math.min(.72, lane + (rnd() - .5) * 1.1));
    var dl = (rnd() - .5) * .34;
    for (var k = 0; k < 3; k++) a.push({ s: s + k * 9, lane: Math.max(-.8, Math.min(.8, lane + dl * k)), g: g, got: false });
    g++; s += 27 + 38 + rnd() * 30;
  }
  return a;
}

function iniciarPaseo() {
  psParar();
  var s = cur();
  ps = { s: 0, px: 0, v: 0, t: 0, estrellas: psEstrellas(), n: 0, grupo: {}, turbo: 0, dir: 0, tocar: 0, tecla: 0, listo: false, fin: false, raf: 0, ultimo: 0, rumbo: 0,
    et0: etapa(s), cv: null, g: null, cw: 0, ch: 0, dpr: 1, off: null, hwv: null, ys: [] };
  go('paseo'); psConstruye();
}
function psParar() { if (ps && ps.raf) { cancelAnimationFrame(ps.raf); ps.raf = 0; } }

function psConstruye() {
  var m = MAT[ST.activa], col = colorDe(cur()), c = col.c === 'galaxia' ? '#8b4fd8' : col.c, l = col.l || mezclaHex(c, '#ffffff', .4);
  var esc = $('ps-escena'); esc.querySelectorAll('.pskart,.psstart').forEach(function (x) { x.remove(); });
  var k = el('div', 'pskart'); k.id = 'ps-kart';
  k.innerHTML = '<span class="kdrv">' + psPiloto(c, l, m.creature, mezclaHex(m.brand, '#000000', .1)) + '</span><div class="kro">' + psKart(m.brand) + '</div><span class="kflama"></span>';
  esc.appendChild(k);
  var st = el('button', 'psstart'); st.type = 'button'; st.innerHTML = '<b>¡Listos!</b><span>Toca para arrancar</span>'; esc.appendChild(st);
  st.onclick = function () { if (ps.listo) return; ps.listo = true; ps.ultimo = 0; st.remove(); SFX.up(); say(cur().name + ': ¡A pasear!'); $('ps-msg').textContent = 'Recoge estrellas. Salirte del camino solo te hace ir más despacio.'; ps.raf = requestAnimationFrame(psPaso); };
  ps.cv = $('ps-cv'); ps.g = ps.cv.getContext('2d'); ps.cw = 0; ps.ch = 0;
  $('ps-pr').style.width = '0%'; $('ps-cnt').textContent = '0 ★'; $('ps-msg').textContent = 'Mantén tu kart en el camino y recoge estrellas.';
  psDibuja(); psKartPos();
}

/* ---------- movimiento ---------- */
function psPaso(now) {
  if (!ps || vistaActual !== 'paseo' || ps.fin) { if (ps) ps.raf = 0; return; }
  var dt = ps.ultimo ? Math.min(.05, (now - ps.ultimo) / 1000) : .016; ps.ultimo = now;
  var lento = !!(ST.cfg && ST.cfg.lento), red = psReducido(), base = lento ? 19 : red ? 24 : 30;
  var steer = ps.tocar || ps.dir || ps.tecla;
  var fuera = Math.abs(ps.px) > 1;
  var vObj = base * (fuera ? .55 : 1) * (ps.turbo > 0 ? 1.45 : 1);
  ps.v += (vObj - ps.v) * Math.min(1, dt * 3);
  var s0 = ps.s; ps.s += ps.v * dt; ps.t += dt;
  /* dirección: la curva empuja un poco hacia afuera y un imán muy suave devuelve al centro */
  ps.px += steer * 1.45 * dt - psCurv(ps.s) * ps.v * .0165 * dt - ps.px * .22 * dt;
  if (ps.px > 1.3) ps.px = 1.3; if (ps.px < -1.3) ps.px = -1.3;
  ps.rumbo += psCurv(ps.s) * ps.v * dt * .0009;
  if (ps.turbo > 0) ps.turbo -= dt;
  /* estrellas */
  for (var i = 0; i < ps.estrellas.length; i++) {
    var e = ps.estrellas[i]; if (e.got || e.s < s0 - 2) continue; if (e.s > ps.s + 3) break;
    if (e.s >= s0 - 1.2 && e.s <= ps.s + 1.2 && Math.abs(ps.px - e.lane) < .34) {
      e.got = true; ps.n++; ps.grupo[e.g] = (ps.grupo[e.g] || 0) + 1; $('ps-cnt').textContent = ps.n + ' ★';
      SFX.pop(); vibra(12);
      if (ps.grupo[e.g] === 3 && !lento) { ps.turbo = 2.2; SFX.up(); flotar('¡Turbo!'); }
    }
  }
  $('ps-pr').style.width = Math.min(100, ps.t / PS_T * 100).toFixed(1) + '%';
  psDibuja(); psKartPos();
  if (ps.t >= PS_T) { psTermina(); return; }
  ps.raf = requestAnimationFrame(psPaso);
}
function psKartPos() {
  var k = $('ps-kart'); if (!k || !ps) return;
  var steer = ps.listo ? (ps.tocar || ps.dir || ps.tecla) : 0, red = psReducido();
  k.style.transform = 'translateX(-50%) rotate(' + (red ? 0 : (steer * 5).toFixed(1)) + 'deg)';
  k.classList.toggle('turbo', ps.turbo > 0);
}
function psTermina() {
  ps.fin = true; psParar();
  var s = cur(); actualizarTiempo(s); s.feli = Math.min(100, s.feli + 3 + Math.min(4, Math.floor(ps.n / 4))); guardar(); renderPet(); reaccion();
  var n = ps.n;
  fin({ titulo: n >= 12 ? '¡Qué buen paseo!' : '¡Paseo terminado!', et0: ps.et0, festejo: n >= 8,
    filas: [['Estrellas recogidas', String(n)], ['Felicidad', cur().name + ' se divirtió']] });
}

/* ---------- dibujo ---------- */
function psTam() {
  var m = ps.cv.parentNode, w = m.clientWidth, h = m.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
  if (w !== ps.cw || h !== ps.ch || d !== ps.dpr) { ps.cv.width = Math.max(1, Math.round(w * d)); ps.cv.height = Math.max(1, Math.round(h * d)); ps.cw = w; ps.ch = h; ps.dpr = d; ps.off = new Float32Array(h + 2); ps.hwv = new Float32Array(h + 2); }
  ps.g.setTransform(ps.dpr, 0, 0, ps.dpr, 0, 0);
}
function psDibuja() {
  if (!ps || !ps.cv || !ps.cv.isConnected) return;
  psTam(); var g = ps.g, w = ps.cw, h = ps.ch; if (w < 10 || h < 10) return;
  var hz = Math.round(h * .42), alto = h - hz, mat = MAT[ST.activa], s = ps.s, y, t;
  /* cielo, sol y colinas que se mueven despacio con las curvas */
  var gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#3f98ee'); gr.addColorStop(1, '#cfeaff'); g.fillStyle = gr; g.fillRect(0, 0, w, hz + 1);
  g.fillStyle = '#fff4b8'; g.beginPath(); g.arc(w * .8, hz * .42, hz * .17, 0, 6.3); g.fill();
  var dx = -ps.rumbo * w * 2.2, capas = [['#7fb2dd', .34, .016, .21], ['#4f9a73', .22, .028, .5]];
  capas.forEach(function (c) {
    g.fillStyle = c[0]; g.beginPath(); g.moveTo(0, hz);
    for (var x = 0; x <= w; x += 6) { var u = (x + dx * c[3]) / w * 6.28; g.lineTo(x, hz - hz * (c[1] + Math.sin(u * 1.1 + 1) * c[2] * 6 + Math.sin(u * 2.7) * c[2] * 2.5)); }
    g.lineTo(w, hz); g.closePath(); g.fill();
  });
  /* camino: de cerca a lejos, acumulando la curva */
  var gras = mat.creature === 'atomo' ? ['#2f7a5a', '#2a6f52'] : mat.creature === 'matraz' ? ['#3a7a55', '#336f4d'] : ['#3f8f4f', '#378547'];
  var cx = 0, dcx = 0, zPrev = 0, lejos = hz;
  for (y = h - 1; y > hz; y--) {
    t = (y - hz) / alto; var dc = 1 / (t + .06), z = (dc - 1 / 1.06) * PS_ZS, dz = z - zPrev; zPrev = z;
    dcx += psCurv(s + z) * dz * .00028; cx += dcx * dz;
    var hw = .52 * w / dc, centro = w / 2 + cx * hw * 150 - ps.px * hw;
    ps.off[y] = centro; ps.hwv[y] = hw;
    var b1 = Math.floor((s + z) / 9) % 2, b2 = Math.floor((s + z) / 4.5) % 2;
    g.fillStyle = gras[b1]; g.fillRect(0, y, w, 1);
    g.fillStyle = b2 ? '#e5484d' : '#ffffff'; g.fillRect(centro - hw * 1.14, y, hw * 2.28, 1);
    g.fillStyle = b1 ? '#3a4062' : '#434a70'; g.fillRect(centro - hw, y, hw * 2, 1);
    if (b1) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(centro - hw * .02, y, hw * .04, 1); }
  }
  /* árboles a los lados y estrellas, de lejos a cerca */
  var obj = [], z0 = Math.floor(s / 16) * 16, k, zz;
  for (k = 0; k < 9; k++) { zz = z0 + k * 16 + 16; obj.push({ tipo: 'a', d: zz - s, lado: (Math.floor(zz / 16) % 2 ? 1 : -1), extra: 1.55 + (Math.floor(zz / 16) % 3) * .35 }); }
  for (k = 0; k < ps.estrellas.length; k++) { var e = ps.estrellas[k]; if (e.got || e.s < s) continue; if (e.s - s > 125) break; obj.push({ tipo: 'e', d: e.s - s, lane: e.lane }); }
  obj.sort(function (a, b) { return b.d - a.d; });
  obj.forEach(function (o) {
    if (o.d < .5 || o.d > 125) return;
    var tt = 1 / (o.d / PS_ZS + 1 / 1.06) - .06; if (tt <= .01) return;
    var yy = hz + tt * alto, yi = Math.max(hz + 1, Math.min(h - 1, Math.round(yy))), hw = ps.hwv[yi], c0 = ps.off[yi];
    if (o.tipo === 'a') {
      var xx = c0 + o.lado * hw * o.extra, r = hw * .55;
      g.fillStyle = '#6b4a2b'; g.fillRect(xx - r * .1, yy - r * .55, r * .2, r * .55);
      g.fillStyle = mat.creature === 'matraz' ? '#5aa87a' : '#2f8f4f'; g.beginPath(); g.moveTo(xx, yy - r * 1.7); g.lineTo(xx + r * .55, yy - r * .5); g.lineTo(xx - r * .55, yy - r * .5); g.closePath(); g.fill();
      g.fillStyle = mat.creature === 'matraz' ? '#4d9a6c' : '#3aa35c'; g.beginPath(); g.moveTo(xx, yy - r * 1.3); g.lineTo(xx + r * .65, yy - r * .15); g.lineTo(xx - r * .65, yy - r * .15); g.closePath(); g.fill();
    } else {
      var xs = c0 + o.lane * hw, rr = Math.max(3, hw * .17), ys = yy - rr * 1.15;
      var gl = g.createRadialGradient(xs, ys, 0, xs, ys, rr * 2.2); gl.addColorStop(0, 'rgba(255,240,150,.55)'); gl.addColorStop(1, 'rgba(255,240,150,0)'); g.fillStyle = gl; g.beginPath(); g.arc(xs, ys, rr * 2.2, 0, 6.3); g.fill();
      g.fillStyle = '#ffd84a'; g.strokeStyle = '#d99a00'; g.lineWidth = Math.max(1, rr * .12); g.beginPath();
      for (var p = 0; p < 10; p++) { var an = -1.5708 + p * .6283, rd = p % 2 ? rr * .48 : rr; g.lineTo(xs + Math.cos(an) * rd, ys + Math.sin(an) * rd); }
      g.closePath(); g.fill(); g.stroke();
    }
  });
  /* líneas de velocidad con el turbo */
  if (ps.turbo > 0 && !psReducido()) { g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.5; for (k = 0; k < 7; k++) { var xl = (k * 97 + ps.s * 40) % w, yl = hz + ((k * 53 + ps.s * 70) % alto); g.beginPath(); g.moveTo(xl, yl); g.lineTo(xl + (xl - w / 2) * .12, yl + 14); g.stroke(); } }
}

/* ---------- controles ---------- */
(function () {
  function ata(id, d) {
    var b = $(id), on = function (e) { if (e.cancelable) e.preventDefault(); if (ps) ps.dir = d; b.classList.add('on'); }, off = function () { if (ps && ps.dir === d) ps.dir = 0; b.classList.remove('on'); };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off);
    b.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { on(e); } }); b.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') off(); });
  }
  ata('ps-izq', -1); ata('ps-der', 1);
  var esc = $('ps-escena');
  function toca(e) { if (!ps || !ps.listo) return; var r = esc.getBoundingClientRect(); ps.tocar = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) / .22)); }
  esc.addEventListener('pointerdown', function (e) { if (e.target.closest('.psstart')) return; toca(e); try { esc.setPointerCapture(e.pointerId); } catch (x) {} });
  esc.addEventListener('pointermove', function (e) { if (ps && ps.tocar !== 0 || e.buttons) toca(e); });
  ['pointerup', 'pointercancel'].forEach(function (n) { esc.addEventListener(n, function () { if (ps) ps.tocar = 0; }); });
  document.addEventListener('keydown', function (e) { if (!ps || vistaActual !== 'paseo') return; if (e.key === 'ArrowLeft' || e.key === 'a') ps.tecla = -1; else if (e.key === 'ArrowRight' || e.key === 'd') ps.tecla = 1; });
  document.addEventListener('keyup', function (e) { if (!ps) return; if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'ArrowRight' || e.key === 'd') ps.tecla = 0; });
  $('ps-exit').onclick = function () { psParar(); go('home'); renderPet(); };
  window.addEventListener('resize', function () { setTimeout(function () { if (ps && vistaActual === 'paseo' && !ps.raf) psDibuja(); }, 80); });
  var g0 = go; go = function (v) { if (v !== 'paseo') psParar(); g0(v); };
})();
