/* =========================================================
   AURORA SONORA (9-44)
   Sonidos del tema Aurora, hechos con código. Regla: nunca más de dos capas a la vez (la música de fondo y un solo sonido que responde a lo que haces).
   · Acierto: campanita de estrella dentro de la escala de la música; sube de tono con la racha y a los 5 seguidos suena un arpegio. Fallo: una nota grave y cálida.
   · Dormir: una nana tipo cajita de música (en vez de la nana corta) y, después, estrellitas que titilan muy suave.
   · Tocar a la mascota: marimba (Neurina), cristal (Atomina) o gotitas (Matracina).
   · La capa brillante y las estrellas fugaces del inicio están en musica.js (solo en el inicio y el cuarto, nunca al contestar).
   Respeta "Sonidos" y "Música" de Ajustes y la bocina de arriba. Fuera del tema Aurora todo suena como antes.
   ========================================================= */
var AS = { ctx: null, inn: null, nana: null, rep: 0, veces: 0, fin: 0 };
function asAurora() { return document.documentElement.getAttribute('data-tema') === 'aurora' && typeof ST !== 'undefined' && ST && ST.cfg && ST.cfg.snd; }
function asHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function asBus() {
  var a = ac(); if (!a) return null;
  if (AS.ctx === a && AS.inn) return AS.inn;
  try {
    var inn = a.createGain(), dry = a.createGain(), dl = a.createDelay(1), fb = a.createGain(), lp = a.createBiquadFilter(), w = a.createGain();
    dry.gain.value = .85; dl.delayTime.value = .34; fb.gain.value = .34; lp.type = 'lowpass'; lp.frequency.value = 2600; w.gain.value = .4;
    inn.connect(dry); dry.connect(a.destination); inn.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(w); w.connect(a.destination);
    AS.ctx = a; AS.inn = inn; AS.nana = null; return inn;
  } catch (e) { return null; }
}
function asOsc(a, out, tipo, f, t, v, ataque, dec, dur) {
  var o = a.createOscillator(), g = a.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dec);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + (dur || dec) + .05);
}
function asCampana(a, out, f, t, v, dec) { asOsc(a, out, 'sine', f, t, v, .012, dec); asOsc(a, out, 'sine', f * 2.005, t, v * .25, .012, dec * .35, dec * .4); }
function asCajita(a, out, f, t, v) { asOsc(a, out, 'sine', f, t, v, .004, 1.5); asOsc(a, out, 'sine', f * 2, t, v * .32, .004, .8); asOsc(a, out, 'sine', f * 4, t, v * .1, .004, .35); }
function asCalida(a, out, f, t, v, dur) {
  var lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(out);
  asOsc(a, lp, 'triangle', f, t, v, .05, dur); asOsc(a, lp, 'sine', f / 2, t, v * .6, .08, dur);
}
function asEscala() { var m = MUS_AMB[ST.activa] || MUS_AMB.biologia; return m.mel; }

/* acierto con racha / fallo (los llama SFX.ok y SFX.no justo después de registrar la respuesta) */
function asAcierto(n) {
  var a = ac(), out = asBus(); if (!a || !out) return false;
  var mel = asEscala(), t = a.currentTime + .01, i = Math.max(0, Math.min(mel.length - 1, n - 1));
  if (n % 5 === 0 && n >= 5) {
    for (var k = 1; k < mel.length; k++) asCampana(a, out, asHz(mel[k]), t + (k - 1) * .085, .063, k === mel.length - 1 ? 2.6 : 1.2);
    asCampana(a, out, asHz(mel[mel.length - 1] + 12), t + .5, .025, 2.4);
  } else { asCampana(a, out, asHz(mel[i]), t, .07, 1.8); asCampana(a, out, asHz(mel[i] + 12), t + .11, .028, 1.2); }
  return true;
}
function asFallo() {
  var a = ac(), out = asBus(); if (!a || !out) return false;
  asCalida(a, out, asHz(55), a.currentTime + .01, .07, 1.8); return true;
}

