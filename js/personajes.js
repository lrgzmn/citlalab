/* =========================================================
   PERSONAJES: disfraces con actitud para las tres mascotas.
   Cada personaje se dibuja una sola vez y se acomoda según la forma de la mascota:
   - "bola" (Neurina y Atomina): cuerpo redondo, cara en el centro.
   - "matraz" (Matracina): cuerpo de matraz, cara más abajo (cfg().fdy) y cuello angosto.
   pjMk(id, creature, etapa) devuelve { b: lo que va detrás del cuerpo, f: lo que va delante }.
   Todo es decorativo (aria-hidden): el nombre del personaje se lee en la lista de Personalizar.
   Los guiños culturales (lucha libre mexicana, ushanka y cosmonauta rusos) se eligen; nadie los trae puestos por defecto.
   ========================================================= */
var PJ_INK = '#2a2f45';
function pjT(x, y, t, col, sz, rot, anc, borde) {
  return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anc || 'start') + '" transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')" font-family="Nunito,system-ui,sans-serif" font-style="italic" font-weight="900" font-size="' + (sz || 11) + '" fill="' + col + '"' + (borde ? ' stroke="' + borde + '" stroke-width="3" paint-order="stroke" stroke-linejoin="round"' : '') + '>' + t + '</text>';
}
/* sombrero o peinado dibujado para la bola: en el matraz se coloca sobre el cuello con la misma transformación de la ropa */
function pjHat(c, inner, Y, S) {
  if (!c.m) return inner;
  var y = c.st === 1 ? Y + 8 : Y, s = c.st === 1 ? S * .88 : S;
  return '<g transform="translate(100,' + y + ') scale(' + s + ') translate(-100,-54)">' + inner + '</g>';
}
var PJ = {
  nerd: function (c) {
    var d = c.dy;
    var f = '<g transform="translate(0,' + d + ')"><rect x="64" y="90" width="33" height="25" rx="7" fill="rgba(255,255,255,.28)" stroke="' + PJ_INK + '" stroke-width="4.2"/><rect x="103" y="90" width="33" height="25" rx="7" fill="rgba(255,255,255,.28)" stroke="' + PJ_INK + '" stroke-width="4.2"/>' +
      '<path d="M97 98 H103" stroke="' + PJ_INK + '" stroke-width="4"/><path d="M64 96 L54 93 M136 96 L146 93" stroke="' + PJ_INK + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<g transform="rotate(-12 100 98)"><rect x="92" y="91" width="16" height="13" fill="#f4efe0" stroke="#cfc6ad" stroke-width="1"/><path d="M92 97.500 H108" stroke="#cfc6ad" stroke-width=".8"/></g>' +
      '<path d="M70 95 l8 -3 M109 95 l8 -3" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".8"/></g>';
    if (!c.m) f += '<path d="M87 139 L100 158 L113 139 Z" fill="#e63946"/><circle cx="100" cy="161" r="10" fill="#d9a441" stroke="#a97a1f" stroke-width="2"/><path d="M100 154.500 l2.200 4.400 l4.800 .6 l-3.500 3.300 l.9 4.800 l-4.400 -2.400 l-4.400 2.400 l.9 -4.800 l-3.500 -3.300 l4.800 -.6z" fill="#fff3c4"/>' + pjT(12, 62, '10/10', '#1c6b52', 12, -8, 'start', '#ffffff');
    else f += pjT(12, 62, '10/10', '#1c6b52', 12, -8, 'start', '#ffffff');
    return { b: '', f: f };
  },
  detective: function (c) {
    var cap = '<path d="M68 70 C68 38 132 38 132 70 Z" fill="#8b6a4a"/><path d="M68 70 C68 38 132 38 132 70" fill="none" stroke="#5e4630" stroke-width="2"/><path d="M82 44 L84 70 M100 40 L100 70 M118 44 L116 70" stroke="#6f5338" stroke-width="2" opacity=".7"/><path d="M60 70 Q100 78 140 70 Q100 62 60 70 Z" fill="#6f5338" stroke="#5e4630" stroke-width="2"/><circle cx="100" cy="40" r="3.200" fill="#5e4630"/>';
    var f = pjHat(c, cap, 56, .78) + '<g transform="translate(0,' + c.dy + ')"><circle cx="118" cy="103" r="18.500" fill="rgba(210,235,255,.25)" stroke="#7a4a1c" stroke-width="5.500"/><ellipse cx="118" cy="104" rx="12" ry="14.500" fill="' + PJ_INK + '"/><circle cx="122" cy="98" r="4" fill="#fff"/><circle cx="114" cy="110" r="1.800" fill="#fff" opacity=".7"/><path d="M131 117 L148 136" stroke="#7a4a1c" stroke-width="7.500" stroke-linecap="round"/><path d="M107 92 q4 -6 12 -6" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".8"/></g>' + pjT(12, 62, 'mmm…', '#1c6b52', 12, -8, 'start', '#ffffff');
    return { b: '', f: f };
  },
  dj: function (c) {
    var ph = '<path d="M52 100 C46 34 154 34 148 100" fill="none" stroke="#ff4d8d" stroke-width="7" stroke-linecap="round"/><rect x="38" y="84" width="19" height="38" rx="9" fill="#ff4d8d"/><rect x="143" y="84" width="19" height="38" rx="9" fill="#ff4d8d"/><rect x="43" y="92" width="9" height="22" rx="4.500" fill="#2a1840"/><rect x="148" y="92" width="9" height="22" rx="4.500" fill="#2a1840"/>';
    var f = (c.m ? '<g transform="' + c.head + '">' + ph + '</g>' : ph) +
      '<g transform="translate(0,' + c.dy + ')"><path d="M63 93 H99 Q101 93 101 97 V104 Q101 115 89 115 H73 Q63 115 63 104 Z" fill="#12121c"/><path d="M137 93 H101 Q99 93 99 97 V104 Q99 115 111 115 H127 Q137 115 137 104 Z" fill="#12121c"/><path d="M63 98 L52 93 M137 98 L148 93" stroke="#12121c" stroke-width="3.400" stroke-linecap="round"/><path d="M70 97 l7 -2 M72 103 l11 -3 M108 97 l7 -2 M110 103 l11 -3" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>' +
      '<g fill="#ff4d8d" font-family="Nunito,system-ui,sans-serif" font-weight="900"><text x="164" y="64" font-size="20" transform="rotate(10 164 64)">♪</text><text x="22" y="52" font-size="17" transform="rotate(-12 22 52)">♫</text></g>';
    return { b: '', f: f };
  },
  heroe: function (c) {
    var capa = c.m ? '<path d="M66 108 C22 122 8 160 22 190 L92 172 L108 172 L178 190 C192 160 178 122 134 108 Z" fill="#e63946"/><path d="M92 172 L58 182 M108 172 L142 182" stroke="#b72a35" stroke-width="3" fill="none"/>'
      : '<path d="M62 78 C20 90 6 150 20 182 L92 152 L108 152 L180 182 C194 150 180 90 138 78 Z" fill="#e63946"/><path d="M92 152 L58 170 M108 152 L142 170" stroke="#b72a35" stroke-width="3" fill="none"/>';
    var f = '<g transform="translate(0,' + c.dy + ')"><path fill-rule="evenodd" fill="#e63946" stroke="#a82833" stroke-width="2" d="M58 96 C72 84 90 88 100 98 C110 88 128 84 142 96 C140 114 124 118 112 110 C106 106 94 106 88 110 C76 118 60 114 58 96 Z M82 92 a9.500 11.500 0 1 0 .1 0 Z M118 92 a9.500 11.500 0 1 0 .1 0 Z"/></g>';
    if (!c.m) f += '<path d="M104 138 L92 153 L99 153 L94 166 L109 148 L101 148 Z" fill="#ffd84a" stroke="#d9a400" stroke-width="2" stroke-linejoin="round"/>';
    f += pjT(18, 50, '¡zas!', '#a82833', 14, -10);
    return { b: capa, f: f };
  },
  lucha: function (c) {
    var y = function (v) { return v + c.dy; };
    var f = '<path d="M76 ' + y(112) + ' L52 ' + y(122) + ' L44 ' + y(106) + ' Z M124 ' + y(112) + ' L148 ' + y(122) + ' L156 ' + y(106) + ' Z" fill="#d62839" stroke="#8f1522" stroke-width="2" stroke-linejoin="round"/>' +
      '<path fill-rule="evenodd" fill="#d62839" stroke="#f2b705" stroke-width="3.200" stroke-linejoin="round" d="M58 ' + y(72) + ' Q100 ' + y(44) + ' 142 ' + y(72) + ' L150 ' + y(100) + ' L142 ' + y(112) + ' L132 ' + y(122) + ' L122 ' + y(116) + ' L111 ' + y(124) + ' L100 ' + y(116) + ' L89 ' + y(124) + ' L78 ' + y(116) + ' L68 ' + y(122) + ' L58 ' + y(112) + ' L50 ' + y(100) + ' Z M82 ' + y(88) + ' C70 ' + y(90) + ' 68 ' + y(112) + ' 82 ' + y(116) + ' C94 ' + y(116) + ' 98 ' + y(100) + ' 92 ' + y(92) + ' C90 ' + y(89) + ' 86 ' + y(88) + ' 82 ' + y(88) + ' Z M118 ' + y(88) + ' C130 ' + y(90) + ' 132 ' + y(112) + ' 118 ' + y(116) + ' C106 ' + y(116) + ' 102 ' + y(100) + ' 108 ' + y(92) + ' C110 ' + y(89) + ' 114 ' + y(88) + ' 118 ' + y(88) + ' Z"/>' +
      '<path d="M100 ' + y(54) + ' l4 9 l10 1 l-8 7 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -7 l10 -1 z" fill="#f2b705" stroke="#8a6200" stroke-width="1.400" stroke-linejoin="round"/>' +
      '<g fill="#1b1b1b"><path d="M60 ' + y(86) + ' l14 -4 l-6 10 Z"/><path d="M140 ' + y(86) + ' l-14 -4 l6 10 Z"/></g>';
    var by = c.m ? 160 : 146;
    f += '<rect x="66" y="' + by + '" width="68" height="13" rx="4" fill="#d62839" stroke="#8f1522" stroke-width="1.800"/><ellipse cx="100" cy="' + (by + 6.5) + '" rx="17" ry="10" fill="#f2b705" stroke="#8a6200" stroke-width="2"/><path d="M100 ' + (by + .5) + ' l2.100 4 l4.400 .5 l-3.200 3 l.9 4.400 l-4.200 -2.300 l-4.200 2.300 l.9 -4.400 l-3.200 -3 l4.400 -.5z" fill="#fff3c4"/>';
    f += pjT(12, 62, '¡LUCHA!', '#d62839', 14, -8, 'start', '#ffffff');
    return { b: '', f: f };
  },
  cosmo: function (c) {
    /* casco de cristal, cuello naranja con una estrella roja (guiño a la carrera espacial) y el grito de Gagarin: "Поехали!" ("¡Vámonos!") */
    var cx = 100, cy = c.m ? 124 : 106, r = c.m ? 52 : 64, cw = c.m ? 166 : 150, f = '';
    f += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="rgba(190,225,255,.16)" stroke="#eef6ff" stroke-width="4.500"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 4) + '" fill="none" stroke="#9cc4ee" stroke-width="1.200" opacity=".7"/>';
    f += '<path d="M' + (cx - r * .78) + ' ' + (cy - r * .42) + ' A' + (r * .78) + ' ' + (r * .78) + ' 0 0 1 ' + (cx - r * .3) + ' ' + (cy - r * .82) + '" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>';
    var o = cw - 150;
    f += '<g transform="translate(0,' + o + ')"><path d="M32 150 Q100 178 168 150 L172 174 Q100 196 28 174 Z" fill="#ff8a1f" stroke="#c4600a" stroke-width="2.400" stroke-linejoin="round"/><path d="M32 150 Q100 178 168 150" fill="none" stroke="#fff" stroke-width="2.400" opacity=".75"/><path d="M30 166 Q100 190 170 166" fill="none" stroke="#ffe0b8" stroke-width="1.400" stroke-dasharray="3 3" opacity=".9"/>' +
      '<g transform="translate(100,170)"><circle r="12.500" fill="#fff6e6" stroke="#c4600a" stroke-width="1.600"/><path d="M0 -9 l2.600 5.600 l6.100 .8 l-4.500 4.200 l1.200 6 l-5.400 -3 l-5.400 3 l1.200 -6 l-4.500 -4.200 l6.100 -.8 z" fill="#e63946" stroke="#a82833" stroke-width="1.200" stroke-linejoin="round"/></g></g>';
    f += '<path d="M158 52 L170 38" stroke="#cfd6e6" stroke-width="3.400" stroke-linecap="round"/><circle cx="171" cy="37" r="4.400" fill="#e63946"/>';
    f += '<path d="M24 40 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffe27a"/>';
    f += pjT(c.m ? 12 : 8, c.m ? 84 : 78, 'Поехали!', '#ffe27a', 13, -8, 'start', '#5a3a00');
    return { b: '', f: f };
  },
  loca: function (c) {
    /* ciencia loca, versión limpia: googles de laboratorio de latón sobre los ojos, con correa y destello; sin nada encima de la cabeza */
    var dy = c.dy, f = '<g transform="translate(0,' + dy + ')">' +
      '<path d="M50 101 H66 M134 101 H150" stroke="#3b2f5e" stroke-width="6" stroke-linecap="round" opacity=".92"/>' +
      '<g stroke="#c89b3c" stroke-width="4.500"><circle cx="80" cy="102" r="15" fill="rgba(150,240,220,.13)"/><circle cx="120" cy="102" r="15" fill="rgba(150,240,220,.13)"/></g>' +
      '<g fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".85"><path d="M69 95 A12 12 0 0 1 76 90"/><path d="M109 95 A12 12 0 0 1 116 90"/></g>' +
      '<path d="M94 102 H106" stroke="#c89b3c" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="60" cy="126" rx="7" ry="4.200" fill="#2c2735" opacity=".4"/><ellipse cx="140" cy="126" rx="7" ry="4.200" fill="#2c2735" opacity=".4"/></g>';
    return { b: '', f: f };
  },
  chef: function (c) {
    var tr = c.m ? 'translate(100,' + (44 + (c.st === 1 ? 14 : 0)) + ') scale(.8) translate(-100,-44)' : 'translate(0,22)', k = c.dy - 34;
    var hat = '<g fill="#fff" stroke="#c9ccd8" stroke-width="2.200"><circle cx="82" cy="20" r="14"/><circle cx="100" cy="12" r="15"/><circle cx="118" cy="20" r="14"/><rect x="74" y="24" width="52" height="20" rx="5"/></g><path d="M80 34 H120" stroke="#c9ccd8" stroke-width="1.600"/>';
    var f = '<g transform="' + tr + '">' + hat + '</g>' +
      '<g transform="translate(0,' + k + ')"><path d="M100 148 C92 141 82 145 80 153 C85 152 91 153 100 151 C109 153 115 152 120 153 C118 145 108 141 100 148 Z" fill="#3b2a20" stroke="#241912" stroke-width="1.400"/><g transform="translate(150,140) rotate(30)"><rect x="-3" y="0" width="6" height="30" rx="3" fill="#b98353"/><ellipse cx="0" cy="-6" rx="9" ry="12" fill="#b98353"/></g></g>' + pjT(12, 62, '¡al dente!', '#5b2fb8', 12, -8, 'start', '#ffffff');
    return { b: '', f: f };
  },
  ushanka: function (c) {
    /* ushanka (gorro de piel con orejeras y estrella roja) y bufanda a rayas: la bufanda va abajo, en la base del cuerpo */
    var hat = '<path d="M52 80 C46 92 48 110 60 120 C66 108 68 94 70 84 Z" fill="#8b8f9c" stroke="#5f6371" stroke-width="2.200" stroke-linejoin="round"/><path d="M148 80 C154 92 152 110 140 120 C134 108 132 94 130 84 Z" fill="#8b8f9c" stroke="#5f6371" stroke-width="2.200" stroke-linejoin="round"/>' +
      '<path d="M54 84 C50 40 150 40 146 84 Q100 94 54 84 Z" fill="#a1a5b2" stroke="#5f6371" stroke-width="2.400" stroke-linejoin="round"/>' +
      '<g stroke="#5f6371" stroke-width="2" stroke-linecap="round" opacity=".8"><path d="M64 70 l5 7 M76 56 l4 8 M90 50 l2 9 M110 50 l-2 9 M124 56 l-4 8 M136 70 l-5 7 M60 86 l6 3 M140 86 l-6 3 M84 74 l3 6 M116 74 l-3 6"/></g>' +
      '<path d="M100 56 l3.600 7.400 l8 1.100 l-5.800 5.600 l1.400 8 l-7.200 -3.900 l-7.200 3.900 l1.400 -8 l-5.800 -5.600 l8 -1.100 z" fill="#e63946" stroke="#a82833" stroke-width="1.600" stroke-linejoin="round"/>';
    var f = c.m ? '<g transform="translate(100,' + (c.st === 1 ? 70 : 62) + ') scale(' + (c.st === 1 ? .66 : .78) + ') translate(-100,-54)">' + hat + '</g>' : hat;
    /* bufanda: debajo de la cara, en la base */
    var sc;
    if (c.m) {
      var w = c.st === 1 ? .66 : 1;
      sc = '<g transform="translate(100,0) scale(' + w + ',1) translate(-100,0)"><path d="M46 164 Q100 188 154 164 L156 178 Q100 202 44 178 Z" fill="#fff" stroke="#a9acba" stroke-width="1.800" stroke-linejoin="round"/><g fill="#e63946"><path d="M62 172 L73 176 L72 189 L61 184 Z"/><path d="M88 176 L100 178 L100 192 L88 190 Z"/><path d="M114 177 L126 174 L128 187 L115 190 Z"/><path d="M138 172 L148 168 L151 180 L140 184 Z"/></g><path d="M46 164 Q100 188 154 164 L156 178 Q100 202 44 178 Z" fill="none" stroke="#a9acba" stroke-width="1.800" stroke-linejoin="round"/>' +
        '<g transform="rotate(8 136 182)"><rect x="128" y="176" width="15" height="24" rx="5" fill="#fff" stroke="#a9acba" stroke-width="1.800"/><g fill="#e63946"><rect x="128" y="181" width="15" height="6"/><rect x="128" y="191" width="15" height="6"/></g></g></g>';
    } else {
      sc = '<path d="M58 140 Q100 162 142 140 L146 154 Q100 176 54 154 Z" fill="#fff" stroke="#a9acba" stroke-width="1.800" stroke-linejoin="round"/><g fill="#e63946"><path d="M68 146 L78 151 L76 163 L66 158 Z"/><path d="M90 151 L101 153 L101 166 L90 164 Z"/><path d="M112 152 L123 149 L125 161 L113 165 Z"/><path d="M132 147 L140 142 L145 153 L135 158 Z"/></g><path d="M58 140 Q100 162 142 140 L146 154 Q100 176 54 154 Z" fill="none" stroke="#a9acba" stroke-width="1.800" stroke-linejoin="round"/>' +
        '<g transform="rotate(8 128 154)"><rect x="120" y="150" width="15" height="30" rx="5" fill="#fff" stroke="#a9acba" stroke-width="1.800"/><g fill="#e63946"><rect x="120" y="156" width="15" height="6"/><rect x="120" y="168" width="15" height="6"/></g></g>';
    }
    f += sc + pjT(c.m ? 8 : 6, c.m ? 78 : 66, '¡brrr!', '#2f3f9c', 13, -8, 'start', '#ffffff');
    return { b: '', f: f };
  }
};
/* Dibujo de un personaje para una mascota. etapa: 1, 2 o 3. */
function pjMk(id, creature, st) {
  if (!id || !PJ[id]) return { b: '', f: '' };
  var C = cfg(creature, st || 2), c = { m: creature === 'matraz', dy: C.fdy, st: st || 2, head: C.head };
  return PJ[id](c);
}
/* Icono para la lista de Personalizar: una bolita con el personaje puesto, del color de la mascota. */
function pjIcono(id, color) {
  var P = pjMk(id, 'atomo', 2);
  return '<svg class="dec pjic" viewBox="20 12 160 160" aria-hidden="true"><g transform="translate(0,6)">' + P.b + '<circle cx="100" cy="108" r="54" fill="' + (color || '#9db3ff') + '"/><ellipse cx="82" cy="102" rx="8" ry="10" fill="#232a40"/><ellipse cx="118" cy="102" rx="8" ry="10" fill="#232a40"/><circle cx="85" cy="98" r="3" fill="#fff"/><circle cx="121" cy="98" r="3" fill="#fff"/><path d="M89 120 Q100 132 111 120" fill="none" stroke="#2a2f45" stroke-width="4" stroke-linecap="round"/>' + P.f + '</g></svg>';
}
