/* =========================================================
   GRAN PREMIO DE MASCOTAS  (carrera de karts)
   Tu mascota maneja un kart por un circuito visto desde arriba, contra las mascotas de las otras dos materias.
   Cada respuesta correcta acelera el kart (y recoge una caja sorpresa); tres seguidas dan turbo.
   Una respuesta incorrecta solo hace avanzar menos: nunca retrocede y no hay cronómetro que castigue.
   Los rivales llevan un ritmo fijo y amable: quien acierta casi todo a la primera llega primero.
   Usa las mismas preguntas del repaso, así que también cuenta para el avance de cada estudiante.
   Arte propio y original (kart, cajas, circuito); no usa personajes ni elementos de otros juegos.
   ========================================================= */
VISTAS.carrera = { rt: 1 }; PTS.carrera = 2;

(function () {
  var jd0 = juegosDe;
  juegosDe = function (mat) {
    var r = jd0(mat), k = r.map(function (j) { return j.tipo; }).indexOf('vasos');
    if (poolCarrera(mat).length >= 6) r.splice(k < 0 ? r.length : k, 0, { tipo: 'carrera' });
    return r;
  };
})();
JUEGOS.carrera = {
  titulo: 'Gran premio de mascotas', sub: 'Maneja tu kart: cada respuesta correcta lo acelera. ¡Gana las 3 vueltas!', iniciar: function () { iniciarCarrera(); },
  ico: '<svg viewBox="0 0 48 48"><rect x="4" y="9" width="40" height="30" rx="15" fill="#2c7a4d"/><rect x="9" y="14" width="30" height="20" rx="10" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="3.4 3.4"/><rect x="9" y="14" width="30" height="20" rx="10" fill="none" stroke="#3a4062" stroke-width="5" opacity=".0"/><rect x="21" y="8" width="4" height="12" fill="#fff"/><rect x="21" y="8" width="2" height="4" fill="#10142e"/><rect x="23" y="12" width="2" height="4" fill="#10142e"/><rect x="21" y="16" width="2" height="4" fill="#10142e"/><g transform="translate(26 30)"><rect x="-8" y="-5" width="16" height="10" rx="4" fill="var(--brand)" stroke="#fff" stroke-width="1.6"/><circle cx="1" cy="0" r="3.2" fill="#fff"/></g><rect x="9" y="22" width="6" height="6" rx="1.5" transform="rotate(45 12 25)" fill="#ffb020" stroke="#fff" stroke-width="1.4"/></svg>'
};
NUEVOS_J.carrera = 1;

