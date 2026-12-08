/* =========================================================
   MÚSICA TRANQUILA (9-28)
   Se genera con código mientras la app está abierta: no hay archivos de audio, no usa internet ni micrófono.
   Es una pieza lenta y suave que nunca se repite igual: un colchón de notas largas (acordes) y, de vez en cuando,
   una nota de campanita. Cada materia tiene su propio ambiente (Biología cálida, Física luminosa, Química misteriosa).
   - Se puede quitar con "Música" en Ajustes o con el botón de la bocina de arriba (silencia sonidos y música a la vez).
   - No suena hasta que la persona toca la pantalla (los navegadores no lo permiten antes).
   - Se detiene sola al salir de la app, cuando la mascota duerme y baja de volumen mientras se lee en voz alta o se contesta.
   ========================================================= */
var MUS = { ctx: null, g: null, tim: null, sig: 0, paso: 0, sonando: false, gesto: false, tts: false, nota: 0, lp: null, sp: null };
function mHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
/* acordes (notas MIDI) y notas de melodía (pentatónica de cada ambiente) */
var MUS_AMB = {
  biologia: { prog: [[48, 55, 60, 64, 71], [45, 52, 60, 64, 67], [41, 48, 57, 60, 64], [43, 50, 59, 62, 64]], mel: [72, 74, 76, 79, 81, 84], dens: .42 },
  fisica:   { prog: [[50, 57, 62, 66, 73], [47, 54, 62, 66, 69], [43, 50, 59, 62, 66], [45, 52, 61, 64, 66]], mel: [74, 76, 78, 81, 83, 86], dens: .5 },
  quimica:  { prog: [[45, 52, 60, 64, 67], [41, 48, 57, 60, 64], [48, 55, 60, 64, 67], [40, 47, 55, 59, 62]], mel: [69, 72, 74, 76, 79, 81], dens: .36 }
};
var MUS_ACTIVO = 100, MUS_CICLO = 170;       /* segundos de colchón y ciclo completo (70 s de descanso) */
var MUS_BEAT = 1.15;                        /* segundos por pulso: lento */
var MUS_VISTAS_FOCO = { quiz: 1, boss: 1, lect: 1, cards: 1, atom: 1, plato: 1, conv: 1, est: 1, tl: 1, dar: 1, neuro: 1, sep: 1, dis: 1, duelo: 1 };

