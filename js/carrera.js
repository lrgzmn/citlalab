/* =========================================================
   CARRERA DE MASCOTAS
   Tu mascota corre contra las mascotas de las otras dos materias. Cada respuesta correcta la acelera;
   una respuesta incorrecta solo la hace avanzar menos (nunca retrocede, sin cronómetro que castigue).
   Los rivales avanzan a un ritmo fijo y amable: quien acierta casi todo a la primera llega primero.
   Usa las mismas preguntas del repaso, así que también cuenta para el avance de cada estudiante.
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
  titulo: 'Carrera de mascotas', sub: 'Cada respuesta correcta acelera a tu mascota. ¡Llega primero a la meta!', iniciar: function () { iniciarCarrera(); },
  ico: '<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="9" rx="4.5" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2"/><rect x="5" y="20" width="38" height="9" rx="4.5" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2"/><rect x="5" y="31" width="38" height="9" rx="4.5" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2"/><path d="M37 8v34" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="3 3"/><circle cx="29" cy="13.5" r="3.6" fill="#ffd84d" stroke="#e6a400" stroke-width="1.6"/><circle cx="21" cy="24.5" r="3.6" fill="var(--brand)"/><circle cx="14" cy="35.5" r="3.6" fill="#ff8f1f"/></svg>'
};
NUEVOS_J.carrera = 1;

/* altura del encabezado fijo: las partes que se quedan pegadas arriba (pista, mascota) van justo debajo */
(function () {
  function fija() { var t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--topH', t.offsetHeight + 'px'); }
  window.addEventListener('resize', fija); window.addEventListener('orientationchange', fija);
  var g0 = go; go = function (v) { g0(v); fija(); }; fija();
})();

var ca = null;
function poolCarrera(mat) { return preguntasDe(mat).filter(function (q) { return !q.m; }); }

/* emblema sencillo de cada materia para los rivales */
function carEmblema(mat) {
  var m = MAT[mat], c = m.brand, f = m.soft, cr = m.creature, d;
  if (cr === 'atomo') d = '<ellipse cx="22" cy="22" rx="16" ry="6.5" fill="none" stroke="' + c + '" stroke-width="2.4" transform="rotate(35 22 22)"/><ellipse cx="22" cy="22" rx="16" ry="6.5" fill="none" stroke="' + c + '" stroke-width="2.4" transform="rotate(-35 22 22)"/><circle cx="22" cy="22" r="5" fill="' + c + '"/>';
  else if (cr === 'matraz') d = '<path d="M17 6h10v10l9 17a3 3 0 0 1-2.7 4.4H10.7A3 3 0 0 1 8 33l9-17z" fill="' + f + '" stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 30h20" stroke="' + c + '" stroke-width="2.4"/><circle cx="20" cy="26" r="2" fill="' + c + '"/>';
  else d = '<circle cx="22" cy="22" r="14" fill="' + f + '" stroke="' + c + '" stroke-width="2.4"/><circle cx="22" cy="22" r="5.5" fill="' + c + '"/><circle cx="14" cy="16" r="2" fill="' + c + '"/>';
  return '<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">' + d + '</svg>';
}
function carOrd(n) { return n === 1 ? '1.er' : n === 2 ? '2.º' : '3.er'; }

function iniciarCarrera() {
  var s = cur(), pool = poolCarrera(ST.activa), n = Math.min(8, pool.length);
  if (n < 6) { say('Todavía no hay suficientes preguntas para este juego.'); return; }
  var otras = ['biologia', 'fisica', 'quimica'].filter(function (m) { return m !== ST.activa; });
  ca = { qs: elegir(pool, s, n), i: 0, ok: 0, xp: 0, racha: 0, et0: etapa(s), n: n, hecho: false,
    pos: [0, 0, 0],   /* [tú, rival 1, rival 2] */
    nom: [s.name, MAT[otras[0]].names.n, MAT[otras[1]].names.n], mats: [ST.activa, otras[0], otras[1]] };
  go('carrera'); carPista(); carMostrar();
}
function carPista() {
  var p = $('ca-pista'); p.innerHTML = '';
  for (var i = 0; i < 3; i++) {
    var lane = el('div', 'carlane' + (i === 0 ? ' mia' : '')), run = el('div', 'carrun'); run.id = 'car-r' + i; run.style.setProperty('--p', '0');
    run.innerHTML = i === 0 ? miniPet(44) : carEmblema(ca.mats[i]);
    lane.appendChild(run); p.appendChild(lane);
  }
  p.appendChild(el('div', 'carmeta'));
  carPosTexto();
}
function carRango() {
  var mi = ca.pos[0], delante = 0; ca.pos.forEach(function (x, i) { if (i && x > mi + 0.0001) delante++; }); return delante + 1;
}
function carPosTexto() {
  var r = carRango(), t = r === 1 ? 'Vas en 1.er lugar. ¡Sigue así!' : 'Vas en ' + carOrd(r) + ' lugar. Todavía puedes alcanzarlos.';
  $('ca-pos').textContent = t;
}
function carMueve() {
  for (var i = 0; i < 3; i++) $('car-r' + i).style.setProperty('--p', String(Math.min(1, ca.pos[i]).toFixed(3)));
  carPosTexto();
}
function carMostrar() {
  var q = ca.qs[ca.i]; ca.hecho = false;
  $('ca-cnt').textContent = (ca.i + 1) + '/' + ca.n; $('ca-pr').style.width = (ca.i / ca.n * 100) + '%';
  $('ca-fb').hidden = true; $('ca-next').hidden = true;
  $('ca-voz').hidden = !hayVozEs(); $('ca-voz').onclick = function () { hablar([q.q.replace('{m}', cur().name)]); };
  pintarPregunta(q, { tag: 'ca-tag', text: 'ca-q', opts: 'ca-opts' }, function (bien, elegido) { carResponde(q, bien, elegido); });
  say(cur().name + ': ¡A la línea de salida!');
}
function carResponde(q, bien, elegido) {
  var s = cur(), paso = 1 / ca.n, turbo = false;
  var got = registrar(q, bien, PTS.acierto);
  if (bien) {
    museoAcierto(q); ca.ok++; ca.racha++; ca.xp += got;
    var x = premio2('car|' + q.id, PTS.carrera); ca.xp += x;
    ca.pos[0] += paso; if (ca.racha >= 3) { ca.pos[0] += paso * .3; turbo = true; }
    SFX.ok(); vibra(25); setMouth('open'); setTimeout(function () { setMouth('smile'); }, 700); flotar(turbo ? '¡Turbo!' : '+' + (got + x) + ' XP');
    $('car-r0').classList.toggle('turbo', turbo); if (turbo) SFX.up();
  } else {
    museoError(q, elegido); ca.racha = 0; ca.pos[0] += paso * .35;   /* nunca retrocede: solo avanza menos */
    SFX.no(); vibra(30); $('car-r0').classList.remove('turbo'); flotar('Avanzas más despacio', '#b45309');
  }
  /* los rivales llevan un ritmo fijo, con una pequeña variación */
  ca.pos[1] += paso * (.80 + Math.random() * .12); ca.pos[2] += paso * (.58 + Math.random() * .14);
  ca.pos[0] = Math.min(1, ca.pos[0]); carMueve(); ca.hecho = true;
  feedback($('ca-fb'), q, bien, '', elegido);
  var n = $('ca-next'); n.hidden = false; n.textContent = ca.i === ca.n - 1 ? 'Cruzar la meta' : 'Siguiente'; n.focus({ preventScroll: false });
  renderPet();
}
$('ca-next').onclick = function () {
  if (ca.i < ca.n - 1) { ca.i++; carMostrar(); window.scrollTo(0, 0); return; }
  var r = carRango(), perfecto = ca.ok === ca.n, bono = 0, s = cur();
  if (r === 1) { bono = premio2('car|podio', 3); ca.xp += bono; cierra2(); }
  var tit = perfecto ? '¡Carrera perfecta!' : r === 1 ? '¡Ganaste la carrera!' : r === 2 ? '¡Segundo lugar!' : '¡Llegaste a la meta!';
  fin({ titulo: tit, et0: ca.et0, festejo: r === 1,
    filas: [['Lugar', carOrd(r) + ' de 3'], ['Aciertos', ca.ok + ' de ' + ca.n], ['Puntos ganados', '+' + ca.xp + ' XP' + (bono ? ' (incluye +' + bono + ' por ganar)' : '')]] });
};
$('ca-exit').onclick = function () { go('home'); renderPet(); };
