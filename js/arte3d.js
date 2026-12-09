/* ARTE 3D de las mascotas (Neurina de Biología, Atomina de Física y Matracina de Química).
   La mascota, su ropa, sus disfraces, sus objetos y su cuarto son imágenes con fondo transparente (carpeta img3d/).
   Los ojos siguen siendo dibujo vectorial, por eso se mueven con el dedo y cambian de expresión.
   Todo el arte 3D se apaga con "Mascotas con dibujo clásico" en Ajustes: entonces vuelve exactamente el dibujo anterior.
   Matracina (el matraz) pone encima una capa aparte con las burbujitas, que se esconde cuando lleva algo en la cabeza. */
(function () {
  var DD = {"neurona":{"k":0.3217,"cy":122,"p0":[370.4671145510975,423.0513225683644],"u":38,"ey":0.2,"rs":38,"tw":{"b_pizarra":70,"b_cerebro":50,"microscopio":56,"planta":42,"b_manzana":38,"b_corazon":36,"b_libro":42,"trofeo":50},"fil":{"azul":"hue-rotate(66deg) saturate(1.3) brightness(0.8)","menta":"hue-rotate(350deg)","coral":"hue-rotate(196deg) saturate(1.4) brightness(0.8)","uva":"hue-rotate(98deg) saturate(1.5) brightness(0.8)","sol":"hue-rotate(230deg) brightness(0.9)","dorado":"hue-rotate(254deg) saturate(1.1)","noche":"hue-rotate(70deg) saturate(1.8) brightness(0.5)","galaxia":"hue-rotate(142deg) saturate(1.5) brightness(0.8)"},"body":{"1":{"f":"n1.webp","x":231,"y":205,"w":369,"h":357,"p":[370.4671145510975,423.0513225683644]},"2":{"f":"n2.webp","x":82,"y":94,"w":584,"h":475,"p":[370.4671145510975,423.0513225683644]},"3":{"f":"n3.webp","x":51,"y":19,"w":675,"h":574,"p":[370.4671145510975,423.0513225683644]}},"body2":{"1":{"f":"n1b.webp","x":231,"y":205,"w":369,"h":357,"p":[370.4671145510975,423.0513225683644]},"2":{"f":"n2b.webp","x":82,"y":94,"w":584,"h":475,"p":[370.4671145510975,423.0513225683644]},"3":{"f":"n3b.webp","x":51,"y":19,"w":675,"h":574,"p":[370.4671145510975,423.0513225683644]}},"orig":{"1":{"f":"no1.webp","x":249,"y":308,"w":237,"h":231,"p":[370.4671145510975,423.0513225683644]},"2":{"f":"no2.webp","x":249,"y":276,"w":264,"h":263,"p":[370.4671145510975,423.0513225683644]},"3":{"f":"no3.webp","x":192,"y":239,"w":364,"h":300,"p":[370.4671145510975,423.0513225683644]}},"ropa":{"gafas":{"f":"r_gafas.webp","x":232,"y":362,"w":265,"h":136,"p":[370.4671145510975,423.0513225683644]},"monito":{"f":"r_monito.webp","x":204,"y":268,"w":164,"h":142,"p":[370.4671145510975,423.0513225683644]},"mono":{"f":"r_mono.webp","x":310,"y":491,"w":102,"h":63,"p":[370.4671145510975,423.0513225683644]},"gorro":{"f":"r_gorro.webp","x":216,"y":238,"w":306,"h":131,"p":[370.4671145510975,423.0513225683644]},"bata":{"f":"r_bata.webp","x":237,"y":292,"w":266,"h":272,"p":[370.4671145510975,423.0513225683644]},"audifonos":{"f":"r_audifonos.webp","x":203,"y":262,"w":330,"h":205,"p":[370.4671145510975,423.0513225683644]},"corona":{"f":"r_corona.webp","x":282,"y":226,"w":176,"h":131,"p":[370.4671145510975,423.0513225683644]},"aureola":{"f":"r_aureola.webp","x":281,"y":185,"w":174,"h":105,"p":[370.4671145510975,423.0513225683644]},"lucha":{"f":"r_lucha.webp","x":236,"y":288,"w":268,"h":269,"p":[370.4671145510975,423.0513225683644]},"ushanka":{"f":"r_ushanka.webp","x":218,"y":267,"w":305,"h":211,"p":[370.4671145510975,423.0513225683644]},"calavera":{"f":"r_calavera.webp","x":247,"y":278,"w":242,"h":206,"p":[370.4671145510975,423.0513225683644]},"matri":{"f":"r_matri.webp","x":236,"y":290,"w":269,"h":308,"p":[370.4671145510975,423.0513225683644]},"cosmo":{"f":"r_cosmo.webp","x":203,"y":223,"w":328,"h":392,"p":[370.4671145510975,423.0513225683644]},"heroeB":{"f":"r_heroeB.webp","x":173,"y":343,"w":408,"h":262,"p":[370.4671145510975,423.0513225683644]},"heroeF":{"f":"r_heroeF.webp","x":237,"y":343,"w":254,"h":194,"p":[370.4671145510975,423.0513225683644]}},"obj":{"b_pizarra":{"f":"o_b_pizarra.webp","x":39,"y":145,"w":322,"h":226,"p":[200,247.1840934684283]},"b_cerebro":{"f":"o_b_cerebro.webp","x":66,"y":171,"w":269,"h":170,"p":[200,247.1840934684283]},"microscopio":{"f":"o_microscopio.webp","x":53,"y":9,"w":291,"h":269,"p":[200,247.1840934684283]},"planta":{"f":"o_planta.webp","x":130,"y":67,"w":140,"h":205,"p":[200,247.1840934684283]},"b_manzana":{"f":"o_b_manzana.webp","x":107,"y":61,"w":186,"h":215,"p":[200,247.1840934684283]},"b_corazon":{"f":"o_b_corazon.webp","x":123,"y":182,"w":149,"h":144,"p":[200,247.1840934684283]},"b_libro":{"f":"o_b_libro.webp","x":124,"y":78,"w":152,"h":194,"p":[200,247.1840934684283]},"trofeo":{"f":"o_trofeo.webp","x":97,"y":75,"w":206,"h":218,"p":[200,247.1840934684283]}},"room":{"f":"room_bio.webp","w":1100,"h":1100,"p":[520.4268377131234,573.0827598752873]},"nax":{"1":[[68.0,61.2],[100.0,118.3],[130.3,137.2],[143.5,145.7],[156.7,148.8]],"2":[[34.3,80.3],[100.0,118.3],[130.3,137.2],[145.3,146.4],[158.6,149.6],[170.1,144.5]],"3":[[28.6,76.9],[100.0,118.3],[130.3,137.2],[147.2,147.9],[164.2,151.9],[175.8,146.0]]},"adj":{"gafas":[0.91204,-0.01384,10.792,2.233],"heroeF":[0.94861,0.05146,14.785,-8.658],"lucha":[1,0,0,0]}},"atomo":{"k":0.3279,"cy":122,"p0":[400,400.0000000000001],"u":40.8,"ey":0.2,"rs":40.8,"tw":{"pizarra":70,"reloj":52,"f_iman":34,"f_foco":38,"planeta":46,"cohete":36,"telescopio":42,"trofeo":50},"fil":{"azul":"hue-rotate(8deg) saturate(1.2) brightness(0.9)","menta":"hue-rotate(292deg) saturate(0.7) brightness(1.4)","coral":"hue-rotate(140deg) saturate(1.2) brightness(0.9)","uva":"hue-rotate(46deg) saturate(1.2) brightness(0.9)","sol":"hue-rotate(172deg) saturate(0.8) brightness(1.2)","dorado":"hue-rotate(196deg) saturate(0.8) brightness(1.4)","noche":"hue-rotate(14deg) saturate(0.9) brightness(0.5)","galaxia":"hue-rotate(82deg) saturate(1.4) brightness(0.9)"},"body":{"1":{"f":"a1.webp","x":192,"y":267,"w":419,"h":266,"p":[400,400.0000000000001]},"2":{"f":"a2.webp","x":131,"y":267,"w":543,"h":266,"p":[400,400.0000000000001]},"3":{"f":"a3.webp","x":102,"y":28,"w":601,"h":543,"p":[400,400.0000000000001]}},"body2":{"1":{"f":"a1b.webp","x":192,"y":267,"w":419,"h":266,"p":[400,400.0000000000001]},"2":{"f":"a2b.webp","x":131,"y":267,"w":543,"h":266,"p":[400,400.0000000000001]},"3":{"f":"a3b.webp","x":102,"y":28,"w":601,"h":543,"p":[400,400.0000000000001]}},"front":{"1":{"f":"a1f.webp","x":189,"y":380,"w":429,"h":112,"p":[400,400.0000000000001]},"2":{"f":"a2f.webp","x":126,"y":377,"w":555,"h":152,"p":[400,400.0000000000001]},"3":{"f":"a3f.webp","x":73,"y":372,"w":640,"h":166,"p":[400,400.0000000000001]}},"orb":{"2":[84.0,29.3,0],"3":[94.0,32.8,0]},"orig":{"1":{"f":"ao1.webp","x":221,"y":282,"w":360,"h":236,"p":[400,400.0000000000001]},"2":{"f":"ao2.webp","x":171,"y":282,"w":458,"h":236,"p":[400,400.0000000000001]},"3":{"f":"ao3.webp","x":121,"y":273,"w":558,"h":283,"p":[400,400.0000000000001]}},"ropa":{"gafas":{"f":"ar_gafas.webp","x":257,"y":339,"w":278,"h":144,"p":[400,400.0000000000001]},"monito":{"f":"ar_monito.webp","x":228,"y":239,"w":174,"h":151,"p":[400,400.0000000000001]},"mono":{"f":"ar_mono.webp","x":339,"y":470,"w":107,"h":69,"p":[400,400.0000000000001]},"gorro":{"f":"ar_gorro.webp","x":239,"y":205,"w":321,"h":144,"p":[400,400.0000000000001]},"bata":{"f":"ar_bata.webp","x":258,"y":333,"w":284,"h":213,"p":[400,400.0000000000001]},"audifonos":{"f":"ar_audifonos.webp","x":225,"y":232,"w":346,"h":215,"p":[400,400.0000000000001]},"corona":{"f":"ar_corona.webp","x":308,"y":195,"w":186,"h":140,"p":[400,400.0000000000001]},"aureola":{"f":"ar_aureola.webp","x":307,"y":155,"w":183,"h":107,"p":[400,400.0000000000001]},"lucha":{"f":"ar_lucha.webp","x":259,"y":260,"w":281,"h":201,"p":[400,400.0000000000001]},"ushanka":{"f":"ar_ushanka.webp","x":243,"y":239,"w":315,"h":217,"p":[400,400.0000000000001]},"heroeB":{"f":"ar_heroeB.webp","x":193,"y":313,"w":423,"h":272,"p":[400,400.0000000000001]},"heroeF":{"f":"ar_heroeF.webp","x":262,"y":322,"w":262,"h":200,"p":[400,400.0000000000001]},"cosmo":{"f":"ar_cosmo.webp","x":226,"y":191,"w":342,"h":411,"p":[400,400.0000000000001]},"calavera":{"f":"ar_calavera.webp","x":270,"y":248,"w":256,"h":221,"p":[400,400.0000000000001]},"matri":{"f":"ar_matri.webp","x":257,"y":257,"w":286,"h":326,"p":[400,400.0000000000001]}},"obj":{"pizarra":{"f":"ao_pizarra.webp","x":37,"y":143,"w":326,"h":230,"p":[200,258.9082129394895]},"reloj":{"f":"ao_reloj.webp","x":66,"y":126,"w":268,"h":263,"p":[200,258.9082129394895]},"f_iman":{"f":"ao_f_iman.webp","x":111,"y":73,"w":178,"h":173,"p":[200,258.9082129394895]},"f_foco":{"f":"ao_f_foco.webp","x":104,"y":13,"w":185,"h":248,"p":[200,258.9082129394895]},"planeta":{"f":"ao_planeta.webp","x":51,"y":171,"w":316,"h":176,"p":[200,258.9082129394895]},"cohete":{"f":"ao_cohete.webp","x":97,"y":71,"w":182,"h":260,"p":[200,258.9082129394895]},"telescopio":{"f":"ao_telescopio.webp","x":132,"y":38,"w":204,"h":283,"p":[200,258.9082129394895]},"trofeo":{"f":"o_trofeo.webp","x":97,"y":75,"w":206,"h":218,"p":[200,247.1840934684283]}},"room":{"f":"room_fis.webp","w":1100,"h":1100,"p":[550,550]},"adj":{"gafas":[0.927,-0.01442,8.354,-1.391],"heroeF":[0.94862,0.05123,14.095,-10.416],"lucha":[1,0,0,0]}},"matraz":{"k":0.2624,"cy":122,"p0":[400,471.0121323303323],"u":36,"ey":-0.642,"rs":30,"tw":{"q_pizarra":70,"q_tabla":70,"q_tubos":44,"q_cristales":44,"q_molecula":40,"q_vaso":34,"q_balanza":54,"trofeo":50},"fil":{"azul":"hue-rotate(310deg) saturate(1.26)","menta":"hue-rotate(234deg) saturate(0.84) brightness(1.4)","coral":"hue-rotate(80deg) saturate(1.26)","uva":"hue-rotate(346deg) saturate(1.26)","sol":"hue-rotate(114deg) saturate(0.84) brightness(1.3)","dorado":"hue-rotate(134deg) saturate(0.84) brightness(1.4)","noche":"hue-rotate(314deg) saturate(0.9) brightness(0.5)","galaxia":"hue-rotate(24deg) saturate(1.54)"},"body":{"1":{"f":"m1.webp","x":231,"y":229,"w":338,"h":435,"p":[400,471.0121323303323]},"2":{"f":"m2.webp","x":231,"y":229,"w":338,"h":435,"p":[400,471.0121323303323]},"3":{"f":"m3.webp","x":148,"y":62,"w":531,"h":602,"p":[400,471.0121323303323]}},"body2":{"1":{"f":"m1b.webp","x":231,"y":229,"w":338,"h":435,"p":[400,471.0121323303323]},"2":{"f":"m2b.webp","x":231,"y":229,"w":338,"h":435,"p":[400,471.0121323303323]},"3":{"f":"m3b.webp","x":148,"y":62,"w":531,"h":602,"p":[400,471.0121323303323]}},"top":{"1":{"f":"mt1.webp","x":378,"y":161,"w":57,"h":77,"p":[400,471.0121323303323]},"2":{"f":"mt2.webp","x":363,"y":37,"w":78,"h":201,"p":[400,471.0121323303323]},"3":{"f":"mt3.webp","x":354,"y":0,"w":93,"h":244,"p":[400,471.0121323303323]}},"liq":{"1":{"L":[[279.95595130225206,606.5411449558183],[264.169618110646,594.9861937418854],[252.49864146406043,577.8429307520769],[247.3638020310191,560.7549773305077],[265.8097890376835,526.8457665116689],[287.5908681806025,486.80566433376924],[290.72567437231083,481.04295811520615]],"R":[[521.191210170472,611.4298861372059],[537.3009435520484,600.3996874767091],[549.2371023437736,583.5253068174408],[554.4956569885478,566.4294085034131],[535.6252849605502,531.4644764638276],[513.4144015256096,490.30990734936506],[510.22407142423623,484.3985413724325]]},"2":{"L":[[279.95595130225206,606.5411449558183],[264.169618110646,594.9861937418854],[252.49864146406043,577.8429307520769],[247.3638020310191,560.7549773305077],[265.8097890376835,526.8457665116689],[287.5908681806025,486.80566433376924],[302.05957122003014,460.207884477269]],"R":[[521.191210170472,611.4298861372059],[537.3009435520484,600.3996874767091],[549.2371023437736,583.5253068174408],[554.4956569885478,566.4294085034131],[535.6252849605502,531.4644764638276],[513.4144015256096,490.30990734936506],[498.702689930256,463.05056156888315]]},"3":{"L":[[279.95595130225206,606.5411449558183],[264.169618110646,594.9861937418854],[252.49864146406043,577.8429307520769],[247.3638020310191,560.7549773305077],[265.8097890376835,526.8457665116689],[287.5908681806025,486.80566433376924],[303.3236102018189,457.8842048443374],[309.6580361005129,446.23964588755587],[316.01627841016926,434.55130528330955]],"R":[[521.191210170472,611.4298861372059],[537.3009435520484,600.3996874767091],[549.2371023437736,583.5253068174408],[554.4956569885478,566.4294085034131],[535.6252849605502,531.4644764638276],[513.4144015256096,490.30990734936506],[497.4190275289162,460.67206216473676],[490.9901454762268,448.75997989474837],[484.5435934179657,436.815156852981]]}},"mouth":[400,248.73255449567137],"s1":1.12,"piv":159.67,"orig":{"1":{"f":"mo1.webp","x":263,"y":299,"w":274,"h":356,"p":[400,471.0121323303323]},"2":{"f":"mo2.webp","x":263,"y":299,"w":274,"h":357,"p":[400,471.0121323303323]},"3":{"f":"mo3.webp","x":264,"y":247,"w":272,"h":402,"p":[400,471.0121323303323]}},"ropa":{"gafas":{"f":"mr_gafas.webp","x":251,"y":494,"w":294,"h":138,"p":[400,471.0121323303323]},"monito":{"f":"mr_monito.webp","x":265,"y":175,"w":155,"h":134,"p":[400,471.0121323303323]},"mono":{"f":"mr_mono.webp","x":340,"y":302,"w":113,"h":65,"p":[400,471.0121323303323]},"gorro":{"f":"mr_gorro.webp","x":255,"y":168,"w":288,"h":105,"p":[400,471.0121323303323]},"bata":{"f":"mr_bata.webp","x":225,"y":245,"w":350,"h":422,"p":[400,471.0121323303323]},"audifonos":{"f":"mr_audifonos.webp","x":285,"y":180,"w":227,"h":157,"p":[400,471.0121323303323]},"corona":{"f":"mr_corona.webp","x":312,"y":155,"w":177,"h":131,"p":[400,471.0121323303323]},"aureola":{"f":"mr_aureola.webp","x":311,"y":102,"w":176,"h":109,"p":[400,471.0121323303323]},"lucha":{"f":"mr_lucha.webp","x":228,"y":248,"w":344,"h":379,"p":[400,471.0121323303323]},"ushanka":{"f":"mr_ushanka.webp","x":299,"y":180,"w":202,"h":142,"p":[400,471.0121323303323]},"heroeB":{"f":"mr_heroeB.webp","x":197,"y":300,"w":417,"h":340,"p":[400,471.0121323303323]},"heroeF":{"f":"mr_heroeF.webp","x":253,"y":303,"w":268,"h":328,"p":[400,471.0121323303323]},"cosmo":{"f":"mr_cosmo.webp","x":295,"y":159,"w":210,"h":252,"p":[400,471.0121323303323]},"calavera":{"f":"mr_calavera.webp","x":262,"y":180,"w":263,"h":443,"p":[400,471.0121323303323]},"matri":{"f":"mr_matri.webp","x":226,"y":235,"w":348,"h":459,"p":[400,471.0121323303323]}},"obj":{"q_pizarra":{"f":"mo_q_pizarra.webp","x":37,"y":143,"w":326,"h":230,"p":[200,241.3112942540649]},"q_tabla":{"f":"mo_q_tabla.webp","x":17,"y":143,"w":366,"h":230,"p":[200,241.3112942540649]},"q_tubos":{"f":"mo_q_tubos.webp","x":90,"y":93,"w":220,"h":194,"p":[200,241.3112942540649]},"q_cristales":{"f":"mo_q_cristales.webp","x":121,"y":83,"w":165,"h":194,"p":[200,241.3112942540649]},"q_molecula":{"f":"mo_q_molecula.webp","x":78,"y":104,"w":247,"h":226,"p":[200,241.3112942540649]},"q_vaso":{"f":"mo_q_vaso.webp","x":75,"y":116,"w":250,"h":176,"p":[200,241.3112942540649]},"q_balanza":{"f":"mo_q_balanza.webp","x":65,"y":89,"w":270,"h":198,"p":[200,241.3112942540649]},"trofeo":{"f":"o_trofeo.webp","x":97,"y":75,"w":206,"h":218,"p":[200,247.1840934684283]}},"room":{"f":"room_qui.webp","w":1100,"h":1100,"p":[550,621.1089784090201]},"adj":{"gafas":[1.08627,-0.01988,-8.405,-11.764],"heroeF":[1.04889,-0.01715,-5.054,-7.392],"lucha":[1,0,0,0]}}};
  var BASE = 'img3d/';
  var CR = { fisica: 'atomo', biologia: 'neurona', quimica: 'matraz' };
  function sin3d() { return typeof ST !== 'undefined' && ST && ST.cfg && ST.cfg.sin3d; }
  function okC(creature) { return !!DD[creature] && !roto[creature] && !sin3d(); }
  function creatureAct() { return (typeof ST !== 'undefined' && ST && ST.activa && CR[ST.activa]) || ''; }
  function on() { return okC(creatureAct()); }
  function M() { return DD[creatureAct()] || DD.neurona; }
  window.arte3dOn = on;
  /* zona de los ojos (elipse: centro x, centro y, radio x, radio y): los destellos de la animación pasan por detrás de ella para no tapar la mirada */
  /* camino del impulso nervioso de Neurina: de la punta de una dendrita al cuerpo y por la curva del axón (coordenadas del dibujo) */
  window.arte3dAxon = function (vis) { if (!on() || creatureAct() !== 'neurona') return null; var a = DD.neurona.nax && DD.neurona.nax[String(Math.max(1, Math.min(3, vis || 1)))]; return a || null; };
  window.arte3dCara = function () { if (!on()) return null; var m = M(), U = m.u; return [100, m.cy - m.ey * U, U * .72, U * .42]; };
  function fx(m, px) { return 100 + (px - m.p0[0]) * m.k; }
  function fy(m, py) { return m.cy + (py - m.p0[1]) * m.k; }
  function img(m, it, extra) { return '<image href="' + BASE + it.f + '" x="' + fx(m, it.x).toFixed(2) + '" y="' + fy(m, it.y).toFixed(2) + '" width="' + (it.w * m.k).toFixed(2) + '" height="' + (it.h * m.k).toFixed(2) + '"' + (extra || '') + '/>'; }
  /* El color de la mascota es un giro de tono sobre la imagen. Se hace con filtros propios de SVG (feColorMatrix) y no con el filtro de CSS,
     porque Safari no aplica los filtros de CSS a los elementos dentro de un SVG. Hay un filtro por mascota y color; la clase a3c marca lo que se tiñe. */
  (function () {
    var NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg'), df = document.createElementNS(NS, 'defs');
    sv.setAttribute('width', '0'); sv.setAttribute('height', '0'); sv.setAttribute('aria-hidden', 'true'); sv.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; sv.appendChild(df);
    function fe(tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); par.appendChild(e); return e; }
    Object.keys(DD).forEach(function (cr) {
      var fil = DD[cr].fil || {};
      Object.keys(fil).forEach(function (cid) {
        var f = fil[cid]; if (!f || f === 'none') return;
        var el = fe('filter', { id: 'a3f-' + cr + '-' + cid, 'color-interpolation-filters': 'sRGB', x: '-10%', y: '-10%', width: '120%', height: '120%' }, df);
        var h = /hue-rotate\(([-\d.]+)deg\)/.exec(f), sa = /saturate\(([\d.]+)\)/.exec(f), br = /brightness\(([\d.]+)\)/.exec(f);
        if (h) fe('feColorMatrix', { type: 'hueRotate', values: h[1] }, el);
        if (sa) fe('feColorMatrix', { type: 'saturate', values: sa[1] }, el);
        if (br) { var ct = fe('feComponentTransfer', {}, el); ['feFuncR', 'feFuncG', 'feFuncB'].forEach(function (t) { fe(t, { type: 'linear', slope: br[1] }, ct); }); }
      });
    });
    (document.body || document.documentElement).appendChild(sv);
  })();
  /* Si falta alguna imagen de una mascota (por ejemplo, una subida a medias), esa mascota se dibuja con el dibujo clásico en lugar de quedar invisible. */
  var roto = {};
  (function () {
    Object.keys(DD).forEach(function (cr) {
      var m = DD[cr];
      [m.body['2'].f, m.orig['1'].f, m.room.f].forEach(function (f) {
        var i = new Image();
        i.onerror = function () {
          if (roto[cr]) return; roto[cr] = 1;
          try { console.warn('Arte 3D: falta ' + f + '; se usa el dibujo clásico'); petKey = ''; if (typeof todo === 'function') todo(); } catch (e) { }
        };
        i.src = BASE + f;
      });
    });
  })();
  /* lentes y máscaras: se acomodan (mover, girar y escalar un poco) para que sus aros y hoyitos queden centrados en los ojos, que son dibujo vectorial */
  function imgA(m, it, key) { var a = m.adj && m.adj[key]; return img(m, it, a ? ' transform="matrix(' + a[0] + ' ' + a[1] + ' ' + (-a[1]) + ' ' + a[0] + ' ' + a[2] + ' ' + a[3] + ')"' : ''); }
  /* Matracina en etapa Brote es el mismo matraz, más chico, apoyado en su base: se escala todo el grupo y por eso los puntos del líquido se calculan ya escalados */
  function tx(m, px, py, st) { var x = fx(m, px), y = fy(m, py); if (st === 1 && m.s1) { x = 100 + (x - 100) * m.s1; y = m.piv + (y - m.piv) * m.s1; } return [f1(x), f1(y)]; }
  function liqPath(m, st) {
    var L = m.liq && m.liq[st]; if (!L) return '';
    var pts = L.L.map(function (p) { return tx(m, p[0], p[1], st); }).concat(L.R.slice().reverse().map(function (p) { return tx(m, p[0], p[1], st); }));
    return 'M' + pts.map(function (q) { return q[0] + ' ' + q[1]; }).join(' L') + ' Z';
  }
  function sc1(m, st) { return (st === 1 && m.s1) ? ' transform="translate(100 ' + f1(m.piv) + ') scale(' + m.s1 + ') translate(-100 ' + f1(-m.piv) + ')"' : ''; }
  /* La piel de aurora se mueve: una segunda imagen con el degradado en otra fase se funde despacio sobre la primera. */
  (function () { var st = document.createElement('style'); st.textContent = '@keyframes a3sk{0%,100%{opacity:0}50%{opacity:1}} .a3skin{animation:a3sk 9s ease-in-out infinite} html.sinmov .a3skin,.phone.noanim .a3skin{animation:none;opacity:0}'; document.head.appendChild(st); })();

  /* ---------- ojos: la carita es solo ojos, la expresión sale de su forma ---------- */
  var EX = {
    neutra: {}, contenta: { arc: 1 }, sorprendida: { s: 1.3, hl: 1.5 }, triste: { tilt: .42, cover: .42, hl: 1.35, s: 1.08 },
    pensando: { lx: .07, ly: .07, cover2: .38, cover: 0 }, dormida: { sleep: 1 }, guino: { wink: 1 }, brillante: { s: 1.18, hl: 1.6, spark: 1 },
    motivada: { s: 1.1, hl: 1.5, spark: 1, ly: .03, tilt: -.07, cover: .04 }, sueno: { cover: .5 }
  };
  var ID2EX = { redondos: 'motivada', felices: 'contenta', dormilones: 'dormida', estrellas: 'brillante' };
  var FX = 100, OJO = '#0b0924';
  function f1(n) { return (Math.round(n * 100) / 100); }
  /* versión niña: pestañas en la esquina de arriba y afuera de cada ojo (sobre el ojo y sobre los disfraces, igual que los ojos) */
  function esNina() {
    try { var g = (typeof ST !== 'undefined' && ST && ST.genero) ? cur().gender : ((typeof generoElegido !== 'undefined') ? generoElegido : null); return g === 'f'; } catch (e) { return false; }
  }
  function lash3d(x, d, U, FY) {
    var ey = .288 * U, rx = .216 * U, o = '';
    [[22, .15], [48, .17], [74, .14]].forEach(function (a) {
      var th = a[0] * Math.PI / 180, px = x + d * rx * Math.cos(th), py = FY - ey * Math.sin(th);
      var nx = d * Math.cos(th) / rx, ny = -Math.sin(th) / ey, nl = Math.sqrt(nx * nx + ny * ny); nx /= nl; ny /= nl;
      var L = a[1] * U, ex = px + nx * L + d * .02 * U, ey2 = py + ny * L - .03 * U, cx = px + nx * L * .55 - ny * d * .03 * U, cy = py + ny * L * .55 + nx * d * .03 * U;
      o += '<path d="M' + f1(px - nx * .03 * U) + ' ' + f1(py - ny * .03 * U) + ' Q' + f1(cx) + ' ' + f1(cy) + ' ' + f1(ex) + ' ' + f1(ey2) + '" fill="none" stroke="#0b0924" stroke-width="' + f1(.052 * U) + '" stroke-linecap="round"/>';
    });
    return o;
  }
  function eyes3d(name, m, quieto) {
    m = m || M();
    var U = m.u, FY = m.cy - m.ey * U;
    var E = EX[name] || EX.neutra, o = '', s_ = E.s || 1, hl = E.hl || 1;
    var pestanas = esNina();
    [-1, 1].forEach(function (d) {
      var x = FX + d * .36 * U;
      if (pestanas) o += lash3d(x, d, U, FY);
      if (E.arc || (E.wink && d < 0)) { o += '<path d="M' + f1(x - .22 * U) + ' ' + f1(FY + .07 * U) + ' Q' + f1(x) + ' ' + f1(FY - .27 * U) + ' ' + f1(x + .22 * U) + ' ' + f1(FY + .07 * U) + '" fill="none" stroke="' + OJO + '" stroke-width="' + f1(.1 * U) + '" stroke-linecap="round"/>'; return; }
      if (E.sleep) { o += '<path d="M' + f1(x - .22 * U) + ' ' + f1(FY - .02 * U) + ' Q' + f1(x) + ' ' + f1(FY + .2 * U) + ' ' + f1(x + .22 * U) + ' ' + f1(FY - .02 * U) + '" fill="none" stroke="' + OJO + '" stroke-width="' + f1(.1 * U) + '" stroke-linecap="round"/>'; return; }
      var ox = (E.lx || 0) * U, oy = (E.ly || 0) * U, cov = (d > 0 && E.cover2 != null) ? E.cover2 : (E.cover || 0), slope = -d * (E.tilt || 0);
      var ey = .288 * s_ * U, rx = .216 * s_ * U, top = function (xl) { return ey - cov * .576 * s_ * U + slope * xl; };
      var pts = [], i, t, px, py;
      for (i = 0; i < 48; i++) { t = i / 48 * Math.PI * 2; px = rx * Math.cos(t); py = ey * Math.sin(t); var lim = top(px); if (py > lim) py = lim; pts.push(f1(x + ox + px) + ' ' + f1(FY - oy - py)); }
      o += '<path d="M' + pts.join(' L') + ' Z" fill="url(#a3ojo)"/>';
      var hy = Math.min(.12 * s_ * U, top(-.07 * U) - .075 * U * hl), hy2 = Math.min(-.08 * s_ * U, top(.07 * U) - .06 * U);
      o += '<circle cx="' + f1(x - .07 * U * s_ + ox * 1.12) + '" cy="' + f1(FY - hy - oy * 1.12) + '" r="' + f1(.08 * U * hl) + '" fill="#fff"/>';
      o += '<circle cx="' + f1(x + .07 * U * s_ + ox * 1.12) + '" cy="' + f1(FY - hy2 - oy * 1.12) + '" r="' + f1(.036 * U * hl) + '" fill="#fff"/>';
      if (E.spark) o += '<circle cx="' + f1(x + .13 * U) + '" cy="' + f1(FY - .2 * U) + '" r="' + f1(.03 * U) + '" fill="#fff3b0"/><circle cx="' + f1(x - .14 * U) + '" cy="' + f1(FY + .15 * U) + '" r="' + f1(.025 * U) + '" fill="#fff3b0"/>';
    });
    return '<defs><linearGradient id="a3ojo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0924"/><stop offset=".62" stop-color="#16154a"/><stop offset="1" stop-color="#3a4cb0"/></linearGradient></defs><g' + (quieto ? '' : ' class="blink"') + '>' + o + '</g>';
  }
  window.eyes3d = eyes3d;

  /* ---------- ganchos: solo actúan cuando el arte 3D está encendido ---------- */
  var _ojos = window.ojosMarkup;
  /* cr: la mascota para la que se dibujan los ojos (las vistas previas de la bienvenida muestran las tres a la vez) */
  window.ojosMarkup = function (id, cr) { var c = cr || creatureAct(); return okC(c) ? eyes3d(ID2EX[id] || 'neutra', DD[c]) : _ojos(id); };
  window.arte3dTiene = function (c) { return okC(c); };
  var _boca = window.setMouth;
  window.setMouth = function (k) {
    if (!on()) return _boca(k);
    var g = document.getElementById('gEyes'); if (!g || !cur() || cur().vis === 0) return;
    var ex = k === 'open' ? 'brillante' : k === 'wow' ? 'sorprendida' : k === 'dorm' ? 'dormida' : null;
    g.innerHTML = eyes3d(ex || ID2EX[cur().ojos] || 'neutra');
  };

  var _build = window.buildPet;
  window.buildPet = function (type, st) {
    if (!okC(type)) return _build(type, st);
    var m = DD[type], R = m.ropa, h = '<defs><radialGradient id="gBody"><stop id="gb1" offset="0" stop-color="#9db3ff"/><stop id="gb2" offset="1" stop-color="#6c8cff"/></radialGradient><linearGradient id="gGalaxy"><stop offset="0" stop-color="#3b2a8f"/><stop offset="1" stop-color="#ff7ac3"/></linearGradient></defs>';
    var k3 = String(st); if (!m.body[k3]) k3 = '2';
    h += '<g id="gScale"><g id="gReact"><g class="bob">';
    if (m.liq) {
      /* contornos invisibles: el líquido (para las burbujas de la animación) y la boca (de donde sale el vapor) */
      var mo = tx(m, m.mouth[0], m.mouth[1], st);
      h += '<path id="body" d="' + liqPath(m, k3) + '" fill="none" opacity="0" pointer-events="none"/><path d="M' + f1(mo[0] - 3) + ' ' + mo[1] + ' H' + f1(mo[0] + 3) + '" fill="none" stroke="#b6c4e6" stroke-width="1" stroke-opacity="0" pointer-events="none"/>';
      h += '<g' + sc1(m, st) + '><g id="gPjB"></g>';
    } else h += '<circle id="body" cx="100" cy="' + m.cy + '" r="1" fill="none"/><g id="gPjB"></g>';
    h += '<g class="a3c">' + img(m, m.body[k3]) + img(m, m.body2[k3], ' class="a3skin"') + '</g>';
    h += '<g id="gBata" visibility="hidden">' + img(m, R.bata) + '</g>';
    h += '<g id="gPj"></g>';
    /* los anillos de Atomina pasan por delante de su ropa; el trazo de la órbita (invisible) lo usa la animación de electrones */
    if (m.front) {
      var fr = m.front[k3]; h += '<g class="a3c" aria-hidden="true">' + img(m, fr) + '</g>';
      if (st >= 2) { var rx = (st >= 3 ? m.orb[3] : m.orb[2]); h += '<path d="M' + f1(100 - rx[0]) + ' ' + f1(m.cy + rx[2]) + ' A' + f1(rx[0]) + ' ' + f1(rx[1]) + ' 0 0 1 ' + f1(100 + rx[0]) + ' ' + f1(m.cy + rx[2]) + '" fill="none" stroke="none" stroke-width="5" pointer-events="none"/>'; }
    }
    h += '<g id="gEyes"></g><g id="gLash" style="display:none"></g><g id="gBrow" style="display:none"></g><g id="gMouth" style="display:none"></g>';
    h += '<g id="gMono" visibility="hidden">' + img(m, R.mono) + '</g><g id="gGafas" visibility="hidden">' + imgA(m, R.gafas, 'gafas') + '</g>';
    h += '<g id="gMonito" visibility="hidden">' + img(m, R.monito) + '</g><g id="gAud" visibility="hidden">' + img(m, R.audifonos) + '</g>';
    h += '<g id="gGorro" visibility="hidden">' + img(m, R.gorro) + '</g><g id="gCorona" visibility="hidden">' + img(m, R.corona) + '</g><g id="gAureola" visibility="hidden">' + img(m, R.aureola) + '</g>';
    if (m.top) h += '<g id="gTop">' + img(m, m.top[k3]) + '</g></g>';
    h += '</g></g></g>';
    /* sin las dos chispas amarillas de la etapa 3: en 3D la sabiduría se ve con el halo */
    return h;
  };
  var _orig = window.origenMk;
  window.origenMk = function (type, p) {
    if (!okC(type)) return _orig(type, p);
    var m = DD[type], lv = origenNivel(p);
    return '<g id="gReact"><g class="eggidle"><g id="egg">' + img(m, m.orig[String(lv)], ' class="a3c"') + '</g></g></g>';
  };
  var _pj = window.pjMk;
  var PJ3 = { lucha: 1, ushanka: 1, heroe: 1, cosmo: 1, calavera: 1, matri: 1 };
  window.pjMk = function (id, creature, st) {
    if (!okC(creature)) return _pj(id, creature, st);
    var m = DD[creature];
    if (!id || !PJ3[id] || !(m.ropa[id] || id === 'heroe')) return { b: '', f: '' };
    if (id === 'heroe') return { b: img(m, m.ropa.heroeB), f: imgA(m, m.ropa.heroeF, 'heroeF') };
    return { b: '', f: id === 'lucha' ? imgA(m, m.ropa.lucha, 'lucha') : img(m, m.ropa[id]) };
  };
  /* icono del disfraz en la lista de Personalizar: la mascota del color elegido con el disfraz puesto */
  var _pjI = window.pjIcono;
  window.pjIcono = function (id, color) {
    if (!on() || !PJ3[id]) return _pjI(id, color);
    var m = M(), P = window.pjMk(id, creatureAct(), 2), r = m.rs;
    if (m.liq) return '<svg class="dec pjic" viewBox="30 ' + (m.cy - 78) + ' 140 140" aria-hidden="true">' + P.b + img(m, m.body['2'])  + eyes3d('motivada', m, 1) + P.f + '</svg>';
    return '<svg class="dec pjic" viewBox="30 ' + (m.cy - 78) + ' 140 140" aria-hidden="true">' + P.b + '<circle cx="100" cy="' + m.cy + '" r="' + r + '" fill="' + (color || '#9db3ff') + '"/><circle cx="' + f1(100 - r * .3) + '" cy="' + f1(m.cy - r * .35) + '" r="' + f1(r * .6) + '" fill="#fff" opacity=".18"/>' + eyes3d('motivada', m, 1) + P.f + '</svg>';
  };

  /* ---------- cuarto ---------- */
  /* los botones de Dormir (arriba a la izquierda) y Por dentro (arriba a la derecha) quedan en las esquinas: los objetos de pared van más abajo para que no los tapen */
  var SL = { A: [8, 68, 56, 'c'], B: [-6, 182, 44, 'b'], C: [206, 68, 30, 'c'], D: [214, 182, 34, 'b'] };
  /* ---------- ventanita del cuarto: el cielo sigue la hora del dispositivo ---------- */
  var WIN3 = { neurona: [661.6, 309.4, 47.8], atomo: [688.5, 291.6, 46.8], matraz: [723.9, 297.4, 59.2] };
  var CIELO = [   /* hora, color arriba, color abajo (horizonte) */
    [5.0, [30, 40, 100], [236, 140, 110]], [6.3, [96, 150, 224], [255, 206, 150]], [8.5, [78, 160, 240], [190, 228, 255]],
    [13, [48, 134, 230], [160, 210, 255]], [16.5, [76, 146, 222], [255, 224, 170]], [18.0, [96, 96, 176], [255, 150, 90]],
    [19.2, [48, 44, 120], [236, 100, 110]], [20.3, [16, 26, 88], [60, 64, 150]]
  ];
  function mezc(a, b, t) { return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
  function rgbS(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }
  function horaAhora() { var d = new Date(); return d.getHours() + d.getMinutes() / 60; }
  /* null = de noche: se queda el cielo estrellado del dibujo */
  function cieloDe(h) {
    if (h >= 20.4 || h < 4.9) return null;
    var i = 0; while (i < CIELO.length - 1 && h >= CIELO[i + 1][0]) i++;
    var A = CIELO[i], B = CIELO[Math.min(i + 1, CIELO.length - 1)], t = B[0] === A[0] ? 0 : Math.max(0, Math.min(1, (h - A[0]) / (B[0] - A[0])));
    if (h < CIELO[0][0]) { A = [4.9, [10, 16, 60], [24, 34, 100]]; B = CIELO[0]; t = (h - 4.9) / (CIELO[0][0] - 4.9); }
    return { top: mezc(A[1], B[1], t), bot: mezc(A[2], B[2], t) };
  }
  function fasePorHora(h) { return h >= 20.4 || h < 4.9 ? 'noche' : h < 7 ? 'amanecer' : h < 12 ? 'manana' : h < 17 ? 'tarde' : h < 19.3 ? 'atardecer' : 'anochecer'; }
  function ventanaCielo(m, r, creat) {
    var w = WIN3[creat]; if (!w) return '';
    var h = horaAhora(), c = cieloDe(h); if (!c) return '';
    var sc = m.k, cx = 100 + (w[0] - r.p[0]) * sc, cy = m.cy + (w[1] - r.p[1]) * sc, s = w[2] * sc / 50;
    var f = function (v) { return v.toFixed(2); };
    var sol = '', est = '', nub = '', cerro = rgbS(mezc(c.bot, [20, 30, 80], .62));
    var tSol = (h - 6) / 12;   /* 0 = sale, 1 = se oculta */
    var cal = (h > 5.4 && h < 18.8);
    if (cal) {
      var ang = Math.max(-.08, Math.min(1.08, tSol)), sx = -38 + ang * 76, sy = 30 - Math.sin(Math.PI * Math.max(0, Math.min(1, ang))) * 62, bajo = Math.abs(ang - .5) > .38;
      var col = bajo ? '#ffb45a' : '#fff3b0';
      sol = '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + (bajo ? 26 : 22) + '" fill="url(#vsG)"/><circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + (bajo ? 9 : 7.5) + '" fill="' + col + '"/>';
    }
    if (h < 6.3 || h > 18.8) { var ea = h < 6.3 ? Math.max(0, (6.3 - h) / 1.4) : Math.max(0, (h - 18.8) / 1.6); est = [[-30, -28], [-12, -38], [14, -30], [30, -18], [-22, -8], [8, -12], [36, -36]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? .9 : 1.4) + '" fill="#fff" opacity="' + f(Math.min(1, ea) * (i % 2 ? .7 : .95)) + '"/>'; }).join(''); }
    var tinte = (h < 7 || h > 17) ? rgbS(mezc(c.bot, [255, 255, 255], .45)) : '#ffffff';
    nub = h > 7 && h < 18 ? '' : '';
    nub = '<g fill="' + tinte + '" opacity="' + ((h > 7 && h < 17) ? .9 : .7) + '"><ellipse cx="-18" cy="-6" rx="17" ry="5"/><ellipse cx="-8" cy="-11" rx="11" ry="5.5"/><ellipse cx="26" cy="8" rx="15" ry="4.5"/><ellipse cx="33" cy="4" rx="9" ry="4.5"/></g>';
    return '<defs><clipPath id="vsC"><circle r="50"/></clipPath><linearGradient id="vsL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + rgbS(c.top) + '"/><stop offset="1" stop-color="' + rgbS(c.bot) + '"/></linearGradient>' +
      '<radialGradient id="vsG"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="vsB" cx="50%" cy="50%" r="50%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#050a30" stop-opacity=".55"/></radialGradient></defs>' +
      '<g transform="translate(' + f(cx) + ',' + f(cy) + ') scale(' + f(s) + ')"><g clip-path="url(#vsC)"><rect x="-52" y="-52" width="104" height="104" fill="url(#vsL)"/>' + est + sol + nub +
      '<path d="M-52 40 L-32 24 L-24 30 L-8 10 L8 32 L18 26 L32 36 L52 30 V52 H-52 Z" fill="' + cerro + '"/><path d="M-10 10 L-4 16 L-12 17 Z" fill="#fff" opacity=".55"/>' +
      '<circle r="50" fill="url(#vsB)"/><path d="M-34 -22 A41 41 0 0 1 -8 -42" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3.2" stroke-linecap="round"/></g></g>';
  }
  window.ventanaFase = function () { return fasePorHora(horaAhora()); };
  var _room = window.roomMk;
  window.roomMk = function (s) {
    if (!on()) return _room(s);
    var m = M(), r = m.room, sc = m.k, h = '<image href="' + BASE + r.f + '" x="' + (100 - r.p[0] * sc).toFixed(2) + '" y="' + (m.cy - r.p[1] * sc).toFixed(2) + '" width="' + (r.w * sc).toFixed(2) + '" height="' + (r.h * sc).toFixed(2) + '"/>';
    if (s.amb !== 'obs') { try { h += ventanaCielo(m, r, creatureAct()); } catch (e5) {} }
    if (s.amb === 'obs') {
      var ocD = s.decor.D && DECOR.filter(function (d) { return d.id === s.decor.D; })[0];
      h += '<defs><linearGradient id="gObs3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b2a"/><stop offset="1" stop-color="#1d2468"/></linearGradient></defs><rect x="-300" y="-40" width="800" height="173" fill="url(#gObs3)"/>' + obsCieloMk(s) + '<rect x="-300" y="132" width="800" height="90" fill="#0a1040" opacity=".38"/>';
      if (!ocD) h += obsTelescopioMk();
    }
    ['A', 'B', 'C', 'D'].forEach(function (k) {
      var id = s.decor[k], it = id && DECOR.filter(function (d) { return d.id === id; })[0], o = id && m.obj[id];
      if (!it || !o) return;
      if (it.mat && it.mat !== 'todas' && it.mat !== ST.activa) return;
      if (it.req && it.req.k === 'etapa' && (s.vis || 0) < it.req.v) return;
      var p = SL[k], w = m.tw[id] || p[2], sc2 = w / o.w, hh = o.h * sc2;
      h += '<image href="' + BASE + o.f + '" x="' + (p[0] - w / 2).toFixed(2) + '" y="' + (p[3] === 'b' ? p[1] - hh : p[1] - hh / 2).toFixed(2) + '" width="' + w.toFixed(2) + '" height="' + hh.toFixed(2) + '"/>';
    });
    return h;
  };
  var _faseV = '';
  setInterval(function () { try { if (!on() || document.hidden) return; var f = window.ventanaFase(); if (f !== _faseV) { var ant = _faseV; _faseV = f; if (ant && typeof renderEscena === 'function') renderEscena(); } } catch (e6) {} }, 60000);
  _faseV = window.ventanaFase();
  var _esc = window.renderEscena;
  window.renderEscena = function () {
    if (!on()) return _esc();
    var s = cur(); $('stage').style.background = 'linear-gradient(180deg,#0c1244 0%,#17236f 48%,#141a52 72%,#10163f 100%)';
    $('roomG').innerHTML = roomMk(s);
    var tg = $('teleG'), ob = s.amb === 'obs'; tg.style.display = ob ? '' : 'none'; tg.tabIndex = ob ? 0 : -1;
  };

  /* ---------- color de la mascota: se reparte como un giro de tono sobre la imagen ---------- */
  var _pet = window.renderPet;
  window.renderPet = function () {
    _pet();
    var svg = $('pet'); if (!svg) return;
    var fl = ''; if (on()) { var c = colorDe(cur()), f0 = M().fil[c.id]; if (f0 && f0 !== 'none') fl = 'url(#a3f-' + creatureAct() + '-' + c.id + ')'; }
    svg.querySelectorAll('.a3c').forEach(function (g) { if (fl) g.setAttribute('filter', fl); else g.removeAttribute('filter'); });
    /* las burbujitas de Matracina salen por la boca: si lleva algo en la cabeza, se esconden */
    var gt = $('gTop'); if (gt) { var s = cur(), r = s.pj ? [] : (s.ropa || []), tapa = !!s.pj || ['gorro', 'corona', 'aureola', 'monito', 'audifonos'].some(function (x) { return r.indexOf(x) > -1; }); gt.setAttribute('visibility', tapa ? 'hidden' : 'visible'); }
  };

  /* ---------- los disfraces sin versión 3D no se ofrecen mientras el arte 3D está encendido; los nuevos solo existen en 3D ---------- */
  var _lista = window.listaDe;
  window.listaDe = function (k, mat) {
    var l = _lista(k, mat);
    if (k === 'pj') l = l.filter(function (x) { return x.id === 'sin' || (okC(CR[mat]) ? PJ3[x.id] : !x.d3); });
    return l;
  };
  var tg = document.getElementById('t-sin3d');
  if (tg) tg.addEventListener('click', function () { setTimeout(function () { petKey = ''; if (typeof todo === 'function') todo(); }, 0); });
})();
