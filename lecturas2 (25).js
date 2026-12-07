/* QUÍMICA · LECTURAS CIENTÍFICAS (Fichas 7 a 10)
   Textos muy cortos escritos con palabras nuevas (no copiados del libro) y alineados con cada ficha.
   Las instrucciones para escribir más están en data/PLANTILLA_lectura.js */

REPASO.lectura({
  materia: 'quimica', ficha: 'q7', id: 'q7-l1', tema: 't3',
  titulo: 'Separar líquidos: decantación y destilación',
  texto: [
    'Cuando dos líquidos no se mezclan, como el agua y el aceite, se separan por decantación.',
    'El líquido menos denso queda arriba y se vierte con cuidado, o se abre la llave de un embudo de separación.',
    'Si los líquidos sí se mezclan, como el agua y el alcohol, se usa la destilación.',
    'Esta técnica aprovecha que cada líquido hierve a una temperatura distinta.',
    'Primero se evapora el que hierve antes, luego su vapor se enfría y se vuelve líquido otra vez.',
    'Así se obtienen alcoholes y se separan los componentes del petróleo.'
  ],
  explica: {
    q: 'Con tus palabras: ¿cuándo se usa la decantación y cuándo la destilación?',
    modelo: 'La decantación sirve para líquidos que no se mezclan, como agua y aceite: el menos denso queda arriba y se separa. La destilación sirve para líquidos que sí se mezclan, porque cada uno hierve a una temperatura distinta: se evapora uno, el vapor se enfría y se vuelve líquido.',
    falsas: ['La destilación separa líquidos con un imán', 'La decantación aprovecha que los líquidos hierven a distinta temperatura'],
    claves: [
      { t: 'La decantación separa líquidos que no se mezclan', k: ['decant', 'no se mezcl', 'aceite', 'insolub'], min: 1 },
      { t: 'La destilación separa líquidos que sí se mezclan', k: ['destil', 'se mezcl', 'alcohol', 'solubl'], min: 1 },
      { t: 'La destilación usa la distinta temperatura de ebullición', k: ['hierv', 'ebullicion', 'temperatura', 'evapor'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué método separa dos líquidos que no se mezclan?', ['La decantación', 'La destilación', 'La filtración', 'La imantación'], [0], 'La primera oración lo dice: dos líquidos que no se mezclan se separan por decantación.'),
    LO('vocabulario', 'En el texto, "menos denso" describe al líquido que…', ['Queda arriba en la mezcla', 'Hierve primero', 'Se disuelve en el otro', 'Pesa más'], [1], 'La segunda oración dice que el líquido menos denso queda arriba.'),
    LO('inferencia', 'Para separar agua y alcohol, que sí se mezclan, ¿qué conviene usar?', ['La destilación', 'La decantación', 'Un embudo de separación', 'Un colador'], [2, 3], 'Como se mezclan, no forman capas; se aprovecha su distinta temperatura de ebullición.'),
    LV('literal', 'La destilación aprovecha que cada líquido hierve a una temperatura distinta.', 'v', [3], 'La cuarta oración lo dice.'),
    LV('inferencia', 'El agua y el aceite se separarían mejor por destilación que por decantación.', 'f', [0, 2], 'No se mezclan y forman capas, así que la decantación es la adecuada.'),
    LV('literal', 'La destilación se usa para obtener agua dulce del agua de mar.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que explica en qué se basa la destilación.', [3], 'La cuarta oración explica que cada líquido hierve a una temperatura distinta.'),
    LS('Ordena lo que ocurre en la destilación.', ['Se evapora el líquido que hierve antes', 'El vapor se enfría', 'El vapor se vuelve líquido otra vez'], 'Primero se evapora, luego el vapor se enfría y al final vuelve a ser líquido.')
  ]
});

REPASO.lectura({
  materia: 'quimica', ficha: 'q8', id: 'q8-l1', tema: 't2',
  titulo: 'Cómo se calcula el porcentaje en masa',
  texto: [
    'El porcentaje en masa dice cuántos gramos de soluto hay en cada 100 g de disolución.',
    'Se calcula dividiendo la masa del soluto entre la masa total de la disolución y multiplicando por 100.',
    'La masa total es la suma de la masa del soluto y la del disolvente.',
    'Por ejemplo, si se disuelven 10 g de azúcar en 240 g de agua, la disolución pesa 250 g.',
    'Entonces el azúcar es el 4 % de la disolución.',
    'Un error frecuente es dividir entre la masa del disolvente y no entre la masa total.'
  ],
  explica: {
    q: 'Con tus palabras: ¿cómo se calcula el porcentaje en masa de una disolución?',
    modelo: 'Se suman las masas del soluto y del disolvente para obtener la masa de la disolución. Luego se divide la masa del soluto entre esa masa total y se multiplica por 100.',
    falsas: ['Se divide la masa del soluto entre la masa del disolvente', 'Se multiplica la masa del soluto por la masa de la disolución'],
    claves: [
      { t: 'La masa total es soluto más disolvente', k: ['suma', 'sumar', 'total', 'disoluci'], min: 1 },
      { t: 'Se divide la masa del soluto entre la masa total', k: ['divid', 'entre', 'soluto'], min: 2 },
      { t: 'Se multiplica por 100', k: ['100', 'cien', 'multiplic'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Entre qué masa se divide la del soluto para obtener el porcentaje?', ['La masa total de la disolución', 'La masa del disolvente', 'La masa del recipiente', 'El volumen del agua'], [1], 'La segunda oración dice que se divide entre la masa total de la disolución.'),
    LO('inferencia', 'En el ejemplo del texto, ¿cuál es el soluto?', ['El azúcar', 'El agua', 'La disolución completa', 'El recipiente'], [3, 4], 'El azúcar es lo que se disuelve; el agua es el disolvente.'),
    LO('vocabulario', 'En el texto, "frecuente" significa…', ['Que ocurre con mucha repetición', 'Que casi nunca ocurre', 'Que ocurre solo una vez', 'Que no se puede evitar'], [5], 'Un error frecuente es el que se comete muchas veces.'),
    LV('literal', 'En el ejemplo, la disolución pesa 250 g.', 'v', [3], 'La cuarta oración lo indica: 10 g de azúcar más 240 g de agua.'),
    LV('inferencia', 'Dividir 10 g entre 240 g da un resultado menor que el porcentaje correcto.', 'f', [3, 5], 'Al dividir entre una masa menor, el resultado sale mayor que el correcto (4.17 % en lugar de 4 %).'),
    LV('literal', 'El porcentaje en volumen se calcula con los mililitros del soluto.', 'n', [], 'Es cierto en la materia, pero este texto solo habla del porcentaje en masa.'),
    LE('Toca la oración que señala un error frecuente al calcular el porcentaje.', [5], 'La última oración advierte que no se debe dividir entre la masa del disolvente.'),
    LS('Ordena el cálculo del porcentaje en masa.', ['Sumar la masa del soluto y la del disolvente', 'Dividir la masa del soluto entre la masa total', 'Multiplicar el resultado por 100'], 'Primero se obtiene la masa total, luego se divide y al final se multiplica por 100.')
  ]
});

REPASO.lectura({
  materia: 'quimica', ficha: 'q9', id: 'q9-l1', tema: 't2',
  titulo: 'Usar el cloro con seguridad',
  texto: [
    'El cloro comercial es una disolución de hipoclorito de sodio que se usa para desinfectar.',
    'Su concentración suele estar entre 3.5 % y 5 %.',
    'Usar más cloro no siempre desinfecta mejor, así que hay que seguir la dosis de la etiqueta.',
    'Nunca debe mezclarse con productos ácidos, como el jugo de limón, porque se libera cloro gaseoso muy tóxico.',
    'Por eso conviene usarlo en un lugar ventilado, es decir, donde circula el aire.'
  ],
  explica: {
    q: 'Con tus palabras: ¿qué precauciones hay que tomar al usar cloro?',
    modelo: 'Hay que seguir la dosis de la etiqueta, porque más cloro no desinfecta mejor. No se debe mezclar con productos ácidos, como el limón, porque se libera un gas tóxico, y conviene usarlo en un lugar ventilado.',
    falsas: ['Conviene usar el doble de cloro para desinfectar mejor', 'Se puede mezclar con jugo de limón para que huela mejor'],
    claves: [
      { t: 'Seguir la dosis de la etiqueta', k: ['dosis', 'etiqueta', 'cantidad', 'medir'], min: 1 },
      { t: 'No mezclarlo con ácidos porque libera un gas tóxico', k: ['mezcl', 'acido', 'limon', 'gas', 'toxic'], min: 1 },
      { t: 'Usarlo en un lugar ventilado', k: ['ventila', 'aire'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué contiene el cloro comercial?', ['Una disolución de hipoclorito de sodio', 'Cloro puro en forma de gas', 'Sal de mesa disuelta', 'Jugo de limón con agua'], [0], 'La primera oración lo dice.'),
    LO('vocabulario', 'En el texto, "ventilado" significa…', ['Que tiene circulación de aire', 'Que está muy frío', 'Que está cerrado', 'Que tiene mucha luz'], [4], 'La oración lo explica: donde circula el aire.'),
    LO('inferencia', 'Si una etiqueta indica una dosis, ¿qué conviene hacer?', ['Seguirla, porque más cloro no desinfecta mejor', 'Duplicarla para estar seguro', 'Usar la mitad para ahorrar', 'Ignorarla si el cloro es de marca conocida'], [2], 'El texto dice que usar más cloro no siempre desinfecta mejor.'),
    LV('literal', 'La concentración del cloro comercial suele estar entre 3.5 % y 5 %.', 'v', [1], 'La segunda oración da ese intervalo.'),
    LV('inferencia', 'Usar el doble de cloro garantiza que se desinfecte mejor.', 'f', [2], 'El texto dice que usar más cloro no siempre desinfecta mejor.'),
    LV('literal', 'El ozono también se usa para desinfectar agua.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que advierte de la mezcla peligrosa.', [3], 'La cuarta oración advierte que mezclar cloro con ácidos libera un gas muy tóxico.')
  ]
});

REPASO.lectura({
  materia: 'quimica', ficha: 'q10', id: 'q10-l1', tema: 't1',
  titulo: 'De agua de mar a sal de mesa',
  texto: [
    'En Las Coloradas, Yucatán, la sal se obtiene del agua de mar con el calor del Sol.',
    'El agua se almacena en grandes charcas poco profundas.',
    'Con el Sol y el viento el agua se evapora y la disolución se concentra.',
    'Cuando está muy concentrada, el cloruro de sodio cristaliza, es decir, forma cristales sólidos.',
    'Después los cristales se lavan, se centrifugan, se secan y se refinan para obtener sal de mesa.',
    'Este proceso puede cambiar la salinidad del agua y del suelo de la zona.'
  ],
  explica: {
    q: 'Con tus palabras: ¿cómo se obtiene la sal marina en las salinas?',
    modelo: 'El agua de mar se almacena en charcas, el Sol y el viento la evaporan y la disolución se concentra hasta que el cloruro de sodio cristaliza. Después los cristales se lavan, se centrifugan, se secan y se refinan.',
    falsas: ['Se hierve el agua de mar en grandes ollas de acero', 'Se congela el agua de mar para separar la sal'],
    claves: [
      { t: 'El agua se almacena en charcas', k: ['charca', 'almacen', 'estanque'], min: 1 },
      { t: 'El Sol y el viento evaporan el agua', k: ['evapor', 'sol', 'viento'], min: 1 },
      { t: 'La sal cristaliza y luego se lava y se refina', k: ['cristal', 'lav', 'refin', 'secar', 'centrifug'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué energía se usa para evaporar el agua en las charcas?', ['El calor del Sol y el viento', 'La electricidad de una planta', 'El gas de una estufa', 'El calor de una hoguera'], [0, 2], 'La primera y la tercera oración hablan del Sol y del viento.'),
    LO('vocabulario', 'En el texto, "cristaliza" significa…', ['Forma cristales sólidos al concentrarse la disolución', 'Se disuelve por completo', 'Se evapora como gas', 'Cambia de color'], [3], 'La misma oración lo explica: forma cristales sólidos.'),
    LO('inferencia', 'Si no hubiera Sol ni viento, el proceso…', ['Sería mucho más lento', 'Sería más rápido', 'Daría más sal', 'No cambiaría'], [2], 'La evaporación depende del Sol y del viento.'),
    LV('literal', 'Los cristales se lavan, se centrifugan, se secan y se refinan para obtener sal de mesa.', 'v', [4], 'La quinta oración enumera esos pasos.'),
    LV('inferencia', 'La sal se obtiene hirviendo el agua de mar en ollas.', 'f', [0, 2], 'Se obtiene por evaporación con el Sol y el viento, no por ebullición en ollas.'),
    LV('literal', 'La sal de grano común se usa para curtir pieles.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que menciona un posible efecto ambiental.', [5], 'La última oración dice que el proceso puede cambiar la salinidad del agua y del suelo.'),
    LS('Ordena cómo se obtiene la sal.', ['El agua de mar se almacena en charcas', 'El Sol y el viento evaporan el agua', 'El cloruro de sodio cristaliza', 'Los cristales se lavan y se refinan'], 'Primero se almacena, luego se evapora, después cristaliza y al final se lava y se refina.')
  ]
});