/* altura del encabezado fijo: las partes que se quedan pegadas arriba (circuito, mascota) van justo debajo */
(function () {
  function fija() { var t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--topH', t.offsetHeight + 'px'); }
  window.addEventListener('resize', fija); window.addEventListener('orientationchange', fija);
  var g0 = go; go = function (v) { if (v !== 'carrera') carParar(); g0(v); fija(); }; fija();
})();

var ca = null;
var CA_L = 3, CA_VW = 340, CA_VH = 130;                                            /* 3 vueltas; el circuito se dibuja en 340 × 130 */
var CA_RUTA = 'M170 28H275A37 37 0 0 1 275 102H65A37 37 0 0 1 65 28Z';            /* óvalo con salida arriba al centro */
var CA_LANE = [0, -8, 8];                                                           /* carril de cada kart: tú al centro */
var CA_SALIDA = [0, -.022, -.044];                                                  /* parrilla de salida: los rivales arrancan un poco atrás, en sus carriles */
/* curvatura del circuito (las dos vueltas en U del óvalo) y rumbo acumulado, para la vista POV */
var CA_ARCOS = [[.161, .339], [.661, .839]];
function carCurva(d) {
  for (var k = 0; k < 2; k++) {
    var a = CA_ARCOS[k][0], b = CA_ARCOS[k][1];
    if (d >= a && d <= b) { var u = (d - a) / (b - a), r = .18, e = u < r ? u / r : u > 1 - r ? (1 - u) / r : 1; return e * e * (3 - 2 * e); }
  }
  return 0;
}
var CA_RUMBO = (function () {
  var N = 400, c = [0], i, s = 0; for (i = 1; i <= N; i++) { s += carCurva((i - .5) / N); c.push(s); }
  for (i = 0; i <= N; i++) c[i] = c[i] / s * Math.PI * 2; return c;
})();
function carRumbo(d) { var N = 400, x = d * N, i = Math.min(N - 1, Math.floor(x)); return CA_RUMBO[i] + (CA_RUMBO[i + 1] - CA_RUMBO[i]) * (x - i); }
function carVista() { try { return localStorage.getItem('citlalab-car-vista') === 'pov' ? 'pov' : 'arriba'; } catch (e) { return 'arriba'; } }
function carGuardaVista(v) { try { localStorage.setItem('citlalab-car-vista', v); } catch (e) {} }
function poolCarrera(mat) { return preguntasDe(mat).filter(function (q) { return !q.m; }); }
function carReducido() { try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }

/* emblema sencillo de cada materia para los rivales */
function carEmblema(mat) {
  var m = MAT[mat], c = m.brand, f = m.soft, cr = m.creature, d;
  if (cr === 'atomo') d = '<ellipse cx="22" cy="22" rx="16" ry="6.5" fill="none" stroke="' + c + '" stroke-width="2.4" transform="rotate(35 22 22)"/><ellipse cx="22" cy="22" rx="16" ry="6.5" fill="none" stroke="' + c + '" stroke-width="2.4" transform="rotate(-35 22 22)"/><circle cx="22" cy="22" r="5" fill="' + c + '"/>';
  else if (cr === 'matraz') d = '<path d="M17 6h10v10l9 17a3 3 0 0 1-2.7 4.4H10.7A3 3 0 0 1 8 33l9-17z" fill="' + f + '" stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 30h20" stroke="' + c + '" stroke-width="2.4"/><circle cx="20" cy="26" r="2" fill="' + c + '"/>';
  else d = '<circle cx="22" cy="22" r="14" fill="' + f + '" stroke="' + c + '" stroke-width="2.4"/><circle cx="22" cy="22" r="5.5" fill="' + c + '"/><circle cx="14" cy="16" r="2" fill="' + c + '"/>';
  return '<svg viewBox="0 0 44 44" aria-hidden="true">' + d + '</svg>';
}
function carOrd(n) { return n === 1 ? '1.er' : n === 2 ? '2.º' : '3.er'; }

/* kart visto desde arriba, mirando a la derecha; se gira con la curva */
function carKartSvg(c) {
  var d = mezclaHex(c, '#000000', .45);
  return '<svg viewBox="0 0 30 20" aria-hidden="true"><rect x="3" y="1.2" width="7" height="4.2" rx="1.6" fill="#1b1d2a"/><rect x="3" y="14.6" width="7" height="4.2" rx="1.6" fill="#1b1d2a"/><rect x="19.5" y="1.2" width="7" height="4.2" rx="1.6" fill="#1b1d2a"/><rect x="19.5" y="14.6" width="7" height="4.2" rx="1.6" fill="#1b1d2a"/>' +
    '<rect x="0.8" y="5.4" width="3.2" height="9.2" rx="1.2" fill="' + d + '"/><path d="M3.6 6.2Q3.6 4.6 5.4 4.6H22L28.4 8.2V11.8L22 15.4H5.4Q3.6 15.4 3.6 13.8Z" fill="' + c + '" stroke="' + d + '" stroke-width="1"/></svg>';
}

/* kart visto desde atrás (vista POV) */
function carKartTrasera(c) {
  var d = mezclaHex(c, '#000000', .45), l = mezclaHex(c, '#ffffff', .35);
  return '<svg viewBox="0 0 60 40" aria-hidden="true"><rect x="2" y="14" width="11" height="24" rx="4" fill="#1b1d2a"/><rect x="47" y="14" width="11" height="24" rx="4" fill="#1b1d2a"/>' +
    '<rect x="9" y="3" width="42" height="5" rx="2" fill="' + d + '"/><rect x="14" y="7" width="3" height="7" fill="' + d + '"/><rect x="43" y="7" width="3" height="7" fill="' + d + '"/>' +
    '<path d="M10 30 L14 13 Q15 9 20 9 H40 Q45 9 46 13 L50 30 Q50 36 44 36 H16 Q10 36 10 30Z" fill="' + c + '" stroke="' + d + '" stroke-width="1.6"/>' +
    '<rect x="21" y="14" width="18" height="12" rx="6" fill="' + l + '" opacity=".55"/><rect x="26.5" y="30.5" width="7" height="5.5" rx="2.2" fill="#2a2f45"/><ellipse cx="30" cy="31" rx="2.6" ry="1.2" fill="#0f1220"/></svg>';
}

function iniciarCarrera() {
  var s = cur(), pool = poolCarrera(ST.activa), n = Math.min(8, pool.length);
  if (n < 6) { say('Todavía no hay suficientes preguntas para este juego.'); return; }
  carParar();
  var otras = ['biologia', 'fisica', 'quimica'].filter(function (m) { return m !== ST.activa; });
  ca = { qs: elegir(pool, s, n), i: 0, ok: 0, xp: 0, racha: 0, et0: etapa(s), n: n, hecho: false,
    pos: [0, 0, 0], vis: [0, 0, 0],   /* [tú, rival 1, rival 2]; pos = avance real (0 a 1), vis = lo que se ve en pantalla */
    nom: [s.name, MAT[otras[0]].names.n, MAT[otras[1]].names.n], mats: [ST.activa, otras[0], otras[1]],
    raf: 0, tm: [], cajas: [], len: 0, path: null, vista: carVista(), cv: null, g: null, cw: 0, ch: 0, dpr: 1, rx: null, rhw: null, hz: 0, turbo: false };
  go('carrera'); carVaciar(); carPista();
  if (carReducido()) carMostrar(); else carCuenta();
}
function carVaciar() {
  ['ca-tag', 'ca-q'].forEach(function (id) { $(id).textContent = ''; });
  $('ca-opts').innerHTML = ''; $('ca-fb').hidden = true; $('ca-next').hidden = true; $('ca-voz').hidden = true;
  $('ca-cnt').textContent = '0/' + ca.n; $('ca-pr').style.width = '0%';
}
function carParar() {
  if (!ca) return;
  if (ca.raf) { cancelAnimationFrame(ca.raf); ca.raf = 0; }
  (ca.tm || []).forEach(clearTimeout); ca.tm = [];
}

/* ---------- circuito ---------- */
function carPista() {
  var p = $('ca-pista'); p.innerHTML = '';
  var pov = ca.vista === 'pov', w = el('div', 'carmapa' + (pov ? ' pov' : ''));
  if (pov) { carPovConstruye(w); carToggle(); p.appendChild(w); carPovIniciaCanvas(); ca.cajas.forEach(function (c) { c.el = carCajaEl(c.f); }); carHud(); carPovDibuja(); return; }
  var h = '<svg class="carsvg" viewBox="0 0 ' + CA_VW + ' ' + CA_VH + '" preserveAspectRatio="none" aria-hidden="true">' +
    '<defs><pattern id="ca-chk" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><rect width="3" height="3" fill="#10142e"/><rect x="3" y="3" width="3" height="3" fill="#10142e"/></pattern></defs>' +
    '<rect width="' + CA_VW + '" height="' + CA_VH + '" class="cagrass"/>' +
    '<rect x="92" y="48" width="156" height="34" rx="17" class="cagrass2"/>' +
    '<circle cx="22" cy="18" r="9" class="catree"/><circle cx="318" cy="18" r="9" class="catree"/><circle cx="22" cy="112" r="9" class="catree"/><circle cx="318" cy="112" r="9" class="catree"/><circle cx="120" cy="12" r="6" class="catree"/><circle cx="222" cy="118" r="6" class="catree"/>' +
    '<path d="' + CA_RUTA + '" fill="none" stroke="#fff" stroke-width="35"/>' +
    '<path d="' + CA_RUTA + '" fill="none" stroke="#e5484d" stroke-width="35" stroke-dasharray="8 8"/>' +
    '<path id="ca-asf" d="' + CA_RUTA + '" fill="none" stroke="#3a4062" stroke-width="29"/>' +
    '<path d="' + CA_RUTA + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="7 9"/>' +
    '<rect x="167" y="12" width="6" height="32" fill="url(#ca-chk)"/></svg>';
  w.innerHTML = h;
  w.appendChild(el("div", "carhud"));
  for (var i = 0; i < 3; i++) {
    var m = MAT[ca.mats[i]], k = el('div', 'carkart' + (i === 0 ? ' mio' : '')); k.id = 'car-r' + i; k.style.setProperty('--kc', m.brand);
    k.innerHTML = '<div class="kro">' + carKartSvg(m.brand) + '<span class="kflama"></span></div><span class="kbadge">' + (i === 0 ? miniPet(22) : carEmblema(ca.mats[i])) + '</span>';
    w.appendChild(k);
  }
  carToggle(); p.appendChild(w);
  ca.path = $('ca-asf'); ca.len = ca.path.getTotalLength();
  for (i = 0; i < 3; i++) carColoca(i, ca.vis[i]);
  ca.cajas.forEach(function (c) { c.el = carCajaEl(c.f); });
  carHud();
}
/* botón para cambiar de vista (desde arriba / POV) */
function carToggle() {
  var b = $('ca-vista'); b.textContent = ca.vista === 'pov' ? 'Desde arriba' : 'Vista POV';
  b.setAttribute('aria-label', ca.vista === 'pov' ? 'Cambiar a la vista desde arriba' : 'Cambiar a la vista en primera persona');
  b.onclick = function () {
    ca.vista = ca.vista === 'pov' ? 'arriba' : 'pov'; carGuardaVista(ca.vista);
    if (ca.raf) { cancelAnimationFrame(ca.raf); ca.raf = 0; }
    var sem = $('ca-pista').querySelector('.carsem'); if (sem) sem.click();
    carPista(); carMueve(0);
  };
}
/* punto del circuito: t en vueltas (0 a 3), off = distancia lateral al centro de la pista */
function carXY(t, off) {
  var len = ca.len, d = ((t % 1) + 1) % 1, s = d * len;
  var a = ca.path.getPointAtLength(s), b = ca.path.getPointAtLength((s + 1.5) % len);
  var dx = b.x - a.x, dy = b.y - a.y, hh = Math.hypot(dx, dy) || 1;
  return { x: a.x + (-dy / hh) * off, y: a.y + (dx / hh) * off, ang: Math.atan2(dy, dx) * 180 / Math.PI };
}
function carColoca(i, f) {
  var k = $('car-r' + i); if (!k) return;
  var q = carXY((f + CA_SALIDA[i]) * CA_L, CA_LANE[i]);
  k.style.left = (q.x / CA_VW * 100).toFixed(2) + '%'; k.style.top = (q.y / CA_VH * 100).toFixed(2) + '%';
  k.firstChild.style.transform = 'rotate(' + q.ang.toFixed(1) + 'deg)';
}
function carRango() {
  var mi = ca.pos[0], delante = 0; ca.pos.forEach(function (x, i) { if (i && x > mi + 0.0001) delante++; }); return delante + 1;
}
function carHud() {
  var r = carRango(), vuelta = Math.min(CA_L, Math.floor(Math.min(.9999, ca.pos[0]) * CA_L) + 1);
  $('ca-pista').querySelector('.carhud').innerHTML = '<span class="carpuesto p' + r + '">' + r + '.º</span><span class="carvuelta">VUELTA<br><b>' + vuelta + '/' + CA_L + '</b></span>';
  var ord = $('ca-pista').querySelector('.carorden');
  if (ord) {
    var ids = [0, 1, 2].sort(function (a, b) { return ca.pos[b] - ca.pos[a] || a - b; });
    ord.innerHTML = ids.map(function (i, k) { return '<span class="' + (i === 0 ? 'mio' : '') + '" style="--kc:' + MAT[ca.mats[i]].brand + '"><em>' + (k + 1) + '</em>' + (i === 0 ? miniPet(20) : carEmblema(ca.mats[i])) + '</span>'; }).join('');
  }
  $('ca-pos').textContent = r === 1 ? 'Vas en 1.er lugar. ¡Sigue así!' : 'Vas en ' + carOrd(r) + ' lugar. Todavía puedes alcanzarlos.';
}
function carMueve(dur) {
  carHud();
  if (ca.raf) { cancelAnimationFrame(ca.raf); ca.raf = 0; }
  var desde = ca.vis.slice(), hasta = ca.pos.map(function (x) { return Math.min(1, x); });
  function pon(f) {
    var i; for (i = 0; i < 3; i++) ca.vis[i] = f(i);
    if (ca.vista === 'pov') carPovDibuja(); else for (i = 0; i < 3; i++) carColoca(i, ca.vis[i]);
    carCajas();
  }
  ca.anim = false;
  if (carReducido() || !dur) { pon(function (i) { return hasta[i]; }); return; }
  var t0 = performance.now();
  function paso(now) {
    var u = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - u, 3); ca.anim = u < 1;
    pon(function (i) { return desde[i] + (hasta[i] - desde[i]) * e; });
    if (u < 1 && vistaActual === 'carrera') ca.raf = requestAnimationFrame(paso); else ca.raf = 0;
  }
  ca.raf = requestAnimationFrame(paso);
}

