/* SONIDO, VIBRACIÓN Y CONFETI. Todo se genera con código: no hay archivos de audio ni de imagen. */
var AC = null;
function ac() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  /* En iPhone el estado puede ser "interrupted" además de "suspended": se reanuda en cualquier caso distinto de "running" */
  if (AC && AC.state !== 'running') { try { var pr = AC.resume(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
  return AC;
}
/* DESBLOQUEO PARA iPHONE Y iPAD
   Safari solo deja sonar el audio si el contexto se crea o se reanuda dentro de un toque, y además (en versiones anteriores a iOS 16.4)
   deja mudo el audio generado por código cuando el interruptor lateral está en silencio. Por eso, en cada toque: se reanuda el contexto,
   se reproduce un instante de silencio y se pide la categoría de audio "playback". Si el sistema no la ofrece, se usa un audio
   silencioso en bucle, que es el truco conocido para que suene aunque el interruptor esté en silencio. No usa permisos ni micrófono. */
var SIL = null;
function silencioWav() {
  var n = 800, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
  function t(o, x) { for (var i = 0; i < x.length; i++) b[o + i] = x.charCodeAt(i); }
  t(0, 'RIFF'); v.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, n, true);
  for (var i = 0; i < n; i++) b[44 + i] = 128;
  return new Blob([b], { type: 'audio/wav' });
}
/* Si sonidos y música están apagados, la app no toca el audio del teléfono: así la persona puede escuchar su propia música sin que se interrumpa.
   Con solo sonidos (sin música) se usa la categoría "ambient", que se mezcla con lo que ya suena; con música propia de la app, "playback". */
function audioApagado() { return !!(typeof ST !== 'undefined' && ST && ST.cfg && !ST.cfg.snd && !ST.cfg.mus); }
function silenciarSesion() {
  if (audioApagado()) { pausaSilencio(); try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) {} }
}
function desbloquear() {
  if (audioApagado()) return;
  try { if (navigator.audioSession) navigator.audioSession.type = (ST && ST.cfg && ST.cfg.mus) ? 'playback' : 'ambient'; } catch (e) {}
  var a = ac();
  if (a) { try { var bf = a.createBuffer(1, 1, 22050), so = a.createBufferSource(); so.buffer = bf; so.connect(a.destination); so.start(0); } catch (e) {} }
  if (!navigator.audioSession && /iP(hone|ad|od)/.test(navigator.userAgent)) {
    try {
      if (!SIL) { SIL = document.createElement('audio'); SIL.src = URL.createObjectURL(silencioWav()); SIL.loop = true; SIL.setAttribute('playsinline', ''); SIL.setAttribute('aria-hidden', 'true'); }
      var pp = SIL.play(); if (pp && pp.catch) pp.catch(function () {});
    } catch (e) {}
  }
}
function pausaSilencio() { try { if (SIL) SIL.pause(); } catch (e) {} }
['touchend', 'pointerup', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { if (!AC || AC.state !== 'running' || (SIL && SIL.paused)) desbloquear(); }, { passive: true, capture: true }); });
document.addEventListener('visibilitychange', function () { if (document.hidden) pausaSilencio(); });

