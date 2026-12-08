/* =========================================================
   AURORA VIVA (9-43)
   Detalles de vida de la mascota y del cuarto en el tema Aurora. Todo se dibuja con código (sin archivos ni internet) y se apaga solo con
   "Menos movimiento", con otro tema, al salir de la app o cuando la mascota duerme.
   1 · La ciencia se ve moverse: Neurina manda un impulso de luz por el axón, Atomina tiene un electrón con cola de cometa que recorre su órbita
       y Matracina suelta burbujas en el líquido y un poco de vapor por el cuello.
   2 · La mirada sigue al dedo: los ojos miran hacia donde tocas y la mascota se inclina un poquito.
   3 · Reacciones con emoción: cada acierto enciende una estrella en la ventana del cuarto (con un anillo de luz suave); con una racha de 5 cruza
       una cinta de aurora. Al fallar no se pone triste: se inclina y la envuelve una luz tranquila.
   4 · Dormir con estrellas: las "z" se vuelven estrellitas que flotan, el cuarto se oscurece y la luz respira despacio (estilos en styles.css).
   ========================================================= */
var AV = { raf: 0, last: 0, fx: null, fw: null, kind: '', vis: 0, key: '', e: {}, g: {}, ev: null, racha: 0, ac: {}, dia: '', mx: { x: 0, y: 0, tx: 0, ty: 0, t: 0, act: false }, inc: 0 };
var AV_NS = 'http://www.w3.org/2000/svg';
var AV_VENT = [[8, 14], [20, 24], [10, 32], [30, 30], [42, 32], [44, 24], [24, 8]];   /* lugares de las estrellas en la ventana (relativos a su esquina) */

function avMk(tag, attrs, padre) {
  var e = document.createElementNS(AV_NS, tag);
  for (var k in attrs) e.setAttribute(k, attrs[k]);
  if (padre) padre.appendChild(e); return e;
}
function avEstrella(x, y, r) {
  return 'M' + x + ' ' + (y - r) + ' Q' + (x + r * .16) + ' ' + (y - r * .16) + ' ' + (x + r) + ' ' + y + ' Q' + (x + r * .16) + ' ' + (y + r * .16) + ' ' + x + ' ' + (y + r) + ' Q' + (x - r * .16) + ' ' + (y + r * .16) + ' ' + (x - r) + ' ' + y + ' Q' + (x - r * .16) + ' ' + (y - r * .16) + ' ' + x + ' ' + (y - r) + 'Z';
}
function avActivo() {
  return document.documentElement.getAttribute('data-tema') === 'aurora' && !(typeof ST !== 'undefined' && ST && ST.cfg && ST.cfg.mov) && !document.hidden && !document.documentElement.classList.contains('reposo');
}
function avVisible() {
  var sc = document.getElementById('scene'); return !!(sc && sc.getBoundingClientRect().height > 20 && !(typeof dormido !== 'undefined' && dormido));
}
function avDia() { return typeof fechaHoy === 'function' ? fechaHoy() : ''; }
function avAciertos() { var d = avDia(); if (AV.dia !== d) { AV.dia = d; AV.ac = {}; AV.racha = 0; } return AV.ac[ST.activa] || 0; }

/* centro de un elemento del dibujo, en las medidas del grupo de efectos */
function avCentro(el) {
  try {
    var bb = el.getBBox(), m = AV.fx.getCTM().inverse().multiply(el.getCTM()), p = AV_SVG.createSVGPoint();
    p.x = bb.x + bb.width / 2; p.y = bb.y + bb.height / 2; var q = p.matrixTransform(m); return [q.x, q.y];
  } catch (e) { return null; }
}
var AV_SVG = null;
/* centro del cuerpo: con el arte 3D la mascota está un poco más abajo */
function AV_CY() { return (window.arte3dOn && window.arte3dOn()) ? 122 : 108; }

