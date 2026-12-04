/* =========================================================
   LABORATORIO DE BOLSILLO · el celular como instrumento de medición (al estilo de phyphox).
   Acelerómetro, salto, giro y pasos. Solo sensores de movimiento: no usa micrófono, cámara ni ubicación.
   - Nada se activa solo: el navegador pide permiso únicamente cuando la persona toca "Activar sensor".
   - Los datos se quedan en el celular: no se guardan, no se envían, no se graban.
   - Al salir de la pantalla, al cambiar de app o al tocar "Detener", los sensores se apagan.
   - Funciona sin internet.
   ========================================================= */
VISTAS.sens = { rt: 1 };

(function () {
  var jd0 = juegosDe;
  juegosDe = function (mat) {
    var r = jd0(mat), k = r.map(function (j) { return j.tipo; }).indexOf('vasos');
    r.splice(k < 0 ? r.length : k, 0, { tipo: 'sens' }); return r;
  };
})();
JUEGOS.sens = {
  titulo: 'Laboratorio de bolsillo', sub: 'Convierte tu celular en un instrumento: mide su movimiento.', iniciar: function () { iniciarSens(); },
  ico: '<svg viewBox="0 0 48 48"><rect x="14" y="5" width="20" height="38" rx="5" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/><path d="M18 30 L22 22 L26 27 L30 15" fill="none" stroke="var(--brand-d)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="38" r="1.6" fill="var(--brand)"/><path d="M6 18 q-3 6 0 12 M42 18 q3 6 0 12" fill="none" stroke="#ff8f1f" stroke-width="2.5" stroke-linecap="round"/></svg>'
};
NUEVOS_J.sens = 1;

var SE = { id: '', activo: false, pausa: false, raf: 0, fnMov: null, hechos: [], premiado: false };
var G_TIERRA = 9.81;

/* ---------- Utilidades puras (se prueban sin celular) ---------- */
function seMag(a) { return Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z); }
/* Detector de salto: en el aire el celular está en caída libre y el acelerómetro marca casi 0.
   Pasos: empujón del despegue (>12), tramo casi sin aceleración (<3.5) de 0.15 a 1.3 s, golpe del aterrizaje (>12). */
function seSaltoNuevo(sensible) { return { fase: 0, ini: 0, picoT: -9, picoAterr: 0, tAire: 0, bajo: sensible ? 4.5 : 3.5, pico: sensible ? 10 : 12 }; }
function seSaltoPaso(S, t, m) {
  /* devuelve el tiempo de vuelo en segundos cuando se completa un salto; si no, 0 */
  if (m > S.pico) S.picoT = t;
  if (S.fase === 0) { if (m < S.bajo && t - S.picoT < 0.6) { S.fase = 1; S.ini = t; } return 0; }
  if (S.fase === 1) {
    if (m > 6) {
      var d = t - S.ini; if (d >= 0.15 && d <= 1.3) { S.fase = 2; S.tAire = d; S.fin = t; S.picoAterr = m; } else S.fase = 0;
    }
    return 0;
  }
  if (S.fase === 2) {
    if (m > S.picoAterr) S.picoAterr = m;
    if (t - S.fin > 0.25) { var ok = S.picoAterr > S.pico; S.fase = 0; S.picoT = -9; return ok ? S.tAire : 0; }
  }
  return 0;
}
/* Detector de pasos: pico de la aceleración sin gravedad (dev) que cruza 1.6 m/s² hacia arriba, con al menos 0.3 s entre pasos */
function seCuentaPaso(I, t, dev) {
  var u = I.umbral || 1.6, sube = I.prev <= u && dev > u, ok = sube && (t - I.ult) > 0.3; I.prev = dev; if (ok) I.ult = t; return ok;
}
function seAlturaCm(t) { return G_TIERRA * 100 * t * t / 8; }
/* ---------- Dibujo de gráficas (canvas) ---------- */
function seGraf(cv, series, o) {
  if (!cv || !cv.clientWidth) return;
  var dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
  var cs = getComputedStyle(document.documentElement), linea = (cs.getPropertyValue('--line') || '#ddd').trim(), tinta = (cs.getPropertyValue('--soft') || '#667').trim();
  var mn = o.min, mx = o.max, now = o.now, win = o.win || 10;
  function Y(v) { return h - 14 - (v - mn) / (mx - mn) * (h - 22); }
  g.font = '11px system-ui,sans-serif'; g.textBaseline = 'middle';
  (o.lineas || []).forEach(function (L) { var y = Y(L.v); g.strokeStyle = L.fuerte ? tinta : linea; g.lineWidth = L.fuerte ? 1.2 : 1; g.setLineDash(L.fuerte ? [5, 4] : []); g.beginPath(); g.moveTo(34, y); g.lineTo(w, y); g.stroke(); g.setLineDash([]); g.fillStyle = tinta; g.textAlign = 'left'; g.fillText(L.t, 2, y); });
  series.forEach(function (S) {
    g.strokeStyle = S.c; g.lineWidth = S.w || 2; g.lineJoin = 'round'; g.beginPath(); var primero = true;
    S.d.forEach(function (p) { var x = 34 + (p[0] - (now - win * 1000)) / (win * 1000) * (w - 36); if (x < 34) return; var v = Math.max(mn, Math.min(mx, p[1])), y = Y(v); if (primero) { g.moveTo(x, y); primero = false; } else g.lineTo(x, y); });
    g.stroke();
  });
}
function seRecorta(d, now, win) { while (d.length && d[0][0] < now - win * 1000 - 500) d.shift(); }

