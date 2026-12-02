/* =========================================================
   DUELO · dos formas de retarse con las mismas preguntas del repaso. Sin internet y sin cuentas.
   A) Un celular, dos jugadores por turnos. No cambia el avance de nadie (es solo para jugar).
   B) Reto por código: cada quien juega en su celular las mismas preguntas y al final comparan su resultado.
      Aquí sí cuentan los puntos y el repaso de cada estudiante, porque cada uno contesta en su propio celular.
   ========================================================= */
VISTAS.duelo = { rt: 1 };

(function () {
  var jd0 = juegosDe;
  juegosDe = function (mat) {
    var r = jd0(mat), k = r.map(function (j) { return j.tipo; }).indexOf('vasos');
    if (poolDuelo(mat, '').length >= 8) r.splice(k < 0 ? r.length : k, 0, { tipo: 'duelo' });
    return r;
  };
})();
JUEGOS.duelo = {
  titulo: 'Duelo', sub: 'Reta a un compañero: en un celular por turnos o con un código.', iniciar: function () { iniciarDuelo(); },
  ico: '<svg viewBox="0 0 48 48"><rect x="4" y="10" width="19" height="26" rx="5" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/><rect x="25" y="12" width="19" height="26" rx="5" fill="#fff" stroke="var(--brand)" stroke-width="2.5"/><text x="24" y="29" text-anchor="middle" font-size="13" font-weight="900" fill="var(--brand-d)" stroke="#fff" stroke-width="3" paint-order="stroke">VS</text></svg>'
};
NUEVOS_J.duelo = 1;

var DU_LET = { biologia: 'B', fisica: 'F', quimica: 'Q' };
var du = null;