function avMontar() {
  var pet = document.getElementById('pet'); if (!pet || typeof cur !== 'function' || !cur()) return;
  AV_SVG = pet;
  var s = cur(), m = MAT[ST.activa], body = document.getElementById('body');
  ['fxg', 'fxw'].forEach(function (id) { var o = document.getElementById(id); if (o && o.parentNode) o.parentNode.removeChild(o); });
  AV.e = {}; AV.g = {}; AV.fx = AV.fw = null; AV.kind = ''; AV.key = petKey + '|' + ST.activa;
  if (!s.vis || !body) return;
  var gs = document.getElementById('gScale');
  AV.fw = avMk('g', { id: 'fxw', 'aria-hidden': 'true' }, pet);
  AV.fx = avMk('g', { id: 'fxg', 'aria-hidden': 'true', transform: gs ? (gs.getAttribute('transform') || '') : '' }, pet);
  AV.kind = m.creature; AV.vis = s.vis;
  var fx = AV.fx, e = AV.e, g = AV.g, i;
  /* anillo suave (acierto / fallo) */
  e.ring = avMk('circle', { cx: 100, cy: AV_CY(), r: 54, fill: 'none', 'stroke-width': 3, opacity: 0 }, fx);
  e.glow = avMk('circle', { cx: 100, cy: AV_CY(), r: 60, fill: '#c4b5fd', opacity: 0 }, fx);
  if (AV.kind === 'neurona') {
    var t = pet.querySelector('circle[r="5.5"], circle[r="6"]'), c = t ? avCentro(t) : null;
    g.pts = (window.arte3dAxon && window.arte3dAxon(s.vis)) || [[44, 66], [74, 94], [100, 108], [150, 106], c ? [c[0], c[1]] : [196, 104]];   /* con el arte 3D el impulso sigue el axón de verdad (9-59) */
    e.pulse = avMk('circle', { cx: 100, cy: AV_CY(), r: 56, fill: 'none', stroke: '#9ff5da', 'stroke-width': 2, opacity: 0 }, fx);
    e.tr = []; for (i = 0; i < 9; i++) e.tr.push(avMk('circle', { r: 4, fill: '#fff7c2', opacity: 0 }, fx));
    e.ch = []; for (i = 0; i < 6; i++) e.ch.push(avMk('path', { d: avEstrella(0, 0, 3.2), fill: '#fff7c2', opacity: 0 }, fx));
  } else if (AV.kind === 'atomo') {
    var o = pet.querySelector('path[stroke-width="5"]');
    if (s.vis >= 2 && o) {
      var bb = o.getBBox(); g.orb = { cx: bb.x + bb.width / 2, cy: bb.y + bb.height, rx: bb.width / 2, ry: bb.height };
      e.tr = []; for (i = 0; i < 9; i++) e.tr.push(avMk('circle', { r: 4, fill: '#fff3a8', opacity: 0 }, fx));
      e.tr2 = []; for (i = 0; i < 8; i++) e.tr2.push(avMk('circle', { r: 3, fill: '#bfe9ff', opacity: 0 }, fx));
    } else { e.pulse = avMk('circle', { cx: 100, cy: AV_CY(), r: 56, fill: 'none', stroke: '#fff3a8', 'stroke-width': 2, opacity: 0 }, fx); }
  } else if (AV.kind === 'matraz') {
    var bb2 = body.getBBox(), defs = avMk('defs', {}, fx), cp = avMk('clipPath', { id: 'fxclip' }, defs), cl = body.cloneNode(false); cl.removeAttribute('id'); cl.removeAttribute('fill'); cp.appendChild(cl);
    var gb = avMk('g', { 'clip-path': 'url(#fxclip)' }, fx);
    g.bx = [bb2.x + bb2.width * .18, bb2.x + bb2.width * .82]; g.by = [bb2.y + bb2.height - 6, bb2.y + 14];
    e.bub = []; for (i = 0; i < 8; i++) e.bub.push(avMk('circle', { r: 2.5, fill: 'rgba(255,255,255,.30)', stroke: '#fff', 'stroke-width': 1, opacity: 0 }, gb));
    var gl = pet.querySelector('path[stroke="#b6c4e6"]'), gb2 = gl ? gl.getBBox() : null;
    g.vap = gb2 ? [gb2.x + gb2.width / 2, gb2.y + 2] : [100, 24];
    e.vap = []; if (s.vis >= 3) for (i = 0; i < 4; i++) e.vap.push(avMk('circle', { r: 4, fill: '#e7d9ff', opacity: 0 }, fx));
  }
  avVentana();
  avArranca();
}