/* ---------- cajas sorpresa ---------- */
function carCajaEl(f) {
  var b = el('div', 'carcaja' + (ca.vista === 'pov' ? ' pv' : '')); b.innerHTML = '<b>?</b>';
  if (ca.vista !== 'pov') { var q = carXY(f * CA_L, 0); b.style.left = (q.x / CA_VW * 100).toFixed(2) + '%'; b.style.top = (q.y / CA_VH * 100).toFixed(2) + '%'; }
  $('ca-pista').querySelector('.carmapa').appendChild(b); return b;
}
function carCaja(f) { ca.cajas.push({ f: f, el: carCajaEl(f) }); if (ca.vista === 'pov') carPovDibuja(); }
function carCajas() {
  ca.cajas = ca.cajas.filter(function (c) {
    if (ca.vis[0] + .002 < c.f) return true;
    c.el.classList.add('pop'); setTimeout(function () { if (c.el.parentNode) c.el.parentNode.removeChild(c.el); }, 450); return false;
  });
}

/* ---------- semáforo de salida ---------- */
function carCuenta() {
  var m = $('ca-pista').querySelector('.carmapa'), s = el('div', 'carsem');
  s.innerHTML = '<div class="luces"><i class="r"></i><i class="r"></i><i class="r"></i></div><b id="ca-sem">3</b><small>Toca para salir ya</small>';
  m.appendChild(s); $('ca-pos').textContent = 'Prepárate para la salida…';
  say(cur().name + ': ¡A la línea de salida!');
  var lu = s.querySelectorAll('.luces i'), b = $('ca-sem'), listo = false, hud = m.querySelector('.carhud'); hud.style.visibility = 'hidden';
  function sale() { if (listo) return; listo = true; carParar(); if (s.parentNode) s.parentNode.removeChild(s); hud.style.visibility = ''; if (vistaActual === 'carrera') { carHud(); carMostrar(); } }
  s.onclick = sale;
  function paso(txt, n, t) { ca.tm.push(setTimeout(function () { if (listo) return; b.textContent = txt; if (n >= 0) lu[n].classList.add('on'); SFX.tick(); }, t)); }
  lu[0].classList.add('on'); SFX.tick();
  paso('2', 1, 650); paso('1', 2, 1300);
  ca.tm.push(setTimeout(function () { if (listo) return; lu.forEach(function (x) { x.className = 'v on'; }); b.textContent = '¡Ya!'; SFX.up(); vibra(20); }, 1950));
  ca.tm.push(setTimeout(sale, 2500));
}