/* Preguntas que pueden entrar al duelo: sin las de "corrige a tu mascota" y siempre en el mismo orden (por id), para que dos celulares armen el mismo reto. */
function poolDuelo(mat, fichaId) {
  return preguntasDe(mat, fichaId).filter(function (q) { return !q.m; }).sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
}
function duRng(seed) {
  var a = seed >>> 0;
  return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function duBaraja(pool, seed, n) {
  var r = duRng(seed), a = pool.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
  return a.slice(0, n);
}
function duPad(n, w) { return ('0000' + n).slice(-w); }
function duNumFicha(id) { return id ? parseInt(String(id).replace(/^\D+/, ''), 10) || 0 : 0; }
function duCheck(mat, fichaId, seed) { return (poolDuelo(mat, fichaId).length * 7 + seed) % 100; }
function duCodigo(mat, fichaId, seed) { return DU_LET[mat] + duPad(duNumFicha(fichaId), 2) + duPad(seed, 4) + duPad(duCheck(mat, fichaId, seed), 2); }
function duBonito(c) { return c.charAt(0) + ' ' + c.slice(1, 3) + ' ' + c.slice(3, 7) + ' ' + c.slice(7); }
function duLeerCodigo(txt) {
  var s = String(txt || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), m = /^([BFQ])(\d{2})(\d{4})(\d{2})$/.exec(s);
  if (!m) return { err: 'Ese código no se ve bien. Debe tener una letra y ocho números, por ejemplo B 11 4821 37.' };
  var mat = m[1] === 'B' ? 'biologia' : m[1] === 'F' ? 'fisica' : 'quimica', num = parseInt(m[2], 10), seed = parseInt(m[3], 10), chk = parseInt(m[4], 10), fichaId = '';
  if (mat !== ST.activa) return { err: 'Ese reto es de ' + MAT[mat].n + '. Cambia a tu mascota de ' + MAT[mat].n + ' y escribe el código otra vez.' };
  if (num) {
    var fs = fichasDe(mat).filter(function (f) { return duNumFicha(f.ficha.id) === num; });
    if (!fs.length) return { err: 'Tu app no tiene esa ficha. Pide que te ayuden a actualizar Citlalab (Ajustes) y vuelve a intentar.' };
    fichaId = fs[0].ficha.id;
  }
  if (poolDuelo(mat, fichaId).length < 8) return { err: 'Ese tema todavía no tiene suficientes preguntas en tu app.' };
  if (duCheck(mat, fichaId, seed) !== chk) return { err: 'Tu app y la de tu rival no tienen las mismas preguntas. Actualiza Citlalab en los dos celulares (Ajustes) y vuelve a intentar.' };
  return { mat: mat, ficha: fichaId, seed: seed };
}

function iniciarDuelo() { du = { mat: ST.activa, ficha: '' }; go('duelo'); duMenu(); }
$('du-exit').onclick = function () { go('games'); };

function duLimpia(conProgreso) {
  var b = $('du-body'); b.innerHTML = ''; $('du-prog').style.visibility = conProgreso ? 'visible' : 'hidden'; window.scrollTo(0, 0); return b;
}
function duProgreso(i, n) { $('du-cnt').textContent = (i + 1) + '/' + n; $('du-pr').style.width = (i / n * 100) + '%'; }
function duBtn(b, txt, fn, sec) { var x = el('button', 'cta' + (sec ? ' sec' : ''), txt); x.type = 'button'; x.onclick = fn; b.appendChild(x); return x; }

/* ---------- Menú ---------- */
function duMenu() {
  var b = duLimpia(false), mat = du.mat;
  b.appendChild(el('div', 'h1', 'Duelo'));
  b.appendChild(el('p', 'p', 'Las preguntas del repaso, pero contra alguien. Gana quien acierte más.'));
  var lb = el('label', 'lbl', '¿De qué tema?'); lb.setAttribute('for', 'du-sc'); b.appendChild(lb);
  var sel = el('select', 'inp'); sel.id = 'du-sc';
  var o0 = el('option', '', 'Toda la materia'); o0.value = ''; sel.appendChild(o0);
  fichasDe(mat).forEach(function (f) {
    if (poolDuelo(mat, f.ficha.id).length < 8) return;
    var o = el('option', '', f.ficha.titulo); o.value = f.ficha.id; sel.appendChild(o);
  });
  sel.value = du.ficha; sel.onchange = function () { du.ficha = sel.value; };
  b.appendChild(sel);
  duBtn(b, 'Dos jugadores, un celular', function () { du.ficha = sel.value; duSetupA(); });
  duBtn(b, 'Crear un reto con código', function () { du.ficha = sel.value; duCrearB(); }, true);
  duBtn(b, 'Tengo un código', function () { duUnirB(); }, true);
  b.appendChild(el('p', 'p', 'Con código, cada quien juega en su celular las mismas 8 preguntas y al final comparan su resultado. No hace falta internet.'));
}

/* ---------- Modo A: un celular, por turnos ---------- */
function duSetupA() {
  var b = duLimpia(false);
  b.appendChild(el('div', 'h1', 'Dos jugadores'));
  b.appendChild(el('p', 'p', 'Los dos contestan la misma pregunta, uno después del otro. Esta partida no cambia el avance de nadie.'));
  var l1 = el('label', 'lbl', 'Jugador 1'); l1.setAttribute('for', 'du-n0'); b.appendChild(l1);
  var i1 = el('input', 'inp'); i1.id = 'du-n0'; i1.maxLength = 14; i1.placeholder = 'Nombre'; i1.autocomplete = 'off'; b.appendChild(i1);
  var l2 = el('label', 'lbl', 'Jugador 2'); l2.setAttribute('for', 'du-n1'); b.appendChild(l2);
  var i2 = el('input', 'inp'); i2.id = 'du-n1'; i2.maxLength = 14; i2.placeholder = 'Nombre'; i2.autocomplete = 'off'; b.appendChild(i2);
  var l3 = el('label', 'lbl', 'Rondas'); l3.setAttribute('for', 'du-rd'); b.appendChild(l3);
  var rd = el('select', 'inp'); rd.id = 'du-rd';
  [4, 6, 8, 10].forEach(function (n) { var o = el('option', '', n + ' rondas'); o.value = n; rd.appendChild(o); }); rd.value = 6; b.appendChild(rd);
  duBtn(b, 'Comenzar', function () { duIniciaA((i1.value || '').trim() || 'Jugador 1', (i2.value || '').trim() || 'Jugador 2', parseInt(rd.value, 10)); });
  duBtn(b, 'Regresar', duMenu, true);
}
function duIniciaA(n1, n2, rondas) {
  var pool = poolDuelo(du.mat, du.ficha);
  du.modo = 'A'; du.nom = [n1, n2]; du.sc = [0, 0]; du.qs = mezclar(pool).slice(0, Math.min(rondas, pool.length)); du.n = du.qs.length; du.r = 0; du.res = [null, null];
  duACover(0);
}
function duOrden() { return du.r % 2 ? [1, 0] : [0, 1]; }   /* en rondas alternas empieza el otro jugador */
function duACover(k) {
  var p = duOrden()[k], b = duLimpia(true); duProgreso(du.r, du.n);
  if (k === 0) du.res = [null, null];
  b.appendChild(el('div', 'du-big', 'Turno de ' + du.nom[p]));
  b.appendChild(el('p', 'p', k === 0 ? 'Ronda ' + (du.r + 1) + ' de ' + du.n + '. Toma el celular y cuida que nadie vea la pantalla.' : 'Pásale el celular a ' + du.nom[p] + '. La respuesta de ' + du.nom[1 - p] + ' ya quedó guardada.'));
  var bt = duBtn(b, 'Estoy listo', function () { duAPregunta(k); }); try { bt.focus({ preventScroll: true }); } catch (e) {}
}
function duMarcoPregunta(b) {
  var t = el('div', 'qtag'); t.id = 'du-tag'; var q = el('div', 'qtext'); q.id = 'du-text'; var o = el('div', 'opts'); o.id = 'du-opts';
  b.appendChild(t); b.appendChild(q); b.appendChild(o);
}
function duAPregunta(k) {
  var p = duOrden()[k], q = du.qs[du.r], b = duLimpia(true); duProgreso(du.r, du.n);
  duMarcoPregunta(b);
  pintarPregunta(q, { tag: 'du-tag', text: 'du-text', opts: 'du-opts' }, function (bien) {
    du.res[p] = bien; if (bien) du.sc[p]++;
    SFX.tick();
    if (k === 0) duAGuardada(); else duAReveal();
  });
  $('du-tag').textContent = du.nom[p] + ' · ' + temaNombre(q.tema);
  enfocar('du-text');
}
function duAGuardada() {
  var p = duOrden()[1], b = duLimpia(true); duProgreso(du.r, du.n);
  b.appendChild(el('div', 'du-big', 'Respuesta guardada'));
  b.appendChild(el('p', 'p', 'No se dice si estuvo bien hasta que contesten los dos.'));
  var bt = duBtn(b, 'Pasar el celular a ' + du.nom[p], function () { duACover(1); }); try { bt.focus({ preventScroll: true }); } catch (e) {}
}
function duAReveal() {
  var q = du.qs[du.r], b = duLimpia(true); duProgreso(du.r + 1, du.n);
  b.appendChild(el('div', 'h1', 'Ronda ' + (du.r + 1)));
  var lista = el('div', 'res-list');
  [0, 1].forEach(function (p) {
    var f = el('div', 'res-item'); f.appendChild(el('span', '', du.nom[p])); f.appendChild(el('span', du.res[p] ? 'du-si' : 'du-no', du.res[p] ? 'Acertó' : 'Falló')); lista.appendChild(f);
  });
  b.appendChild(lista);
  var fb = el('div', 'fb good'); fb.appendChild(el('strong', '', 'Respuesta correcta: ' + respuestaTexto(q)));
  fb.appendChild(document.createTextNode(q.e || '')); fb.appendChild(el('div', 'ref', q.r || '')); b.appendChild(fb);
  b.appendChild(el('p', 'p du-marc', du.nom[0] + ' ' + du.sc[0] + '  ·  ' + du.sc[1] + ' ' + du.nom[1]));
  if (du.res[0] || du.res[1]) SFX.ok(); else SFX.no();
  var ult = du.r === du.n - 1;
  var bt = duBtn(b, ult ? 'Ver quién ganó' : 'Siguiente ronda', function () { if (ult) duAFin(); else { du.r++; duACover(0); } });
  try { bt.focus({ preventScroll: true }); } catch (e) {}
}
function duAFin() {
  var b = duLimpia(false), a = du.sc[0], c = du.sc[1], gan = a > c ? 0 : c > a ? 1 : -1;
  $('du-pr').style.width = '100%';
  b.appendChild(el('div', 'du-big', gan < 0 ? '¡Empate!' : '¡Ganó ' + du.nom[gan] + '!'));
  var lista = el('div', 'res-list');
  [0, 1].forEach(function (p) { var f = el('div', 'res-item'); f.appendChild(el('span', '', du.nom[p])); f.appendChild(el('span', '', du.sc[p] + ' de ' + du.n)); lista.appendChild(f); });
  b.appendChild(lista);
  b.appendChild(el('p', 'p', gan < 0 ? 'Quedaron igual. ¿Una revancha?' : 'Buen duelo. ¿Revancha?'));
  duBtn(b, 'Revancha', function () { duIniciaA(du.nom[0], du.nom[1], du.n); });
  duBtn(b, 'Cambiar tema o modo', duMenu, true);
  duBtn(b, 'Salir', function () { go('games'); }, true);
  if (gan >= 0) { confeti(60); SFX.up(); vibra(30); } else SFX.ok();
}

/* ---------- Modo B: reto por código ---------- */
function duCrearB() {
  var seed = 1000 + Math.floor(Math.random() * 9000), code = duCodigo(du.mat, du.ficha, seed), b = duLimpia(false);
  b.appendChild(el('div', 'h1', 'Tu reto'));
  b.appendChild(el('p', 'p', 'Dile este código a tu rival. Él lo escribe en Duelo, en "Tengo un código". Los dos juegan las mismas 8 preguntas.'));
  var c = el('div', 'du-code', duBonito(code)); c.setAttribute('aria-label', 'Código del reto: ' + duBonito(code).split('').join(' ')); b.appendChild(c);
  var tema = du.ficha ? (fichasDe(du.mat).filter(function (f) { return f.ficha.id === du.ficha; })[0] || { ficha: { titulo: '' } }).ficha.titulo : 'Toda la materia';
  b.appendChild(el('p', 'p', 'Tema: ' + tema));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    var cp = duBtn(b, 'Copiar el código', function () { navigator.clipboard.writeText(duBonito(code)).then(function () { cp.textContent = 'Copiado'; }, function () {}); }, true);
  }
  duBtn(b, 'Empezar mi reto', function () { duIniciaB(du.mat, du.ficha, seed); });
  duBtn(b, 'Regresar', duMenu, true);
}
function duUnirB() {
  var b = duLimpia(false);
  b.appendChild(el('div', 'h1', 'Tengo un código'));
  b.appendChild(el('p', 'p', 'Escribe el código que te dio tu rival.'));
  var l = el('label', 'lbl', 'Código del reto'); l.setAttribute('for', 'du-cod'); b.appendChild(l);
  var i = el('input', 'inp du-cinp'); i.id = 'du-cod'; i.maxLength = 16; i.placeholder = 'B 11 4821 37'; i.autocomplete = 'off'; i.setAttribute('autocapitalize', 'characters'); b.appendChild(i);
  var msg = el('div', 'hint err'); msg.setAttribute('role', 'alert'); b.appendChild(msg);
  duBtn(b, 'Aceptar el reto', function () {
    var r = duLeerCodigo(i.value);
    if (r.err) { msg.textContent = r.err; return; }
    du.mat = r.mat; duIniciaB(r.mat, r.ficha, r.seed);
  });
  duBtn(b, 'Regresar', duMenu, true);
}
function duIniciaB(mat, ficha, seed) {
  var pool = poolDuelo(mat, ficha);
  du.modo = 'B'; du.mat = mat; du.ficha = ficha; du.seed = seed; du.qs = duBaraja(pool, seed, Math.min(8, pool.length)); du.n = du.qs.length;
  du.i = 0; du.ok = 0; du.xp = 0; du.ms = 0;
  duBPregunta();
}
function duBPregunta() {
  var q = du.qs[du.i], b = duLimpia(true); duProgreso(du.i, du.n);
  duMarcoPregunta(b);
  var sh = el('div', 'qsheet'); var fb = el('div', 'fb'); fb.id = 'du-fb'; fb.hidden = true; fb.setAttribute('role', 'status'); sh.appendChild(fb);
  var nx = el('button', 'cta', du.i === du.n - 1 ? 'Ver resultado' : 'Siguiente'); nx.type = 'button'; nx.hidden = true; nx.onclick = function () { if (du.i < du.n - 1) { du.i++; duBPregunta(); } else duBFin(); };
  sh.appendChild(nx); b.appendChild(sh);
  du.t0 = Date.now();
  pintarPregunta(q, { tag: 'du-tag', text: 'du-text', opts: 'du-opts' }, function (bien, elegido) {
    du.ms += Date.now() - du.t0;
    var got = registrar(q, bien, PTS.acierto * (esSemana(q) ? 2 : 1));
    feedback(fb, q, bien, '', elegido);
    if (bien) { du.ok++; du.xp += got; SFX.ok(); vibra(25); } else { SFX.no(); vibra(40); }
    nx.hidden = false; try { nx.focus({ preventScroll: false }); } catch (e) {}
  });
  enfocar('du-text');
}
function duTiempo(s) { return Math.floor(s / 60) + ' min ' + duPad(s % 60, 2) + ' s'; }
function duBFin() {
  var b = duLimpia(false), secs = Math.max(1, Math.round(du.ms / 1000)), chk = (du.ok * 31 + secs * 7 + du.seed) % 100, rc = du.ok + '-' + secs + '-' + duPad(chk, 2);
  $('du-pr').style.width = '100%';
  b.appendChild(el('div', 'du-big', du.ok + ' de ' + du.n));
  var lista = el('div', 'res-list');
  [['Tiempo contestando', duTiempo(secs)], ['Puntos ganados', '+' + du.xp + ' XP']].forEach(function (f) { var d = el('div', 'res-item'); d.appendChild(el('span', '', f[0])); d.appendChild(el('span', '', f[1])); lista.appendChild(d); });
  b.appendChild(lista);
  b.appendChild(el('p', 'p', 'Tu código de resultado (díselo a tu rival):'));
  var c = el('div', 'du-code', rc); c.setAttribute('aria-label', 'Tu resultado: ' + du.ok + ' aciertos en ' + secs + ' segundos'); b.appendChild(c);
  var l = el('label', 'lbl', 'Código de resultado de tu rival'); l.setAttribute('for', 'du-rv'); b.appendChild(l);
  var i = el('input', 'inp du-cinp'); i.id = 'du-rv'; i.maxLength = 12; i.placeholder = 'Por ejemplo 6-95-41'; i.autocomplete = 'off'; i.inputMode = 'numeric'; b.appendChild(i);
  var out = el('div', 'du-out'); out.setAttribute('role', 'status'); b.appendChild(out);
  duBtn(b, 'Comparar', function () {
    var m = /^\s*(\d{1,2})\D+(\d{1,5})\D+(\d{1,2})\s*$/.exec(i.value);
    out.className = 'du-out';
    if (!m) { out.textContent = 'Escribe el resultado como lo ves en el celular de tu rival, por ejemplo 6-95-41.'; out.classList.add('mal'); return; }
    var a = parseInt(m[1], 10), t = parseInt(m[2], 10), k = parseInt(m[3], 10);
    if ((a * 31 + t * 7 + du.seed) % 100 !== k || a > du.n) { out.textContent = 'Ese código no corresponde a este reto. Revisa que lo hayas escrito bien y que los dos jugaron el mismo código.'; out.classList.add('mal'); return; }
    var r = du.ok > a ? 1 : du.ok < a ? -1 : secs < t ? 1 : secs > t ? -1 : 0;
    out.classList.add(r > 0 ? 'bien' : r < 0 ? 'mal' : 'emp');
    out.textContent = (r > 0 ? '¡Ganaste! ' : r < 0 ? 'Esta vez ganó tu rival. ' : '¡Empate! ') + 'Tú: ' + du.ok + ' aciertos en ' + duTiempo(secs) + '. Tu rival: ' + a + ' en ' + duTiempo(t) + '.' + (du.ok === a && r ? ' Empataron en aciertos y se decidió por el tiempo.' : '');
    if (r > 0) { confeti(70); SFX.up(); vibra(30); } else SFX.ok();
  });
  duBtn(b, 'Otro reto', duMenu, true);
  duBtn(b, 'Salir', function () { go('games'); }, true);
}
