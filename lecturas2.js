/* BIOLOGÍA · LECTURAS CIENTÍFICAS (Fichas 7 a 11)
   Textos muy cortos escritos con palabras nuevas (no copiados del libro) y alineados con cada ficha.
   Las instrucciones para escribir más están en data/PLANTILLA_lectura.js */

REPASO.lectura({
  materia: 'biologia', ficha: 'b7', id: 'b7-l1', tema: 't3',
  titulo: 'Principios de autocuidado',
  texto: [
    'El autocuidado son las decisiones que tomas para proteger tu salud y tu bienestar.',
    'Incluye controlar tus impulsos, es decir, las ganas repentinas de hacer algo sin pensar, y manejar tus emociones de forma positiva.',
    'También implica conocer las consecuencias de lo que decides y valorar tus propias necesidades.',
    'Tus decisiones pueden afectar a otras personas, por eso no debes obligar a nadie a hacer algo que no quiere.',
    'Si no puedes resolver una situación por tu cuenta, busca ayuda con un adulto de confianza.'
  ],
  explica: {
    q: 'Con tus palabras: ¿qué significa cuidarte a ti mismo y a las demás personas?',
    modelo: 'Significa decidir con cuidado: controlar mis impulsos y mis emociones, conocer las consecuencias, valorar mis necesidades, no obligar a nadie a hacer algo que no quiere y pedir ayuda a un adulto de confianza cuando no pueda resolver algo solo.',
    falsas: ['Significa hacer lo que hace el grupo para encajar', 'Significa guardar los problemas en secreto'],
    claves: [
      { t: 'Controlar impulsos y manejar emociones', k: ['impulso', 'emocion', 'controlar'], min: 1 },
      { t: 'Conocer las consecuencias y valorar mis necesidades', k: ['consecuencia', 'necesidad', 'valor'], min: 1 },
      { t: 'No obligar a nadie y pedir ayuda a un adulto de confianza', k: ['obligar', 'ayuda', 'confianza', 'respet'], min: 1 }
    ]
  },
  items: [
    LO('literal', 'Según el texto, ¿qué debes hacer si no puedes resolver una situación por tu cuenta?', ['Buscar ayuda con un adulto de confianza', 'Esperar a que se resuelva sola', 'Guardarla en secreto', 'Hacer lo que diga el grupo'], [4], 'La última oración lo indica.'),
    LO('vocabulario', 'En el texto, "impulsos" significa…', ['Ganas repentinas de hacer algo sin pensar', 'Decisiones muy bien pensadas', 'Consejos de un adulto', 'Reglas de la escuela'], [1], 'La oración los explica entre comas.'),
    LO('inferencia', 'Si alguien espera a que pase el impulso de hacer algo peligroso, ¿qué principio aplica?', ['Controlar sus impulsos', 'Obligar a otros', 'Ignorar las consecuencias', 'Ocultar el problema'], [1], 'Controlar los impulsos es parte del autocuidado.'),
    LV('literal', 'El autocuidado incluye valorar tus propias necesidades.', 'v', [2], 'La tercera oración lo dice.'),
    LV('inferencia', 'Presionar a alguien contradice el autocuidado porque tus decisiones afectan a otras personas.', 'v', [3], 'La cuarta oración dice que no debes obligar a nadie y que tus decisiones pueden afectar a otros.'),
    LV('literal', 'Dormir de 8 a 10 horas ayuda a la salud de los adolescentes.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que habla de pedir ayuda.', [4], 'La última oración habla de buscar ayuda con un adulto de confianza.')
  ]
});