/* Bus con un eco suave (como un cuarto pequeño) para que todo suene redondo y no seco */
var BUS = null;
function bus() {
  var a = ac(); if (!a) return null;
  if (BUS && BUS.ctx === a) return BUS.in;
  try {
    var ent = a.createGain(), seco = a.createGain(), eco = a.createDelay(.5), fb = a.createGain(), lp = a.createBiquadFilter(), hum = a.createGain();
    seco.gain.value = .9; eco.delayTime.value = .17; fb.gain.value = .3; lp.type = 'lowpass'; lp.frequency.value = 2400; hum.gain.value = .35;
    ent.connect(seco); seco.connect(a.destination);
    ent.connect(eco); eco.connect(lp); lp.connect(fb); fb.connect(eco); lp.connect(hum); hum.connect(a.destination);
    BUS = { ctx: a, in: ent };
    return ent;
  } catch (e) { return a.destination; }
}
/* una nota: onda suave con ataque corto y caída natural; 'campana' añade un armónico agudo que se apaga rápido */
function tono(f, d, tipo, vol, delay, cam) {
  if (!ST || !ST.cfg.snd) return;
  var a = ac(); if (!a) return; var out = bus() || a.destination;
  var t = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
  o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .1, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05);
  if (cam) {
    var o2 = a.createOscillator(), g2 = a.createGain();
    o2.type = 'sine'; o2.frequency.setValueAtTime(f * 3.99, t);
    g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime((vol || .1) * .28, t + .008); g2.gain.exponentialRampToValueAtTime(0.0001, t + d * .35);
    o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t + d * .35 + .05);
  }
}
/* notas que se deslizan (burbujas, electrones) */
function barrido(f0, f1, d, vol, delay, tipo) {
  if (!ST || !ST.cfg.snd) return;
  var a = ac(); if (!a) return; var out = bus() || a.destination;
  var t = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain();
  o.type = tipo || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d * .8);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .1, t + .015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05);
}
/* escala pentatónica (do re mi sol la): todo combina y nada suena desafinado */
var PE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];
var SFX = {
  ok: function () { tono(PE[2], .35, 'sine', .11, 0, 1); tono(PE[4], .5, 'sine', .11, .1, 1); },
  no: function () { tono(392, .3, 'sine', .07, 0); tono(330, .4, 'sine', .06, .16); },          /* error amable: dos notas suaves que bajan */
  pop: function () { var k = Math.floor(Math.random() * 5); tono(PE[k], .22, 'sine', .11, 0, 1); tono(PE[k + 1] || PE[5], .2, 'sine', .07, .06, 1); },
  up: function () { [0, 2, 3, 5].forEach(function (k, i) { tono(PE[k], .5, 'sine', .1, i * .1, 1); }); tono(PE[7], .9, 'sine', .07, .42, 1); },
  chest: function () { [0, 1, 2, 3, 4, 5].forEach(function (k, i) { tono(PE[k], .32, 'sine', .08, i * .06, 1); }); },
  hit: function () { barrido(260, 110, .22, .1); tono(196, .25, 'sine', .06, .03); },
  win: function () { [0, 2, 3, 2, 3, 5, 7].forEach(function (k, i) { tono(PE[k], .38, 'sine', .1, i * .12, 1); }); },
  tick: function () { tono(PE[3], .09, 'sine', .06, 0, 1); },
  nana: function () { [392, 330, 294, 330, 392, 392, 392].forEach(function (f, i) { tono(f, .6, 'sine', .05, i * .45, 1); }); },
  ronca: function () { tono(150, .55, 'sine', .05); tono(115, .75, 'sine', .05, .65); },
  crack: function () { tono(PE[5], .08, 'sine', .07, 0, 1); tono(PE[3], .08, 'sine', .06, .05, 1); tono(PE[1], .12, 'sine', .06, .1, 1); },
  /* comer: lengüetazo que sube, "glup" que cae y un "ñam" alegre (sonido original, hecho con código) */
  nam: function () {
    barrido(420, 1500, .08, .09, 0, 'triangle');
    barrido(900, 330, .09, .12, .09, 'sine'); tono(196, .1, 'sine', .08, .1);
    barrido(760, 280, .09, .1, .2, 'sine');
    tono(PE[2], .12, 'triangle', .07, .3, 1); tono(PE[4], .22, 'triangle', .07, .38, 1);
  },
  /* un bocado chiquito (para el segundo mordisco) */
  nam2: function () { barrido(800, 300, .08, .1, 0, 'sine'); tono(PE[3], .14, 'triangle', .06, .08, 1); },
  /* destello de estrella de la pantalla de entrada: fase 0 = primera aparición (chispitas que suben y un "ting" justo cuando la estrella llega a su tamaño máximo,
     .375 s después de empezar), 1 = segunda aparición (más suave), 2 = solo el "ting" al instante (si se toca la pantalla o hay movimiento reducido) */
  destello: function (fase) {
    var d = fase === 2 ? 0 : .375, v = fase === 1 ? .55 : 1;
    if (fase === 0) [1318.5, 1568, 1976, 2637, 3136].forEach(function (f, i) { tono(f, .26, 'sine', .026 + i * .004, i * .066, 1); });
    tono(2093, 1.3, 'sine', .07 * v, d, 1); tono(3136, .9, 'sine', .034 * v, d + .01, 1); tono(4186, .45, 'sine', .014 * v, d + .02);
    tono(523.25, .9, 'sine', .04 * v, d);
  },
  /* la voz de cada criatura al tocarla */
  voz: function (c) {
    if (c === 'neurona') { var k = Math.floor(Math.random() * 3); tono(PE[k + 1], .16, 'sine', .11, 0, 1); tono(PE[k + 3], .22, 'sine', .1, .09, 1); }     /* chispa neuronal: dos notitas que suben */
    else if (c === 'atomo') { barrido(500, 1250, .2, .1); tono(PE[5], .3, 'sine', .07, .17, 1); }                                                         /* electrón que salta de órbita */
    else if (c === 'matraz') { var b = 330 + Math.random() * 90; barrido(b, b * 2, .13, .11); barrido(b * 1.3, b * 2.6, .12, .08, .09); }                  /* burbujitas */
    else SFX.pop();
  }
};
/* 9-64: vibración. En Android funciona navigator.vibrate. iPhone/iPad (Safari y app instalada) no lo permiten; desde iOS 17.4 un interruptor (input "switch") da un toquecito háptico cuando lo activa un gesto de la persona, y se usa eso. Necesita que "Hápticos del sistema" esté activado en Ajustes > Sonidos y vibración. */
var HAPT = null;
function haptIOS() {
  try {
    if (!HAPT) {
      var l = document.createElement('label'); l.setAttribute('aria-hidden', 'true'); l.style.cssText = 'position:fixed;left:-120px;top:-120px;width:2px;height:2px;opacity:0;pointer-events:none;overflow:hidden';
      var i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1; l.appendChild(i); document.body.appendChild(l); HAPT = l;
    }
    HAPT.click();
  } catch (e) {}
}
function vibra(p) {
  if (!(ST && ST.cfg.vib)) return;
  if (navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} return; }
  if (!/iPhone|iPad|iPod/.test(navigator.userAgent) && !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return;
  var t = 0, n = 0, seg = Array.isArray(p) ? p : [p];
  for (var k = 0; k < seg.length && n < 5; k++) { if (k % 2 === 0) { (function (d) { if (d === 0) haptIOS(); else setTimeout(haptIOS, d); })(t); n++; } t += seg[k] + (k % 2 === 0 ? 0 : 0); }
}