/* ---------- preguntas ---------- */
function carMostrar() {
  var q = ca.qs[ca.i]; ca.hecho = false;
  $('ca-cnt').textContent = (ca.i + 1) + '/' + ca.n; $('ca-pr').style.width = (ca.i / ca.n * 100) + '%';
  $('ca-fb').hidden = true; $('ca-next').hidden = true;
  $('ca-voz').hidden = !hayVozEs(); $('ca-voz').onclick = function () { hablar([q.q.replace('{m}', cur().name)]); };
  pintarPregunta(q, { tag: 'ca-tag', text: 'ca-q', opts: 'ca-opts' }, function (bien, elegido) { carResponde(q, bien, elegido); });
  say(cur().name + ': ¡Acelera con tu respuesta!');
}
function carResponde(q, bien, elegido) {
  var paso = 1 / ca.n, turbo = false, k = $('car-r0');
  var got = registrar(q, bien, PTS.acierto);
  k.classList.remove('mal');
  if (bien) {
    museoAcierto(q); ca.ok++; ca.racha++; ca.xp += got;
    var x = premio2('car|' + q.id, PTS.carrera); ca.xp += x;
    var antes = ca.pos[0]; ca.pos[0] += paso; if (ca.racha >= 3) { ca.pos[0] += paso * .3; turbo = true; }
    carCaja(Math.min(.995, antes + (ca.pos[0] - antes) * .5));
    SFX.ok(); vibra(25); setMouth('open'); setTimeout(function () { setMouth('smile'); }, 700); flotar(turbo ? '¡Turbo!' : '+' + (got + x) + ' XP');
    k.classList.toggle('turbo', turbo); ca.turbo = turbo; if (turbo) SFX.up();
  } else {
    museoError(q, elegido); ca.racha = 0; ca.pos[0] += paso * .35;   /* nunca retrocede: solo avanza menos */
    SFX.no(); vibra(30); k.classList.remove('turbo'); ca.turbo = false; void k.offsetWidth; k.classList.add('mal'); flotar('Avanzas más despacio', '#b45309');
  }
  /* los rivales llevan un ritmo fijo, con una pequeña variación */
  ca.pos[1] += paso * (.80 + Math.random() * .12); ca.pos[2] += paso * (.58 + Math.random() * .14);
  ca.pos[0] = Math.min(1, ca.pos[0]); ca.hecho = true; carMueve(turbo ? 1250 : 950);
  feedback($('ca-fb'), q, bien, '', elegido);
  var n = $('ca-next'); n.hidden = false; n.textContent = ca.i === ca.n - 1 ? 'Cruzar la meta' : 'Siguiente'; n.focus({ preventScroll: false });
  renderPet();
}