/* ---------- Permisos y arranque de sensores (siempre después de un toque) ---------- */
function seMsg(t, tipo) { var m = $('se-msg'); if (!m) return; m.textContent = t || ''; m.className = 'labp semsg' + (tipo ? ' ' + tipo : ''); m.hidden = !t; }
function seParar() {
  if (SE.inst && SE.inst.cierra) { try { SE.inst.cierra(); } catch (e) {} }
  if (SE.raf) { cancelAnimationFrame(SE.raf); SE.raf = 0; }
  if (SE.fnMov) { window.removeEventListener('devicemotion', SE.fnMov); SE.fnMov = null; }
  SE.activo = false;
}
function seMovimiento(listo) {
  if (typeof DeviceMotionEvent === 'undefined') { seMsg('Este navegador no puede leer el movimiento del celular.', 'err'); return; }
  function arranca() {
    var visto = false;
    SE.fnMov = function (e) {
      var a = e.accelerationIncludingGravity; if (!a || a.x == null || a.y == null || a.z == null) return;
      visto = true; if (SE.pausa) return;
      var t = performance.now(), r = e.rotationRate || {};
      SE.inst.muestra(t, { x: a.x, y: a.y, z: a.z }, { a: r.alpha || 0, b: r.beta || 0, g: r.gamma || 0, ok: e.rotationRate != null && r.alpha != null }, e.interval);
    };
    window.addEventListener('devicemotion', SE.fnMov); SE.activo = true; listo();
    setTimeout(function () { if (SE.activo && !visto && SE.fnMov) { seParar(); seMsg('Tu celular o navegador no entregó datos de movimiento. Prueba en un celular, con el navegador actualizado.', 'err'); seBotones(false); } }, 2000);
  }
  if (typeof DeviceMotionEvent.requestPermission === 'function') {
    DeviceMotionEvent.requestPermission().then(function (r) { if (r === 'granted') arranca(); else seMsg('No se dio permiso al movimiento. Para activarlo: en iPhone, Ajustes > Safari > Movimiento y orientación (o cierra y abre el navegador para que lo pregunte otra vez); en Android, toca el candado de la barra de direcciones > Permisos > Sensores de movimiento. El resto de la app funciona igual.', 'err'); })
      .catch(function () { seMsg('No se pudo pedir el permiso de movimiento en este navegador.', 'err'); });
  } else arranca();
}
/* ---------- Instrumentos ---------- */
var SEN = {
  acel: {
    nom: 'Acelerómetro', mat: 'Física', tipo: 'mov', sub: 'Mide cuánto se acelera tu celular.',
    ico: '<svg viewBox="0 0 48 48"><path d="M6 36 L16 22 L24 28 L34 12 L42 18" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 42 H42" stroke="var(--brand-d)" stroke-width="2.5" stroke-linecap="round"/></svg>',
    intro: 'Tu celular tiene un acelerómetro: un sensor que mide qué tan rápido cambia su movimiento. Primero adivina y luego mide: ¿cuánto crees que marcará si lo dejas quieto sobre la mesa?',
    retos: ['En reposo: ¿cuánto marca?', 'Muévelo con suavidad', 'Agítalo con fuerza'],
    explica: 'La gráfica negra es la aceleración total. Quieto sobre la mesa marca cerca de 9.8 m/s²: es la gravedad, que siempre te jala hacia abajo, y por eso el celular "siente" 1 g aunque no se mueva. Al moverlo la aceleración sube y baja. Las líneas delgadas son las tres direcciones (x, y, z) del celular.',
    init: function () { var I = this; I.d = { m: [], x: [], y: [], z: [] }; I.q = 0; I.maxm = 0; I.estable = 0; I.ult = 0; I.mn = 99; I.mxv = 0; I.vRep = null; },
    muestra: function (t, a) {
      var I = this, m = seMag(a); I.ult = m; I.d.m.push([t, m]); I.d.x.push([t, a.x]); I.d.y.push([t, a.y]); I.d.z.push([t, a.z]);
      if (m > I.maxm) I.maxm = m;
      /* retos: reposo (cerca de 9.8 durante 1 s), movimiento (varía más de 3), agitar (más de 25) */
      if (m > 9.2 && m < 10.4) { if (!I.estable) I.estable = t; if (t - I.estable > 1000) { SE.hechos[0] = true; if (I.vRep == null) I.vRep = m; } } else I.estable = 0;
      if (m < I.mn) I.mn = m; if (m > I.mxv) I.mxv = m;
      if (I.mxv - I.mn > 3 && SE.hechos[0]) SE.hechos[1] = true; if (m > 25) SE.hechos[2] = true;
    },
    pinta: function (now) {
      var I = this; ['m', 'x', 'y', 'z'].forEach(function (k) { seRecorta(I.d[k], now, 10); });
      var inc = 0, m = I.ult, ax = I.d.z.length ? I.d.z[I.d.z.length - 1][1] : 0; if (m > 0.5) inc = Math.round(Math.acos(Math.min(1, Math.abs(ax) / m)) * 180 / Math.PI);
      $('se-lect').innerHTML = '<div class="sebig"><b>' + m.toFixed(1) + '</b> m/s²</div><div class="sesub">' + (m / G_TIERRA).toFixed(2) + ' g · máximo ' + I.maxm.toFixed(1) + ' · inclinación ' + inc + '°</div>';
      seGraf($('se-cv'), [{ d: I.d.x, c: 'rgba(229,72,77,.55)', w: 1.2 }, { d: I.d.y, c: 'rgba(47,158,68,.6)', w: 1.2 }, { d: I.d.z, c: 'rgba(74,103,238,.6)', w: 1.2 }, { d: I.d.m, c: getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#1d2433', w: 2.4 }],
        { min: -25, max: 40, now: now, win: 10, lineas: [{ v: 0, t: '0' }, { v: G_TIERRA, t: '9.8', fuerte: true }, { v: 20, t: '20' }, { v: 30, t: '30' }] });
    }
  },
  salto: {
    nom: '¿Cuánto salto?', mat: 'Física', tipo: 'mov', sub: 'Calcula la altura de tu salto con el tiempo en el aire.',
    ico: '<svg viewBox="0 0 48 48"><circle cx="24" cy="10" r="5" fill="var(--brand)"/><path d="M24 16 V30 M24 22 L14 18 M24 22 L34 18 M24 30 L16 40 M24 30 L32 40" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 44 H38" stroke="var(--brand-d)" stroke-width="2.5" stroke-linecap="round"/></svg>',
    intro: 'Cuando saltas, tu celular está en caída libre y el acelerómetro marca casi cero. Si medimos cuánto tiempo estás en el aire, podemos calcular la altura. Guarda el celular en el bolsillo o sujétalo muy bien con la mano. Nunca lo lances.',
    retos: ['Haz tu primer salto', 'Salta más de 20 cm', 'Supera tu mejor marca'],
    explica: 'En el aire solo actúa la gravedad. Subes y bajas en el mismo tiempo, así que la altura es h = g · t² / 8, con g = 9.8 m/s² y t el tiempo total en el aire. Por ejemplo, 0.5 s en el aire son unos 31 cm. Es una medida aproximada: depende de cómo traigas el celular.',
    init: function () { this.S = seSaltoNuevo(seCal('salto', 0) === 1); this.saltos = []; this.h1 = null; this.mejor = 0; this.ult = 0; this.d = []; },
    muestra: function (t, a) {
      var I = this, m = seMag(a); I.d.push([t, m]); var tv = seSaltoPaso(I.S, t / 1000, m);
      if (tv) { var h = seAlturaCm(tv); if (I.h1 == null) I.h1 = h; seMarca(h); I.saltos.unshift({ t: tv, h: h }); if (I.saltos.length > 5) I.saltos.pop(); SE.hechos[0] = true; if (h > 20) SE.hechos[1] = true; if (I.mejor && h > I.mejor) SE.hechos[2] = true; if (h > I.mejor) I.mejor = h; I.ult = h; SFX.pop(); vibra(15); }
    },
    pinta: function (now) {
      var I = this, s0 = I.saltos[0]; seRecorta(I.d, now, 8);
      $('se-lect').innerHTML = '<div class="sebig"><b>' + (s0 ? s0.h.toFixed(0) : '–') + '</b> cm</div><div class="sesub">' + (s0 ? 'Tiempo en el aire: ' + (s0.t * 1000).toFixed(0) + ' ms' : 'Salta y espera el resultado') + ' · mejor marca ' + (I.mejor ? I.mejor.toFixed(0) + ' cm' : '–') + '</div>'
        + (I.saltos.length > 1 ? '<div class="sesub">Anteriores: ' + I.saltos.slice(1).map(function (x) { return x.h.toFixed(0) + ' cm'; }).join(' · ') + '</div>' : '');
      seGraf($('se-cv'), [{ d: I.d, c: getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#4a67ee', w: 2 }], { min: 0, max: 35, now: now, win: 8, lineas: [{ v: 0, t: '0' }, { v: G_TIERRA, t: '9.8', fuerte: true }, { v: 20, t: '20' }, { v: 30, t: '30' }] });
    }
  },
  giro: {
    nom: 'Giro', mat: 'Física', tipo: 'mov', sub: 'Mide qué tan rápido gira tu celular.',
    ico: '<svg viewBox="0 0 48 48"><path d="M38 24 A14 14 0 1 1 24 10" fill="none" stroke="var(--brand)" stroke-width="3.2" stroke-linecap="round"/><path d="M24 4 L32 10 L24 16 Z" fill="var(--brand-d)"/><circle cx="24" cy="24" r="3" fill="var(--brand)"/></svg>',
    intro: 'El giroscopio mide qué tan rápido gira el celular. Pon el celular sobre una silla giratoria, un disco o sostenlo en la mano y da vueltas con calma. Cuida que no se caiga.',
    retos: ['Gira despacio (menos de 90 °/s)', 'Gira rápido (más de 360 °/s)', 'Da 5 vueltas completas'],
    explica: 'Mide la velocidad angular ω: cuántos grados (o radianes) gira por segundo. Una vuelta son 360° o 2π rad. El periodo es el tiempo de una vuelta: T = 360 / ω. Si giras a 180 °/s, tardas 2 s en dar una vuelta. Las vueltas se cuentan sumando todo lo que gira.',
    init: function () { this.d = []; this.ang = 0; this.w = 0; this.mx = 0; this.ult = 0; this.seg = { a: 0, t0: 0, calma: 0 }; this.vuelta = null; },
    muestra: function (t, a, r, intervalo) {
      var I = this; if (!r.ok) { return; } var w = Math.sqrt(r.a * r.a + r.b * r.b + r.g * r.g); I.w = w; I.d.push([t, w]); if (w > I.mx) I.mx = w;
      var dt = I.ult ? Math.min(0.1, (t - I.ult) / 1000) : (intervalo ? intervalo / 1000 : 0.016); I.ult = t; if (w > 15) I.ang += w * dt;
      var sg = I.seg; if (w > 15) { sg.calma = 0; if (!sg.t0) sg.t0 = t; sg.a += w * dt; if (sg.a >= 360 && I.vuelta == null) I.vuelta = 360 / Math.max(0.05, (t - sg.t0) / 1000); } else { sg.calma += dt; if (sg.calma > 0.6) { sg.a = 0; sg.t0 = 0; } }
      if (w > 15 && w < 90) SE.hechos[0] = true; if (w > 360) SE.hechos[1] = true; if (I.ang >= 1800) SE.hechos[2] = true;
    },
    pinta: function (now) {
      var I = this; seRecorta(I.d, now, 10);
      $('se-lect').innerHTML = '<div class="sebig"><b>' + I.w.toFixed(0) + '</b> °/s</div><div class="sesub">' + (I.w * Math.PI / 180).toFixed(2) + ' rad/s · ' + (I.w > 20 ? 'una vuelta cada ' + (360 / I.w).toFixed(2) + ' s' : 'casi sin girar') + ' · vueltas: ' + (I.ang / 360).toFixed(1) + '</div>';
      seGraf($('se-cv'), [{ d: I.d, c: getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#4a67ee', w: 2.4 }], { min: 0, max: 720, now: now, win: 10, lineas: [{ v: 0, t: '0' }, { v: 180, t: '180' }, { v: 360, t: '360', fuerte: true }, { v: 540, t: '540' }] });
    }
  },
  pasos: {
    nom: 'Contador de pasos', mat: 'Física y Biología', tipo: 'mov', sub: 'Cuenta tus pasos y mide qué tan rápido caminas.',
    ico: '<svg viewBox="0 0 48 48"><path d="M16 8c4 0 6 5 5 11-.8 4-4 5-6 4-3-1-4-5-3-9 .7-3.5 2.4-6 4-6z" fill="var(--brand)"/><rect x="12" y="26" width="9" height="5" rx="2.5" fill="var(--brand)"/><path d="M32 17c4 0 6 5 5 11-.8 4-4 5-6 4-3-1-4-5-3-9 .7-3.5 2.4-6 4-6z" fill="var(--brand-d)"/><rect x="28" y="35" width="9" height="5" rx="2.5" fill="var(--brand-d)"/></svg>',
    intro: 'Cada paso es un golpecito que el acelerómetro puede sentir. Guarda el celular en el bolsillo o sujétalo con la mano mientras caminas, y el celular contará tus pasos y cuántos das por minuto.',
    retos: ['Da 10 pasos', 'Camina a más de 100 pasos por minuto', 'Da 20 pasos seguidos'],
    explica: 'Al caminar, tu cuerpo sube y baja un poco con cada paso, y el acelerómetro lo siente como un pico en la gráfica. Contamos esos picos. La cadencia es cuántos pasos das por minuto: caminar tranquilo son unos 90 a 110, caminar a buen paso unos 120 y correr suele pasar de 150. Es una cuenta aproximada: si el celular va muy flojo puede perder pasos.',
    init: function () { this.d = []; this.n = 0; this.ema = G_TIERRA; this.prev = 0; this.ult = 0; this.pasos = []; this.cad = 0; this.umbral = [2.2, 1.6, 1.1][seCal('pasos', 1)] || 1.6; this.cad1 = null; },
    muestra: function (t, a) {
      var I = this, m = seMag(a); I.ema += (m - I.ema) * 0.05; var dev = m - I.ema; I.d.push([t, dev]);
      var r = seCuentaPaso(I, t / 1000, dev); if (r) { I.n++; I.pasos.push(t); while (I.pasos.length && I.pasos[0] < t - 6000) I.pasos.shift(); if (I.pasos.length >= 4) I.cad = (I.pasos.length - 1) / ((I.pasos[I.pasos.length - 1] - I.pasos[0]) / 1000) * 60; SFX.tick(); if (I.cad && I.cad1 == null) I.cad1 = I.cad; seMarca(I.n);
        if (I.n >= 10) SE.hechos[0] = true; if (I.cad > 100) SE.hechos[1] = true; if (I.n >= 20) SE.hechos[2] = true; }
    },
    pinta: function (now) {
      var I = this; seRecorta(I.d, now, 10); if (I.pasos.length && now - I.pasos[I.pasos.length - 1] > 2500) I.cad = 0;
      $('se-lect').innerHTML = '<div class="sebig"><b>' + I.n + '</b> pasos</div><div class="sesub">' + (I.cad ? 'cadencia: ' + I.cad.toFixed(0) + ' pasos por minuto' : 'camina para medir tu cadencia') + '</div>';
      seGraf($('se-cv'), [{ d: I.d, c: getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#4a67ee', w: 2 }], { min: -6, max: 12, now: now, win: 10, lineas: [{ v: 0, t: '0', fuerte: true }, { v: 4, t: '4' }, { v: 8, t: '8' }] });
    }
  }
};
/* ---------- Organización por materia: cada materia tiene sus propias herramientas de bolsillo (6 y 6 y 6) ----------
   Los instrumentos con sensor leen el movimiento del celular; los demás (tipo 'man') solo usan toques en la pantalla.
   Las herramientas nuevas viven en js/bolsillo.js y se registran en SEN; aquí solo se listan las que existan. */
var BOL_MAT = {
  biologia: ['pasos', 'equilibrio', 'pulso', 'respiracion', 'ciego', 'memoria'],
  fisica: ['acel', 'salto', 'giro', 'pendulo', 'incl', 'sismo'],
  quimica: ['densidad', 'conc', 'cocina', 'crono', 'ph', 'ebullicion']
};
var BOL_NOM = { biologia: 'Biología', fisica: 'Física', quimica: 'Química' };

/* ---------- Lo único que se guarda: la mejor marca (un número y la fecha) y los ajustes de calibración ---------- */
function seBol() {
  if (!ST.bol || typeof ST.bol !== 'object') ST.bol = {};
  if (!ST.bol.mejor || typeof ST.bol.mejor !== 'object') ST.bol.mejor = {};
  if (!ST.bol.cal || typeof ST.bol.cal !== 'object') ST.bol.cal = {};
  return ST.bol;
}
function seCal(k, def) { var v = seBol().cal[k]; return typeof v === 'number' ? v : def; }
function seCalPon(k, v) { seBol().cal[k] = v; guardar(); }
function seFechaCorta(f) { return f && f.length >= 10 ? f.slice(8, 10) + '/' + f.slice(5, 7) : ''; }
function seNum(v, dec) { return (Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec)).toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: dec }); }
function seMarca(v) {
  var I = SE.inst, M = I && I.marca; if (!M || typeof v !== 'number' || !isFinite(v)) return;
  var b = seBol(), ant = b.mejor[SE.id], mejor = !ant || (M.mejor === 'min' ? v < ant.v : v > ant.v);
  if (!mejor) return;
  b.mejor[SE.id] = { v: Math.round(v * 100) / 100, f: fechaHoy() }; guardar();
  SE.marcaNueva = !!ant; sePintaMarca();
}
function sePintaMarca() {
  var e = $('se-marca'), I = SE.inst; if (!e || !I || !I.marca) return;
  var m = seBol().mejor[SE.id]; e.hidden = false;
  e.textContent = m ? 'Tu mejor marca: ' + seNum(m.v, 2) + ' ' + I.marca.u + ' (' + seFechaCorta(m.f) + ')' + (SE.marcaNueva ? ' · ¡Nueva mejor marca!' : '') : 'Aún no tienes una marca. ¡Haz la primera!';
}

/* ---------- Predicción: se elige ANTES de medir y se compara después ---------- */
function sePredPinta(I, b) {
  var d = el('div', 'sepred'); d.id = 'se-pred';
  var q = el('p', 'sepredq'); var t = el('b', '', 'Primero adivina. '); q.appendChild(t); q.appendChild(document.createTextNode(I.pred.q)); d.appendChild(q);
  var fila = el('div', 'sepredop'); fila.setAttribute('role', 'group'); fila.setAttribute('aria-label', 'Elige tu predicción');
  I.pred.ops.forEach(function (o, i) {
    var bt = el('button', 'chip2', o); bt.type = 'button'; bt.setAttribute('aria-pressed', 'false');
    bt.onclick = function () { SE.pred = i; fila.querySelectorAll('button').forEach(function (x, k) { x.setAttribute('aria-pressed', k === i ? 'true' : 'false'); x.classList.toggle('sel', k === i); x.disabled = true; }); sePredListo(); SFX.pop(); };
    fila.appendChild(bt);
  });
  d.appendChild(fila);
  var r = el('p', 'sepredres'); r.id = 'se-predres'; r.hidden = true; r.setAttribute('role', 'status'); d.appendChild(r);
  b.appendChild(d);
}
function sePredListo() {
  var I = SE.inst, a = $('se-act'), m = $('se-man');
  if (a) a.disabled = false;
  if (m && m.hidden) { m.hidden = false; I.abre(m); }
  var h = $('se-predhint'); if (h) h.hidden = true;
}
function sePredVer() {
  var I = SE.inst; if (!I || !I.pred || SE.predMostrado || SE.pred < 0) return;
  var r = I.pred.eval.call(I); if (!r) return;
  SE.predMostrado = true;
  var e = $('se-predres'); if (!e) return; e.hidden = false;
  var op = I.pred.ops[SE.pred];
  e.textContent = r.idx === SE.pred ? '¡Tu predicción coincidió! Elegiste «' + op + '» y se midió ' + r.txt + '.' : 'Elegiste «' + op + '» y se midió ' + r.txt + '. No pasa nada: así se aprende. ¿Qué crees que explica la diferencia?';
  e.className = 'sepredres ' + (r.idx === SE.pred ? 'ok' : 'otro');
}

/* ---------- Pantallas ---------- */
function iniciarSens() { go('sens'); seCentro(); }
function seCentro() {
  seParar(); SE.id = ''; SE.pidiendo = false; $('se-tit').textContent = 'Laboratorio de bolsillo';
  var mat = SE.mat && BOL_MAT[SE.mat] ? SE.mat : ST.activa; SE.mat = mat;
  var b = $('se-body'); b.innerHTML = '';
  b.appendChild(el('p', 'labp', 'Cada materia tiene sus propias herramientas de bolsillo. Elige una y haz sus retos.'));
  var fila = el('div', 'sematch'); fila.setAttribute('role', 'group'); fila.setAttribute('aria-label', 'Materia');
  ORDEN.forEach(function (m) {
    var n = BOL_MAT[m].filter(function (id) { return SEN[id]; }).length, bt = el('button', 'chip2' + (m === mat ? ' sel' : ''), BOL_NOM[m] + ' · ' + n); bt.type = 'button'; bt.setAttribute('aria-pressed', m === mat ? 'true' : 'false');
    bt.onclick = function () { SE.mat = m; seCentro(); }; fila.appendChild(bt);
  });
  b.appendChild(fila);
  var g = el('div', 'gcards'); b.appendChild(g);
  BOL_MAT[mat].filter(function (id) { return SEN[id]; }).forEach(function (id) {
    var I = SEN[id], c = el('button', 'gcard'); c.type = 'button';
    c.innerHTML = '<span class="ico">' + I.ico + '</span><span><b>' + esc(I.nom) + '</b><small>' + esc(I.sub) + '</small><small class="semat">' + (I.tipo === 'mov' ? 'Con sensor de movimiento' : 'Solo toques en la pantalla') + '</small></span>';
    c.onclick = function () { seInstr(id); }; g.appendChild(c);
  });
  var p = el('div', 'seprivacidad'); p.innerHTML = '<b>Tu permiso, siempre.</b> Los sensores de movimiento solo se encienden cuando tocas "Activar sensor", y tu celular puede pedirte permiso. Nada se envía a ningún lado. Lo único que se guarda, en este celular, es tu mejor marca (un número y la fecha) y tus ajustes. Los sensores se apagan al salir de esta pantalla.';
  b.appendChild(p); window.scrollTo(0, 0);
}
function seBotones(on) {
  var a = $('se-act'), c = $('se-ctl'), cv = $('se-cv'); if (a) a.hidden = on; if (c) c.hidden = !on; if (cv) cv.hidden = !on; var l = $('se-lect'); if (l) l.hidden = !on;
  var x = $('se-extra'); if (x) x.hidden = !on;
}
function seRetos() {
  var I = SEN[SE.id], r = $('se-ret'); if (!r || !I) return; r.innerHTML = labRetos(I.retos, SE.hechos);
  sePredVer();
  if (!SE.premiado && SE.hechos.length && SE.hechos.every(function (x) { return x; })) { SE.premiado = true; labPremio('sens-' + SE.id, 4); say(cur().name + ': ¡Qué buen científico o científica!'); }
}
function seInstr(id) {
  seParar(); SE.id = id; SE.pausa = false; SE.premiado = false; SE.pidiendo = false; SE.marcaNueva = false; var I = SEN[id]; SE.inst = I;
  SE.hechos = I.retos.map(function () { return false; }); SE.pred = I.pred ? -1 : 0; SE.predMostrado = false; I.init();
  $('se-tit').textContent = I.nom;
  var b = $('se-body'); b.innerHTML = '';
  b.appendChild(el('p', 'labp', I.intro));
  if (I.marca) { var mk = el('p', 'semarca'); mk.id = 'se-marca'; b.appendChild(mk); sePintaMarca(); }
  var r = el('div'); r.id = 'se-ret'; b.appendChild(r); seRetos();
  if (I.pred) { sePredPinta(I, b); var h = el('p', 'sesub', I.tipo === 'mov' ? 'Elige una opción para poder activar el sensor.' : 'Elige una opción para empezar.'); h.id = 'se-predhint'; b.appendChild(h); }
  if (I.seguridad) { var sg = el('p', 'seseg'); sg.innerHTML = '<b>Con cuidado.</b> ' + esc(I.seguridad); b.appendChild(sg); }
  if (I.tipo === 'mov') {
    var act = el('button', 'cta', 'Activar sensor'); act.id = 'se-act'; act.type = 'button'; act.disabled = !!I.pred;
    act.onclick = function () {
      seMsg(''); SE.pidiendo = true;
      var listo = function () { seMsg(''); seBotones(true); SE.t0 = performance.now(); if (I.extra) I.extra($('se-extra')); seBucle(); };
      seMovimiento(listo);
    };
    b.appendChild(act);
    var m = el('p', 'labp semsg'); m.id = 'se-msg'; m.setAttribute('role', 'status'); m.hidden = true; b.appendChild(m);
    var l = el('div', 'select'); l.id = 'se-lect'; l.setAttribute('aria-live', 'off'); l.hidden = true; b.appendChild(l);
    var cv = el('canvas', 'secv'); cv.id = 'se-cv'; cv.hidden = true; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Gráfica de la medición de los últimos segundos'); b.appendChild(cv);
    var ex = el('div', 'seextra'); ex.id = 'se-extra'; ex.hidden = true; b.appendChild(ex);
    var ct = el('div', 'selctl'); ct.id = 'se-ctl'; ct.hidden = true;
    var pa = el('button', 'cta sec', 'Pausar'); pa.type = 'button'; pa.onclick = function () { SE.pausa = !SE.pausa; pa.textContent = SE.pausa ? 'Seguir' : 'Pausar'; };
    var rs = el('button', 'cta sec', 'Reiniciar'); rs.type = 'button'; rs.onclick = function () { var h2 = SE.hechos.slice(); I.init(); SE.hechos = h2; SE.pausa = false; pa.textContent = 'Pausar'; if (I.extra) I.extra($('se-extra')); };
    var st = el('button', 'cta sec', 'Detener'); st.type = 'button'; st.onclick = function () { seParar(); seBotones(false); seMsg('Sensor apagado.'); };
    ct.appendChild(pa); ct.appendChild(rs); ct.appendChild(st); b.appendChild(ct);
  } else {
    var mn = el('div', 'seman'); mn.id = 'se-man'; mn.hidden = !!I.pred; b.appendChild(mn);
    if (!I.pred) I.abre(mn);
  }
  if (I.calib) { var cd = el('details', 'seexplica'); cd.appendChild(el('summary', '', I.calib.tit)); var cb = el('div', 'secal'); cb.id = 'se-cal'; cd.appendChild(cb); I.calib.ctl(cb); b.appendChild(cd); }
  var dt = el('details', 'seexplica'); dt.appendChild(el('summary', '', '¿Qué estoy midiendo?')); dt.appendChild(el('p', 'p', I.explica));
  if (I.precision) { var pr = el('p', 'p'); pr.innerHTML = '<b>Qué tan exacto es:</b> ' + esc(I.precision); dt.appendChild(pr); }
  b.appendChild(dt);
  b.appendChild(el('p', 'seprivacidad', I.marca ? 'Nada se envía. Solo se guarda tu mejor marca (un número y la fecha) en este celular.' : 'Nada se guarda ni se envía.' ) );
  window.scrollTo(0, 0);
}
function seBucle() {
  var I = SEN[SE.id]; if (!I) return;
  function f() { if (!SE.activo) return; I.pinta(performance.now()); seRetos(); SE.raf = requestAnimationFrame(f); }
  SE.raf = requestAnimationFrame(f);
}
$('se-exit').onclick = function () { if (SE.id) seCentro(); else { go('home'); renderPet(); } };
(function () {
  var g0 = go; go = function (v) { if (v !== 'sens') { seParar(); SE.id = ''; } g0(v); };
  /* si la persona cambia de app o apaga la pantalla, los sensores se apagan solos */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && SE.activo) { var id = SE.id; seParar(); SE.volver = id; }
    else if (!document.hidden && SE.volver && vistaActual === 'sens') { var v = SE.volver; SE.volver = ''; seInstr(v); seMsg('Los sensores se apagaron al salir de la app. Toca "Activar" para seguir.'); }
    else if (!document.hidden) SE.volver = '';
  });
})();