/* estrellas encendidas en la ventana del cuarto (una por acierto de hoy, hasta 7) */
function avVentana() {
  var fw = AV.fw; if (!fw) return;
  while (fw.firstChild) fw.removeChild(fw.firstChild);
  AV.ve = [];
  if (!document.getElementById('cpVent')) return;   /* el cuarto del observatorio no tiene esta ventana */
  var n = Math.min(7, avAciertos());
  for (var i = 0; i < n; i++) AV.ve.push(avMk('path', { d: avEstrella(136 + AV_VENT[i][0], 26 + AV_VENT[i][1], 3.6), fill: '#ffd166', opacity: .95, 'data-n': i }, fw));
}
function avNuevaEstrella() {
  var n = avAciertos(); AV.ac[ST.activa] = n + 1;
  if (!document.getElementById('cpVent') || !AV.fw) return;
  if (n < 7) { var p = avMk('path', { d: avEstrella(136 + AV_VENT[n][0], 26 + AV_VENT[n][1], 3.6), fill: '#ffd166', opacity: 0 }, AV.fw); p.setAttribute('data-nacio', performance.now()); AV.ve[n] = p; }
}

function avArranca() { if (!AV.raf && avActivo() && avVisible()) { AV.raf = requestAnimationFrame(avTick); } }

/* con el arte 3D, los destellos no pasan por encima de los ojos */
function avCara(x, y) { var c = window.arte3dCara && window.arte3dCara(); if (!c) return false; var dx = (x - c[0]) / c[2], dy = (y - c[1]) / c[3]; return dx * dx + dy * dy < 1; }
function avComenta(arr, fn, t, rad) {
  for (var k = 0; k < arr.length; k++) {
    var p = fn(t - k * .035), c = arr[k];
    if (p && avCara(p[0], p[1])) p = null;
    if (!p) { c.setAttribute('opacity', 0); continue; }
    c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1)); c.setAttribute('r', Math.max(.6, rad - k * rad / (arr.length + 1)).toFixed(2));
    c.setAttribute('opacity', ((1 - k / arr.length) * .8 * (p[2] === undefined ? 1 : p[2])).toFixed(2));
  }
}