/* =========================================================
   VISTA POV: el camino en perspectiva, detrás de tu kart (se dibuja en un lienzo, sin imágenes ni internet)
   ========================================================= */
var CA_POV_LANE = [0, -.42, .42];   /* carril de cada kart sobre el camino */
/* piloto visto de espaldas: cabeza de color con casco, y un detalle propio de cada materia (ramitas, órbita o burbujas) */
function carPiloto(c, l, cr, casco) {
  var ex = '';
  if (cr === 'atomo') ex = '<ellipse cx="20" cy="19" rx="19" ry="6" fill="none" stroke="' + c + '" stroke-width="2" transform="rotate(-18 20 19)" opacity=".9"/><circle cx="36.5" cy="14.5" r="2.4" fill="' + c + '"/>';
  else if (cr === 'matraz') ex = '<circle cx="29" cy="5" r="2.4" fill="none" stroke="' + l + '" stroke-width="1.5"/><circle cx="33" cy="10" r="1.6" fill="none" stroke="' + l + '" stroke-width="1.4"/><circle cx="9" cy="7" r="1.5" fill="none" stroke="' + l + '" stroke-width="1.4"/>';
  else ex = '<path d="M13 9 Q9 6 7 2.5 M9.6 5.6 L6 6.2 M9.6 5.6 L9.2 2" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/><path d="M27 9 Q31 6 33 2.5 M30.4 5.6 L34 6.2 M30.4 5.6 L30.8 2" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round"/>';
  return '<svg viewBox="0 0 40 36" aria-hidden="true">' + ex + '<circle cx="20" cy="20" r="14" fill="' + c + '"/><ellipse cx="15" cy="14" rx="6" ry="3.6" fill="' + l + '" opacity=".6"/>' +
    '<path d="M6.2 21.5 A14 14 0 0 1 33.8 21.5 Q20 18.5 6.2 21.5Z" fill="' + casco + '"/><path d="M6.2 21.5 Q20 25 33.8 21.5" fill="none" stroke="' + mezclaHex(casco, '#000000', .35) + '" stroke-width="2.2" stroke-linecap="round"/>' +
    '<rect x="18.4" y="6.4" width="3.2" height="13" rx="1.2" fill="#fff" opacity=".6"/><ellipse cx="13.5" cy="11" rx="3.6" ry="1.8" fill="#fff" opacity=".45"/></svg>';
}
function carPilotoDe(i) {
  var m = MAT[ca.mats[i]], c, l;
  if (i === 0) { var col = colorDe(cur()); c = col.c === 'galaxia' ? '#8b4fd8' : col.c; l = col.l || mezclaHex(c, '#ffffff', .4); }
  else { c = mezclaHex(m.brand, '#ffffff', .22); l = mezclaHex(m.brand, '#ffffff', .6); }
  return carPiloto(c, l, m.creature, mezclaHex(m.brand, '#000000', .1));
}
function carPovConstruye(w) {
  w.innerHTML = '<canvas class="carcv" aria-hidden="true"></canvas>';
  w.appendChild(el('div', 'carhud')); w.appendChild(el('div', 'carorden'));
  for (var i = 2; i >= 0; i--) {
    var m = MAT[ca.mats[i]], k = el('div', i === 0 ? 'povmio' : 'povr'); k.id = 'car-r' + i; k.style.setProperty('--kc', m.brand);
    k.innerHTML = '<span class="kdrv">' + carPilotoDe(i) + '</span><div class="kro">' + carKartTrasera(m.brand) + '</div><span class="kflama"></span>';
    w.appendChild(k);
  }
}
function carPovIniciaCanvas() { ca.cv = $('ca-pista').querySelector('.carcv'); ca.g = ca.cv.getContext('2d'); ca.cw = 0; ca.ch = 0; }
window.addEventListener('resize', function () { setTimeout(function () { if (ca && ca.vista === 'pov' && vistaActual === 'carrera') carPovDibuja(); }, 80); });
function carPovTam() {
  var m = ca.cv.parentNode, w = m.clientWidth, h = m.clientHeight, d = Math.min(2, window.devicePixelRatio || 1);
  if (w !== ca.cw || h !== ca.ch || d !== ca.dpr) { ca.cv.width = Math.max(1, Math.round(w * d)); ca.cv.height = Math.max(1, Math.round(h * d)); ca.cw = w; ca.ch = h; ca.dpr = d; ca.rx = new Float32Array(h + 2); ca.rhw = new Float32Array(h + 2); }
  ca.g.setTransform(ca.dpr, 0, 0, ca.dpr, 0, 0);
}
function carAhead(t) { return 0.012 * (1 / (t + 0.06) - 1 / 1.06); }   /* distancia (en vueltas) que hay por delante de una fila del camino */
function carPovDibuja() {
  if (!ca || !ca.cv || !ca.cv.isConnected) return;
  carPovTam();
  var g = ca.g, w = ca.cw, h = ca.ch; if (w < 10 || h < 10) return;
  var hz = Math.round(h * .40), step = h - hz, dist = ca.vis[0] * CA_L, i, y;
  ca.hz = hz;
  /* cielo, sol y colinas */
  var gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#3f98ee'); gr.addColorStop(1, '#cfeaff');
  g.fillStyle = gr; g.fillRect(0, 0, w, hz + 1);
  g.fillStyle = '#fff4b8'; g.beginPath(); g.arc(w * .8, hz * .42, hz * .17, 0, 6.3); g.fill();
  var rumbo = carRumbo(((dist % 1) + 1) % 1), capas = [['#7fb2dd', .30, .018, .22], ['#4f9a73', .20, .03, .5]];
  capas.forEach(function (cp) {
    var off = rumbo * w * cp[3]; g.fillStyle = cp[0]; g.beginPath(); g.moveTo(0, hz + 1);
    for (var x = 0; x <= w + 6; x += 6) { var xx = x + off, yy = hz - hz * cp[1] * (.55 + .45 * Math.sin(xx * cp[2])) - hz * cp[1] * .35 * Math.sin(xx * cp[2] * 2.7 + 1); g.lineTo(x, yy); }
    g.lineTo(w, hz + 1); g.closePath(); g.fill();
  });
  /* camino, de cerca hacia el horizonte */
  var x = w / 2, dx = 0, prevAh = 0, prevWd = dist;
  for (y = h - 1; y >= hz; y--) {
    var t = (y - hz + 1) / step, ah = carAhead(t), wd = dist + ah, d = ((wd % 1) + 1) % 1;
    dx += carCurva(d) * (ah - prevAh) * 0.07 * w; x += dx;
    var hw = w * (0.02 + 0.50 * t), par = Math.floor(wd / 0.0042) & 1;
    g.fillStyle = par ? '#2c7a4d' : '#267044'; g.fillRect(0, y, w, 1.3);
    g.fillStyle = par ? '#e5484d' : '#ffffff'; g.fillRect(x - hw * 1.13, y, hw * 2.26, 1.3);
    g.fillStyle = par ? '#3a4062' : '#434a70'; g.fillRect(x - hw, y, hw * 2, 1.3);
    if (Math.floor(wd / 0.0085) & 1) { g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(x - Math.max(.7, hw * .02), y, Math.max(1.4, hw * .04), 1.3); }
    if (Math.floor(wd) !== Math.floor(prevWd) && y < h - 1) {   /* línea de meta */
      var bh = Math.max(2, Math.round(7 * t)), sw = hw * 2 / 10;
      for (var k = 0; k < 10; k++) for (var r = 0; r < 2; r++) { g.fillStyle = (k + r) & 1 ? '#10142e' : '#ffffff'; g.fillRect(x - hw + k * sw, y - bh + r * bh / 2, sw + .5, bh / 2 + .5); }
    }
    ca.rx[y] = x; ca.rhw[y] = hw; prevAh = ah; prevWd = wd;
  }
  /* líneas de velocidad con turbo */
  if (ca.turbo && ca.anim) {
    g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 1.2; g.beginPath();
    for (i = 0; i < 16; i++) { var an = (i / 16) * 6.283 + (performance.now() / 900), r0 = w * .17, r1 = w * (.25 + .08 * ((i * 7) % 5) / 5); g.moveTo(w / 2 + Math.cos(an) * r0 * 1.4, h * .62 + Math.sin(an) * r0 * .8); g.lineTo(w / 2 + Math.cos(an) * r1 * 1.4, h * .62 + Math.sin(an) * r1 * .8); }
    g.stroke();
  }
  carPovSprites();
}
function carPovPunto(delta, carril) {
  var a = Math.max(0, delta), t = 1 / (a / 0.012 + 1 / 1.06) - 0.06; t = Math.max(.03, Math.min(1, t));
  var y = Math.min(ca.ch - 1, Math.max(ca.hz, Math.round(ca.hz + t * (ca.ch - ca.hz)))), cx = ca.rx[y], hw = ca.rhw[y];
  return { x: cx + carril * hw * (delta < 0 ? 1.25 : 1), y: y + 1, t: t };
}
function carPovSprites() {
  var i, w = ca.cw;
  for (i = 1; i < 3; i++) {
    var e = $('car-r' + i); if (!e) continue;
    var delta = ((ca.vis[i] + CA_SALIDA[i]) - (ca.vis[0] + CA_SALIDA[0])) * CA_L;
    if (delta < -0.03 || delta > 0.19) { e.style.display = 'none'; continue; }
    var q = carPovPunto(delta, CA_POV_LANE[i]); e.style.display = '';
    e.style.left = q.x.toFixed(1) + 'px'; e.style.top = q.y.toFixed(1) + 'px'; e.style.zIndex = String(2 + Math.round(q.t * 10));
    e.style.transform = 'translate(-50%,-100%) scale(' + Math.max(.12, q.t).toFixed(3) + ')';
  }
  ca.cajas.forEach(function (c) {
    var delta = (c.f - ca.vis[0]) * CA_L, e = c.el; if (!e || e.classList.contains('pop')) return;
    if (delta > 0.19) { e.style.display = 'none'; return; }
    var q = carPovPunto(Math.max(0, delta), 0); e.style.display = '';
    e.style.left = q.x.toFixed(1) + 'px'; e.style.top = (q.y - 6 * q.t).toFixed(1) + 'px'; e.style.zIndex = String(2 + Math.round(q.t * 10));
    e.style.transform = 'translate(-50%,-100%) scale(' + Math.max(.15, q.t * 1.1).toFixed(3) + ')';
  });
}
$('ca-next').onclick = function () {
  if (ca.i < ca.n - 1) { ca.i++; carMostrar(); window.scrollTo(0, 0); return; }
  carParar(); ca.pos = ca.pos.map(function (x, i) { return i === 0 ? x : Math.min(1, x); });
  var r = carRango(), perfecto = ca.ok === ca.n, bono = 0, s = cur();
  if (r === 1) { bono = premio2('car|podio', 3); ca.xp += bono; cierra2(); }
  var tit = perfecto ? '¡Carrera perfecta!' : r === 1 ? '¡Ganaste el gran premio!' : r === 2 ? '¡Segundo lugar!' : '¡Llegaste a la meta!';
  fin({ perfecto: perfecto, titulo: tit, et0: ca.et0, festejo: r === 1,
    filas: [['Lugar', carOrd(r) + ' de 3'], ['Aciertos', ca.ok + ' de ' + ca.n], ['Puntos ganados', '+' + ca.xp + ' XP' + (bono ? ' (incluye +' + bono + ' por ganar)' : '')]] });
};
$('ca-exit').onclick = function () { carParar(); go('home'); renderPet(); };