var CF = [], cfRun = false;
function confeti(n) {
  if (ST && ST.cfg.mov) return;
  var c = document.getElementById('cf'); if (!c) return;
  var W = window.innerWidth, H = window.innerHeight, dpr = window.devicePixelRatio || 1;
  c.width = W * dpr; c.height = H * dpr;
  var cols = ['#ff6b6b', '#ffd84d', '#4cc38a', '#4f8cff', '#ff6fa5', '#9a6cff'];
  var host = document.getElementById('stage'), r = host ? host.getBoundingClientRect() : { top: H * .3, height: 200 };
  var oy = r.top + r.height * .45;
  for (var i = 0; i < n; i++) {
    CF.push({ x: W / 2 + (Math.random() - .5) * Math.min(W, 420) * .6, y: oy, vx: (Math.random() - .5) * 9, vy: -Math.random() * 10 - 2, g: .3, r: Math.random() * 5 + 3,
      c: cols[i % cols.length], rot: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 0 });
  }
  if (!cfRun) {
    cfRun = true;
    requestAnimationFrame(function paso() {
      var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      CF = CF.filter(function (p) { p.life++; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.rot += p.vr; return p.y < H + 20 && p.life < 120; });
      CF.forEach(function (p) { x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.fillStyle = p.c; x.globalAlpha = Math.max(0, 1 - p.life / 120); x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); });
      if (CF.length) requestAnimationFrame(paso); else { x.clearRect(0, 0, W, H); cfRun = false; }
    });
  }
}

/* 9-64: toquecito háptico al cambiar de pantalla o de materia (como otras apps); lo demás ya vibra donde corresponde */
document.addEventListener('click', function (e) { try { var t = e.target && e.target.closest && e.target.closest('.nav button, .seg button'); if (t) vibra(8); } catch (x) {} }, true);