function avTick(now) {
  AV.raf = 0;
  if (!avActivo() || !avVisible() || !AV.fx || !document.getElementById('fxg')) return;
  AV.raf = requestAnimationFrame(avTick);
  if (now - AV.last < 45) return; AV.last = now;
  var t = now / 1000, e = AV.e, g = AV.g, i;

  if (AV.kind === 'neurona') {
    var u = t % 1.9, q = u / 1.2, pts = g.pts;
    if (q > 1) { for (i = 0; i < e.tr.length; i++) e.tr[i].setAttribute('opacity', 0); }
    else avComenta(e.tr, function (v) { var uu = ((v % 1.9) + 1.9) % 1.9; if (uu > 1.2) return null; var z = uu / 1.2 * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(z)), f = z - j; return [pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f]; }, t, 4.4);
    var pu = (u > .45 && u < 1.0) ? Math.sin((u - .45) / .55 * Math.PI) : 0;       /* el cuerpo pulsa cuando pasa el impulso */
    e.pulse.setAttribute('r', (56 + pu * 5).toFixed(1)); e.pulse.setAttribute('opacity', (pu * .5).toFixed(2));
    var fin = pts[pts.length - 1], k = (u - 1.15) / .45;
    for (i = 0; i < e.ch.length; i++) {
      if (k > 0 && k < 1) { var an = i / e.ch.length * 6.283; e.ch[i].setAttribute('d', avEstrella(fin[0] + Math.cos(an) * k * 13, fin[1] + Math.sin(an) * k * 13, 3 * (1 - k) + .4)); e.ch[i].setAttribute('opacity', (1 - k).toFixed(2)); }
      else e.ch[i].setAttribute('opacity', 0);
    }
  } else if (AV.kind === 'atomo') {
    if (g.orb) {
      var o = g.orb;
      avComenta(e.tr, function (v) { var a = v * 2.2, sn = Math.sin(a); return [o.cx + o.rx * Math.cos(a), o.cy + o.ry * sn, sn < 0 ? .35 : 1]; }, t, 4.6);   /* atrás del cuerpo se ve más tenue */
      if (AV.vis >= 3) avComenta(e.tr2, function (v) { var a = v * 1.5 + 3.1, sn = Math.sin(a); return [o.cx + o.rx * .77 * Math.cos(a), o.cy + o.ry * .67 * sn, sn < 0 ? .3 : 1]; }, t, 3.6);
      else for (i = 0; i < e.tr2.length; i++) e.tr2[i].setAttribute('opacity', 0);
    } else if (e.pulse) {
      var pp = (Math.sin(t * 2.1) + 1) / 2; e.pulse.setAttribute('r', (56 + pp * 5).toFixed(1)); e.pulse.setAttribute('opacity', (pp * .4).toFixed(2));
    }
  } else if (AV.kind === 'matraz') {
    for (i = 0; i < e.bub.length; i++) {
      var ph = (t * .42 + i * .137) % 1, x = g.bx[0] + ((i * 37) % 100) / 100 * (g.bx[1] - g.bx[0]) + Math.sin(t * 3 + i * 2) * 3, y = g.by[0] + (g.by[1] - g.by[0]) * ph;
      e.bub[i].setAttribute('cx', x.toFixed(1)); e.bub[i].setAttribute('cy', y.toFixed(1)); e.bub[i].setAttribute('r', (2 + ((i * 7) % 4) * .8).toFixed(1));
      e.bub[i].setAttribute('opacity', avCara(x, y) ? 0 : (Math.sin(Math.min(1, ph * 1.15) * Math.PI) * (window.arte3dOn && window.arte3dOn() ? .4 : .9)).toFixed(2));   /* con el arte 3D se ven más tenues para no tapar los ojos */
    }
    for (i = 0; i < e.vap.length; i++) {
      var pv = (t * .28 + i * .25) % 1;
      e.vap[i].setAttribute('cx', (g.vap[0] + Math.sin(pv * 7 + i) * 6).toFixed(1)); e.vap[i].setAttribute('cy', (g.vap[1] - pv * 26).toFixed(1));
      e.vap[i].setAttribute('r', (4 + pv * 8).toFixed(1)); e.vap[i].setAttribute('opacity', ((1 - pv) * .32).toFixed(2));
    }
  }

  /* estrellas de la ventana: nacen con un saltito y luego titilan muy suave */
  if (AV.ve) for (i = 0; i < AV.ve.length; i++) {
    var st = AV.ve[i]; if (!st) continue; var nac = +st.getAttribute('data-nacio');
    if (nac) { var a = (performance.now() - nac) / 700; if (a >= 1) { st.removeAttribute('data-nacio'); st.removeAttribute('transform'); } else { var sc = a < .5 ? a / .5 * 1.9 : 1.9 - (a - .5) / .5 * .9, cx = 136 + AV_VENT[i][0], cy = 26 + AV_VENT[i][1]; st.setAttribute('transform', 'translate(' + cx + ' ' + cy + ') scale(' + sc.toFixed(2) + ') translate(' + (-cx) + ' ' + (-cy) + ')'); st.setAttribute('opacity', Math.min(1, a * 2.2).toFixed(2)); } }
    else st.setAttribute('opacity', (.8 + .2 * Math.sin(t * 1.6 + i * 1.7)).toFixed(2));
  }

  /* acierto o fallo: un anillo de luz suave */
  var ev = AV.ev, tilt = 0;
  if (ev) {
    var k2 = (t - ev.t0) / 1.4;
    if (k2 >= 1) { AV.ev = null; e.ring.setAttribute('opacity', 0); e.glow.setAttribute('opacity', 0); }
    else if (ev.bien) { e.ring.setAttribute('stroke', '#9ff5da'); e.ring.setAttribute('r', (54 + k2 * 34).toFixed(1)); e.ring.setAttribute('opacity', ((1 - k2) * .7).toFixed(2)); e.ring.setAttribute('stroke-width', (3 * (1 - k2) + .5).toFixed(1)); }
    else {
      e.glow.setAttribute('r', (60 + Math.sin(k2 * Math.PI) * 8).toFixed(1)); e.glow.setAttribute('opacity', (Math.sin(Math.min(1, k2 * 1.15) * Math.PI) * .22).toFixed(3));
      tilt = -6 * Math.sin(Math.min(1, k2 / .85) * Math.PI) * (1 - k2 * .3);                    /* se inclina un poquito y vuelve */
    }
  }

  /* la mirada sigue al dedo y la mascota se inclina hacia él */
  var mx = AV.mx;
  if (t - mx.t > 2.4) { mx.tx = 0; mx.ty = 0; }
  mx.x += (mx.tx - mx.x) * .2; mx.y += (mx.ty - mx.y) * .2;
  var mueve = Math.abs(mx.x) > .05 || Math.abs(mx.y) > .05 || Math.abs(mx.tx) > 0;
  var pet = document.getElementById('pet');
  if (mueve && !(typeof sci !== 'undefined' && sci && sci.on)) {
    ['gEyes', 'gLash', 'gBrow'].forEach(function (id) { var el = document.getElementById(id); if (el) el.setAttribute('transform', 'translate(' + mx.x.toFixed(2) + ',' + mx.y.toFixed(2) + ')'); });
    mx.act = true;
  } else if (mx.act) { ['gEyes', 'gLash', 'gBrow'].forEach(function (id) { var el = document.getElementById(id); if (el) el.removeAttribute('transform'); }); mx.act = false; }
  if (pet) {
    var rot = mx.x * .55 + tilt, tr = mx.x * .5;
    if (Math.abs(rot) > .03 || Math.abs(tr) > .03) { pet.style.transformOrigin = '50% 88%'; pet.style.transform = 'translateX(' + tr.toFixed(2) + 'px) rotate(' + rot.toFixed(2) + 'deg)'; AV.inc = 1; }
    else if (AV.inc) { pet.style.transform = ''; AV.inc = 0; }
  }
}