/* nana de cajita de música: 8 compases en tres tiempos, original; se repite un par de veces y luego quedan estrellitas */
var AS_MEL = [[64, 0], [67, 1], [69, 2], [67, 3], [64, 4], [62, 5], [64, 6], [67, 7], [72, 8], [69, 9], [67, 11], [62, 12], [64, 13], [67, 14], [64, 15], [62, 16], [60, 17], [62, 18], [64, 19], [67, 20], [64, 21], [62, 22], [60, 24]];
function asNana() {
  var a = ac(), out = asBus(); if (!a || !out) return;
  asNanaParar(true);
  var m = a.createGain(); m.gain.value = 1; m.connect(out); AS.nana = m;
  var B = .95, t0 = a.currentTime + .2, i, b, r;
  AS_MEL.forEach(function (n) { asCajita(a, m, asHz(n[0]), t0 + n[1] * B, .042); });
  var raiz = [48, 43, 48, 45, 48, 43, 45, 48, 48];
  for (b = 0; b < 9; b++) [0, 7, 12].forEach(function (x, k) { asCajita(a, m, asHz(raiz[b] + x), t0 + b * 3 * B + k * B, .016); });
  [60, 67, 72].forEach(function (nt) { asOsc(a, m, 'sine', asHz(nt), t0, .006, 4, 26, 26); });
  for (i = 0, r = t0 + 2; r < t0 + 26; r += 2.4 + (i++ % 3) * .8) asCampana(a, m, asHz([84, 88, 91, 93][i % 4]), r, .009, 2.2);
  AS.veces++; AS.fin = t0 + 26.5;
  clearTimeout(AS.rep);
  if (AS.veces < 3) AS.rep = setTimeout(function () { if (typeof dormido !== 'undefined' && dormido) asNana(); }, 36000);
}
function asNanaParar(rapido) {
  clearTimeout(AS.rep); if (!rapido) AS.veces = 0;
  var m = AS.nana; AS.nana = null; if (!m) return;
  try { m.gain.cancelScheduledValues(0); m.gain.setTargetAtTime(0, ac().currentTime, rapido ? .05 : .25); setTimeout(function () { try { m.disconnect(); } catch (e) {} }, 1800); } catch (e) {}
}

/* voces de las mascotas al tocarlas */
function asVoz(c) {
  var a = ac(), out = asBus(); if (!a || !out) return false;
  var t = a.currentTime + .01, mel = asEscala(), k;
  if (c === 'neurona') { k = Math.floor(Math.random() * 3); [0, 1, 2].forEach(function (j) { asOsc(a, out, 'sine', asHz(mel[k + j]), t + j * .09, .08, .003, .4); asOsc(a, out, 'sine', asHz(mel[k + j]) * 4, t + j * .09, .02, .002, .12); }); }
  else if (c === 'atomo') {
    var pn = a.createStereoPanner ? a.createStereoPanner() : null, sal = pn || a.createGain();
    if (pn) { pn.pan.setValueAtTime(-.7, t); pn.pan.linearRampToValueAtTime(.7, t + 1.2); } sal.connect(out);
    var f = asHz(mel[1 + Math.floor(Math.random() * 3)] + 12);
    asOsc(a, sal, 'sine', f, t, .065, .01, 2.2); asOsc(a, sal, 'sine', f * 2.76, t, .014, .01, .8);
  } else if (c === 'matraz') {
    [0, .16].forEach(function (d) {
      var f = asHz(mel[Math.floor(Math.random() * 4)] + 12), o = a.createOscillator(), g = a.createGain();
      o.frequency.setValueAtTime(f * 1.9, t + d); o.frequency.exponentialRampToValueAtTime(f, t + d + .07);
      g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.075, t + d + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d + .22);
      o.connect(g); g.connect(out); o.start(t + d); o.stop(t + d + .3);
    });
  } else return false;
  return true;
}

/* ---------- ganchos ---------- */
(function () {
  var ok0 = SFX.ok, no0 = SFX.no, nana0 = SFX.nana, ronca0 = SFX.ronca, voz0 = SFX.voz;
  function reciente(bien) { return typeof AV !== 'undefined' && AV.ult && AV.ult.bien === bien && performance.now() - AV.ult.t < 900; }
  SFX.ok = function () { if (asAurora() && reciente(true)) { AV.ult = null; try { if (asAcierto(AV.racha)) return; } catch (e) {} } ok0.apply(this, arguments); };
  SFX.no = function () { if (asAurora() && reciente(false)) { AV.ult = null; try { if (asFallo()) return; } catch (e) {} } no0.apply(this, arguments); };
  SFX.nana = function () { if (asAurora()) { try { AS.veces = 0; asNana(); return; } catch (e) {} } nana0.apply(this, arguments); };
  SFX.ronca = function () {
    if (asAurora()) { try { var a = ac(), out = asBus(); if (a && out && !(AS.nana && a.currentTime < AS.fin) && Math.random() < .35) asCampana(a, out, asHz([84, 88, 91][Math.floor(Math.random() * 3)]), a.currentTime + .02, .012, 2.4); return; } catch (e) {} }
    ronca0.apply(this, arguments);
  };
  SFX.voz = function (c) { if (asAurora()) { try { if (asVoz(c)) return; } catch (e) {} } voz0.apply(this, arguments); };
  var f0 = finDormir; finDormir = function () { f0.apply(this, arguments); asNanaParar(false); };
})();