function musVolumen() {
  var v = (ST && ST.cfg && typeof ST.cfg.musv === 'number') ? ST.cfg.musv : 50;
  var f = MUS_VISTAS_FOCO[vistaActual] ? .55 : 1;           /* más bajito mientras se contesta */
  if (MUS.tts) f *= .2;                                     /* casi nada mientras se lee en voz alta */
  return Math.max(0, Math.min(1, v / 100)) * .6 * f;
}
function musCadena() {
  var a = ac(); if (!a) return false;
  if (MUS.ctx === a && MUS.g) return true;
  try {
    var g = a.createGain(), lp = a.createBiquadFilter(), eco = a.createDelay(1), fb = a.createGain(), lp2 = a.createBiquadFilter(), hum = a.createGain();
    g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 1150; lp.Q.value = .4;
    eco.delayTime.value = .46; fb.gain.value = .38; lp2.type = 'lowpass'; lp2.frequency.value = 1300; hum.gain.value = .42;
    g.connect(lp); lp.connect(a.destination);
    lp.connect(eco); eco.connect(lp2); lp2.connect(fb); fb.connect(eco); lp2.connect(hum); hum.connect(a.destination);
    MUS.ctx = a; MUS.g = g; MUS.lp = lp; MUS.sp = null;
    /* 9-60, sonido envolvente: las notas del colchón y las campanitas se reparten entre izquierda y derecha, y su eco rebota de un lado a otro.
       Las estrellas fugaces no pasan por aquí: suenan como siempre. Con audífonos se nota más. */
    try {
      if (a.createStereoPanner) {
        var sp = a.createGain(), dL = a.createDelay(1), dR = a.createDelay(1), pL = a.createStereoPanner(), pR = a.createStereoPanner(), wL = a.createGain(), wR = a.createGain(), cr = a.createGain(), fbp = a.createGain();
        sp.gain.value = .5; dL.delayTime.value = .37; dR.delayTime.value = .41; pL.pan.value = -.85; pR.pan.value = .85; wL.gain.value = .5; wR.gain.value = .5; cr.gain.value = .6; fbp.gain.value = .5;
        sp.connect(dL); dL.connect(pL); pL.connect(wL); wL.connect(g);
        dL.connect(cr); cr.connect(dR); dR.connect(pR); pR.connect(wR); wR.connect(g);
        dR.connect(fbp); fbp.connect(dL);
        /* reverberación envolvente: cola corta y distinta en cada oído (solo para las notas colocadas, no para las estrellas fugaces) */
        try {
          var sr = 22050, len = Math.floor(sr * 2.1), ir = a.createBuffer(2, len, sr);
          for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
          var cv = a.createConvolver(), cw = a.createGain(), cl = a.createBiquadFilter(); cv.buffer = ir; cw.gain.value = .32; cl.type = 'lowpass'; cl.frequency.value = 2400;
          sp.connect(cv); cv.connect(cl); cl.connect(cw); cw.connect(g);
        } catch (e4) {}
        MUS.sp = sp;
      }
    } catch (e2) { MUS.sp = null; }
    return true;
  } catch (e) { return false; }
}
/* salida de una nota: sin pan va directo (como antes); con pan se coloca a un lado, se acerca poco a poco al centro y manda un poco al eco que rebota */
function musSale(g, t, dur, pan) {
  var a = MUS.ctx;
  if (pan === undefined || !MUS.sp) { g.connect(MUS.g); return; }
  /* 9-61: con un objeto {az, el, az2} la nota es un "objeto" de audio 3D: se coloca alrededor de la cabeza (ángulo az, altura el, en grados), con HRTF (audio binaural), y se desplaza despacio hasta az2 */
  if (typeof pan === 'object' && a.createPanner) {
    try {
      var P = a.createPanner(), R = 2.4, rd = Math.PI / 180;
      function xyz(az, el) { return [R * Math.sin(az * rd) * Math.cos(el * rd), R * Math.sin(el * rd), -R * Math.cos(az * rd) * Math.cos(el * rd)]; }
      var q0 = xyz(pan.az, pan.el), q1 = xyz(pan.az2 === undefined ? pan.az : pan.az2, pan.el);
      P.panningModel = 'HRTF'; P.distanceModel = 'inverse'; P.refDistance = 1.6; P.rolloffFactor = .5;
      if (P.positionX && P.positionX.setValueAtTime) {
        P.positionX.setValueAtTime(q0[0], t); P.positionY.setValueAtTime(q0[1], t); P.positionZ.setValueAtTime(q0[2], t);
        P.positionX.linearRampToValueAtTime(q1[0], t + dur); P.positionY.linearRampToValueAtTime(q1[1], t + dur); P.positionZ.linearRampToValueAtTime(q1[2], t + dur);
      } else if (P.setPosition) P.setPosition(q0[0], q0[1], q0[2]);
      g.connect(P); P.connect(MUS.g); P.connect(MUS.sp); return;
    } catch (e3) { g.connect(MUS.g); return; }
  }
  try {
    var p = a.createStereoPanner(); p.pan.setValueAtTime(pan, t); p.pan.linearRampToValueAtTime(pan * .35, t + dur);
    g.connect(p); p.connect(MUS.g); p.connect(MUS.sp);
  } catch (e) { g.connect(MUS.g); }
}
/* una nota larga y suave: ataque lento, caída lenta */
function musNota(m, t, dur, vol, ataque, tipo, det, pan) {
  var a = MUS.ctx, o = a.createOscillator(), g = a.createGain();
  o.type = tipo || 'sine'; o.frequency.setValueAtTime(mHz(m), t); if (det) o.detune.value = det;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.setValueAtTime(vol, t + Math.max(ataque, dur - 2.4)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  o.connect(g); musSale(g, t, dur, pan); o.start(t); o.stop(t + dur + .1);
}
/* campanita: ataque casi inmediato y caída larga, con un armónico muy suave */
function musCampana(m, t, vol, pan) {
  var a = MUS.ctx, o = a.createOscillator(), g = a.createGain(), o2 = a.createOscillator(), g2 = a.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(mHz(m), t); o2.type = 'sine'; o2.frequency.setValueAtTime(mHz(m) * 2.005, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
  g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(vol * .22, t + .02); g2.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
  var mx = a.createGain(); o.connect(g); o2.connect(g2); g.connect(mx); g2.connect(mx); musSale(mx, t, 3.3, pan); o.start(t); o.stop(t + 3.3); o2.start(t); o2.stop(t + 1.2);
}
/* 9-44, tema Aurora: capa brillante que sube y baja muy despacio y, de vez en cuando, una estrella fugaz. Solo en el inicio, el cuarto y los menús (nunca al contestar) y no con "Menos movimiento". */
function musAurora() { return document.documentElement.getAttribute('data-tema') === 'aurora' && !ST.cfg.mov && !MUS_VISTAS_FOCO[vistaActual] && !(typeof dormido !== 'undefined' && dormido); }
function musBrillo(ch, t, dur) {
  var a = MUS.ctx;
  [2, 3, 4].forEach(function (ix, j) {
    var o = a.createOscillator(), g = a.createGain(), lf = a.createOscillator(), lg = a.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(mHz(ch[ix] + 24), t); lf.frequency.value = .09 + .05 * j; lg.gain.value = .008;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(.024, t + 3.2); g.gain.setValueAtTime(.024, t + Math.max(3.2, dur - 3)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    lf.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(MUS.g); o.start(t); o.stop(t + dur + .1); lf.start(t); lf.stop(t + dur + .1);
  });
}
function musEstrella(t, mel) {
  var a = MUS.ctx, o = a.createOscillator(), g = a.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(3600, t); o.frequency.exponentialRampToValueAtTime(1300, t + .85);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.1, t + .03); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
  o.connect(g); g.connect(MUS.g); o.start(t); o.stop(t + 1.2);
  [mel[mel.length - 1] + 4, mel[mel.length - 1] + 2, mel[mel.length - 1] - 1].forEach(function (m, k) { musCampana(m, t + .8 + k * .12, .03); });
}
function musPaso(t) {
  var amb = MUS_AMB[ST.activa] || MUS_AMB.biologia, i = MUS.paso % 8;
  /* 9-59: la capa brillante continua (tonos agudos sostenidos) se quitó: cansaba. Las estrellas fugaces se quedan igual. */
  var desc = ((t - (MUS.t0 || t)) % MUS_CICLO) >= MUS_ACTIVO;      /* 9-59: el colchón descansa un rato para que el oído también */
  if (musAurora() && t - (MUS.estrella || -99) > 45 && Math.random() < .03) { MUS.estrella = t; musEstrella(t, amb.mel); }
  if (i === 0 && !desc) {                                     /* cada 8 pulsos cambia el acorde */
    var ac4 = amb.prog[Math.floor(MUS.paso / 8) % amb.prog.length], dur = MUS_BEAT * 8 + 2.5;
    musNota(ac4[0] - 12, t, dur, .04, 2.6, 'sine');           /* bajo */
    var PANES = [-.6, .55, -.3, .35, 0]; for (var k = 0; k < ac4.length; k++) { musNota(ac4[k], t, dur, .014, 3, 'sine', -3, PANES[k % PANES.length] * (MUS.paso % 16 === 0 ? 1 : -1)); }   /* el reparto cambia de lado en cada acorde */   /* sin la capa triangular desafinada: el batido molestaba */
  }
  /* melodía escasa: no siempre suena, para que haya silencios y respire */
  if (Math.random() < amb.dens * (desc ? .5 : 1)) {
    var n = amb.mel, j = Math.max(0, Math.min(n.length - 1, MUS.nota + Math.floor(Math.random() * 3) - 1 + (Math.random() < .25 ? 2 * (Math.random() < .5 ? -1 : 1) : 0)));
    MUS.nota = j; var az = (Math.random() * 2 - 1) * (Math.random() < .25 ? 150 : 100), el = 5 + Math.random() * 38;   /* a veces detrás, casi siempre arriba */
    musCampana(n[j], t + (i % 2 ? .12 : 0), .05, { az: az, el: el, az2: az + (Math.random() - .5) * 70 });
    if (Math.random() < .22) musCampana(n[Math.max(0, j - 2)], t + MUS_BEAT * .5, .032, { az: -az * .8, el: 10 + Math.random() * 30, az2: -az * .8 + (Math.random() - .5) * 50 });
  }
  MUS.paso++;
}
function musTick() {
  if (!MUS.sonando || !MUS.ctx) return;
  var a = MUS.ctx; if (!MUS.sig || MUS.sig < a.currentTime) MUS.sig = a.currentTime + .15;
  while (MUS.sig < a.currentTime + 1.8) { musPaso(MUS.sig); MUS.sig += MUS_BEAT; }
}
function musAplicaVol(seg) {
  if (!MUS.g) return;
  try { MUS.g.gain.cancelScheduledValues(MUS.ctx.currentTime); MUS.g.gain.setTargetAtTime(MUS.sonando ? musVolumen() : 0, MUS.ctx.currentTime, seg || .4); } catch (e) {}
}
function musIniciar() {
  if (MUS.sonando || !musCadena()) return;
  MUS.sonando = true; MUS.paso = 0; MUS.sig = 0; MUS.nota = 2; MUS.t0 = MUS.ctx ? MUS.ctx.currentTime : 0;
  musTick(); musAplicaVol(1.6);                               /* sube despacio */
  clearInterval(MUS.tim); MUS.tim = setInterval(musTick, 400);
}
function musParar() {
  if (!MUS.sonando) return;
  MUS.sonando = false; musAplicaVol(.5);                      /* baja despacio; las notas que ya estaban programadas se apagan solas */
  var t = MUS.tim; setTimeout(function () { if (!MUS.sonando && MUS.tim === t) { clearInterval(MUS.tim); MUS.tim = null; } }, 1800);
}
function musDebe() {
  return !!(typeof ST !== 'undefined' && ST && ST.cfg && ST.cfg.mus && MUS.gesto && !document.hidden && !(typeof dormido !== 'undefined' && dormido) && vistaActual !== 'sleep');
}
function musicaSync() {
  var q = musDebe();
  if (q && !MUS.sonando) musIniciar(); else if (!q && MUS.sonando) musParar(); else if (MUS.sonando) musAplicaVol(.6);
  if (typeof silenciarSesion === 'function') silenciarSesion();
}
function musDuck(on) { MUS.tts = !!on; if (MUS.sonando) musAplicaVol(.3); }

/* Primer toque: ya se puede sonar */
['touchend', 'pointerup', 'click', 'keydown'].forEach(function (ev) {
  document.addEventListener(ev, function () { if (!MUS.gesto) { MUS.gesto = true; } if (typeof ST !== 'undefined' && ST && ST.cfg && ST.cfg.mus && !MUS.sonando) setTimeout(musicaSync, 30); }, { passive: true, capture: true });
});
document.addEventListener('visibilitychange', musicaSync);
setInterval(function () { if (MUS.gesto) musicaSync(); }, 1500);   /* por si cambia la vista, la mascota duerme o se ajusta el volumen */
(function () { var g0 = go; go = function (v) { g0(v); musicaSync(); }; })();

/* ---------- botón rápido de silencio (arriba) y ajustes ---------- */
function muteIcono() {
  var b = $('b-mute'); if (!b || typeof ST === 'undefined' || !ST || !ST.cfg) return;
  var on = !!(ST.cfg.snd || ST.cfg.mus);
  b.setAttribute('aria-label', on ? 'Silenciar sonidos y música' : 'Activar sonidos y música');
  b.setAttribute('aria-pressed', on ? 'false' : 'true');
  b.classList.toggle('off', !on);
  b.innerHTML = on
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/></svg>';
}
function muteToggle() {
  var c = ST.cfg;
  if (c.snd || c.mus) { c.antes = { snd: !!c.snd, mus: !!c.mus }; c.snd = false; c.mus = false; }
  else { var a = c.antes || { snd: true, mus: true }; c.snd = a.snd; c.mus = a.mus; if (!c.snd && !c.mus) { c.snd = true; c.mus = true; } }
  guardar(); muteIcono(); musicaSync();
  if (c.snd) { try { SFX.ok(); } catch (e) {} }
  if (typeof renderSet === 'function' && vistaActual === 'set') renderSet();
}
function iniciaMusica() {
  var b = $('b-mute'); if (b) b.onclick = muteToggle;
  var r = $('r-musv'); if (r) {
    r.oninput = function () { ST.cfg.musv = +r.value; $('musv-n').textContent = r.value + ' %'; musicaSync(); };
    r.onchange = function () { guardar(); };
  }
  muteIcono();
}
iniciaMusica();