/* reacción a una respuesta (se llama desde registrar, que usan todos los juegos de preguntas) */
function avReaccion(bien) {
  AV.ult = { t: performance.now(), bien: !!bien };
  if (!avActivo() || !AV.fx || !avVisible()) { if (!bien) AV.racha = 0; else { avAciertos(); AV.ac[ST.activa] = (AV.ac[ST.activa] || 0) + 1; AV.racha++; } return; }
  AV.ev = { t0: performance.now() / 1000, bien: bien };
  if (bien) { avNuevaEstrella(); AV.racha++; if (AV.racha === 5 || AV.racha === 10 || AV.racha === 20) avCinta(); }
  else AV.racha = 0;
  avArranca();
}
/* una cinta de aurora cruza el cuarto cuando llevas 5 aciertos seguidos */
function avCinta() {
  var st = document.getElementById('stage'); if (!st || document.documentElement.classList.contains('sinmov')) return;
  var c = document.createElement('div'); c.className = 'av-cinta'; c.setAttribute('aria-hidden', 'true'); st.appendChild(c);
  setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 2800);
}

/* ---------- ganchos ---------- */
(function () {
  var r0 = renderPet;
  renderPet = function () {
    r0.apply(this, arguments);
    try {
      var pet = document.getElementById('pet'), st = document.getElementById('stage');
      if (pet && st) st.style.setProperty('--bc', pet.style.getPropertyValue('--bc') || '#5eead4');
      if (!document.getElementById('fxg') || AV.key !== petKey + '|' + ST.activa) avMontar(); else avArranca();
    } catch (x) {}
  };
  var g0 = registrar;
  registrar = function (q, bien) { var r = g0.apply(this, arguments); try { avReaccion(!!bien); } catch (x) {} return r; };
  var d0 = dormirYa, f0 = finDormir;
  dormirYa = function () { d0.apply(this, arguments); var st = document.getElementById('stage'); if (st && typeof dormido !== 'undefined' && dormido) st.classList.add('durmiendo'); };
  finDormir = function () { f0.apply(this, arguments); var st = document.getElementById('stage'); if (st) st.classList.remove('durmiendo'); setTimeout(avArranca, 200); };
  var go0 = go;
  go = function (v) { go0.apply(this, arguments); setTimeout(avArranca, 120); };
  /* la mirada: cualquier toque o movimiento en la pantalla */
  function mira(ev) {
    if (!avActivo() || !AV.fx) return;
    var p = ev.touches && ev.touches[0] ? ev.touches[0] : ev, b = document.getElementById('body'); if (!b || p.clientX === undefined) return;
    var r = b.getBoundingClientRect(); if (r.width < 10) return;
    var dx = (p.clientX - (r.left + r.width / 2)) / (window.innerWidth * .5), dy = (p.clientY - (r.top + r.height / 2)) / (window.innerHeight * .5);
    AV.mx.tx = Math.max(-1, Math.min(1, dx)) * 4; AV.mx.ty = Math.max(-1, Math.min(1, dy)) * 3; AV.mx.t = performance.now() / 1000; avArranca();
  }
  ['pointermove', 'pointerdown', 'touchstart', 'touchmove'].forEach(function (n) { document.addEventListener(n, mira, { passive: true, capture: true }); });
  document.addEventListener('visibilitychange', function () { setTimeout(avArranca, 100); });
  setInterval(avArranca, 1500);   /* por si cambia el tema o se activa "Menos movimiento" */
  setTimeout(function () { try { if (typeof renderPet === 'function' && typeof cur === 'function' && cur()) renderPet(); } catch (x) {} }, 0);
})();

