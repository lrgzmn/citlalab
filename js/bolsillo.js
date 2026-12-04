/* =========================================================
   LABORATORIO DE BOLSILLO · herramientas por materia (versión 9-36)
   Física (6): acelerómetro, ¿cuánto salto?, giro, péndulo, inclinómetro, sismógrafo de mesa.
   Biología (6): pasos, equilibrio, mi pulso, mi respiración, punto ciego, memoria de dígitos.
   Química (6): densidad, concentración, cucharadas y gramos, cronómetro de reacciones, escala de pH, ebullición y altura.
   - Las de sensor solo leen el movimiento del celular (nada de micrófono, cámara ni ubicación), y solo después de un toque.
   - Las demás usan solo toques en la pantalla.
   - Cada herramienta tiene: predicción (se elige antes de medir), 3 retos, explicación y qué tan exacta es.
   - Lo único que se guarda es la mejor marca (un número y la fecha) y los ajustes de calibración (ST.bol).
   ========================================================= */
(function () {
  function bIco(x) { return '<svg viewBox="0 0 48 48" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + x + '</svg>'; }
  function bNum(v) { var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : NaN; }
  function bOpc(host, clave, def, ops, alCambiar) {
    var fila = el('div', 'sematch'); fila.setAttribute('role', 'group');
    function pinta() { fila.querySelectorAll('button').forEach(function (b, i) { var on = i === seCal(clave, def); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('sel', on); }); }
    ops.forEach(function (o, i) { var b = el('button', 'chip2', o); b.type = 'button'; b.onclick = function () { seCalPon(clave, i); pinta(); if (alCambiar) alCambiar(i); }; fila.appendChild(b); });
    host.appendChild(fila); pinta();
  }
  function bGrupo(host, ops, actual, fn) {
    var fila = el('div', 'sematch'); fila.setAttribute('role', 'group'); var ref = { v: actual };
    function pinta() { fila.querySelectorAll('button').forEach(function (b, i) { var on = ops[i][0] === ref.v; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('sel', on); }); }
    ops.forEach(function (o) { var b = el('button', 'chip2', o[1]); b.type = 'button'; b.onclick = function () { ref.v = o[0]; pinta(); fn(o[0]); }; fila.appendChild(b); });
    host.appendChild(fila); pinta(); return ref;
  }
  function bRango(v, cortes) { var i = 0; while (i < cortes.length && v >= cortes[i]) i++; return i; }
  function bAngulo(u, v) { var d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; return Math.acos(Math.max(-1, Math.min(1, d))) * 180 / Math.PI; }
  function bUnit(a) { var m = seMag(a); return m > 0.5 ? [a.x / m, a.y / m, a.z / m] : null; }
  function colorVar(n, def) { return (getComputedStyle(document.documentElement).getPropertyValue(n) || def).trim() || def; }

  /* ---------- Las 4 herramientas que ya existían: ahora con predicción, mejor marca y ajustes ---------- */
  SEN.acel.pred = { q: 'Con el celular quieto sobre la mesa, ¿cuánto crees que marcará?', ops: ['0 m/s² (nada)', '9.8 m/s²', '20 m/s²'],
    eval: function () { var v = this.vRep; if (v == null) return null; return { idx: v < 5 ? 0 : v < 15 ? 1 : 2, txt: seNum(v, 1) + ' m/s²' }; } };
  SEN.acel.precision = 'En reposo la mayoría de los celulares marca entre 9.6 y 10.0 m/s²; si el tuyo se aparta un poco, es normal, cada sensor tiene un pequeño error. Sirve muy bien para ver cambios y comparar.';

  SEN.salto.pred = { q: '¿Qué altura crees que alcanzas en un salto normal?', ops: ['5 cm', '20 cm', '60 cm'],
    eval: function () { var h = this.h1; if (h == null) return null; return { idx: h < 12 ? 0 : h < 40 ? 1 : 2, txt: seNum(h, 0) + ' cm' }; } };
  SEN.salto.marca = { u: 'cm', mejor: 'max' };
  SEN.salto.seguridad = 'Salta en un lugar libre, con zapatos que no resbalen, y lleva el celular bien sujeto (en el bolsillo con cierre o muy firme en la mano). Nunca lo lances.';
  SEN.salto.precision = 'Es una estimación: la altura sale del tiempo en el aire (h = g·t²/8) y puede variar ±20 % o más según el celular y dónde lo lleves. Úsala para comparar tus propios saltos, no para competir con otros celulares.';
  SEN.salto.calib = { tit: 'Ajustar para tu celular', ctl: function (box) {
    box.appendChild(el('p', 'p', 'Si el celular no detecta tus saltos, prueba la sensibilidad mayor. Si cuenta saltos que no diste, vuelve a «Normal».'));
    bOpc(box, 'salto', 0, ['Normal', 'Más sensible'], function (i) { if (SE.inst === SEN.salto) SE.inst.S = seSaltoNuevo(i === 1); });
  } };

  SEN.giro.pred = { q: 'Quieres dar una vuelta completa cada 2 segundos. ¿A cuántos grados por segundo tienes que girar?', ops: ['90 °/s', '180 °/s', '360 °/s'],
    eval: function () { var v = this.vuelta; if (v == null) return null; var d = [90, 180, 360].map(function (x) { return Math.abs(Math.log(v / x)); }); return { idx: d.indexOf(Math.min.apply(null, d)), txt: seNum(v, 0) + ' °/s (una vuelta en ' + seNum(360 / v, 1) + ' s)' }; } };
  SEN.giro.precision = 'El giroscopio es de los sensores más precisos del celular (error de pocos grados por segundo). Gira con calma y cuida que no se caiga.';

  SEN.pasos.pred = { q: 'Al caminar tranquilo, ¿cuántos pasos por minuto crees que das?', ops: ['40 pasos', '100 pasos', '200 pasos'],
    eval: function () { var v = this.cad1; if (v == null) return null; return { idx: v < 70 ? 0 : v <= 140 ? 1 : 2, txt: seNum(v, 0) + ' pasos por minuto' }; } };
  SEN.pasos.marca = { u: 'pasos', mejor: 'max' };
  SEN.pasos.precision = 'Contar pasos con el celular es aproximado (±10 % a 20 %) y cambia según dónde lo lleves. Para comprobar el tuyo: camina 20 pasos contándolos tú y compara. Si el celular cuenta de más usa «Menos sensible»; si cuenta de menos, «Más sensible».';
  SEN.pasos.calib = { tit: 'Ajustar para tu celular', ctl: function (box) {
    box.appendChild(el('p', 'p', 'Camina 20 pasos y compara con lo que cuenta el celular. Cámbialo aquí si hace falta.'));
    bOpc(box, 'pasos', 1, ['Menos sensible', 'Normal', 'Más sensible'], function (i) { if (SE.inst === SEN.pasos) SE.inst.umbral = [2.2, 1.6, 1.1][i]; });
  } };
  SEN.pasos.sub = 'Cuenta tus pasos y mide qué tan rápido caminas (ritmo del cuerpo).';

  /* =================== FÍSICA: péndulo (sin sensor) =================== */
  SEN.pendulo = {
    nom: 'Péndulo', tipo: 'man', sub: 'Mide el periodo con 10 oscilaciones y compáralo con la fórmula.',
    ico: bIco('<path d="M10 6H38"/><path d="M24 6L13 33"/><circle cx="11" cy="38" r="5" fill="var(--brand)"/>'),
    intro: 'Cuelga una tuerca o una pelota pequeña de un hilo y déjala oscilar con un ángulo chico (menos de 15°). Mide el largo del hilo hasta el centro del objeto y anótalo aquí. Toca el botón cada vez que pase por el mismo extremo: contamos 10 oscilaciones para medir mejor.',
    seguridad: 'Usa un objeto ligero y cuélgalo de un lugar firme. Nunca cuelgues el celular.',
    retos: ['Mide el periodo con 10 oscilaciones', 'Cambia el largo del hilo y mide otra vez', 'Logra una medida a menos de 5 % de la fórmula'],
    explica: 'El periodo T es lo que tarda una oscilación completa (ida y vuelta). Para ángulos chicos, T = 2π·√(L/g): depende del largo L y de la gravedad g (9.8 m/s²), pero no de la masa. Si el hilo mide el doble, el periodo no se duplica: crece √2, unas 1.41 veces.',
    precision: 'Tu tiempo de reacción mete un error de unas décimas de segundo; por eso medimos 10 oscilaciones y dividimos, y el error se reparte. Con ángulos grandes o un hilo que se estira, la fórmula se aleja de lo medido.',
    pred: { q: 'Un péndulo de 50 cm de largo, ¿cuánto tarda en una oscilación completa (ida y vuelta)?', ops: ['0.5 s', '1.4 s', '3 s'],
      eval: function () { var r = this.res[0]; if (!r) return null; var t50 = r.T * Math.sqrt(50 / r.L); return { idx: t50 < 0.9 ? 0 : t50 < 2.2 ? 1 : 2, txt: 'T = ' + seNum(r.T, 2) + ' s con un hilo de ' + r.L + ' cm' }; } },
    init: function () { this.L = 50; this.taps = []; this.res = []; },
    cierra: function () {},
    abre: function (box) {
      var I = this;
      box.innerHTML = '<div class="sein"><span>Largo del hilo</span><button type="button" class="cta sec" id="pe-m" aria-label="Menos 5 centímetros">−5</button><b id="pe-L"></b><button type="button" class="cta sec" id="pe-p" aria-label="Más 5 centímetros">+5</button></div>' +
        '<button type="button" class="cta setap" id="pe-tap"></button><p class="sesub" id="pe-info" aria-live="polite"></p><div class="select" id="pe-res" aria-live="polite"></div><button type="button" class="cta sec" id="pe-rs">Reiniciar medición</button>';
      function pinta() {
        var n = I.taps.length; $('pe-L').textContent = I.L + ' cm'; $('pe-m').disabled = $('pe-p').disabled = n > 0;
        $('pe-tap').textContent = n === 0 ? 'Toca cuando el péndulo esté en un extremo' : 'Oscilaciones: ' + (n - 1) + ' de 10 · toca en cada ida y vuelta';
        $('pe-info').textContent = n === 0 ? 'Fórmula para ' + I.L + ' cm: T = ' + seNum(2 * Math.PI * Math.sqrt(I.L / 100 / G_TIERRA), 2) + ' s' : 'Sigue el ritmo con calma.';
      }
      $('pe-m').onclick = function () { I.L = Math.max(10, I.L - 5); pinta(); };
      $('pe-p').onclick = function () { I.L = Math.min(200, I.L + 5); pinta(); };
      $('pe-rs').onclick = function () { I.taps = []; $('pe-res').textContent = ''; pinta(); };
      $('pe-tap').onclick = function () {
        I.taps.push(performance.now()); SFX.tick();
        if (I.taps.length === 11) {
          var T = (I.taps[10] - I.taps[0]) / 10000, Tf = 2 * Math.PI * Math.sqrt(I.L / 100 / G_TIERRA), err = Math.abs(T - Tf) / Tf * 100;
          I.res.push({ L: I.L, T: T, Tf: Tf, err: err }); I.taps = [];
          $('pe-res').innerHTML = '<div class="sebig"><b>' + seNum(T, 2) + '</b> s</div><div class="sesub">Fórmula: ' + seNum(Tf, 2) + ' s · diferencia ' + seNum(err, 1) + ' %' + (err < 5 ? ' · ¡muy buena medida!' : '. Tu tiempo de reacción también cuenta: repite la medición.') + '</div>';
          SE.hechos[0] = true; if (I.res.some(function (r) { return r.L !== I.res[0].L; })) SE.hechos[1] = true; if (err < 5) SE.hechos[2] = true; seRetos();
        }
        pinta();
      };
      pinta();
    }
  };

  /* =================== FÍSICA: inclinómetro (sensor) =================== */
  SEN.incl = {
    nom: 'Inclinómetro', tipo: 'mov', sub: 'Mide el ángulo de una rampa o de una superficie.',
    ico: bIco('<path d="M6 38H42"/><path d="M6 38L38 20"/><path d="M18 38A12 12 0 0 0 16 32"/>'),
    intro: 'Pon el celular acostado sobre una rampa (un libro inclinado, una tabla) o sobre la superficie que quieras medir. El celular calcula el ángulo con la gravedad. Para medir desde otra posición, usa «Poner en cero».',
    retos: ['Mide una superficie casi plana (menos de 3°)', 'Mantén 30° (±3°) durante 3 segundos', 'Mantén 45° (±3°) durante 3 segundos'],
    explica: 'La gravedad siempre apunta hacia abajo. Cuando inclinas el celular, esa dirección cambia respecto a sus ejes y así se calcula el ángulo θ. En una rampa sin fricción un objeto acelera g·senθ; con 30° sería la mitad de g (4.9 m/s²). La pendiente es tanθ.',
    precision: 'Con la superficie lisa y sin funda gruesa, suele acertar a ±1° o 2°. Si marca distinto de cero sobre una mesa plana, usa «Poner en cero» para corregir el error de ese sensor.',
    pred: { q: 'Si inclinas una rampa hasta 30°, ¿qué parte de la gravedad (g) empuja un objeto a lo largo de ella?', ops: ['Casi nada', 'La mitad de g', 'Toda la g'],
      eval: function () { if (!SE.hechos[1]) return null; return { idx: 1, txt: 'a 30° la parte que empuja es g·sen 30° = ' + seNum(G_TIERRA * 0.5, 1) + ' m/s², justo la mitad de g' }; } },
    init: function () { this.u = null; this.ang = 0; this.d = []; this.h = [0, 0, 0]; this.ref = this.ref || null; },
    calib: { tit: 'Poner en cero', ctl: function (box) {
      box.appendChild(el('p', 'p', 'Con el celular sobre la superficie que quieres usar como cero (por ejemplo, la mesa), toca «Poner en cero». Después todos los ángulos se miden desde ahí.'));
      var f = el('div', 'selctl'), a = el('button', 'cta sec', 'Poner en cero'), q = el('button', 'cta sec', 'Quitar cero'); a.type = q.type = 'button';
      a.onclick = function () { var I = SEN.incl; if (I.u) { I.ref = I.u.slice(); a.textContent = 'Cero puesto'; setTimeout(function () { a.textContent = 'Poner en cero'; }, 1200); } else a.textContent = 'Activa el sensor primero'; };
      q.onclick = function () { SEN.incl.ref = null; };
      f.appendChild(a); f.appendChild(q); box.appendChild(f);
    } },
    muestra: function (t, a) {
      var I = this, u = bUnit(a); if (!u) return;
      I.u = I.u ? I.u.map(function (v, i) { return v + (u[i] - v) * 0.25; }) : u;
      var ang = I.ref ? bAngulo(I.u, I.ref) : Math.acos(Math.min(1, Math.abs(I.u[2]))) * 180 / Math.PI;
      I.ang = ang; I.d.push([t, ang]);
      function mantiene(k, cond) { if (cond) { if (!I.h[k]) I.h[k] = t; if (t - I.h[k] > 3000) SE.hechos[k] = true; } else I.h[k] = 0; }
      if (ang < 3) { if (!I.h[0]) I.h[0] = t; if (t - I.h[0] > 1200) SE.hechos[0] = true; } else I.h[0] = 0;
      mantiene(1, Math.abs(ang - 30) <= 3); mantiene(2, Math.abs(ang - 45) <= 3);
    },
    pinta: function (now) {
      var I = this, r = I.ang * Math.PI / 180; seRecorta(I.d, now, 10);
      $('se-lect').innerHTML = '<div class="sebig"><b>' + seNum(I.ang, 1) + '</b> °</div><div class="sesub">pendiente (tan θ): ' + (I.ang < 89 ? seNum(Math.tan(r) * 100, 0) + ' %' : '—') + ' · g·sen θ = ' + seNum(G_TIERRA * Math.sin(r), 2) + ' m/s²' + (I.ref ? ' · cero puesto' : '') + '</div>';
      seGraf($('se-cv'), [{ d: I.d, c: colorVar('--brand', '#4a67ee'), w: 2.4 }], { min: 0, max: 90, now: now, win: 10, lineas: [{ v: 0, t: '0', fuerte: true }, { v: 30, t: '30' }, { v: 45, t: '45' }, { v: 60, t: '60' }, { v: 90, t: '90' }] });
    }
  };

  /* =================== FÍSICA: sismógrafo de mesa (sensor) =================== */
  SEN.sismo = {
    nom: 'Sismógrafo de mesa', tipo: 'mov', sub: 'Mide las vibraciones de una mesa y cuenta los golpes.',
    ico: bIco('<path d="M4 24H12L16 10L22 38L28 16L32 30L36 24H44"/>'),
    intro: 'Pon el celular acostado sobre una mesa firme, sin tocarlo. Primero mide el ruido de fondo (3 segundos de quietud) y luego da golpecitos suaves a la mesa, a unos 30 cm. Es un instrumento didáctico para entender cómo funciona un sismógrafo; no detecta sismos reales.',
    retos: ['Deja el celular quieto 3 s (ruido de fondo)', 'Da un golpecito a la mesa y míralo en la gráfica', 'Detecta 3 golpes distintos'],
    explica: 'Un sismógrafo mide cuánto vibra el suelo. Aquí el acelerómetro mide la vibración de la mesa: quitamos la gravedad (que es constante) y lo que queda es la vibración. Primero medimos el ruido de fondo; un golpe es un aumento claro sobre ese ruido (5 veces más). Para comparar con sismos reales, consulta los últimos sismos del Servicio Sismológico Nacional (UNAM).',
    precision: 'Mide aceleración en m/s², no magnitud de sismos. Es sensible a todo: pasos, camiones, portazos. Si el ruido de fondo sale alto, cambia a una superficie más firme y calibra de nuevo.',
    pred: { q: 'Si das un golpecito a la mesa junto al celular, ¿cómo se verá la gráfica?', ops: ['Una línea plana: no siente nada', 'Un pico que se apaga rápido', 'Sube y se queda arriba'],
      eval: function () { var e = this.eventos[0]; if (!e) return null; return { idx: e.dur > 4 ? 2 : 1, txt: 'un pico de ' + seNum(e.pk, 2) + ' m/s² que duró ' + seNum(e.dur, 1) + ' s' }; } },
    init: function () { this.ema = null; this.v = 0; this.ult = 0; this.d = []; this.fase = 'cal'; this.tCal = 0; this.suma = 0; this.n = 0; this.mxCal = 0; this.base = 0; this.thr = 0.15; this.ev = null; this.eventos = []; this.nev = 0; this.ints = 0; this.pico = 0; this.arriba = 0; },
    extra: function (box) {
      box.innerHTML = ''; var b = el('button', 'cta sec', 'Calibrar de nuevo (3 s quieto)'); b.type = 'button';
      b.onclick = function () { var I = SEN.sismo; I.fase = 'cal'; I.tCal = 0; I.suma = 0; I.n = 0; I.mxCal = 0; I.ev = null; }; box.appendChild(b);
    },
    muestra: function (t, a) {
      var I = this, m = seMag(a), dt = I.ult ? Math.min(0.1, (t - I.ult) / 1000) : 0.016; I.ult = t;
      if (I.ema == null) I.ema = m; I.ema += (m - I.ema) * Math.min(1, dt / 1);
      var dev = m - I.ema; I.v += (dev * dev - I.v) * Math.min(1, dt / 0.2); var ints = Math.sqrt(I.v); I.ints = ints; I.d.push([t, ints]);
      if (I.fase === 'cal') {
        if (!I.tCal) I.tCal = t; if (t - I.tCal < 600) return;   /* el filtro necesita un instante para asentarse */
        I.suma += ints; I.n++; if (ints > I.mxCal) I.mxCal = ints;
        if (I.mxCal > 0.4) { I.tCal = 0; I.suma = 0; I.n = 0; I.mxCal = 0; return; }
        if (t - I.tCal > 3600 && I.n > 10) { I.base = I.suma / I.n; I.thr = Math.max(0.15, I.base * 5); I.fase = 'on'; if (I.base < 0.15) SE.hechos[0] = true; }
        return;
      }
      if (I.ev && ints < I.ev.mn) I.ev.mn = ints;
      function cierra(e) { e.dur = (I.arriba - e.t) / 1000; I.eventos.push(e); I.nev++; SE.hechos[1] = true; if (I.nev >= 3) SE.hechos[2] = true; }
      if (ints > I.thr) {
        /* un golpe nuevo: la vibración vuelve a subir después de haber bajado bastante (aunque no haya llegado a cero) */
        if (I.ev && ints > I.ev.mn * 1.4 && I.ev.mn < I.ev.pk * 0.7) { cierra(I.ev); I.ev = null; }
        I.arriba = t; if (!I.ev) I.ev = { t: t, pk: ints, mn: ints };
        if (ints > I.ev.pk) { I.ev.pk = ints; I.ev.mn = ints; }
        if (ints > I.pico) I.pico = ints;
      }
      else if (I.ev && ints < I.thr * 0.5 && t - I.arriba > 400) { cierra(I.ev); I.ev = null; }
    },
    pinta: function (now) {
      var I = this; seRecorta(I.d, now, 15);
      var estado = I.fase === 'cal' ? '<div class="sesub">Calibrando: deja el celular quieto sobre la mesa…</div>' : '<div class="sesub">Ruido de fondo: ' + seNum(I.base, 3) + ' · umbral: ' + seNum(I.thr, 2) + ' · golpes: <b>' + I.nev + '</b> · pico mayor: ' + seNum(I.pico, 2) + ' m/s²</div>';
      $('se-lect').innerHTML = '<div class="sebig"><b>' + seNum(I.ints, 2) + '</b> m/s² de vibración</div>' + estado;
      seGraf($('se-cv'), [{ d: I.d, c: colorVar('--brand', '#4a67ee'), w: 2 }], { min: 0, max: 2, now: now, win: 15, lineas: [{ v: 0, t: '0', fuerte: true }, { v: Math.min(1.9, I.thr), t: seNum(I.thr, 2) }, { v: 1, t: '1' }, { v: 2, t: '2' }] });
    }
  };

  /* =================== BIOLOGÍA: equilibrio (sensor) =================== */
  var EQ = [{ k: 'a', n: 'Dos pies, ojos abiertos' }, { k: 'b', n: 'Un pie, ojos abiertos' }, { k: 'c', n: 'Un pie, ojos cerrados' }];
  SEN.equilibrio = {
    nom: 'Equilibrio', tipo: 'mov', sub: 'Mide cuánto te balanceas parado, con ojos abiertos y cerrados.',
    ico: bIco('<circle cx="24" cy="9" r="5" fill="var(--brand)"/><path d="M24 15V30M24 20L14 26M24 20L34 26M24 30L24 42"/>'),
    intro: 'Sostén el celular pegado al pecho con las dos manos. En cada prueba, tras una cuenta de 3 segundos, medimos 10 segundos cuánto se mueve tu cuerpo. Mientras más quieto, menor balanceo.',
    seguridad: 'Hazlo cerca de una pared o con un adulto. Si cierras los ojos y sientes que te caes, ábrelos y apóyate. Es un juego de ciencia, no una prueba médica.',
    retos: ['Haz la prueba con dos pies', 'Haz la prueba con un pie', 'Completa las tres y compara'],
    explica: 'Para mantenerte de pie tu sistema nervioso coordina muchas señales: la vista, el oído interno y los sensores de tus músculos, y el cerebelo ayuda a coordinar los movimientos. El libro de clase menciona que mantener la posición erguida es una de las funciones del sistema nervioso central (Ficha 1). Con los ojos cerrados quitas una señal importante: por eso casi siempre te balanceas más.',
    precision: 'Mide cuánto cambia la inclinación del celular, así que depende de cómo lo sostengas: compara siempre en la misma posición. Es una medida didáctica, no sirve para diagnosticar nada.',
    marca: { u: '° de balanceo (un pie)', mejor: 'min' },
    pred: { q: '¿En cuál posición crees que te balancearás más?', ops: [EQ[0].n, EQ[1].n, EQ[2].n],
      eval: function () { var r = this.res; if (r.a == null || r.b == null || r.c == null) return null; var mx = Math.max(r.a, r.b, r.c); return { idx: r.a === mx ? 0 : r.b === mx ? 1 : 2, txt: 'el mayor balanceo con «' + EQ[r.a === mx ? 0 : r.b === mx ? 1 : 2].n + '» (' + seNum(mx, 1) + '°)' }; } },
    init: function () { this.est = 'lista'; this.res = this.res || {}; this.res = {}; this.d = []; this.k = ''; this.tIni = 0; this.tM = 0; this.vs = []; this.u0 = null; this.u = null; this.dev = 0; },
    extra: function (box) {
      var I = this; box.innerHTML = '';
      EQ.forEach(function (e) {
        var f = el('div', 'seeqf'), b = el('button', 'cta sec', 'Empezar: ' + e.n); b.type = 'button'; b.id = 'eq-' + e.k;
        var s = el('span', 'sesub', I.res[e.k] != null ? seNum(I.res[e.k], 1) + '°' : '—'); s.id = 'eq-r-' + e.k;
        b.onclick = function () { if (I.est !== 'lista') return; I.est = 'cuenta'; I.k = e.k; I.tIni = performance.now(); I.d = []; EQ.forEach(function (x) { $('eq-' + x.k).disabled = true; }); };
        f.appendChild(b); f.appendChild(s); box.appendChild(f);
      });
    },
    muestra: function (t, a) {
      var I = this, u = bUnit(a); if (!u) return; I.u = u;
      if (I.est === 'cuenta') { if (t - I.tIni >= 3000) { I.est = 'mide'; I.tM = t; I.vs = []; I.u0 = u; } return; }
      if (I.est !== 'mide') return;
      I.vs.push(u); I.dev = bAngulo(u, I.u0); I.d.push([t, I.dev]);
      if (t - I.tM >= 10000) {
        var s = [0, 0, 0]; I.vs.forEach(function (v) { s[0] += v[0]; s[1] += v[1]; s[2] += v[2]; }); var mm = Math.sqrt(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]) || 1, mu = [s[0] / mm, s[1] / mm, s[2] / mm];
        var q = 0; I.vs.forEach(function (v) { var g = bAngulo(v, mu); q += g * g; }); var rms = Math.sqrt(q / I.vs.length);
        I.res[I.k] = rms; I.est = 'lista'; EQ.forEach(function (x) { var b = $('eq-' + x.k); if (b) b.disabled = false; });
        var sp = $('eq-r-' + I.k); if (sp) sp.textContent = seNum(rms, 1) + '°';
        if (I.k === 'a') SE.hechos[0] = true; if (I.k === 'b') { SE.hechos[1] = true; seMarca(rms); } if (I.res.a != null && I.res.b != null && I.res.c != null) SE.hechos[2] = true; SFX.up();
      }
    },
    pinta: function (now) {
      var I = this; seRecorta(I.d, now, 12); var txt;
      if (I.est === 'cuenta') txt = 'Prepárate… ' + Math.max(1, Math.ceil(3 - (now - I.tIni) / 1000)); else if (I.est === 'mide') txt = 'Quédate quieto: quedan ' + Math.max(0, Math.ceil(10 - (now - I.tM) / 1000)) + ' s'; else txt = 'Elige una prueba para empezar';
      $('se-lect').innerHTML = '<div class="sebig"><b>' + seNum(I.est === 'mide' ? I.dev : 0, 1) + '</b> ° de balanceo</div><div class="sesub">' + txt + '</div>';
      seGraf($('se-cv'), [{ d: I.d, c: colorVar('--brand', '#4a67ee'), w: 2.4 }], { min: 0, max: 8, now: now, win: 12, lineas: [{ v: 0, t: '0', fuerte: true }, { v: 2, t: '2' }, { v: 4, t: '4' }, { v: 6, t: '6' }] });
    }
  };

  /* =================== BIOLOGÍA: pulso y respiración (se miden tocando la pantalla) =================== */
  function tapMedidor(I, box, c) {
    box.innerHTML = '<div id="tp-ctx"></div><p class="sesub" id="tp-instr"></p><button type="button" class="cta setap" id="tp-btn"></button><p class="sebig" id="tp-cnt"></p><div class="select" id="tp-res" aria-live="polite"></div><div class="sehist" id="tp-his"></div>';
    I.ctx = 'rep'; I.est = 'ini'; I.n = 0; I.t0 = 0; I.tm = 0;
    bGrupo($('tp-ctx'), [['rep', 'En reposo'], ['ej', 'Después de ejercicio']], 'rep', function (v) { if (I.est === 'ini') I.ctx = v; pinta(); });
    function pinta() {
      $('tp-ctx').querySelectorAll('button').forEach(function (b, i) { var on = ['rep', 'ej'][i] === I.ctx; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('sel', on); });
      $('tp-instr').textContent = I.ctx === 'rep' ? c.instrRep : c.instrEj;
      $('tp-btn').textContent = I.est === 'ini' ? 'Toca aquí con el primer ' + c.nom : 'Toca con cada ' + c.nom + ' · ' + I.n;
      $('tp-his').innerHTML = I.res.map(function (r) { return '<span class="chip2">' + (r.ctx === 'rep' ? 'Reposo' : 'Después del ejercicio') + ': <b>' + seNum(r.v, 0) + '</b></span>'; }).join('');
    }
    function fin() {
      clearInterval(I.tm); I.tm = 0; I.est = 'ini';
      var v = I.n * 60 / c.dur;
      if (I.n < c.min) { $('tp-res').textContent = 'Contaste muy pocos toques (' + I.n + '). Busca bien el ' + c.nom + ' e inténtalo de nuevo.'; $('tp-cnt').textContent = ''; I.n = 0; pinta(); return; }
      I.res.push({ ctx: I.ctx, v: v });
      var rep = I.res.filter(function (r) { return r.ctx === 'rep'; }), ej = I.res.filter(function (r) { return r.ctx === 'ej'; });
      var cmp = rep.length && ej.length ? ' · Diferencia con el reposo: ' + (ej[ej.length - 1].v - rep[rep.length - 1].v >= 0 ? '+' : '') + seNum(ej[ej.length - 1].v - rep[rep.length - 1].v, 0) : '';
      $('tp-res').innerHTML = '<div class="sebig"><b>' + seNum(v, 0) + '</b> ' + c.un + '</div><div class="sesub">' + I.n + ' toques en ' + c.dur + ' s' + cmp + '</div>';
      $('tp-cnt').textContent = ''; I.n = 0;
      if (rep.length) SE.hechos[0] = true; if (ej.length) SE.hechos[1] = true; if (rep.length && ej.length) SE.hechos[2] = true; seRetos(); SFX.up(); pinta();
    }
    $('tp-btn').onclick = function () {
      if (I.est === 'ini') { I.est = 'cuenta'; I.n = 1; I.t0 = performance.now(); I.tm = setInterval(function () { var q = c.dur - (performance.now() - I.t0) / 1000; $('tp-cnt').textContent = 'Quedan ' + Math.max(0, Math.ceil(q)) + ' s'; if (q <= 0) fin(); }, 200); $('tp-res').textContent = ''; }
      else I.n++;
      SFX.tick(); pinta();
    };
    pinta();
  }
  SEN.pulso = {
    nom: 'Mi pulso', tipo: 'man', sub: 'Cuenta tus latidos y mira cómo cambian con el ejercicio.',
    ico: bIco('<path d="M24 41C10 31 6 22 6 16A9 9 0 0 1 24 12A9 9 0 0 1 42 16C42 22 38 31 24 41Z" fill="var(--brand-soft)"/><path d="M12 24H18L21 18L26 30L29 24H36"/>'),
    intro: 'Busca tu pulso con dos dedos (no el pulgar) en la muñeca, del lado del pulgar, o en el cuello. Toca el botón con cada latido durante 15 segundos; el celular calcula los latidos por minuto. Mídelo en reposo y luego después de hacer ejercicio.',
    seguridad: 'Para el ejercicio basta con 20 saltos de tijera o subir y bajar escaleras un minuto. Si te mareas o algo te duele, para y avisa a un adulto.',
    retos: ['Mide tu pulso en reposo', 'Haz ejercicio y mídelo otra vez', 'Compara: ¿cuánto subió?'],
    explica: 'El corazón late para llevar sangre a todo el cuerpo. En reposo, lo normal en adolescentes es de unos 60 a 100 latidos por minuto. Con ejercicio tus músculos necesitan más oxígeno y el corazón late más rápido. Esa regulación la hace el sistema nervioso: según el libro de clase, el bulbo raquídeo regula la respiración, los latidos del corazón y la presión arterial (Ficha 1).',
    precision: 'Contar durante 15 s y multiplicar por 4 da un error de ±4 latidos por minuto. Si te cuesta encontrar el pulso, prueba en el cuello o pide ayuda a alguien. No es un aparato médico.',
    pred: { q: '¿Cuántos latidos por minuto crees que tiene tu corazón en reposo?', ops: ['30 a 50', '60 a 100', '120 a 160'],
      eval: function () { var r = this.res.filter(function (x) { return x.ctx === 'rep'; })[0]; if (!r) return null; return { idx: r.v < 55 ? 0 : r.v <= 105 ? 1 : 2, txt: seNum(r.v, 0) + ' latidos por minuto' }; } },
    init: function () { this.res = []; },
    cierra: function () { if (this.tm) { clearInterval(this.tm); this.tm = 0; } },
    abre: function (box) { tapMedidor(this, box, { dur: 15, min: 8, nom: 'latido', un: 'latidos por minuto', instrRep: 'Siéntate, descansa un minuto y busca tu pulso. Toca con cada latido.', instrEj: 'Haz ejercicio ligero un minuto y mide enseguida. Toca con cada latido.' }); }
  };
  SEN.respiracion = {
    nom: 'Mi respiración', tipo: 'man', sub: 'Cuenta cuántas veces respiras por minuto.',
    ico: bIco('<path d="M24 6V24"/><path d="M24 24C18 24 12 28 10 38C16 38 22 34 24 28"/><path d="M24 24C30 24 36 28 38 38C32 38 26 34 24 28"/>'),
    intro: 'Siéntate cómodo. Toca el botón cada vez que inhales, durante 30 segundos, sin cambiar tu ritmo (si piensas en respirar lo cambias; distráete mirando la pantalla). El celular calcula las respiraciones por minuto.',
    seguridad: 'No contengas la respiración ni respires más fuerte de lo normal. Si te mareas, para y avisa a un adulto.',
    retos: ['Mide tu respiración en reposo', 'Haz ejercicio ligero y mídela otra vez', 'Compara: ¿cuánto subió?'],
    explica: 'Respirar lleva oxígeno a la sangre y saca dióxido de carbono. En reposo, lo habitual es de 12 a 20 respiraciones por minuto; con ejercicio sube. Respirar es automático: según el libro de clase, el bulbo raquídeo regula la respiración (Ficha 1), aunque también puedes controlarla a voluntad un rato.',
    precision: 'Contar 30 s y multiplicar por 2 da un error de ±2 respiraciones por minuto. Como la respiración cambia cuando la observas, el valor es aproximado.',
    pred: { q: '¿Cuántas veces respiras en un minuto, en reposo?', ops: ['2 a 5', '12 a 20', '40 a 60'],
      eval: function () { var r = this.res.filter(function (x) { return x.ctx === 'rep'; })[0]; if (!r) return null; return { idx: r.v < 8 ? 0 : r.v <= 24 ? 1 : 2, txt: seNum(r.v, 0) + ' respiraciones por minuto' }; } },
    init: function () { this.res = []; },
    cierra: function () { if (this.tm) { clearInterval(this.tm); this.tm = 0; } },
    abre: function (box) { tapMedidor(this, box, { dur: 30, min: 3, nom: 'inhalación', un: 'respiraciones por minuto', instrRep: 'Siéntate tranquilo y respira normal. Toca cada vez que inhales.', instrEj: 'Después de un minuto de ejercicio ligero, toca cada vez que inhales.' }); }
  };

  /* =================== BIOLOGÍA: punto ciego (sin sensor) =================== */
  SEN.ciego = {
    nom: 'Punto ciego', tipo: 'man', sub: 'Descubre el punto de tu ojo donde no ves.',
    ico: bIco('<path d="M4 24C10 14 38 14 44 24C38 34 10 34 4 24Z"/><circle cx="24" cy="24" r="6" fill="var(--brand)"/>'),
    intro: 'Tápate el ojo izquierdo. Con el derecho mira la cruz (a unos 20 a 30 cm de la pantalla) y mueve el punto rojo con el control deslizante, sin dejar de mirar la cruz. En algún lugar el punto desaparece. Acerca o aleja un poco el celular si no lo logras.',
    retos: ['Haz que el punto desaparezca', 'Haz que reaparezca', 'Repite con el otro ojo'],
    explica: 'En el fondo de cada ojo, donde el nervio óptico sale hacia el cerebro, no hay células que sientan la luz. Ahí cada ojo tiene un punto ciego. No lo notas porque el cerebro «rellena» ese hueco con lo que ve alrededor y porque el otro ojo cubre la zona. Es un buen ejemplo de que lo que percibes lo construye tu cerebro (el libro de clase menciona la percepción como función del sistema nervioso central, Ficha 1).',
    precision: 'Cada persona tiene el punto en un lugar un poco distinto y depende de la distancia a la pantalla. No hay respuesta «correcta»: lo importante es que lo encuentres.',
    pred: { q: 'Cuando mires la cruz con un solo ojo y muevas el punto, ¿qué verás?', ops: ['El punto siempre se ve', 'El punto desaparece en algún lugar', 'El punto se ve doble'],
      eval: function () { return this.desaparecio ? { idx: 1, txt: 'que el punto desaparece' } : null; } },
    init: function () { this.ojo = 'd'; this.desaparecio = false; this.ojos = {}; },
    cierra: function () {},
    abre: function (box) {
      var I = this;
      box.innerHTML = '<div id="pc-ojo"></div><svg class="labsvg pcsvg" viewBox="0 0 300 100" role="img" aria-label="Una cruz y un punto rojo que se mueve"><g id="pc-cruz" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"><path d="M-9 0H9M0 -9V9"/></g><circle id="pc-pt" r="9" fill="#d83a3a"/></svg>' +
        '<label class="sesub" for="pc-rg">Mueve el punto</label><input type="range" id="pc-rg" min="0" max="100" value="0" aria-label="Posición del punto"><div class="selctl"><button type="button" class="cta sec" id="pc-no">Ya no lo veo</button><button type="button" class="cta sec" id="pc-si">Ya lo veo otra vez</button></div><p class="sesub" id="pc-msg" aria-live="polite"></p>';
      var der = function () { return I.ojo === 'd'; };
      function pos() { var v = +$('pc-rg').value / 100, cx = der() ? 40 : 260, x0 = der() ? 90 : 210, x1 = der() ? 280 : 20; $('pc-cruz').setAttribute('transform', 'translate(' + cx + ',50)'); var x = x0 + (x1 - x0) * v; var p = $('pc-pt'); p.setAttribute('cx', x); p.setAttribute('cy', 50); }
      bGrupo($('pc-ojo'), [['d', 'Ojo derecho (tapa el izquierdo)'], ['i', 'Ojo izquierdo (tapa el derecho)']], 'd', function (v) { I.ojo = v; I.visto = false; $('pc-rg').value = 0; $('pc-msg').textContent = ''; pos(); });
      $('pc-rg').oninput = pos;
      $('pc-no').onclick = function () { I.desaparecio = true; I.ojos[I.ojo] = true; I.visto = true; SE.hechos[0] = true; if (I.ojos.d && I.ojos.i) SE.hechos[2] = true; $('pc-msg').textContent = '¡Ese es tu punto ciego! Tu cerebro rellena el hueco. Ahora sigue moviendo hasta que reaparezca.'; seRetos(); };
      $('pc-si').onclick = function () { if (!I.visto) { $('pc-msg').textContent = 'Primero encuentra dónde desaparece.'; return; } SE.hechos[1] = true; $('pc-msg').textContent = 'Reapareció: el punto ciego es pequeño, ¡mide solo unos grados!'; seRetos(); };
      pos();
    }
  };

  /* =================== BIOLOGÍA: memoria de dígitos (sin sensor) =================== */
  SEN.memoria = {
    nom: 'Memoria de dígitos', tipo: 'man', sub: '¿Cuántos números seguidos puedes recordar?',
    ico: bIco('<path d="M12 10H36M12 24H36M12 38H26"/><circle cx="38" cy="36" r="4" fill="var(--brand)"/>'),
    intro: 'Verás una serie de números, uno por uno. Después escríbela en el mismo orden con el teclado. Cada vez que aciertes, la serie crece. Sin apuntar nada: solo tu memoria.',
    retos: ['Recuerda 4 dígitos', 'Recuerda 6 dígitos', 'Recuerda 8 dígitos'],
    explica: 'La memoria de trabajo guarda unos pocos datos mientras los usas, como un número de teléfono que acabas de leer. En promedio, las personas recuerdan alrededor de 7 elementos, más o menos 2 (estudio clásico de George Miller, 1956). Agrupar los números («trocitos») ayuda a recordar más. El libro de clase menciona la memoria entre las funciones del sistema nervioso central (Ficha 1).',
    precision: 'Cambia mucho de un día a otro (sueño, distracciones, cansancio). Sirve para ver tu propio progreso con práctica, no para comparar con otras personas.',
    marca: { u: 'dígitos', mejor: 'max' },
    pred: { q: '¿Cuántos números seguidos crees que puede recordar una persona, sin repasarlos?', ops: ['2 o 3', '5 a 9', '15 o más'],
      eval: function () { if (this.span == null) return null; return { idx: this.span < 5 ? 0 : this.span <= 9 ? 1 : 2, txt: seNum(this.span, 0) + ' dígitos' }; } },
    init: function () { this.len = 3; this.seq = []; this.est = 'ini'; this.mejor = 0; this.span = null; this.tm = 0; },
    cierra: function () { if (this.tm) { clearTimeout(this.tm); this.tm = 0; } },
    abre: function (box) {
      var I = this;
      box.innerHTML = '<div class="sedig" id="mm-dig" aria-live="polite">Listo</div><p class="sesub" id="mm-msg" aria-live="polite"></p><div class="sein"><b id="mm-ent" aria-label="Lo que llevas escrito"></b></div><div class="sekeys" id="mm-keys"></div><button type="button" class="cta" id="mm-go">Empezar</button>';
      var keys = $('mm-keys'), ent = '';
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'].forEach(function (k) { var b = el('button', 'cta sec', k); b.type = 'button'; b.setAttribute('aria-label', k === '⌫' ? 'Borrar' : k); b.onclick = function () { if (I.est !== 'resp') return; if (k === '⌫') ent = ent.slice(0, -1); else if (ent.length < I.len) ent += k; $('mm-ent').textContent = ent; if (ent.length === I.len) revisa(); }; keys.appendChild(b); });
      function revisa() {
        var ok = ent === I.seq.join('');
        if (ok) { I.mejor = I.len; I.span = I.len; seMarca(I.len); if (I.len >= 4) SE.hechos[0] = true; if (I.len >= 6) SE.hechos[1] = true; if (I.len >= 8) SE.hechos[2] = true; SFX.ok(); I.len = Math.min(12, I.len + 1); I.est = 'ini'; $('mm-msg').textContent = '¡Bien! Ahora ' + I.len + ' dígitos.'; $('mm-go').textContent = 'Siguiente'; $('mm-go').hidden = false; }
        else { I.span = I.mejor || null; SFX.no(); I.est = 'fin'; $('mm-msg').textContent = 'Era ' + I.seq.join(' ') + '. ' + (I.mejor ? 'Recordaste ' + I.mejor + ' dígitos seguidos.' : 'Esta vez no salió; inténtalo otra vez, ¡con calma!'); I.len = 3; $('mm-go').textContent = 'Jugar otra vez'; $('mm-go').hidden = false; }
        ent = ''; $('mm-ent').textContent = ''; seRetos();
      }
      $('mm-go').onclick = function () {
        if (I.est === 'fin') { I.mejor = 0; I.span = null; I.predMostrado = false; }
        I.est = 'mostrar'; $('mm-go').hidden = true; ent = ''; $('mm-ent').textContent = ''; $('mm-msg').textContent = 'Mira con atención…';
        I.seq = []; for (var i = 0; i < I.len; i++) I.seq.push(Math.floor(Math.random() * 10));
        var k = 0; (function paso() { if (k < I.seq.length) { $('mm-dig').textContent = I.seq[k]; I.tm = setTimeout(function () { $('mm-dig').textContent = '·'; I.tm = setTimeout(function () { k++; paso(); }, 250); }, 750); } else { $('mm-dig').textContent = '?'; I.est = 'resp'; $('mm-msg').textContent = 'Escribe los ' + I.len + ' dígitos en orden.'; } })();
      };
    }
  };

  /* =================== QUÍMICA: densidad (ficha 4) =================== */
  var DENS = [['corcho', 0.24], ['madera de pino', 0.5], ['hielo', 0.92], ['aceite de cocina', 0.92], ['agua', 1.0], ['aluminio', 2.7], ['acero', 7.8], ['cobre', 8.96], ['plomo', 11.3], ['oro', 19.3]];
  SEN.densidad = {
    nom: 'Densidad', tipo: 'man', sub: 'Calcula masa ÷ volumen y mira si flota o se hunde.',
    ico: bIco('<path d="M10 8H38V40H10Z"/><path d="M10 26H38"/><circle cx="24" cy="34" r="4" fill="var(--brand)"/>'),
    intro: 'Mide la masa de un objeto con una balanza (en gramos) y su volumen: si es irregular, sumérgelo en una probeta con agua y resta el volumen final menos el inicial (1 mL = 1 cm³). Escribe los dos datos y calcula.',
    retos: ['Calcula la densidad de un objeto', 'Encuentra uno que flote (menos de 1 g/cm³)', 'Duplica masa y volumen: ¿cambia la densidad?'],
    explica: 'La densidad es la relación entre la masa de una sustancia y su volumen: d = m / V (g/cm³ o g/mL). Es una propiedad intensiva: no depende de la cantidad; dos monedas tienen el doble de masa y el doble de volumen, pero la misma densidad (Ficha 4). Si un objeto es más denso que el agua (1 g/cm³) se hunde; si es menos denso, flota. Ejemplo del libro: un cubo de aluminio de 1 cm de arista pesa 2.7 g.',
    precision: 'El resultado es tan exacto como tus mediciones: con una balanza de cocina (±1 g) los objetos chicos salen con mucho error. Los valores de la lista son aproximados y cambian un poco con la pureza y la temperatura.',
    pred: { q: '¿Crees que el objeto que vas a medir se hunde o flota en agua?', ops: ['Flota', 'Se hunde', 'Queda justo a la mitad'],
      eval: function () { var r = this.his[0]; if (!r) return null; return { idx: r.d < 0.95 ? 0 : r.d > 1.05 ? 1 : 2, txt: 'una densidad de ' + seNum(r.d, 2) + ' g/cm³' }; } },
    init: function () { this.his = []; },
    cierra: function () {},
    abre: function (box) {
      var I = this;
      box.innerHTML = '<div class="seform"><label>Masa (g)<input class="inp" id="de-m" type="text" inputmode="decimal" autocomplete="off"></label><label>Volumen (cm³ o mL)<input class="inp" id="de-v" type="text" inputmode="decimal" autocomplete="off"></label></div>' +
        '<div class="selctl2"><button type="button" class="cta" id="de-go">Calcular</button><button type="button" class="cta sec" id="de-ej">Ejemplo del libro: cubo de aluminio</button></div><div class="select" id="de-res" aria-live="polite"></div><p class="sesub" id="de-lst"></p>';
      $('de-lst').textContent = 'Valores aproximados en g/cm³: ' + DENS.map(function (x) { return x[0] + ' ' + seNum(x[1], 2); }).join(' · ') + '.';
      $('de-ej').onclick = function () { $('de-m').value = '2.7'; $('de-v').value = '1'; calc(); };
      $('de-go').onclick = calc; [$('de-m'), $('de-v')].forEach(function (x) { x.onkeydown = function (e) { if (e.key === 'Enter') calc(); }; });
      function calc() {
        var m = bNum($('de-m').value), v = bNum($('de-v').value);
        if (!(m > 0) || !(v > 0)) { $('de-res').textContent = 'Escribe una masa y un volumen mayores que cero.'; return; }
        var d = m / v, cerca = DENS.map(function (x) { return [x[0], Math.abs(x[1] - d) / x[1]]; }).sort(function (a, b) { return a[1] - b[1]; })[0];
        var f = d < 0.95 ? 'Flota en agua (menos denso que 1 g/cm³).' : d > 1.05 ? 'Se hunde en agua (más denso que 1 g/cm³).' : 'Queda a media agua: es casi tan denso como el agua.';
        I.his.push({ m: m, v: v, d: d });
        $('de-res').innerHTML = '<div class="sebig"><b>' + seNum(d, 2) + '</b> g/cm³</div><div class="sesub">d = ' + seNum(m, 2) + ' ÷ ' + seNum(v, 2) + ' · ' + f + (cerca[1] < 0.12 ? ' Se parece a: ' + cerca[0] + '.' : '') + '</div>';
        SE.hechos[0] = true; if (d < 1) SE.hechos[1] = true;
        if (I.his.length > 1) { var u = I.his[I.his.length - 1], w = I.his[I.his.length - 2]; if (Math.abs(u.d - w.d) / w.d < 0.02 && (u.m / w.m > 1.5 || w.m / u.m > 1.5)) SE.hechos[2] = true; }
        seRetos();
      }
    }
  };

  /* =================== QUÍMICA: concentración (fichas 8 y 9) =================== */
  SEN.conc = {
    nom: 'Concentración', tipo: 'man', sub: 'Calcula % en masa, % en volumen y g/mL.',
    ico: bIco('<path d="M14 6H34M18 6V18L8 40H40L30 18V6"/><path d="M14 32H34" />'),
    intro: 'Elige cómo quieres expresar la concentración, escribe las cantidades y calcula. Prueba esto: calcula una mezcla y luego repite con el doble de soluto y la misma cantidad de agua. Con el botón de ejemplos puedes cargar los del libro.',
    retos: ['Calcula un % en volumen', 'Calcula un % en masa', 'Calcula una concentración en g/mL'],
    explica: 'La concentración compara la cantidad de soluto con la cantidad de disolución. % en masa = masa de soluto ÷ masa de la disolución × 100. % en volumen = volumen de soluto ÷ volumen de la disolución × 100. La disolución es soluto + disolvente (por eso el volumen de la disolución del ejemplo es 1 000 mL de agua + 20 mL de cloro). En g/mL: gramos de soluto en cada mililitro de disolución (Fichas 8 y 9).',
    precision: 'Al mezclar líquidos, el volumen final puede ser un poco distinto de la suma de los volúmenes; el libro usa la suma, y aquí también. Es una calculadora, no mide nada.',
    pred: { q: 'Si pones el doble de soluto en la misma cantidad de agua, ¿qué pasa con el % en masa?', ops: ['Se duplica exactamente', 'Aumenta, pero un poco menos del doble', 'Baja'],
      eval: function () { var h = this.his, n = h.length; if (n < 2) return null; var b = h[n - 1], a = h[n - 2]; if (b.modo !== a.modo || b.modo === 'gml' || Math.abs(b.w - a.w) > 1e-9 || Math.abs(b.s / a.s - 2) > 0.02) return null; var r = b.c / a.c; return { idx: Math.abs(r - 2) < 0.02 ? 0 : r < 1 ? 2 : 1, txt: 'que la concentración pasó de ' + seNum(a.c, 2) + ' % a ' + seNum(b.c, 2) + ' %' }; } },
    init: function () { this.his = []; this.modo = 'vol'; },
    cierra: function () {},
    abre: function (box) {
      var I = this;
      var L = { masa: ['Soluto (g)', 'Disolvente, por ejemplo agua (g)', '% en masa'], vol: ['Soluto (mL)', 'Disolvente, por ejemplo agua (mL)', '% en volumen'], gml: ['Soluto (g)', 'Disolución total (mL)', 'g/mL'] };
      box.innerHTML = '<div id="cn-modo"></div><div class="seform"><label><span id="cn-l1"></span><input class="inp" id="cn-s" type="text" inputmode="decimal" autocomplete="off"></label><label><span id="cn-l2"></span><input class="inp" id="cn-w" type="text" inputmode="decimal" autocomplete="off"></label></div>' +
        '<div class="selctl2"><button type="button" class="cta" id="cn-go">Calcular</button></div><div class="select" id="cn-res" aria-live="polite"></div><details class="seexplica"><summary>Ejemplos del libro</summary><div class="selctl2" id="cn-ej"></div></details>';
      function rotulos() { $('cn-l1').textContent = L[I.modo][0]; $('cn-l2').textContent = L[I.modo][1]; }
      bGrupo($('cn-modo'), [['vol', '% en volumen'], ['masa', '% en masa'], ['gml', 'g/mL']], 'vol', function (v) { I.modo = v; rotulos(); $('cn-res').textContent = ''; });
      rotulos();
      [['Cloro para pisos: 20 mL en 1 L de agua (Ficha 9)', 'vol', 20, 1000], ['Cloro para el baño: 625 mL en 2 L de agua (Ficha 9)', 'vol', 625, 2000], ['Suero oral: 12 g de sal en 1 000 mL (Ficha 8)', 'gml', 12, 1000]].forEach(function (e) {
        var b = el('button', 'cta sec', e[0]); b.type = 'button'; b.onclick = function () { I.modo = e[1]; box.querySelectorAll('#cn-modo button').forEach(function (x, i) { var on = ['vol', 'masa', 'gml'][i] === e[1]; x.setAttribute('aria-pressed', on ? 'true' : 'false'); x.classList.toggle('sel', on); }); rotulos(); $('cn-s').value = e[2]; $('cn-w').value = e[3]; calc(); }; $('cn-ej').appendChild(b);
      });
      $('cn-go').onclick = calc; [$('cn-s'), $('cn-w')].forEach(function (x) { x.onkeydown = function (e) { if (e.key === 'Enter') calc(); }; });
      function calc() {
        var s = bNum($('cn-s').value), w = bNum($('cn-w').value);
        if (!(s >= 0) || !(w > 0)) { $('cn-res').textContent = 'Escribe cantidades válidas (el soluto puede ser cero; el disolvente, mayor que cero).'; return; }
        var c, f, t;
        if (I.modo === 'gml') { c = s / w; f = 'concentración = ' + seNum(s, 3) + ' g ÷ ' + seNum(w, 1) + ' mL'; t = seNum(c, 4) + ' g/mL'; }
        else { var tot = s + w; c = s / tot * 100; f = (I.modo === 'masa' ? '% en masa' : '% en volumen') + ' = ' + seNum(s, 2) + ' × 100 ÷ (' + seNum(s, 2) + ' + ' + seNum(w, 2) + ' = ' + seNum(tot, 2) + ')'; t = seNum(c, 2) + ' %'; }
        I.his.push({ modo: I.modo, s: s, w: w, c: c });
        $('cn-res').innerHTML = '<div class="sebig"><b>' + t.split(' ')[0] + '</b> ' + t.split(' ').slice(1).join(' ') + '</div><div class="sesub">' + f + '</div>';
        if (I.modo === 'vol') SE.hechos[0] = true; if (I.modo === 'masa') SE.hechos[1] = true; if (I.modo === 'gml') SE.hechos[2] = true; seRetos();
      }
    }
  };

  /* =================== QUÍMICA: cucharadas y gramos (ficha 8) =================== */
  var COC = [['azúcar', 26, 'cucharada sopera colmada'], ['sal de cocina', 12, 'cucharada de postre'], ['bicarbonato de sodio', 5, 'cucharadita de café']];
  SEN.cocina = {
    nom: 'Cucharadas y gramos', tipo: 'man', sub: 'Pasa cucharadas a gramos y calcula la concentración.',
    ico: bIco('<ellipse cx="24" cy="12" rx="9" ry="6"/><path d="M24 18V42"/>'),
    intro: 'Con los datos del libro (Ficha 8: el suero oral), elige un ingrediente, cuántas cucharadas pones y en cuánta agua. Calculamos los gramos y su concentración.',
    retos: ['Calcula los gramos de 3 cucharadas de un ingrediente', 'Calcula la concentración en g/mL de uno', 'Revisa los tres ingredientes'],
    explica: 'Una cucharada no siempre pesa lo mismo: depende del ingrediente y de qué tan llena esté. En el ejercicio del libro: 1 cucharada sopera colmada de azúcar = 26 g, 1 cucharada de postre de sal = 12 g y 1 cucharadita de café de bicarbonato = 5 g. La concentración en g/mL se calcula con una proporción: gramos ÷ mililitros de disolución (Ficha 8).',
    precision: 'Los valores son los del libro de clase; tus cucharas pueden variar. Para algo importante, usa una balanza. Esto es un ejercicio de cálculo: no es una receta médica.',
    pred: { q: '¿Cuántos gramos de azúcar crees que caben en una cucharada sopera colmada?', ops: ['2 g', '26 g', '260 g'],
      eval: function () { if (!this.vio.azúcar) return null; return { idx: 1, txt: '26 g (dato del libro)' }; } },
    init: function () { this.vio = {}; this.ing = 0; this.n = 1; this.L = 1; this.tocoL = false; },
    cierra: function () {},
    abre: function (box) {
      var I = this;
      box.innerHTML = '<div id="co-ing"></div><div class="sein"><span>Cucharadas</span><button type="button" class="cta sec" id="co-m" aria-label="Una cucharada menos">−</button><b id="co-n"></b><button type="button" class="cta sec" id="co-p" aria-label="Una cucharada más">+</button></div><div id="co-lt"></div><div class="select" id="co-res" aria-live="polite"></div>';
      bGrupo($('co-ing'), COC.map(function (c, i) { return [i, c[0]]; }), 0, function (v) { I.ing = v; pinta(); });
      bGrupo($('co-lt'), [[0.5, '0.5 L de agua'], [1, '1 L de agua'], [2, '2 L de agua']], 1, function (v) { I.L = v; I.tocoL = true; pinta(); });
      $('co-m').onclick = function () { I.n = Math.max(1, I.n - 1); pinta(); }; $('co-p').onclick = function () { I.n = Math.min(10, I.n + 1); pinta(); };
      function pinta() {
        var c = COC[I.ing], g = I.n * c[1], mL = I.L * 1000, d = g / mL; I.vio[c[0] === 'azúcar' ? 'azúcar' : c[0]] = true;
        $('co-n').textContent = I.n;
        $('co-res').innerHTML = '<div class="sebig"><b>' + seNum(g, 0) + '</b> g de ' + c[0] + '</div><div class="sesub">' + I.n + ' × ' + c[1] + ' g (' + c[2] + ') · en ' + seNum(I.L, 1) + ' L: ' + seNum(d, 4) + ' g/mL (' + seNum(d * 100, 1) + ' g por cada 100 mL)</div>';
        if (I.n === 3) SE.hechos[0] = true; if (I.tocoL) SE.hechos[1] = true; if (I.vio['azúcar'] && I.vio['sal de cocina'] && I.vio['bicarbonato de sodio']) SE.hechos[2] = true; seRetos();
      }
      pinta();
    }
  };

  /* =================== QUÍMICA: cronómetro de reacciones (sin sensor) =================== */
  SEN.crono = {
    nom: 'Cronómetro de reacciones', tipo: 'man', sub: 'Compara qué tan rápido ocurre una reacción en frío y en caliente.',
    ico: bIco('<circle cx="24" cy="27" r="14"/><path d="M24 27V18M20 7H28"/>'),
    intro: 'Experimento (pide permiso a un adulto): pon la misma cantidad de agua en dos vasos, uno con agua fría y otro con agua caliente de la llave (nunca hirviendo). Suelta una pastilla efervescente del mismo tamaño en cada uno. Toca «Empezar» al soltarla y «Parar» cuando deje de burbujear.',
    seguridad: 'Con un adulto presente. No uses agua hirviendo y no pruebes la mezcla.',
    retos: ['Cronometra la prueba A (agua fría)', 'Cronometra la prueba B (agua caliente)', 'Compara tus dos tiempos'],
    explica: 'La rapidez de una reacción es qué tan rápido se transforman los reactivos. Al calentar, las partículas se mueven más rápido y chocan más y con más energía, así que casi siempre la reacción es más rápida. Para comparar bien, cambia solo una cosa (la temperatura) y deja igual el resto: agua, pastilla y vaso. Eso se llama controlar variables.',
    precision: 'Tu tiempo de reacción mete un error de unas décimas de segundo, y decidir cuándo «terminó» cambia de persona a persona. Repite la prueba para tener más confianza.',
    pred: { q: 'Una pastilla efervescente en agua caliente, comparada con agua fría, ¿cómo reacciona?', ops: ['Más rápido', 'Igual', 'Más lento'],
      eval: function () { var a = this.t.a, b = this.t.b; if (a == null || b == null) return null; return { idx: b < a * 0.8 ? 0 : b > a * 1.25 ? 2 : 1, txt: 'agua fría ' + seNum(a, 1) + ' s y agua caliente ' + seNum(b, 1) + ' s' }; } },
    init: function () { this.t = { a: null, b: null }; this.corre = null; this.t0 = 0; this.tm = 0; },
    cierra: function () { if (this.tm) { clearInterval(this.tm); this.tm = 0; } },
    abre: function (box) {
      var I = this;
      box.innerHTML = '<div class="secrono"><div><b>A · Agua fría</b><div class="sebig"><b id="cr-a">0.0</b> s</div><button type="button" class="cta" id="cr-ba">Empezar A</button></div><div><b>B · Agua caliente</b><div class="sebig"><b id="cr-b">0.0</b> s</div><button type="button" class="cta" id="cr-bb">Empezar B</button></div></div><div class="select" id="cr-res" aria-live="polite"></div><button type="button" class="cta sec" id="cr-rs">Borrar tiempos</button>';
      function pinta() { ['a', 'b'].forEach(function (k) { var e = $('cr-' + k); e.textContent = seNum(I.corre === k ? (performance.now() - I.t0) / 1000 : I.t[k] || 0, 1); $('cr-b' + k).textContent = I.corre === k ? 'Parar ' + k.toUpperCase() : 'Empezar ' + k.toUpperCase(); $('cr-b' + k).disabled = !!I.corre && I.corre !== k; }); }
      function toca(k) {
        if (I.corre === k) { I.t[k] = (performance.now() - I.t0) / 1000; I.corre = null; clearInterval(I.tm); I.tm = 0; SFX.up(); SE.hechos[k === 'a' ? 0 : 1] = true;
          if (I.t.a != null && I.t.b != null) { SE.hechos[2] = true; var r = I.t.a / I.t.b; $('cr-res').innerHTML = '<div class="sesub">' + (r > 1.25 ? 'La prueba B (caliente) fue ' + seNum(r, 1) + ' veces más rápida.' : r < 0.8 ? 'La prueba A (fría) fue ' + seNum(1 / r, 1) + ' veces más rápida. Revisa si cambió algo más además de la temperatura.' : 'Los tiempos son parecidos. ¿Diste suficiente diferencia de temperatura?') + '</div>'; }
          seRetos(); }
        else if (!I.corre) { I.corre = k; I.t0 = performance.now(); I.tm = setInterval(pinta, 100); SFX.tick(); }
        pinta();
      }
      $('cr-ba').onclick = function () { toca('a'); }; $('cr-bb').onclick = function () { toca('b'); };
      $('cr-rs').onclick = function () { I.t = { a: null, b: null }; I.corre = null; clearInterval(I.tm); I.tm = 0; $('cr-res').textContent = ''; pinta(); };
      pinta();
    }
  };

  /* =================== QUÍMICA: escala de pH (proyecto «Calidad del agua») =================== */
  var PH = [['Jugo de limón', 2], ['Vinagre', 2.5], ['Refresco de cola', 2.5], ['Jugo de naranja', 3.5], ['Café', 5], ['Agua de lluvia', 5.6], ['Agua pura', 7], ['Bicarbonato disuelto', 8.3], ['Jabón de manos', 10], ['Blanqueador (cloro)', 12.5]];
  function phColor(p) { return p <= 3 ? '#e0457b' : p <= 5 ? '#c85fc4' : p <= 6.5 ? '#a870d6' : p <= 7.5 ? '#7d63d6' : p <= 9 ? '#4f7fe0' : p <= 11 ? '#3fa6a8' : p <= 12.5 ? '#4cae6b' : '#d6c63a'; }
  SEN.ph = {
    nom: 'Escala de pH', tipo: 'man', sub: 'Mira dónde cae cada sustancia y de qué color se pone la col morada.',
    ico: bIco('<path d="M6 36H42" stroke="var(--brand)"/><path d="M6 24H42" stroke-width="6" stroke="#c85fc4"/><circle cx="30" cy="24" r="5" fill="var(--brand)"/>'),
    intro: 'La escala de pH va de 0 a 14: menos de 7 es ácido, 7 es neutro y más de 7 es básico. Toca una sustancia para ver dónde cae. Esta herramienta acompaña el proyecto de Calidad del agua con indicador de col morada.',
    retos: ['Elige una sustancia ácida', 'Elige una sustancia básica', 'Encuentra una neutra (pH 7)'],
    explica: 'El pH mide qué tan ácida o básica es una disolución. El jugo de col morada cambia de color según el pH: rosa o rojo en ácidos fuertes, morado en neutro, azul o verde en bases y amarillo en bases muy fuertes. Por eso sirve como indicador para medir el agua de la llave, la de lluvia o la embotellada.',
    precision: 'Los valores de pH son aproximados: cambian según la marca, la dilución y la temperatura. Los colores en pantalla son una guía; los de tu col pueden variar un poco, y por eso conviene calibrar con vinagre, agua y bicarbonato antes de medir.',
    pred: { q: '¿El jugo de limón es ácido, neutro o básico?', ops: ['Ácido', 'Neutro', 'Básico'],
      eval: function () { if (!this.vio['Jugo de limón']) return null; return { idx: 0, txt: 'pH 2: es ácido' }; } },
    init: function () { this.vio = {}; this.cur = null; },
    cierra: function () {},
    abre: function (box) {
      var I = this, grad = '';
      for (var i = 0; i <= 14; i++) grad += '<stop offset="' + (i / 14 * 100) + '%" stop-color="' + phColor(i) + '"/>';
      box.innerHTML = '<svg class="labsvg" viewBox="0 0 300 84" role="img" aria-label="Escala de pH de 0 a 14"><defs><linearGradient id="phG">' + grad + '</linearGradient></defs><rect x="10" y="26" width="280" height="16" rx="8" fill="url(#phG)"/><path id="ph-mk" d="M0 0L-7 -12H7Z" fill="var(--ink)" transform="translate(150,24)"/><g font-size="9" fill="var(--soft)" text-anchor="middle"><text x="10" y="58">0</text><text x="150" y="58">7</text><text x="290" y="58">14</text></g><text x="60" y="76" font-size="10" fill="var(--soft)" text-anchor="middle">← ácido</text><text x="240" y="76" font-size="10" fill="var(--soft)" text-anchor="middle">básico →</text></svg>' +
        '<div class="sechips" id="ph-ch"></div><div class="select" id="ph-res" aria-live="polite"></div>';
      var ch = $('ph-ch');
      PH.forEach(function (s) { var b = el('button', 'chip2', s[0]); b.type = 'button'; b.onclick = function () {
        I.cur = s; I.vio[s[0]] = true; ch.querySelectorAll('button').forEach(function (x) { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('ph-mk').setAttribute('transform', 'translate(' + (10 + s[1] / 14 * 280) + ',24)');
        var ty = s[1] < 6.8 ? 'ácido' : s[1] > 7.2 ? 'básico' : 'neutro';
        $('ph-res').innerHTML = '<div class="sebig"><b>pH ' + seNum(s[1], 1) + '</b></div><div class="sesub">' + s[0] + ': ' + ty + ' · col morada: <span class="phsw" style="background:' + phColor(s[1]) + '"></span> ' + (s[1] <= 3 ? 'rosa a rojo' : s[1] <= 6.5 ? 'rosa-morado' : s[1] <= 7.5 ? 'morado' : s[1] <= 10 ? 'azul' : s[1] <= 12.5 ? 'verde' : 'amarillo') + '</div>';
        if (s[1] < 7) SE.hechos[0] = true; if (s[1] > 7) SE.hechos[1] = true; if (s[1] === 7) SE.hechos[2] = true; seRetos(); SFX.pop(); };
        ch.appendChild(b); });
    }
  };

  /* =================== QUÍMICA: ebullición y altura (ficha 4) =================== */
  var ALT = [['Nivel del mar (Veracruz)', 0], ['Puebla', 2135], ['Ciudad de México', 2240], ['Pico de Orizaba (Citlaltépetl)', 5636]];
  function tEbu(h) { return 100 - h / 300; }
  SEN.ebullicion = {
    nom: 'Ebullición y altura', tipo: 'man', sub: 'Mira a qué temperatura hierve el agua en Puebla y en otros lugares.',
    ico: bIco('<path d="M6 40L18 20L26 30L32 22L42 40Z"/><path d="M18 8C20 11 16 13 18 16"/><path d="M28 8C30 11 26 13 28 16"/>'),
    intro: 'El agua no hierve a 100 °C en todos lados: depende de la altura. Mueve el control o toca un lugar y mira la temperatura de ebullición aproximada.',
    retos: ['Mira la ebullición en Puebla', 'Compara con el nivel del mar', 'Sube hasta que el agua hierva a menos de 85 °C'],
    explica: 'A mayor altura hay menor presión atmosférica, y el agua hierve a menos temperatura. Como regla aproximada, baja 1 °C por cada 300 m. Por eso en lugares altos los alimentos tardan más en cocerse: el agua hierve más fría (Ficha 4). El Citlaltépetl, también llamado Pico de Orizaba, mide unos 5 636 m.',
    precision: 'La regla de 1 °C por cada 300 m es una aproximación: da valores cercanos pero no exactos, y el clima del día también influye un poco. El resultado se redondea.',
    pred: { q: '¿A qué temperatura crees que hierve el agua en Puebla (unos 2 100 m de altura)?', ops: ['100 °C, igual que en la playa', 'Unos 93 °C', 'Unos 70 °C'],
      eval: function () { if (!this.vio.pue) return null; var t = tEbu(2135); return { idx: t > 98 ? 0 : t > 85 ? 1 : 2, txt: 'unos ' + seNum(t, 0) + ' °C' }; } },
    init: function () { this.vio = {}; this.h = 0; },
    cierra: function () {},
    abre: function (box) {
      var I = this;
      box.innerHTML = '<div class="sechips" id="eb-pre"></div><label class="sesub" for="eb-rg">Altura</label><input type="range" id="eb-rg" min="0" max="6000" step="50" value="0" aria-label="Altura sobre el nivel del mar"><div class="select" id="eb-res" aria-live="polite"></div>';
      function pinta() {
        var t = tEbu(I.h); $('eb-res').innerHTML = '<div class="sebig"><b>' + seNum(t, 1) + '</b> °C</div><div class="sesub">a ' + seNum(I.h, 0) + ' m el agua hierve a unos ' + seNum(t, 0) + ' °C' + (t < 98 ? ': los alimentos tardan más en cocerse.' : '.') + '</div>';
        if (Math.abs(I.h - 2135) < 120) { SE.hechos[0] = true; I.vio.pue = true; } if (I.h === 0 && I.vio.pue) SE.hechos[1] = true; if (t < 85) SE.hechos[2] = true; $('eb-rg').value = I.h; seRetos();
      }
      $('eb-rg').oninput = function () { I.h = +this.value; pinta(); };
      ALT.forEach(function (a) { var b = el('button', 'chip2', a[0] + ' · ' + seNum(a[1], 0) + ' m'); b.type = 'button'; b.onclick = function () { I.h = a[1]; pinta(); SFX.pop(); }; $('eb-pre').appendChild(b); });
      pinta(); SE.hechos[0] = false; SE.hechos[1] = false; SE.hechos[2] = false; I.vio = {}; I.h = 0; seRetos();
    }
  };

  /* Textos de «familias» y de la tarjeta de Jugar */
  try { JUEGOS.sens.sub = 'Herramientas de bolsillo para Biología, Física y Química.'; } catch (e) {}
})();
