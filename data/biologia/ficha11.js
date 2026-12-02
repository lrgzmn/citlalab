/* BIOLOGÍA · 1.º de secundaria
   Ficha 11: Alimentación responsable (pp. 63 a 68)
   Notas para el docente (verificadas):
   - La tabla del IMC del libro (20 a 24 saludable, 25 a 30 sobrepeso, más de 30 obeso) es de adultos y deja huecos (por ejemplo, 18.5 a 19.9 y 24.1 a 24.9).
     En adolescentes el IMC se interpreta con percentiles para la edad y el sexo, y lo interpreta un médico. Las preguntas usan la tabla del libro y lo aclaran.
   - El ejercicio 6 de la p. 64 (pedir el IMC a los compañeros) no se usa: aquí el IMC se calcula solo con casos ficticios, para no comparar cuerpos.
   - La tabla de la p. 65 dice que dormir menos de 6 o más de 9 horas es un hábito de riesgo, pero el Toma nota de la p. 66 recomienda "un mínimo de ocho horas". Se usa la tabla.
   - La relación entre refrescos y menor absorción de calcio se presenta como asociación, no como causa única.
   Cuentas verificadas: 60 / 1.5² = 26.7; 70 / 1.75² = 22.9; 45 / 1.5² = 20.0; 1.6² = 2.56.
*/
REPASO.agregar({
  materia: 'biologia',
  ficha: { id: 'b11', titulo: 'Ficha 11 · Alimentación responsable', jefe: 'El Mago del Sillón' },
  temas: [
    { id: "t1", nombre: "Agua, refrescos y calcio", icono: "gota" },
    { id: "t2", nombre: "Cómo se calcula el IMC" },
    { id: "t3", nombre: "Lo que el IMC sí dice y lo que no" },
    { id: "t4", nombre: "Hábitos saludables y factores de riesgo" },
    { id: "t5", nombre: "El caso de Juan y cómo cambiar hábitos" },
    { id: "t6", nombre: "Mensajes engañosos y entorno familiar" }
  ],
  preguntas: [

    /* t1 · Agua, refrescos y calcio */
    O("b11-01", "t1", "¿Por qué es más conveniente tomar agua que refrescos?", ["El agua hidrata y no agrega calorías; los refrescos aportan mucha azúcar", "Porque los refrescos hidratan mejor que el agua", "Porque el agua tiene más calorías", "No hay ninguna diferencia"], "El agua hidrata y ayuda a que funcionen el metabolismo y la digestión. Los refrescos aportan calorías adicionales por su azúcar y no quitan la sed.", "Ficha 11, p. 63"),
    VF("b11-02", "t1", "Los refrescos aportan calorías adicionales debido a la gran cantidad de azúcar que contienen.", true, "Verdadero. Esas calorías no vienen con otros nutrimentos.", "Ficha 11, p. 63"),
    VF("b11-03", "t1", "Un refresco quita la sed mejor que el agua.", false, "Falso. Según la ficha, en lugar de hidratar, los refrescos provocan más sed.", "Ficha 11, p. 63"),
    O("b11-04", "t1", "Se ha observado que un alto consumo de refrescos se asocia con...", ["Menor absorción de calcio en los huesos", "Huesos más fuertes", "Mayor estatura", "Mejor digestión"], "La ficha señala esta asociación: el calcio es clave para huesos y dientes.", "Ficha 11, p. 63"),
    O("b11-05", "t1", "Si un niño absorbe menos calcio porque toma muchos refrescos, ¿qué puede pasar?", ["Su crecimiento y desarrollo de los huesos puede verse afectado", "Crecerá más rápido", "No pasa nada, el calcio no sirve en la infancia", "Tendrá más energía"], "Los huesos necesitan fijar calcio mientras crecen.", "Ficha 11, p. 63"),
    O("b11-06", "t1", "En personas mayores, absorber menos calcio puede aumentar el riesgo de...", ["Osteoporosis y fracturas", "Mayor estatura", "Más masa muscular", "Mejor visión"], "La osteoporosis es la fragilidad de los huesos, y con ella aumenta el riesgo de fracturas.", "Ficha 11, p. 63"),
    CM("b11-07", "t1", "Tomar refresco hidrata igual que el agua", ["El agua hidrata; los refrescos aportan azúcar y pueden dar más sed", "Los refrescos hidratan mejor porque tienen sabor", "El agua no hidrata, solo los jugos", "No importa qué se tome"], "El agua es la mejor opción para hidratarse; el azúcar de los refrescos no aporta hidratación adicional.", "Ficha 11, p. 63"),
    CMOK("b11-08", "t1", "El agua ayuda a que varias funciones del cuerpo se hagan bien, como la digestión", "Es correcto: el cuerpo necesita agua para muchas funciones, entre ellas la digestión.", "Ficha 11, p. 63"),

    /* t2 · Cómo se calcula el IMC */
    O("b11-09", "t2", "¿Cómo se calcula el índice de masa corporal (IMC)?", ["Peso en kg dividido entre la estatura en metros al cuadrado", "Estatura dividida entre el peso", "Peso multiplicado por la estatura", "Peso dividido entre la estatura, sin elevarla al cuadrado"], "IMC = peso (kg) ÷ estatura² (m²).", "Ficha 11, p. 63"),
    ORD("b11-10", "t2", "Ordena los pasos para calcular el IMC.", ["Medir peso en kg y estatura en metros", "Elevar al cuadrado la estatura", "Dividir el peso entre ese resultado", "Comparar con la tabla"], "Primero los datos, luego A², después la división y al final la comparación.", "Ficha 11, p. 63"),
    O("b11-11", "t2", "¿Cuánto es la estatura al cuadrado de una persona que mide 1.60 m?", ["2.56", "3.20", "1.60", "0.256"], "1.60 × 1.60 = 2.56.", "Ficha 11, p. 63"),
    O("b11-12", "t2", "Caso ficticio: una persona de 60 kg mide 1.50 m. ¿Cuál es su IMC?", ["26.7", "40.0", "90.0", "30.0"], "1.5² = 2.25 y 60 ÷ 2.25 = 26.7. Según la tabla del libro, está en el rango de sobrepeso (25 a 30).", "Ficha 11, p. 63"),
    O("b11-13", "t2", "Caso ficticio: una persona de 70 kg mide 1.75 m. ¿Cuál es su IMC?", ["22.9", "40.0", "12.2", "52.5"], "1.75² = 3.0625 y 70 ÷ 3.0625 = 22.9, dentro del rango saludable (20 a 24) de la tabla del libro.", "Ficha 11, p. 63"),
    O("b11-14", "t2", "Caso ficticio: una persona de 45 kg mide 1.50 m. ¿Cuál es su IMC?", ["20.0", "30.0", "67.5", "10.0"], "45 ÷ 2.25 = 20.0.", "Ficha 11, p. 63"),
    VF("b11-15", "t2", "Según la tabla del libro, un IMC mayor a 30 se considera obesidad.", true, "Verdadero. La tabla también marca 25 a 30 como sobrepeso y 20 a 24 como saludable.", "Ficha 11, p. 63"),
    O("b11-16", "t2", "Según el libro, ¿qué IMC se considera bajo peso en jóvenes?", ["Menor a 18.5", "Menor a 16", "Menor a 20", "Menor a 22.5"], "El libro marca menor a 18.5. En adolescentes, el médico lo interpreta con tablas de percentiles.", "Ficha 11, p. 64"),

    /* t3 · Lo que el IMC sí dice y lo que no */
    O("b11-17", "t3", "¿Qué indica realmente el IMC?", ["Si hay una proporción congruente entre el peso y la estatura", "Exactamente cuánta grasa tiene una persona", "Si una persona es buena o mala", "Qué enfermedades tendrá"], "Es una referencia inicial para detectar posible sobrepeso, no un diagnóstico.", "Ficha 11, p. 64"),
    VF("b11-18", "t3", "El IMC indica exactamente cuánta grasa tiene una persona.", false, "Falso. Es un método de referencia inicial, no un procedimiento exacto.", "Ficha 11, p. 64"),
    O("b11-19", "t3", "Una persona atlética y muy musculosa puede tener un IMC alto sin padecer obesidad porque...", ["El músculo pesa más que la grasa en el mismo volumen", "El músculo no pesa", "El IMC solo mide la estatura", "Las personas atléticas no tienen peso"], "El músculo tiene más peso por unidad de volumen, así que el IMC puede subir sin que haya exceso de grasa.", "Ficha 11, p. 64"),
    O("b11-20", "t3", "Además del IMC, ¿cómo se puede saber con más precisión si hay exceso de grasa?", ["Con estudios de un médico o nutriólogo, o midiendo cintura y cuello", "Mirando a la persona", "Preguntando a los compañeros", "Pesándose cada hora"], "Un especialista usa otros estudios y medidas, por ejemplo de cintura y cuello.", "Ficha 11, p. 64"),
    CM("b11-21", "t3", "Mi IMC salió alto, así que seguro tengo mucha grasa", ["El IMC es solo una referencia; un médico o nutriólogo lo confirma con otros estudios", "El IMC siempre acierta", "Si es alto, no hay que hacer nada", "El IMC mide el músculo y no el peso"], "Un valor fuera del rango es motivo para consultar a un profesional, no un diagnóstico.", "Ficha 11, p. 64"),
    VF("b11-22", "t3", "Comparar el IMC con el de los compañeros sirve para decidir quién está más sano.", false, "Falso. Cada cuerpo es distinto y el IMC es solo una referencia. No se usa para comparar ni para burlarse; en clase se calcula con casos ficticios.", "Ficha 11, p. 64"),

    /* t4 · Hábitos saludables y factores de riesgo */
    O("b11-23", "t4", "¿Cuánta actividad física se recomienda como mínimo?", ["30 minutos al día", "5 minutos a la semana", "Solo los fines de semana", "Ninguna si se come sano"], "La ficha recomienda al menos 30 minutos diarios (y el crucigrama la ubica 5 días a la semana).", "Ficha 11, pp. 63 y 65"),
    O("b11-24", "t4", "Según la tabla de la ficha, ¿qué hábito de descanso es de riesgo?", ["Dormir menos de seis horas al día o más de nueve", "Dormir ocho horas", "Dormir la noche entera", "Dormir y descansar los fines de semana"], "La tabla marca como riesgo dormir menos de seis horas o más de nueve al día.", "Ficha 11, p. 65"),
    O("b11-25", "t4", "¿Cuál es un hábito de riesgo en la alimentación?", ["Consumir en exceso alimentos procesados ricos en grasas y azúcares", "Comer verduras y frutas", "Tomar agua simple", "Comer porciones moderadas"], "Los alimentos procesados en exceso aportan muchas calorías y pocos nutrimentos.", "Ficha 11, p. 65"),
    O("b11-26", "t4", "¿Cuál de estos es un factor protector?", ["Mantener relaciones sociales y afectivas saludables", "El aislamiento social", "El estrés crónico sin control", "La vida sedentaria"], "Un factor protector disminuye la probabilidad de enfermar.", "Ficha 11, p. 65"),
    O("b11-27", "t4", "¿Qué diferencia hay entre un factor de riesgo y un factor protector?", ["El de riesgo aumenta la probabilidad de enfermar; el protector la disminuye", "Son lo mismo", "El de riesgo siempre causa una enfermedad", "El protector solo sirve en adultos"], "Un factor de riesgo no garantiza enfermar, solo aumenta la probabilidad.", "Ficha 11, p. 65"),
    VF("b11-28", "t4", "Monitorear los niveles de azúcar en sangre es un hábito saludable.", true, "Verdadero. Según la tabla, el monitoreo es parte de los hábitos saludables.", "Ficha 11, p. 65"),
    VF("b11-29", "t4", "El estrés crónico y descontrolado es un factor de riesgo.", true, "Verdadero. Controlar el estrés es un hábito saludable.", "Ficha 11, p. 65"),
    CM("b11-30", "t4", "Si como sano, ya no necesito moverme", ["Alimentación y actividad física se complementan para prevenir obesidad y diabetes", "Moverse solo sirve para bajar de peso", "La actividad física hace daño a la salud", "Comer sano reemplaza dormir"], "Los hábitos saludables incluyen alimentarse bien, hacer ejercicio, descansar y manejar el estrés.", "Ficha 11, p. 63"),

    /* t5 · El caso de Juan y cómo cambiar hábitos */
    O("b11-31", "t5", "En el caso de Juan, ¿qué tipo de alimentos solía comer?", ["Alimentos procesados, frituras y dulces", "Frutas y verduras frescas", "Carnes magras y granos integrales", "Solo agua y fruta"], "Juan llevaba años con una alimentación poco saludable y una vida sedentaria.", "Ficha 11, p. 66"),
    O("b11-32", "t5", "¿Qué enfermedades pudo desarrollar Juan si no cambiaba sus hábitos?", ["Diabetes tipo 2 y obesidad", "Hipertensión pulmonar y cáncer de mama", "Escorbuto y ceguera nocturna", "Ninguna"], "El médico le informó que tenía alto riesgo de diabetes tipo 2 y obesidad.", "Ficha 11, p. 66"),
    O("b11-33", "t5", "¿Qué cambios hizo Juan?", ["Hizo ejercicio, comió más frutas y verduras y redujo procesados y dulces", "Dejó de comer por completo", "Solo tomó vitaminas", "Se cambió de médico"], "Como resultado, su peso empezó a bajar lentamente y se siente con más energía.", "Ficha 11, p. 66"),
    O("b11-34", "t5", "¿Qué botana saludable podría elegir entre comidas?", ["Fruta fresca, nueces, semillas o yogur natural sin azúcar", "Frituras y dulces", "Refresco de dieta", "Pan dulce"], "Las botanas saludables aportan nutrimentos y pocas calorías vacías.", "Ficha 11, p. 66"),
    O("b11-35", "t5", "¿Qué recomendación ayuda más a cambiar un hábito?", ["Establecer pequeñas metas alcanzables y construir sobre ellas", "Cambiar todo de golpe", "Ignorar los gustos de la persona", "Esperar a enfermarse"], "Las metas pequeñas y realistas son más fáciles de mantener.", "Ficha 11, p. 66"),
    VF("b11-36", "t5", "Para cambiar un hábito conviene hacer cambios drásticos de una sola vez.", false, "Falso. Funciona mejor avanzar con metas pequeñas y celebrar los logros.", "Ficha 11, p. 66"),
    O("b11-37", "t5", "Según el Toma nota, ¿por cuántos días consecutivos conviene practicar un hábito nuevo para que forme parte de la rutina?", ["30 días", "3 días", "1 día", "1 año"], "La ficha propone practicarlo por treinta días consecutivos.", "Ficha 11, p. 66"),
    CMOK("b11-38", "t5", "Juan se siente con más energía porque cambió su alimentación y se mueve a diario", "Es correcto: el ejercicio diario y la mejor alimentación le dieron más energía y vitalidad.", "Ficha 11, p. 66"),

    /* t6 · Mensajes engañosos y entorno familiar */
    O("b11-39", "t6", "¿Dónde se observa la desinformación sobre remedios exagerados para bajar de peso?", ["En medios de comunicación y publicidad", "Solo en los libros de texto", "Solo en el consultorio médico", "En ningún lugar"], "Televisión, radio, revistas, películas, publicidad y redes difunden estereotipos y remedios milagro.", "Ficha 11, p. 68"),
    VF("b11-40", "t6", "Los remedios exagerados para bajar de peso suelen ser ineficaces.", true, "Verdadero. Por eso conviene preguntar a un médico o nutriólogo y no dejarse llevar por la propaganda.", "Ficha 11, p. 68"),
    O("b11-41", "t6", "¿Por qué es importante que los alimentos sean variados en una dieta?", ["Cada alimento aporta nutrimentos distintos que se complementan", "Porque un solo alimento tiene todos los nutrimentos", "Porque así se come más", "Para gastar menos"], "Ningún alimento aporta todos los nutrimentos que necesita el cuerpo.", "Ficha 11, p. 68"),
    O("b11-42", "t6", "¿Qué dos alimentos forman parte de una dieta equilibrada?", ["Queso y melón", "Pan dulce y dulces", "Refresco y pastelitos", "Frituras y helado"], "Los lácteos y las frutas son ejemplos de alimentos de una dieta equilibrada.", "Ficha 11, p. 68"),
    O("b11-43", "t6", "¿Cuáles son dos enfermedades relacionadas con el sobrepeso?", ["Diabetes mellitus e hipertensión", "Escorbuto y ceguera nocturna", "Anemia y caries", "Resfriado y varicela"], "El sobrepeso aumenta el riesgo de diabetes mellitus e hipertensión, entre otras.", "Ficha 11, p. 68"),
    O("b11-44", "t6", "¿Qué acción fomenta hábitos saludables en la familia y la comunidad?", ["Promover la actividad física y la alimentación saludable", "Ofrecer comida rápida y bebidas azucaradas", "Limitar el acceso al agua potable", "No hablar del tema"], "El entorno familiar y comunitario influye en los hábitos de cada persona.", "Ficha 11, p. 68"),
    CM("b11-45", "t6", "Para bajar de peso lo mejor es dejar de comer", ["Conviene una alimentación variada, actividad física y orientación de un especialista, pensando en la salud y no solo en la apariencia", "Hay que comer solo una vez al día", "Basta con tomar un té milagroso", "Hay que evitar el agua"], "Dejar de comer o seguir remedios milagro pone en riesgo la salud.", "Ficha 11, p. 68")
  ]
});