/* 9-59: reposo. Si pasan 25 s sin tocar nada, se detienen los movimientos decorativos (la mascota se queda quieta y el teléfono descansa); al tocar vuelve todo. */
(function () {
  var ult = Date.now(), R = document.documentElement;
  var desp = false; function scr() { var d = (window.pageYOffset || document.documentElement.scrollTop || 0) > 6; if (d !== desp) { desp = d; R.classList.toggle('desp', d); } }
  window.addEventListener('scroll', scr, { passive: true }); document.addEventListener('scroll', scr, { passive: true, capture: true });
  function toca() { ult = Date.now(); if (R.classList.contains('reposo')) { R.classList.remove('reposo'); setTimeout(avArranca, 30); } }
  ['pointerdown', 'pointermove', 'touchstart', 'touchmove', 'keydown', 'scroll', 'wheel'].forEach(function (n) { document.addEventListener(n, toca, { passive: true, capture: true }); });
  setInterval(function () {
    if (document.hidden) return;
    var foco = typeof vistaActual !== 'undefined' && (vistaActual === 'paseo' || vistaActual === 'sensores' || vistaActual === 'lab');
    if (!foco && Date.now() - ult > 25000 && !R.classList.contains('reposo')) R.classList.add('reposo');
  }, 2000);
})();
