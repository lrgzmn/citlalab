/* FÍSICA · LECTURAS CIENTÍFICAS (Fichas 1 a 6 y 8 a 10; la Ficha 7 tiene las suyas en ficha7_lecturas.js)
   Textos muy cortos escritos con palabras nuevas (no copiados del libro) y alineados con cada ficha.
   Las instrucciones para escribir más están en data/PLANTILLA_lectura.js */

REPASO.lectura({
  materia: 'fisica', ficha: 'f1', id: 'f1-l1', tema: 't2',
  titulo: 'Pensar como científico',
  texto: [
    'El pensamiento científico nace de preguntas y de la observación de los hechos.',
    'Para saber si una idea es cierta, se hacen experimentos y se comparan los resultados.',
    'Por eso el conocimiento científico es verificable: cualquiera puede repetir la prueba.',
    'También es fáctico, porque parte de hechos reales, y predictivo, porque anticipa lo que ocurrirá.',
    'Además es abierto: si aparecen pruebas nuevas, la idea se corrige.',
    'El conocimiento empírico, en cambio, nace de la experiencia diaria y no siempre pasa por un método.'
  ],
  explica: {
    q: 'Con tus palabras: ¿qué hace científico a un conocimiento?',
    modelo: 'Parte de hechos reales, se pone a prueba con observaciones o experimentos que otras personas pueden repetir, permite anticipar lo que ocurrirá y se corrige si aparecen pruebas nuevas.',
    falsas: ['Es científico porque lo dice una persona famosa', 'Es científico porque nunca puede cambiar'],
    claves: [
      { t: 'Parte de hechos y observaciones', k: ['hecho', 'observ'], min: 1 },
      { t: 'Se verifica con pruebas que otros pueden repetir', k: ['prueba', 'experiment', 'verific', 'repet'], min: 1 },
      { t: 'Puede corregirse con pruebas nuevas', k: ['correg', 'cambi', 'abiert', 'nueva'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué significa que el conocimiento científico sea verificable?', ['Que cualquiera puede repetir la prueba para comprobarlo', 'Que lo aprobó una persona famosa', 'Que nunca cambia', 'Que se aprende de memoria'], [2], 'La oración 3 lo dice: cualquiera puede repetir la prueba.'),
    LO('vocabulario', 'En el texto, "fáctico" se refiere a un conocimiento que…', ['Parte de hechos reales', 'Se escribe solo con símbolos', 'Es muy antiguo', 'Nace de un sueño'], [3], 'El texto lo explica en la misma oración: parte de hechos reales.'),
    LV('inferencia', 'Si aparecen pruebas nuevas, una idea científica puede corregirse.', 'v', [4], 'Así lo dice la oración sobre el conocimiento abierto.'),
    LV('literal', 'Galileo Galilei instituyó el método científico moderno.', 'n', [], 'Es cierto en la materia, pero este texto no menciona a ninguna persona.'),
    LE('Toca la oración que explica en qué se diferencia el conocimiento empírico.', [5], 'Esa oración dice que nace de la experiencia diaria y no siempre usa un método.'),
    LS('Ordena cómo se pone a prueba una idea.', ['Surge una pregunta', 'Se observan los hechos', 'Se hace un experimento', 'Se comparan los resultados'], 'Primero la pregunta, luego la observación, después el experimento y al final se comparan los resultados.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f2', id: 'f2-l1', tema: 't3',
  titulo: 'Los premios de la ciencia',
  texto: [
    'Alfred Nobel inventó la dinamita y dejó su fortuna para crear los premios que llevan su nombre.',
    'Estos premios se entregan a personas que han aportado algo valioso a la humanidad.',
    'Un mexicano, Alfonso García Robles, ganó el Nobel de la Paz en 1982.',
    'Octavio Paz ganó el de Literatura en 1990 y Mario Molina el de Química en 1995.',
    'En México también existe el Premio Nacional de las Ciencias.',
    'Cada 11 de febrero se celebra el Día Internacional de la Mujer y la Niña en la Ciencia.'
  ],
  explica: {
    q: 'Con tus palabras: ¿quién fue Alfred Nobel y qué mexicanos ganaron un premio Nobel?',
    modelo: 'Alfred Nobel fue el inventor de la dinamita que dejó su fortuna para crear los premios Nobel. Alfonso García Robles ganó el de la Paz, Octavio Paz el de Literatura y Mario Molina el de Química.',
    falsas: ['Alfred Nobel fue el primer ganador del premio de Física', 'Mario Molina ganó el Nobel de la Paz'],
    claves: [
      { t: 'Nobel inventó la dinamita y creó los premios', k: ['dinamita', 'inventor', 'creo', 'fortuna'], min: 1 },
      { t: 'García Robles ganó el Nobel de la Paz', k: ['robles', 'paz'], min: 1 },
      { t: 'Octavio Paz (Literatura) y Mario Molina (Química)', k: ['octavio', 'molina', 'literatura', 'quimica'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿En qué año ganó Mario Molina el Premio Nobel?', ['1995', '1982', '1990', '2000'], [3], 'La oración 4 dice que Mario Molina ganó el Nobel de Química en 1995.'),
    LO('literal', '¿Quién ganó el Nobel de la Paz en 1982?', ['Alfonso García Robles', 'Octavio Paz', 'Mario Molina', 'Alfred Nobel'], [2], 'La oración 3 dice que fue Alfonso García Robles.'),
    LO('vocabulario', 'En el texto, "aportado" significa…', ['Dado o contribuido con algo útil', 'Quitado a otra persona', 'Guardado en secreto', 'Pagado con dinero'], [1], 'Se premia a quienes han dado algo valioso a la humanidad.'),
    LV('inferencia', 'Los premios Nobel de los mexicanos mencionados son de campos distintos.', 'v', [2, 3], 'Paz, Literatura y Química son tres campos distintos.'),
    LV('literal', 'Marie Curie ganó un premio Nobel.', 'n', [], 'Es cierto en la materia, pero este texto no habla de ella.'),
    LE('Toca la oración que cuenta cómo nacieron los premios Nobel.', [0], 'La primera oración dice que Nobel dejó su fortuna para crearlos.'),
    LS('Ordena por año a los mexicanos premiados.', ['García Robles (Paz, 1982)', 'Octavio Paz (Literatura, 1990)', 'Mario Molina (Química, 1995)'], 'Los años son 1982, 1990 y 1995.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f3', id: 'f3-l1', tema: 't2',
  titulo: 'Cómo leer la escala de un mapa',
  texto: [
    'Un mapa es un dibujo pequeño de un lugar grande, y su escala dice cuántas veces se redujo.',
    'En un mapa con escala 1:26 000 000, un centímetro del mapa representa 26 000 000 centímetros reales.',
    'Eso equivale a 260 kilómetros en la realidad.',
    'Para calcular una distancia, primero mides con una regla cuántos centímetros hay entre dos ciudades.',
    'Después multiplicas esos centímetros por los kilómetros que vale cada uno.',
    'Si dos ciudades están a 4 centímetros, la distancia real es 4 × 260 = 1 040 km.'
  ],
  explica: {
    q: 'Con tus palabras: ¿cómo calculas la distancia real entre dos ciudades con la escala de un mapa?',
    modelo: 'Mido con una regla los centímetros que hay entre las dos ciudades en el mapa, veo cuántos kilómetros vale cada centímetro según la escala y multiplico.',
    falsas: ['Cuento las ciudades que hay entre las dos', 'Sumo las latitudes de las dos ciudades'],
    claves: [
      { t: 'Se miden los centímetros en el mapa con una regla', k: ['regla', 'mid', 'centimetro'], min: 1 },
      { t: 'Se usa la escala: cuánto vale cada centímetro', k: ['escala', 'vale', 'cada'], min: 1 },
      { t: 'Se multiplica', k: ['multiplic', 'por'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué distancia real representa 1 cm en un mapa a escala 1:26 000 000?', ['260 km', '26 km', '2.6 km', '26 000 km'], [1, 2], '26 000 000 cm son 260 km.'),
    LO('vocabulario', 'En el texto, "escala" es…', ['La relación entre el tamaño del mapa y el tamaño real', 'El nombre del mapa', 'La regla que se usa para medir', 'Un viaje con paradas'], [0], 'La primera oración la define: dice cuántas veces se redujo el lugar.'),
    LV('inferencia', 'Con la misma escala, dos ciudades a 3 cm en el mapa están a 780 km.', 'v', [2, 4], 'Cada centímetro vale 260 km y 3 × 260 = 780.'),
    LV('literal', 'Los mapas digitales usan siempre la misma escala.', 'n', [], 'El texto no habla de mapas digitales.'),
    LE('Toca la oración que dice cuál es el primer paso para calcular una distancia.', [3], 'El primer paso es medir con una regla los centímetros en el mapa.'),
    LS('Ordena los pasos para calcular una distancia real.', ['Medir los centímetros en el mapa', 'Ver cuántos kilómetros vale cada centímetro', 'Multiplicar', 'Escribir el resultado en kilómetros'], 'Se mide, se consulta la escala, se multiplica y se anota la respuesta.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f4', id: 'f4-l1', tema: 't1',
  titulo: 'Un buen patrón de medida',
  texto: [
    'Un patrón de medida es una referencia que todos usan para comparar.',
    'Para ser útil debe ser universal, invariante y reproducible.',
    'Universal significa que sirve en cualquier lugar; invariante, que no cambia; reproducible, que puede elaborarse en cualquier parte.',
    'Por eso un paso o un codo no sirven: cambian de una persona a otra.',
    'Hoy el metro se define con la velocidad de la luz en el vacío y el segundo con un átomo de cesio.',
    'La Revolución Industrial impulsó el cambio, porque las fábricas necesitaban medidas comunes.'
  ],
  explica: {
    q: 'Con tus palabras: ¿por qué un codo no sirve como patrón de medida?',
    modelo: 'Porque cambia de una persona a otra. Un patrón debe ser universal, invariante y reproducible, y el codo no cumple esas condiciones.',
    falsas: ['Porque el codo es muy pequeño', 'Porque el codo solo se usa en la antigüedad'],
    claves: [
      { t: 'Cambia de una persona a otra', k: ['cambia', 'persona', 'varia', 'distinto'], min: 1 },
      { t: 'Un patrón debe ser universal, invariante y reproducible', k: ['universal', 'invariante', 'reproducible'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué tres condiciones debe cumplir un patrón de medida?', ['Ser universal, invariante y reproducible', 'Ser caro, pequeño y bonito', 'Ser antiguo, local y secreto', 'Ser de metal, redondo y pesado'], [1], 'La segunda oración las menciona.'),
    LO('vocabulario', 'En el texto, "invariante" significa…', ['Que no cambia', 'Que se puede fabricar en cualquier parte', 'Que sirve en todos los lugares', 'Que es muy grande'], [2], 'La tercera oración lo dice: invariante es que no cambia.'),
    LV('literal', 'Hoy el segundo se define con un átomo de cesio.', 'v', [4], 'Así lo dice la quinta oración.'),
    LV('inferencia', 'Un patrón que cambia con la temperatura sería invariante.', 'f', [2], 'Invariante es que no cambia, así que un patrón que cambia con la temperatura no lo es.'),
    LE('Toca la oración que explica por qué la industria pidió medidas comunes.', [5], 'Esa oración habla de la Revolución Industrial y de las fábricas.'),
    LS('Ordena de lo más antiguo a lo más moderno.', ['Medir con el paso o el codo', 'Pedir medidas comunes en las fábricas', 'Definir el metro con la velocidad de la luz'], 'Primero partes del cuerpo, luego la Revolución Industrial y hoy la definición con la velocidad de la luz.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f5', id: 'f5-l1', tema: 't4',
  titulo: 'Prefijos para números enormes y diminutos',
  texto: [
    'Escribir 7 000 000 m o 0.000000011 m es incómodo, por eso se usan prefijos.',
    'Kilo vale 10³, mega 10⁶ y giga 10⁹: sirven para cantidades grandes.',
    'Mili vale 10⁻³, micro 10⁻⁶ y nano 10⁻⁹: sirven para cantidades pequeñas.',
    'Así, 3 km son 3 000 m y 2.5 mg son 0.0025 g.',
    'Para pasar de una unidad a otra se multiplica o se divide entre la potencia de diez del prefijo.',
    'La notación científica también ayuda: 5 500 000 kg se escribe 5.5 × 10⁶ kg.'
  ],
  explica: {
    q: 'Con tus palabras: ¿para qué sirven los prefijos del Sistema Internacional?',
    modelo: 'Sirven para escribir cantidades muy grandes o muy pequeñas de forma corta: kilo, mega y giga son potencias positivas de diez y mili, micro y nano son potencias negativas.',
    falsas: ['Sirven para cambiar la unidad básica de una magnitud', 'Sirven solo para medir longitudes'],
    claves: [
      { t: 'Escriben cantidades muy grandes o muy pequeñas de forma corta', k: ['grande', 'pequen', 'corta', 'diminut'], min: 1 },
      { t: 'Cada prefijo vale una potencia de diez', k: ['potencia', 'diez', '10'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué potencia de diez vale el prefijo mega?', ['10⁶', '10³', '10⁹', '10⁻⁶'], [1], 'La segunda oración dice que mega vale 10⁶.'),
    LO('literal', '¿A cuántos metros equivalen 3 km?', ['3 000 m', '300 m', '30 m', '0.003 m'], [3], 'La cuarta oración lo dice: 3 km son 3 000 m.'),
    LO('vocabulario', 'En el texto, "prefijo" es…', ['Una palabra que se pone antes de la unidad para indicar su tamaño', 'Una unidad nueva del Sistema Internacional', 'Un instrumento de medición', 'Un número que se escribe al final'], [0], 'Kilo, mega o mili se colocan antes de la unidad (metro, gramo).'),
    LV('inferencia', 'Un nanómetro es más pequeño que un milímetro.', 'v', [2], 'Nano vale 10⁻⁹ y mili 10⁻³, así que nano es mucho más pequeño.'),
    LV('literal', 'El prefijo hecto vale 10².', 'n', [], 'Es cierto en la materia, pero este texto no menciona a hecto.'),
    LE('Toca la oración que da un ejemplo de notación científica.', [5], 'Esa oración muestra 5.5 × 10⁶ kg.'),
    LS('Ordena de menor a mayor los prefijos mencionados.', ['nano', 'micro', 'mili', 'kilo', 'mega', 'giga'], 'Nano, micro y mili son pequeños; kilo, mega y giga son grandes.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f6', id: 'f6-l1', tema: 't2',
  titulo: 'Materiales que reaccionan',
  texto: [
    'Los materiales inteligentes reaccionan a estímulos externos, como la luz, el calor o un golpe.',
    'El concreto transparente deja pasar la luz y puede ahorrar energía en los edificios.',
    'Las tejas fotovoltaicas tienen células solares que generan electricidad.',
    'Los metales con memoria recuperan su forma cuando cesa el esfuerzo que los deformó.',
    'El slime se vuelve rígido con un impacto rápido y es blando si se presiona despacio.',
    'El aerogel es un sólido muy poroso y de muy baja densidad.'
  ],
  explica: {
    q: 'Con tus palabras: ¿qué es un material inteligente? Da un ejemplo.',
    modelo: 'Es un material que reacciona a un estímulo externo, como la luz, el calor o un golpe. Por ejemplo, los metales con memoria recuperan su forma cuando cesa el esfuerzo.',
    falsas: ['Es un material que piensa y toma decisiones', 'Es un material muy barato que se consigue en cualquier lugar'],
    claves: [
      { t: 'Reacciona a un estímulo externo', k: ['reaccion', 'estimulo', 'responde'], min: 1 },
      { t: 'Da un ejemplo (concreto transparente, metales con memoria, slime...)', k: ['concreto', 'memoria', 'slime', 'teja', 'aerogel'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué permite el concreto transparente?', ['El paso de la luz', 'Que el agua lo atraviese', 'Que los muros floten', 'Que los edificios se muevan'], [1], 'La segunda oración dice que deja pasar la luz.'),
    LO('literal', '¿Qué hacen las tejas fotovoltaicas?', ['Generan electricidad con células solares', 'Impiden que entre el agua de lluvia', 'Se calientan para derretir la nieve', 'Cambian de color con el sol'], [2], 'La tercera oración dice que tienen células solares.'),
    LO('vocabulario', 'En el texto, "estímulo" es…', ['Algo del exterior a lo que el material reacciona', 'Una herramienta para fabricar materiales', 'Un tipo de metal', 'Un resultado final'], [0], 'La primera oración da ejemplos: la luz, el calor o un golpe.'),
    LV('inferencia', 'Si presionas el slime despacio, se comporta como un material blando.', 'v', [4], 'Con presión lenta es blando; con impacto rápido se vuelve rígido.'),
    LV('literal', 'El slime se usa como tope dinámico en algunas calles.', 'n', [], 'Es cierto en la ficha, pero este texto no lo menciona.'),
    LE('Toca la oración que explica el comportamiento de los metales con memoria.', [3], 'Esa oración dice que recuperan su forma cuando cesa el esfuerzo.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f8', id: 'f8-l1', tema: 't1',
  titulo: 'Dentro del protón',
  texto: [
    'Los experimentos en aceleradores de partículas, como el LHC, muestran que los protones y los neutrones no son indivisibles.',
    'Cada uno está formado por tres quarks.',
    'Un protón tiene dos quarks arriba y uno abajo; un neutrón, un quark arriba y dos abajo.',
    'Existen seis tipos de quarks, pero la materia común usa sobre todo los de arriba y abajo.',
    'El número atómico indica cuántos protones hay; restarlo a la masa atómica redondeada da los neutrones.',
    'Por ejemplo, el criptón tiene número atómico 36 y masa 84, así que tiene 48 neutrones.'
  ],
  explica: {
    q: 'Con tus palabras: ¿de qué están hechos los protones y los neutrones?',
    modelo: 'Están hechos de quarks, tres en cada uno. El protón tiene dos quarks arriba y uno abajo, y el neutrón tiene uno arriba y dos abajo.',
    falsas: ['Son partículas indivisibles sin estructura', 'Están hechos de electrones pequeños'],
    claves: [
      { t: 'Están formados por quarks', k: ['quark'], min: 1 },
      { t: 'Son tres quarks en cada uno', k: ['tres', '3'], min: 1 },
      { t: 'La combinación: protón (2 arriba, 1 abajo) y neutrón (1 arriba, 2 abajo)', k: ['arriba', 'abajo'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Cuántos quarks forman un protón?', ['3', '1', '2', '6'], [1], 'La segunda oración dice que cada uno tiene tres quarks.'),
    LO('literal', '¿Cuántos neutrones tiene el criptón del ejemplo?', ['48', '36', '84', '120'], [5], 'Son 84 − 36 = 48 neutrones.'),
    LO('vocabulario', 'En el texto, "indivisibles" significa…', ['Que no se pueden dividir en partes más pequeñas', 'Que no tienen masa', 'Que son muy grandes', 'Que son invisibles'], [0], 'El descubrimiento fue que protones y neutrones sí tienen partes.'),
    LV('inferencia', 'Un neutrón tiene más quarks abajo que quarks arriba.', 'v', [2], 'Tiene dos abajo y uno arriba.'),
    LV('literal', 'Los quarks fueron propuestos por primera vez en la década de 1960.', 'n', [], 'Es cierto en la historia de la física, pero este texto no menciona fechas de esa propuesta.'),
    LE('Toca la oración que dice cuántos tipos de quarks existen.', [3], 'Esa oración dice que existen seis tipos.'),
    LS('Ordena de lo más grande a lo más pequeño.', ['Átomo', 'Núcleo', 'Protón', 'Quark'], 'El átomo contiene al núcleo, el núcleo a los protones y cada protón a tres quarks.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f9', id: 'f9-l1', tema: 't4',
  titulo: 'Densidad: cuánta masa cabe en un volumen',
  texto: [
    'La densidad es la masa de un material dividida entre el volumen que ocupa.',
    'Si 2.06 kg de leche ocupan 2.00 L, su densidad es 1.03 kg/L.',
    'El plomo es muy denso: 2.00 kg ocupan apenas 0.18 L, unos 11.11 kg/L.',
    'El aire es muy poco denso: 1.00 kg ocupa 773.4 L, o sea 0.0013 kg/L.',
    'Un litro de aire y un litro de plomo ocupan el mismo espacio, pero el plomo tiene mucha más masa.',
    'Si conoces la densidad y el volumen, la masa se obtiene multiplicando.'
  ],
  explica: {
    q: 'Con tus palabras: ¿cómo se calcula la densidad y qué significa que un material sea muy denso?',
    modelo: 'La densidad se calcula dividiendo la masa entre el volumen. Un material muy denso, como el plomo, tiene mucha masa en poco volumen.',
    falsas: ['La densidad se calcula multiplicando la masa por el volumen', 'Un material denso siempre ocupa más espacio'],
    claves: [
      { t: 'Densidad = masa entre volumen', k: ['masa', 'volumen', 'divid'], min: 2 },
      { t: 'Muy denso significa mucha masa en poco volumen', k: ['mucha', 'poco', 'plomo', 'pesa'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Cómo se calcula la densidad?', ['Masa dividida entre volumen', 'Volumen dividido entre masa', 'Masa multiplicada por volumen', 'Masa más volumen'], [0], 'La primera oración lo dice.'),
    LO('literal', '¿Cuál es la densidad aproximada del plomo en el texto?', ['11.11 kg/L', '0.18 kg/L', '1.03 kg/L', '773.4 kg/L'], [2], 'La tercera oración da 11.11 kg/L.'),
    LO('vocabulario', 'En el texto, "ocupa" se refiere a…', ['El espacio que ocupa el material', 'El trabajo que hace', 'La masa que pierde', 'El color que tiene'], [3], 'Es el volumen: cuánto espacio ocupa.'),
    LV('inferencia', 'Un kilogramo de aire ocupa mucho más espacio que un kilogramo de plomo.', 'v', [2, 3], 'El kilogramo de aire ocupa 773.4 L; el de plomo, menos de 1 L.'),
    LV('literal', 'El mercurio es más denso que el agua.', 'n', [], 'Es cierto en la materia, pero este texto no menciona al mercurio.'),
    LE('Toca la oración que explica cómo obtener la masa si conoces densidad y volumen.', [5], 'Esa oración dice que se multiplica.')
  ]
});

REPASO.lectura({
  materia: 'fisica', ficha: 'f10', id: 'f10-l1', tema: 't1',
  titulo: 'Cuando las partículas se mueven más',
  texto: [
    'Al calentar un cuerpo, sus partículas se mueven más rápido.',
    'Un sólido que se calienta puede pasar a líquido: ese cambio se llama fusión.',
    'Si el líquido se calienta más, pasa a gas por vaporización.',
    'Cuando el vapor se enfría, se condensa; el rocío de la mañana es un ejemplo.',
    'La naftalina pasa de sólido a gas sin volverse líquida: eso es la sublimación.',
    'En el experimento del globo, el aire de la botella se calienta y se expande, por eso el globo se infla.'
  ],
  explica: {
    q: 'Con tus palabras: ¿por qué se infla el globo cuando la botella se calienta?',
    modelo: 'Porque al calentarse, las partículas del aire se mueven más rápido y ocupan más espacio, así que el aire se expande y empuja el globo.',
    falsas: ['Porque aparece más aire dentro de la botella', 'Porque el globo se derrite con el calor'],
    claves: [
      { t: 'Las partículas del aire se mueven más rápido', k: ['rapido', 'mueven', 'energia'], min: 1 },
      { t: 'El aire se expande y ocupa más espacio', k: ['expand', 'espacio', 'ocupa'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Cómo se llama el paso de sólido a líquido?', ['Fusión', 'Vaporización', 'Sublimación', 'Condensación'], [1], 'La segunda oración lo llama fusión.'),
    LO('literal', '¿Qué cambio de estado ocurre con la naftalina?', ['Sublimación', 'Fusión', 'Condensación', 'Vaporización'], [4], 'Pasa de sólido a gas sin volverse líquida: sublimación.'),
    LO('vocabulario', 'En el texto, "se expande" significa…', ['Ocupa más espacio', 'Se hace más pesado', 'Desaparece', 'Se vuelve líquido'], [5], 'El globo se infla porque el aire ocupa más espacio.'),
    LV('inferencia', 'El rocío de la mañana se forma cuando el vapor de agua se enfría.', 'v', [3], 'El vapor se condensa al enfriarse y forma gotas.'),
    LV('literal', 'La deposición es el paso directo de gas a sólido.', 'n', [], 'Es cierto en la materia, pero este texto no menciona la deposición.'),
    LE('Toca la oración que explica por qué se infla el globo.', [5], 'Esa oración dice que el aire se calienta y se expande.'),
    LS('Ordena los cambios de una sustancia que primero se calienta y luego se enfría.', ['Fusión (sólido a líquido)', 'Vaporización (líquido a gas)', 'Condensación (gas a líquido)'], 'Primero se funde, si se calienta más se vaporiza y, al enfriarse el vapor, se condensa.')
  ]
});
