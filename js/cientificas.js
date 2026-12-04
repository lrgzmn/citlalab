/* CIENTÍFICAS: mujeres que hacen ciencia, por materia.
   Los datos salen de los libros de la clase (Física 2, ficha 2 "Mujeres y hombres por la ciencia"; Química 3, ficha 2; Biología 1, ficha 6)
   y de la historia de la exploración espacial (Tereshkova). Nada se inventa: cada texto repite lo que dice la fuente.
   Cada día el inicio muestra una científica de la materia activa. Al abrir su tarjeta entra al estante del Álbum (se guarda en el perfil, solo en este dispositivo). */
var CIENT = [
  { id: 'fierro', n: 'Julieta Fierro Gossman', mat: ['fisica'], ic: 'planeta', rol: 'Astrofísica y divulgadora', f: 'Física, ficha 2',
    d: 'Es astrofísica del Instituto de Astronomía de la UNAM y ha escrito 40 libros para contar la ciencia a todas las personas. Recibió el premio Kalinga de la Unesco y la Medalla al Mérito en Ciencias en 2021.' },
  { id: 'felix', n: 'Carmen Victoria Félix Chaidez', mat: ['fisica'], ic: 'orbitas', rol: 'Ingeniera del espacio', f: 'Física, ficha 2',
    d: 'Es sinaloense y descubrió su gusto por el Universo a los cinco años, mirando el cielo con su papá. Trabajó en el Centro Ames de la NASA en PhoneSat, un nanosatélite basado en un teléfono inteligente.' },
  { id: 'guarneros', n: 'Ali Guarneros Luna', mat: ['fisica'], ic: 'planeta', rol: 'Ingeniera aeroespacial', f: 'Física, ficha 2',
    d: 'Se especializa en desarrollar cohetes suborbitales y satélites de órbita inferior.' },
  { id: 'segura', n: 'Antígona Segura Peralta', mat: ['fisica'], ic: 'planeta', rol: 'Astrofísica', f: 'Física, ficha 2',
    d: 'Investiga cómo detectar a distancia señales de vida en el Sistema Solar.' },
  { id: 'gmaqueo', n: 'Yilen Gómez Maqueo Chew', mat: ['fisica'], ic: 'planeta', rol: 'Astrónoma de la UNAM', f: 'Física, ficha 2',
    d: 'Investiga todo acerca de los exoplanetas, los planetas que giran alrededor de otras estrellas.' },
  { id: 'perez', n: 'Xioly Pérez Campos', mat: ['fisica'], ic: 'esfera', rol: 'Ingeniera geofísica', f: 'Física, ficha 2',
    d: 'Estudia la estructura sísmica de la Ciudad de México.' },
  { id: 'taguena', n: 'Julia Tagüeña Parga', mat: ['fisica'], ic: 'particulas', rol: 'Física', f: 'Física, ficha 2',
    d: 'Investiga la física del estado sólido, relacionada con la óptica, la térmica y la electrónica.' },
  { id: 'oropeza', n: 'Laura Adriana Oropeza Ramos', mat: ['fisica'], ic: 'neutron', rol: 'Ingeniera mecánica', f: 'Física, ficha 2',
    d: 'Se ha dedicado a desarrollar microsensores inerciales, como los que usan los dispositivos móviles.' },
  { id: 'curie', n: 'Marie Curie', mat: ['fisica', 'quimica'], ic: 'atomo', rol: 'Dos premios Nobel', f: 'Álbum de Física, ficha 2',
    d: 'Ganó dos premios Nobel en ciencias distintas: Física en 1903 y Química en 1911.' },
  { id: 'tereshkova', n: 'Valentina Tereshkova', mat: ['fisica'], ic: 'orbitas', rol: 'Primera mujer en el espacio', f: 'Historia de la exploración espacial', esp: 'cosmo',
    d: 'El 16 de junio de 1963 viajó en la nave Vostok 6 y se convirtió en la primera mujer en el espacio.' },
  { id: 'martinez', n: 'María Esperanza Martínez Romero', mat: ['biologia'], ic: 'hoja', rol: 'Investigadora de la UNAM', f: 'Libro de Física, ficha 2',
    d: 'Trabaja en el Centro de Ciencias Genómicas de la UNAM y estudia la relación entre las bacterias benéficas y la salud de las plantas.' },
  { id: 'lopez', n: 'Ana María López Colomé', mat: ['biologia'], ic: 'celula', rol: 'Neuroquímica', f: 'Libro de Física, ficha 2',
    d: 'Es reconocida internacionalmente por sus estudios del cerebro.' },
  { id: 'garroyo', n: 'Sandra Luz Gómez Arroyo', mat: ['biologia', 'quimica'], ic: 'nube', rol: 'Doctora en ciencias', f: 'Libro de Física, ficha 2',
    d: 'Estudia los efectos en la salud humana de la exposición a contaminantes atmosféricos, como los plaguicidas.' },
  { id: 'mito', n: 'Un estereotipo que la ciencia desmiente', mat: ['biologia'], ic: 'bombilla', rol: 'Biología, ficha 6', f: 'Biología, ficha 6',
    d: '¿A las mujeres no les interesan la ciencia y la tecnología? Falso: es un estereotipo que ha llevado a que haya poca representación de mujeres en las áreas científicas.' },
  { id: 'alcantar', n: 'Norma Alcantar', mat: ['quimica'], ic: 'hoja', rol: 'Investigadora del nopal', f: 'Química, ficha 2',
    d: 'Su abuela le contó que en su pueblo usaban la baba del nopal para purificar el agua. Su sistema se usó en 2010 en Haití, tras el terremoto, y tiene 20 patentes en Estados Unidos, 12 sobre el nopal.' },
  { id: 'pascoe', n: 'Sandra Pascoe Ortiz', mat: ['quimica'], ic: 'gota', rol: 'Investigadora de la UNIVA', f: 'Libro de Física, ficha 2',
    d: 'Es profesora investigadora en la Universidad del Valle de Atemajac, en Guadalajara, e inventó una alternativa ecológica a los plásticos tradicionales.' },
  { id: 'fq', n: 'Más mujeres en la química', mat: ['quimica'], ic: 'matraz', rol: 'Facultad de Química, UNAM', f: 'Química, ficha 2',
    d: 'En los años cuarenta, el ingeniero químico Ernesto Miramontes tuvo una sola compañera estudiante. En la generación 2020 de la Facultad de Química de la UNAM, el 54.8 % son mujeres.' }
];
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
