/* CIENTÍFICAS: mujeres que hacen ciencia, por materia.
   Los datos salen de los libros de la clase (Física 2, ficha 2 "Mujeres y hombres por la ciencia"; Química 3, ficha 2; Biología 1, ficha 6)
   y de la historia de la exploración espacial (Tereshkova). Nada se inventa: cada texto repite lo que dice la fuente.
   Cada día el inicio muestra una científica de la materia activa. Al abrir su tarjeta entra al estante del Álbum (se guarda en el perfil, solo en este dispositivo). */
var CIENT = [
  { id: 'fierro', n: 'Julieta Fierro Gossman', mat: ['fisica'], ic: 'libro_estrella', rol: 'Astrofísica y divulgadora', f: 'Física, ficha 2',
    d: 'Es astrofísica del Instituto de Astronomía de la UNAM y ha escrito 40 libros para contar la ciencia a todas las personas. Recibió el premio Kalinga de la Unesco y la Medalla al Mérito en Ciencias en 2021.' },
  { id: 'felix', n: 'Carmen Victoria Félix Chaidez', mat: ['fisica'], ic: 'satelite', rol: 'Ingeniera del espacio', f: 'Física, ficha 2',
    d: 'Es sinaloense y descubrió su gusto por el Universo a los cinco años, mirando el cielo con su papá. Trabajó en el Centro Ames de la NASA en PhoneSat, un nanosatélite basado en un teléfono inteligente.' },
  { id: 'guarneros', n: 'Ali Guarneros Luna', mat: ['fisica'], ic: 'cohete', rol: 'Ingeniera aeroespacial', f: 'Física, ficha 2',
    d: 'Se especializa en desarrollar cohetes suborbitales y satélites de órbita inferior.' },
  { id: 'segura', n: 'Antígona Segura Peralta', mat: ['fisica'], ic: 'lupa_planeta', rol: 'Astrofísica', f: 'Física, ficha 2',
    d: 'Investiga cómo detectar a distancia señales de vida en el Sistema Solar.' },
  { id: 'gmaqueo', n: 'Yilen Gómez Maqueo Chew', mat: ['fisica'], ic: 'exoplaneta', rol: 'Astrónoma de la UNAM', f: 'Física, ficha 2',
    d: 'Investiga todo acerca de los exoplanetas, los planetas que giran alrededor de otras estrellas.' },
  { id: 'perez', n: 'Xioly Pérez Campos', mat: ['fisica'], ic: 'sismo', rol: 'Ingeniera geofísica', f: 'Física, ficha 2',
    d: 'Estudia la estructura sísmica de la Ciudad de México.' },
  { id: 'taguena', n: 'Julia Tagüeña Parga', mat: ['fisica'], ic: 'cristal', rol: 'Física', f: 'Física, ficha 2',
    d: 'Investiga la física del estado sólido, relacionada con la óptica, la térmica y la electrónica.' },
  { id: 'oropeza', n: 'Laura Adriana Oropeza Ramos', mat: ['fisica'], ic: 'celular', rol: 'Ingeniera mecánica', f: 'Física, ficha 2',
    d: 'Se ha dedicado a desarrollar microsensores inerciales, como los que usan los dispositivos móviles.' },
  { id: 'curie', n: 'Marie Curie', mat: ['fisica', 'quimica'], ic: 'medallas', rol: 'Dos premios Nobel', f: 'Álbum de Física, ficha 2',
    d: 'Ganó dos premios Nobel en ciencias distintas: Física en 1903 y Química en 1911.' },
  { id: 'tereshkova', n: 'Valentina Tereshkova', mat: ['fisica'], ic: 'cosmonauta', rol: 'Primera mujer en el espacio', f: 'Historia de la exploración espacial', esp: 'cosmo',
    d: 'El 16 de junio de 1963 viajó en la nave Vostok 6 y se convirtió en la primera mujer en el espacio.' },
  { id: 'martinez', n: 'María Esperanza Martínez Romero', mat: ['biologia'], ic: 'planta_bacteria', rol: 'Investigadora de la UNAM', f: 'Libro de Física, ficha 2',
    d: 'Trabaja en el Centro de Ciencias Genómicas de la UNAM y estudia la relación entre las bacterias benéficas y la salud de las plantas.' },
  { id: 'lopez', n: 'Ana María López Colomé', mat: ['biologia'], ic: 'cerebro', rol: 'Neuroquímica', f: 'Libro de Física, ficha 2',
    d: 'Es reconocida internacionalmente por sus estudios del cerebro.' },
  { id: 'garroyo', n: 'Sandra Luz Gómez Arroyo', mat: ['biologia', 'quimica'], ic: 'nube_salud', rol: 'Doctora en ciencias', f: 'Libro de Física, ficha 2',
    d: 'Estudia los efectos en la salud humana de la exposición a contaminantes atmosféricos, como los plaguicidas.' },
  { id: 'mito', n: 'Un estereotipo que la ciencia desmiente', mat: ['biologia'], ic: 'bombilla', rol: 'Biología, ficha 6', f: 'Biología, ficha 6',
    d: '¿A las mujeres no les interesan la ciencia y la tecnología? Falso: es un estereotipo que ha llevado a que haya poca representación de mujeres en las áreas científicas.' },
  { id: 'alcantar', n: 'Norma Alcantar', mat: ['quimica'], ic: 'nopal', rol: 'Investigadora del nopal', f: 'Química, ficha 2',
    d: 'Su abuela le contó que en su pueblo usaban la baba del nopal para purificar el agua. Su sistema se usó en 2010 en Haití, tras el terremoto, y tiene 20 patentes en Estados Unidos, 12 sobre el nopal.' },
  { id: 'pascoe', n: 'Sandra Pascoe Ortiz', mat: ['quimica'], ic: 'bio_plastico', rol: 'Investigadora de la UNIVA', f: 'Libro de Física, ficha 2',
    d: 'Es profesora investigadora en la Universidad del Valle de Atemajac, en Guadalajara, e inventó una alternativa ecológica a los plásticos tradicionales.' },
  { id: 'fq', n: 'Más mujeres en la química', mat: ['quimica'], ic: 'matraz', rol: 'Facultad de Química, UNAM', f: 'Química, ficha 2',
    d: 'En los años cuarenta, el ingeniero químico Ernesto Miramontes tuvo una sola compañera estudiante. En la generación 2020 de la Facultad de Química de la UNAM, el 54.8 % son mujeres.' }
];
/* Íconos propios de cada científica: cada figurita representa lo que ella estudia o hizo (se agregan a ICONOS, de art.js) */
(function () {
  if (typeof ICONOS === 'undefined') return;
  var AZ = '#4a67ee', ROJO = '#ff6b6b', ORO = '#ffb830', VD = '#2fbf86', MO = '#9a6cff', GR = '#aab4c8', TX = '#1d2433', CL = '#7ec8ff';
  function c(x, y, r, f, s) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="1.8"' : '') + '/>'; }
  function tx(x, y, t, f, sz) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="' + sz + '" fill="' + f + '">' + t + '</text>'; }
  function estrella(cx, cy, R, r, f) { var pts = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; pts.push((cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1)); } return '<polygon points="' + pts.join(' ') + '" fill="' + f + '" stroke="#e09a00" stroke-width="1.2" stroke-linejoin="round"/>'; }
  var o = ICONOS;
  /* Julieta Fierro: astrofísica y divulgadora (40 libros) */
  o.libro_estrella = '<path d="M5 22 Q18 16 32 22 V56 Q18 50 5 56Z" fill="#fff" stroke="' + AZ + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M59 22 Q46 16 32 22 V56 Q46 50 59 56Z" fill="#fff" stroke="' + AZ + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M11 30 Q18 28 26 31 M11 38 Q18 36 26 39 M38 31 Q46 28 53 30 M38 39 Q46 36 53 38" fill="none" stroke="' + GR + '" stroke-width="2" stroke-linecap="round"/>' + estrella(32, 13, 11, 4.6, ORO);
  /* Carmen Victoria Félix: PhoneSat, nanosatélite basado en un teléfono */
  o.satelite = '<g transform="rotate(-35 32 32)"><rect x="3" y="26" width="19" height="12" rx="1.5" fill="' + AZ + '"/><rect x="42" y="26" width="19" height="12" rx="1.5" fill="' + AZ + '"/><path d="M9.3 26 V38 M15.6 26 V38 M48.3 26 V38 M54.6 26 V38 M3 32 H22 M42 32 H61" stroke="#fff" stroke-width="1.2"/><path d="M22 32 H26 M38 32 H42" stroke="' + GR + '" stroke-width="3"/><rect x="26" y="21" width="12" height="22" rx="3" fill="#fff" stroke="' + TX + '" stroke-width="2"/><rect x="28.5" y="24.5" width="7" height="12" rx="1" fill="' + CL + '"/><circle cx="32" cy="40" r="1.4" fill="' + TX + '"/></g>';
  /* Ali Guarneros: cohetes suborbitales */
  o.cohete = '<path d="M32 4 C42 14 45 30 41 46 H23 C19 30 22 14 32 4Z" fill="#fff" stroke="' + GR + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 4 C37 9 40 14 41 20 H23 C24 14 27 9 32 4Z" fill="' + ROJO + '"/><circle cx="32" cy="29" r="5.5" fill="' + CL + '" stroke="' + AZ + '" stroke-width="2"/><path d="M23 36 L12 52 L23 47Z M41 36 L52 52 L41 47Z" fill="' + ROJO + '" stroke="#d94b4b" stroke-width="1.2" stroke-linejoin="round"/><path d="M26 48 Q32 64 38 48Z" fill="' + ORO + '"/><path d="M29 48 Q32 58 35 48Z" fill="#fff3b0"/>';
  /* Antígona Segura: detectar a distancia señales de vida */
  o.lupa_planeta = c(30, 30, 11, ORO) + '<ellipse cx="30" cy="30" rx="17" ry="4.6" fill="none" stroke="' + MO + '" stroke-width="2.4" transform="rotate(-20 30 30)"/>' + c(26, 27, 2.6, VD) + c(34, 34, 2, VD) + '<circle cx="30" cy="30" r="21" fill="rgba(126,200,255,.18)" stroke="' + AZ + '" stroke-width="3.6"/><path d="M45 45 L58 58" stroke="' + AZ + '" stroke-width="6" stroke-linecap="round"/>';
  /* Yilen Gómez Maqueo: exoplanetas, planetas alrededor de otras estrellas */
  o.exoplaneta = '<circle cx="24" cy="34" r="22" fill="none" stroke="' + GR + '" stroke-width="1.8" stroke-dasharray="2 3.4"/><g stroke="' + ORO + '" stroke-width="2.6" stroke-linecap="round"><path d="M24 14 V19 M24 49 V54 M4 34 H9 M39 34 H44 M10 20 L13.5 23.5 M34.5 44.5 L38 48 M10 48 L13.5 44.5 M34.5 23.5 L38 20"/></g>' + c(24, 34, 9.5, ORO, '#e09a00') + c(48, 15, 6.6, AZ) + '<path d="M43.8 13 C46 11.6 49.6 11.4 52 13.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' + estrella(54, 50, 4, 1.8, '#ffe27a') + estrella(10, 8, 3, 1.4, '#ffe27a');
  /* Xioly Pérez Campos: estructura sísmica de la Ciudad de México */
  o.sismo = '<rect x="4" y="40" width="56" height="20" rx="4" fill="#d9b48b"/><path d="M4 49 C20 45 40 54 60 49" fill="none" stroke="#b98a5b" stroke-width="2.4"/><path d="M4 56 C22 53 42 59 60 55" fill="none" stroke="#a67c52" stroke-width="2"/><path d="M4 24 H15 L19 8 L26 38 L32 14 L37 32 L41 24 H60" fill="none" stroke="' + ROJO + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
  /* Julia Tagüeña: física del estado sólido (óptica, térmica y electrónica) */
  o.cristal = '<g stroke="' + GR + '" stroke-width="2.6"><path d="M14 14 H50 M14 32 H50 M14 50 H50 M14 14 V50 M32 14 V50 M50 14 V50"/></g>' + [14, 32, 50].map(function (x, i) { return [14, 32, 50].map(function (y, j) { return c(x, y, 5.6, (i + j) % 2 ? ROJO : AZ); }).join(''); }).join('') + '<path d="M2 58 L12 50" stroke="' + ORO + '" stroke-width="3" stroke-linecap="round"/><path d="M8 47 L14 49 L10 54" fill="none" stroke="' + ORO + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
  /* Laura Oropeza: microsensores inerciales de los dispositivos móviles */
  o.celular = '<rect x="17" y="4" width="30" height="56" rx="7" fill="#fff" stroke="' + TX + '" stroke-width="3"/><rect x="21.5" y="11" width="21" height="36" rx="2" fill="#eef1ff"/><path d="M24 33 L28 27 L32 38 L36 22 L40 33" fill="none" stroke="' + AZ + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="53" r="2.2" fill="' + GR + '"/><path d="M9 22 Q3 32 9 42 M5 25 L9 21 L11.5 26 M55 22 Q61 32 55 42 M59 25 L55 21 L52.5 26" fill="none" stroke="' + ROJO + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
  /* Marie Curie: dos premios Nobel (Física 1903, Química 1911) */
  o.medallas = '<path d="M11 4 L22 27 L33 4Z" fill="' + AZ + '"/><path d="M31 4 L42 27 L53 4Z" fill="' + ROJO + '"/>' + c(44, 41, 14, '#e3e8f2', '#8793aa') + c(22, 41, 14, ORO, '#e09a00') + tx(22, 47, 'F', '#8a5a00', 17) + tx(44, 47, 'Q', '#5b6579', 17);
  /* Valentina Tereshkova: primera mujer en el espacio (Vostok 6) */
  o.cosmonauta = '<circle cx="32" cy="33" r="24" fill="#fff" stroke="' + GR + '" stroke-width="2.6"/><rect x="14" y="25" width="36" height="24" rx="12" fill="#1d3a8a" stroke="' + TX + '" stroke-width="2"/><path d="M20 31 Q24 28 30 28" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>' + estrella(32, 15.5, 5.6, 2.4, ROJO) + '<rect x="19" y="55" width="26" height="6" rx="3" fill="' + GR + '"/>';
  /* María Esperanza Martínez: bacterias benéficas y salud de las plantas */
  o.planta_bacteria = '<rect x="4" y="46" width="56" height="14" rx="3" fill="#a67c52"/><path d="M32 46 V24" stroke="' + VD + '" stroke-width="4" stroke-linecap="round"/><path d="M32 32 C20 32 15 24 17 14 C28 14 33 21 32 32Z" fill="' + VD + '"/><path d="M32 26 C42 26 48 19 47 9 C37 9 32 15 32 26Z" fill="#53d5a3"/><ellipse cx="14" cy="53" rx="5.4" ry="2.6" fill="' + MO + '" transform="rotate(-20 14 53)"/><ellipse cx="46" cy="54" rx="5.4" ry="2.6" fill="' + MO + '" transform="rotate(25 46 54)"/><ellipse cx="29" cy="55" rx="5.4" ry="2.6" fill="' + MO + '" transform="rotate(-8 29 55)"/><ellipse cx="53" cy="50" rx="4" ry="2" fill="' + MO + '"/>';
  /* Ana María López Colomé: estudios del cerebro */
  o.cerebro = '<path d="M32 9 C23 4 11 9 10 21 C3 25 5 38 13 40 C14 51 26 55 32 50 C38 55 50 51 51 40 C59 38 61 25 54 21 C53 9 41 4 32 9Z" fill="#ffc2d1" stroke="' + ROJO + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M32 10 V50" stroke="' + ROJO + '" stroke-width="2.2"/><path d="M17 22 C22 20 24 25 21 29 M14 33 C19 31 24 34 23 39 M47 22 C42 20 40 25 43 29 M50 33 C45 31 40 34 41 39 M24 14 C27 15 28 18 26 20 M40 14 C37 15 36 18 38 20" fill="none" stroke="' + ROJO + '" stroke-width="2" stroke-linecap="round"/>';
  /* Sandra Luz Gómez Arroyo: efectos en la salud de los contaminantes del aire */
  o.nube_salud = '<path d="M16 44 A10 10 0 0 1 17 24 A14 14 0 0 1 43 22 A11 11 0 0 1 46 44Z" fill="#8e97ad" stroke="#6b7388" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 53 q-3 5 0 7 q3 -2 0 -7Z M34 55 q-3 5 0 7 q3 -2 0 -7Z M46 53 q-3 5 0 7 q3 -2 0 -7Z" fill="' + CL + '" stroke="' + AZ + '" stroke-width="1.2"/>' + c(49, 15, 10, '#fff', ROJO) + '<path d="M49 9.5 V20.5 M43.5 15 H54.5" stroke="' + ROJO + '" stroke-width="3.4" stroke-linecap="round"/>';
  /* Norma Alcantar: la baba del nopal para purificar el agua */
  o.nopal = '<g stroke="#1f8a5f" stroke-width="2"><ellipse cx="32" cy="45" rx="14" ry="12.5" fill="' + VD + '"/><ellipse cx="19" cy="27" rx="9.5" ry="13" fill="#3fd09a" transform="rotate(-24 19 27)"/><ellipse cx="45" cy="25" rx="9.5" ry="13" fill="#3fd09a" transform="rotate(24 45 25)"/></g><g fill="#fff">' + [[28, 42], [37, 47], [31, 51], [20, 24], [17, 31], [46, 22], [43, 29]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="1.3"/>'; }).join('') + '</g><path d="M32 3 C32 3 25 11 25 15 A7 7 0 0 0 39 15 C39 11 32 3 32 3Z" fill="' + CL + '" stroke="' + AZ + '" stroke-width="1.8"/>';
  /* Sandra Pascoe: alternativa ecológica a los plásticos */
  o.bio_plastico = '<rect x="27" y="4" width="10" height="7" rx="2" fill="' + VD + '"/><path d="M27 11 H37 V16 C44 20 46 24 46 30 V54 A6 6 0 0 1 40 60 H24 A6 6 0 0 1 18 54 V30 C18 24 20 20 27 16Z" fill="#dcf7ea" stroke="' + VD + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 50 C22 38 30 29 42 28 C42 41 35 51 24 50Z" fill="' + VD + '"/><path d="M24 50 C30 44 35 38 39 32" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>';
})();