REPASO.lectura({
  materia: 'biologia', ficha: 'b8', id: 'b8-l1', tema: 't4',
  titulo: 'El condón: una doble protección',
  texto: [
    'Los métodos anticonceptivos evitan o reducen mucho la posibilidad de un embarazo.',
    'Algunos son hormonales, como las píldoras, y otros son de barrera, como el condón.',
    'La mayoría no protege contra las infecciones de transmisión sexual.',
    'El condón, masculino o femenino, es la excepción: previene el embarazo y reduce el riesgo de ITS.',
    'Para que funcione debe usarse bien, estar en buen estado y usarse una sola vez.',
    'Antes de elegir un método conviene consultar a un médico especialista.'
  ],
  explica: {
    q: 'Con tus palabras: ¿por qué el condón es distinto de otros métodos anticonceptivos?',
    modelo: 'Porque, además de prevenir el embarazo, reduce el riesgo de infecciones de transmisión sexual; la mayoría de los otros métodos no protege contra ITS. Debe usarse bien, estar en buen estado y usarse una sola vez.',
    falsas: ['Porque la píldora también protege contra las ITS', 'Porque se puede lavar y reutilizar'],
    claves: [
      { t: 'Previene el embarazo', k: ['embarazo', 'anticonce'], min: 1 },
      { t: 'También reduce el riesgo de ITS', k: ['its', 'infeccion', 'transmision'], min: 1 },
      { t: 'La mayoría de los otros métodos no protege contra ITS', k: ['mayoria', 'otros', 'no protege', 'pildora'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué método previene el embarazo y reduce el riesgo de ITS?', ['El condón', 'La píldora', 'El parche', 'La inyección'], [3], 'La cuarta oración lo dice.'),
    LO('vocabulario', 'En el texto, "excepción" significa…', ['Algo que no sigue la regla general', 'Algo que ocurre siempre', 'Algo que está prohibido', 'Algo que se repite cada día'], [2, 3], 'La mayoría no protege contra ITS, pero el condón sí: es la excepción.'),
    LO('inferencia', 'Antes de elegir un método, ¿qué conviene hacer?', ['Consultar a un médico especialista', 'Preguntar solo a los amigos', 'Elegir el más popular', 'Esperar a tener un problema'], [5], 'La última oración lo recomienda.'),
    LV('literal', 'El condón debe usarse una sola vez.', 'v', [4], 'La quinta oración lo indica.'),
    LV('inferencia', 'La píldora protege contra las infecciones de transmisión sexual.', 'f', [2], 'La mayoría de los métodos, como la píldora, no protege contra las ITS.'),
    LV('literal', 'La vasectomía es un método definitivo.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que dice qué método tiene doble función.', [3], 'La cuarta oración explica que el condón previene el embarazo y reduce el riesgo de ITS.')
  ]
});

REPASO.lectura({
  materia: 'biologia', ficha: 'b9', id: 'b9-l1', tema: 't2',
  titulo: 'Quién causa las ITS',
  texto: [
    'Las infecciones de transmisión sexual las causan distintos agentes.',
    'La sífilis, la gonorrea y la clamidia las producen bacterias.',
    'El herpes genital, el VPH y el VIH las producen virus.',
    'La tricomoniasis la causa un protista y las ladillas son producidas por piojos púbicos.',
    'Por eso el uso correcto y constante del condón, o la abstinencia, es la mejor prevención.'
  ],
  explica: {
    q: 'Con tus palabras: ¿qué tipos de agentes causan las ITS y cómo se previenen?',
    modelo: 'Las ITS las causan bacterias, virus, protistas y piojos púbicos. Se previenen con la abstinencia o con el uso correcto y constante del condón.',
    falsas: ['Todas las ITS las causan solo virus', 'Se previenen con la píldora anticonceptiva'],
    claves: [
      { t: 'Las causan bacterias, virus, protistas o piojos', k: ['bacteria', 'virus', 'protista', 'piojo'], min: 2 },
      { t: 'Se previenen con el condón', k: ['condon', 'preservativo'], min: 1 },
      { t: 'O con la abstinencia', k: ['abstinencia'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué causa el herpes genital?', ['Un virus', 'Una bacteria', 'Un protista', 'Un piojo'], [2], 'La tercera oración dice que el herpes genital lo producen virus.'),
    LO('vocabulario', 'En el texto, "agentes" se refiere a…', ['Lo que produce la infección', 'Las personas que trabajan en una clínica', 'Los medicamentos', 'Los síntomas'], [0, 1], 'Los agentes son bacterias, virus, protistas o piojos que causan las ITS.'),
    LO('inferencia', 'Si una ITS la causa un protista, ¿cuál es?', ['La tricomoniasis', 'La sífilis', 'El VIH', 'Las ladillas'], [3], 'La cuarta oración dice que la tricomoniasis la causa un protista.'),
    LV('literal', 'La sífilis la causa una bacteria.', 'v', [1], 'La segunda oración lo indica.'),
    LV('inferencia', 'Las ladillas son una infección causada por un virus.', 'f', [3], 'Las ladillas las producen piojos púbicos.'),
    LV('literal', 'El VPH puede provocar verrugas y, en algunos casos, cáncer cervical.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que dice cómo prevenir las ITS.', [4], 'La última oración habla del condón y de la abstinencia.')
  ]
});

REPASO.lectura({
  materia: 'biologia', ficha: 'b10', id: 'b10-l1', tema: 't2',
  titulo: 'Calorías y balance de energía',
  texto: [
    'Las calorías miden la energía que los alimentos aportan al cuerpo.',
    'Cada persona necesita una cantidad distinta, según su edad, su sexo y su actividad física.',
    'Si consumes más energía de la que quemas, el cuerpo la almacena y puede producirse obesidad.',
    'Si consumes menos energía de la que quemas, el cuerpo usa sus reservas.',
    'En la ficha, la dieta 1 suma 2 631 kcal y la dieta 2 suma 598 kcal.',
    'Para saber cuánto necesitas conviene consultar a un médico o a un nutriólogo.'
  ],
  explica: {
    q: 'Con tus palabras: ¿cuándo puede producirse obesidad y de qué depende la energía que necesita cada persona?',
    modelo: 'Puede producirse obesidad cuando se consume más energía de la que se quema, porque el cuerpo la almacena. La energía que necesita cada persona depende de su edad, su sexo y su actividad física.',
    falsas: ['Se produce obesidad cuando se consume menos energía de la que se quema', 'Todas las personas necesitan las mismas calorías'],
    claves: [
      { t: 'Más energía consumida que quemada se almacena', k: ['mas energia', 'almacen', 'consum', 'quem'], min: 2 },
      { t: 'Puede producirse obesidad', k: ['obesidad'], min: 1 },
      { t: 'Depende de la edad, el sexo y la actividad física', k: ['edad', 'sexo', 'actividad'], min: 1 }
    ]
  },
  items: [
    LO('literal', '¿Qué miden las calorías?', ['La energía que los alimentos aportan al cuerpo', 'El peso de los alimentos', 'La cantidad de agua de un alimento', 'La temperatura de la comida'], [0], 'La primera oración lo dice.'),
    LO('vocabulario', 'En el texto, "almacena" significa…', ['Guarda para usar después', 'Elimina enseguida', 'Transforma en agua', 'Cuenta las calorías'], [2], 'La tercera oración dice que el cuerpo almacena la energía de más.'),
    LO('inferencia', 'Dos personas de la misma edad pueden necesitar calorías distintas porque…', ['Su actividad física puede ser distinta', 'Tienen distinto color de ojos', 'Viven en casas distintas', 'Tienen distinto nombre'], [1], 'La segunda oración dice que depende de la edad, el sexo y la actividad física.'),
    LV('literal', 'En la ficha, la dieta 1 suma 2 631 kcal.', 'v', [4], 'La quinta oración da ese valor.'),
    LV('inferencia', 'Una persona muy activa suele necesitar más energía que una sedentaria.', 'v', [1], 'La segunda oración dice que la necesidad depende de la actividad física.'),
    LV('literal', 'El sedentarismo es la falta de actividad física regular.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que explica cuándo puede producirse obesidad.', [2], 'La tercera oración dice que consumir más energía de la que se quema puede producir obesidad.')
  ]
});

REPASO.lectura({
  materia: 'biologia', ficha: 'b11', id: 'b11-l1', tema: 't1',
  titulo: 'Agua, refrescos y calcio',
  texto: [
    'El agua hidrata y no agrega calorías.',
    'Los refrescos, en cambio, aportan mucha azúcar.',
    'Se ha observado que beber muchos refrescos se asocia con una menor absorción de calcio.',
    'El calcio es importante para el crecimiento y el desarrollo de los huesos.',
    'En personas mayores, absorber menos calcio puede aumentar el riesgo de osteoporosis y fracturas.',
    'Por eso conviene elegir agua simple como bebida principal.'
  ],
  explica: {
    q: 'Con tus palabras: ¿por qué conviene tomar agua en lugar de refrescos?',
    modelo: 'El agua hidrata y no agrega calorías, mientras que los refrescos aportan mucha azúcar y se asocian con una menor absorción de calcio, que los huesos necesitan para crecer y mantenerse sanos.',
    falsas: ['Los refrescos hidratan mejor que el agua', 'El calcio no sirve en la infancia'],
    claves: [
      { t: 'El agua hidrata y no agrega calorías', k: ['hidrata', 'calorias', 'agua'], min: 2 },
      { t: 'Los refrescos aportan mucha azúcar', k: ['azucar', 'refresco'], min: 1 },
      { t: 'Se asocian con menor absorción de calcio y afectan los huesos', k: ['calcio', 'hueso', 'absorc'], min: 1 }
    ]
  },
  items: [
    LO('literal', 'Según el texto, ¿con qué se asocia beber muchos refrescos?', ['Con una menor absorción de calcio', 'Con huesos más fuertes', 'Con mayor estatura', 'Con una mejor digestión'], [2], 'La tercera oración lo dice.'),
    LO('vocabulario', 'En el texto, "osteoporosis" se relaciona con…', ['Huesos más frágiles', 'Dolor de cabeza', 'Problemas de la vista', 'Mala digestión'], [4], 'La oración la relaciona con fracturas, es decir, con huesos frágiles.'),
    LO('inferencia', '¿Por qué conviene elegir agua simple como bebida principal?', ['Hidrata y no agrega calorías ni azúcar', 'Tiene más calorías que los refrescos', 'Reemplaza al calcio', 'Sirve solo para adultos'], [0, 5], 'El agua hidrata sin calorías, a diferencia de los refrescos con mucha azúcar.'),
    LV('literal', 'El agua hidrata y no agrega calorías.', 'v', [0], 'La primera oración lo dice.'),
    LV('inferencia', 'Tomar muchos refrescos fortalece los huesos.', 'f', [2, 3], 'Se asocian con menor absorción de calcio, que los huesos necesitan.'),
    LV('literal', 'La actividad física de 30 minutos al día ayuda a prevenir la obesidad.', 'n', [], 'Es cierto en la materia, pero este texto no lo menciona.'),
    LE('Toca la oración que habla del riesgo en personas mayores.', [4], 'La quinta oración menciona la osteoporosis y las fracturas en personas mayores.')
  ]
});