var DIA_CIENCIA = '02-11';   /* Día Internacional de la Mujer y la Niña en la Ciencia (ONU, 2016) */
function cientDe(mat) { return CIENT.filter(function (c) { return c.mat.indexOf(mat) >= 0; }); }
function cientTengo(id) { return !!(ST.cien && ST.cien[id]); }
function cientDelDia(mat, s) {
  var L = cientDe(mat).filter(function (c) { return !c.esp; }), h = fechaHoy(), i, n = 0;
  var T = CIENT.filter(function (c) { return c.id === 'tereshkova'; })[0];
  /* con el disfraz de Cosmonauta puesto, llega la primera mujer en el espacio (si aún no la conoce) */
  if (s && s.pj === 'cosmo' && T && !cientTengo('tereshkova')) return T;
  if (mat === 'fisica' && T) L = L.concat([T]);
  for (i = 0; i < h.length; i++) n = (n * 31 + h.charCodeAt(i)) % 100003;
  return L.length ? L[n % L.length] : null;
}
function cientAbre(c) {
  ST.cien = ST.cien || {}; var nueva = !ST.cien[c.id]; if (nueva) { ST.cien[c.id] = fechaHoy(); try { guardar(); } catch (e) {} }
  var ov = el('div', 'cartaov'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Científica: ' + c.n);
  var dia = fechaHoy().slice(5) === DIA_CIENCIA ? '<p class="cdia">Hoy, 11 de febrero, es el Día Internacional de la Mujer y la Niña en la Ciencia (ONU, 2016).</p>' : '';
  ov.innerHTML = '<div class="cartag rara cient"><div class="cgl"></div><div class="cic">' + iconoMk(c.ic) + '</div><small class="crol">' + esc(c.rol) + '</small><h3>' + esc(c.n) + '</h3><p>' + esc(c.d) + '</p>' + dia + '<small>Fuente: ' + esc(c.f) + '</small></div><button class="cta" type="button">Cerrar</button>';
  document.body.appendChild(ov); ov.querySelector('button').focus();
  var cerrar = function () { ov.remove(); try { renderHome(); } catch (e) {} if (vistaActual === 'album') pintaAlbum(); };
  ov.querySelector('button').onclick = cerrar; ov.onclick = function (e) { if (e.target === ov) cerrar(); };
  ov.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  if (nueva) { try { SFX.up(); } catch (e) {} }
}
/* Tarjeta del inicio: la científica del día */
(function () {
  var rc1 = renderCards2;
  renderCards2 = function () {
    rc1(); var s = cur(), mat = ST.activa, c = cientDelDia(mat, s); if (!c) return;
    var nueva = !cientTengo(c.id), dia = fechaHoy().slice(5) === DIA_CIENCIA;
    var sub = dia ? 'Hoy es el Día de la Mujer y la Niña en la Ciencia. Conoce a ' + c.n + '.' : nueva ? c.n + ' · ' + c.rol : 'Hoy: ' + c.n;
    var card = card2(nueva ? 'ready' : '', ICO_CIENT, 'Científica del día', sub, nueva ? 'Conocer' : 'Ver', function () { cientAbre(c); });
    card.id = 'card-cient'; var cs = $('cards2'); cs.insertBefore(card, cs.children[2] || null);   /* justo debajo de la Ruta y el Cielo */
  };
  /* estante dentro del Álbum */
  var pa = pintaAlbum;
  pintaAlbum = function () {
    pa(); var g = $('al-grid'), mat = ST.activa, L = cientDe(mat), tengo = L.filter(function (c) { return cientTengo(c.id); }).length;
    var t = el('h2', 'al-cient-t', 'Científicas · ' + tengo + ' de ' + L.length); t.id = 'al-cient-t'; var p = el('p', 'al-cient-p', 'Cada día aparece una en el inicio. Ábrela para guardarla aquí.');
    var w = el('div', 'albgrid'); w.id = 'al-cient'; w.setAttribute('role', 'group'); w.setAttribute('aria-labelledby', 'al-cient-t');
    L.forEach(function (c) {
      var ok = cientTengo(c.id), b = el('button', 'carta rara' + (ok ? '' : ' lock')); b.type = 'button';
      b.innerHTML = (ok ? iconoMk(c.ic) : '<span class="cq">?</span>') + '<b>' + (ok ? esc(c.n) : 'Científica por conocer') + '</b><small>' + (ok ? esc(c.rol) : 'Aparece en el inicio') + '</small>';
      b.setAttribute('aria-label', ok ? 'Científica: ' + c.n + '. ' + c.rol : 'Científica por conocer. Aparece en el inicio, un día a la vez');
      b.onclick = function () { if (!ok) { SFX.no(); say('Aparece una científica cada día en el inicio. Cuando la veas, queda guardada aquí.'); return; } cientAbre(c); };
      w.appendChild(b);
    });
    g.parentNode.insertBefore(t, $('al-back')); g.parentNode.insertBefore(p, $('al-back')); g.parentNode.insertBefore(w, $('al-back'));
    $('al-sub').textContent += ' Científicas: ' + tengo + ' de ' + L.length + '.';
  };
})();
var ICO_CIENT = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="14" r="7" fill="#fff" stroke="var(--brand)" stroke-width="3"/><path d="M7 35 C7 26 13 22 20 22 C27 22 33 26 33 35Z" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="3" stroke-linejoin="round"/><path d="M31 5 l1.400 3 3.200 .4 -2.400 2.200 .6 3.200 -2.800 -1.600 -2.800 1.600 .6 -3.200 -2.400 -2.200 3.200 -.4z" fill="#ffc933"/></svg>';
