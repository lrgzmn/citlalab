# Citlalab · Cuida a tu mascota repasando ciencias

App web para repasar Biología, Física y Química. Cada materia tiene su mascota (Atomín, Neurín y Matracín, con versión niña y niño). Cada una empieza como algo real de su materia (Física: un átomo de hidrógeno; Biología: una célula madre neural; Química: un matraz con un cristal semilla), se transforma en su primer repaso y evoluciona poco a poco mientras el cuarto se llena con lo que van desbloqueando. El avance se guarda solo en el dispositivo de cada estudiante.

No tiene cuentas, anuncios, compras ni rastreadores. Funciona sin internet después de la primera visita y se puede "instalar" en el celular desde el navegador.

## Cómo se publica en GitHub Pages (todo desde el navegador)

1. Entra a github.com, crea un repositorio nuevo (por ejemplo `citlalab`) y márcalo como **Public**.
2. En el repositorio pulsa **Add file → Upload files**. Descomprime este zip y arrastra **todo su contenido** (las carpetas `css`, `js`, `data`, `icons` y los archivos sueltos, incluido `.nojekyll`). Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y guarda.
4. En uno o dos minutos la app queda en `https://TU-USUARIO.github.io/citlalab/`. Comparte esa dirección con los estudiantes.

## Cómo agregar una ficha (pasada o futura)

1. Copia `data/PLANTILLA_ficha.js`, cámbiale el nombre (por ejemplo `data/biologia/ficha3.js`) y llena las preguntas. Se escribe una pregunta por línea; las instrucciones están dentro del archivo.
2. Abre `data/lista.js` y agrega **una línea** con la ruta del archivo nuevo.
3. Sube los dos archivos a GitHub (Add file → Upload files, o el lápiz para editar). En `sw.js` cambia el número de `VERSION` para que los celulares reciban la actualización.
4. Comprueba que todo esté bien abriendo la app con `?revisar=1` al final de la dirección: muestra cuántas preguntas tiene cada ficha y avisa de cualquier error de escritura.

Las fichas nuevas aparecen solas en el repaso, en el progreso de cada estudiante y con su propio reto final. Si cambias las preguntas de una ficha, el avance de los estudiantes se conserva.

## Duelo (versión 9-17)

En **Jugar → Duelo** hay dos modos, sin internet y sin cuentas. **Dos jugadores, un celular**: los dos contestan la misma pregunta por turnos (en rondas alternas empieza el otro) y no se dice quién acertó hasta que contestan los dos; esta partida no cambia el avance de nadie. **Reto por código**: una persona crea un reto y le dice el código a su rival (por ejemplo `B 11 4821 37`: letra de la materia, número de ficha o 00 si es toda la materia, número del reto y un dígito de control). Las dos apps arman las mismas 8 preguntas a partir del código; cada quien juega en su celular (aquí sí suman puntos y repaso) y al final se intercambian el código de resultado para ver quién ganó (primero aciertos, luego tiempo). Si las apps tienen contenidos distintos, el control avisa que hay que actualizar. El código de una materia solo se acepta en la mascota de esa materia. Archivo: `js/duelo.js`.

## Tema de la semana

En `data/semana.js` pones, para cada materia, el tema que vieron en clase esta semana (por ejemplo `fisica: 'f7.t3'`). Ese tema vale puntos dobles. Para quitarlo, déjalo en `null`.

## Cómo avanzan los estudiantes

- **Forma inicial → Brote → Joven → Sabiduría** con 15, 300 y 1200 puntos. La primera transformación es rápida a propósito (3 aciertos, en el primer minuto) para llamar la atención; después cuesta más: una ruta de hoy completa da unos 50 a 60 puntos, así que Joven llega en aproximadamente una semana de uso diario y Sabio en cerca de un mes. Hay un tope de 150 puntos por materia y por día (`XP_DIA_MAX`) para que nadie "cultive" puntos repitiendo preguntas. Los números se ajustan en `js/catalogo.js` (`XP_ETAPA`, `XP_DIA_MAX` y `PTS`). En la forma inicial el avance se ve así: el electrón del átomo salta a órbitas mayores (modelo de Bohr), a la célula le brotan dendritas y un axón, y el cristal del matraz crece. Los textos de cada una están en `MAT[materia].orig` (`js/catalogo.js`) y el dibujo en `origenMk` (`js/art.js`). Los números se ajustan en `js/catalogo.js` (`XP_ETAPA` y `PTS`).
- Cada pregunta acertada sube su "caja" de dominio. Un **tema dominado** es aquel donde se domina al menos el 80 % de sus preguntas. Dominar temas desbloquea objetos del cuarto, ropa, colores y el reto final de la ficha.
- Lo desbloqueado **no se pierde**. Los objetos del cuarto se colocan solos al ganarlos.
- La racha aguanta un día sin entrar. La mascota nunca se enferma ni muere: con los días solo baja un poco su hambre y su felicidad hasta un mínimo.
- En Ajustes cada estudiante puede copiar un **código de respaldo** para pasar su avance a otro dispositivo o recuperarlo.

## Lectura científica (comprensión lectora)

En el inicio de cada materia aparece la tarjeta **Lectura científica**. Cada lectura es un texto muy corto (60 a 90 palabras) para empezar poco a poco; se queda a la vista mientras el estudiante responde. Se practican cinco habilidades: entender lo que dice el texto, deducir lo que no está escrito, palabras en contexto, encontrar la oración que prueba algo y ordenar ideas. Hay preguntas de "verdadero, falso o el texto no lo dice", que enseñan a responder solo con lo que el texto afirma. Al corregir, la app resalta en el texto las oraciones que respaldan la respuesta.

- Al final de cada lectura hay un paso opcional, **Explícalo con tus palabras**: el estudiante tiene que escribir con sus propias palabras (aquí no hay botón de escuchar ni se puede saltar), compara con una respuesta modelo y se autoevalúa con tus ideas clave. No da puntos y lo que escribe no se guarda.
- Los puntos de una lectura se ganan **una vez por día**; practicar de nuevo es libre pero sin puntos, para que nadie se "agote" repitiendo.
- Si el dispositivo tiene voz en español, aparece el botón **Escuchar** (lee el texto oración por oración, marcando la que va leyendo). No usa micrófono ni permisos.
- El progreso por habilidad aparece en **Progreso → Mi comprensión lectora** y en el resumen para docentes.
- Para agregar una lectura: copia `data/PLANTILLA_lectura.js`, llénala y agrega su archivo a `data/lista.js` (después del archivo de su ficha). Las instrucciones están dentro de la plantilla. Las lecturas se cuentan aparte del banco de preguntas: no afectan el dominio de los temas.

## Reporte para la familia y panel docente

En **Ajustes → Reporte para mi familia**, cada estudiante puede escribir su nombre y grupo (opcional, se guarda solo en su dispositivo) y copiar un texto escrito para sus papás o tutores: constancia de la semana, porcentaje de aciertos, temas que domina, temas en los que conviene apoyarle, avance en comprensión lectora y una sugerencia para conversar en casa. El tono es positivo y sin tecnicismos. El estudiante se lo pasa a su familia y, cuando tú lo solicites, la familia te lo manda por WhatsApp. La app no envía nada por sí sola.

Al final del reporte va una línea que empieza con `R1:` (el código para docentes). Abre `maestro.html` (en tu computadora, o en la misma dirección de GitHub Pages) y pega varios reportes: la página arma el mapa de dominio por estudiante y tema, las preguntas que más se fallan, la comprensión lectora del grupo y los estudiantes a quienes dar seguimiento, y puede descargar todo en CSV. Los reportes se guardan solo en tu navegador; no se sube nada a internet. Si una familia te manda un reporte más reciente del mismo estudiante, se queda el nuevo.

## Perfiles en un mismo dispositivo

En **Ajustes → ¿Quién está usando la app?** se pueden agregar varios perfiles (por ejemplo, hermanos que comparten un celular). Cada perfil tiene su mascota, su cuarto y su avance. El primer perfil conserva el avance que ya existía.

## Explicaciones por opción incorrecta

Cuando un estudiante se equivoca, además de la respuesta correcta puede ver por qué su opción no era. Se escribe en un archivo aparte (`data/fisica/ficha7_porque.js` es el ejemplo) y es opcional.

Desde la versión 9-19 todas las preguntas de opción tienen esa explicación: Biología fichas 1 a 11 (`data/biologia/porque.js`), Física fichas 1 a 6 y 8 a 10 (`data/fisica/porque2.js`), Física ficha 7 (`data/fisica/ficha7_porque.js` y `ficha7_porque2.js`) y Química fichas 1 a 10 (`data/quimica/porque.js`). También hay una lectura científica por cada ficha de las tres materias (`data/*/lecturas2.js`, además de `lecturas.js` y `ficha7_lecturas.js`).

## Corrige a tu mascota

Un juego (y un tipo de pregunta, `CM` y `CMOK`) donde la mascota dice algo con un error típico y el estudiante la corrige. Explicar el error de otro es una de las formas de aprender más eficaces. Aparece en la pestaña Jugar cuando una ficha tiene al menos 4 de estas preguntas.

## Accesibilidad

La app se revisó con la herramienta automática axe-core en todas sus pantallas (contraste, estructura, nombres de botones y tamaños táctiles de al menos 44 px sin hallazgos), y con teclado: todo se puede hacer sin ratón, el foco pasa a la nueva pregunta y lo correcto/incorrecto se marca también con símbolos, no solo con color. Respeta la preferencia de "menos movimiento" del dispositivo, tiene letra grande y las lecturas se pueden escuchar. Dos juegos dependen de la vista y del movimiento (Dónde está la mascota y Hora de dormir); son opcionales y todo el contenido de estudio se puede hacer sin ellos. Falta probar con un lector de pantalla real (TalkBack o VoiceOver) y con estudiantes con necesidades específicas.

## Accesibilidad y apoyos para todos (Ajustes → Accesibilidad)

- **Tema (Ajustes → Tema)**: Automático (sigue el modo claro o noche del celular), Neutro (fondo crema, el predeterminado de día), Claro (blanco azulado) y Noche (fondo azul marino, con el cuarto de la mascota también en versión nocturna). Los colores de cada materia se mantienen en los tres. La elección se guarda solo en el dispositivo. Con alto contraste siempre se usa fondo blanco.
- **Alto contraste**: texto negro sobre blanco, bordes marcados y un azul fuerte para todas las materias (cumple el contraste reforzado 7:1 en las pantallas principales).
- **Tipo de letra**: Normal, "Fácil de leer" (Atkinson Hyperlegible, pensada para que cada letra se distinga de las demás, útil para baja visión o lectura cansada, con más espacio entre letras y palabras) y "Dislexia" (OpenDyslexic, con más espacio). La evidencia sobre las letras especiales es mixta; lo que más ayuda es el espacio, y por eso las dos opciones lo aumentan. Las fuentes van dentro de la app (`fonts/`, licencia SIL Open Font) y funcionan sin internet.
- **Leer preguntas en voz alta**: botón "Escuchar la pregunta" y "Escuchar la explicación", y un ajuste para que se lean solas. Solo se usan voces en español que ya viven en el dispositivo (nada se manda a ningún servidor); si no hay una, los botones no aparecen.
- **Juegos tranquilos**: en el premio "Dónde está la mascota" hay menos cambios, los vasos y el paseo en kart van más despacio. La voz también habla más lento.
- **Elegir en vez de escribir**: en "Explícalo con tus palabras" el estudiante puede tocar las ideas correctas (entre ideas falsas) en lugar de teclear. Siempre hay un enlace para cambiar de modo. Requiere agregar `falsas` en cada lectura (ver `data/PLANTILLA_lectura.js`).
- **Dibujos en las preguntas**: cada tema puede llevar un dibujo (`icono` en la plantilla de ficha). Son decorativos: la pregunta se entiende solo con el texto. Se pueden quitar en Ajustes.
- El acierto y el error nunca dependen solo del color (llevan ✓/✗ y texto).
- Esto aplica varios principios del Diseño Universal para el Aprendizaje (DUA), pero no sustituye la valoración de un especialista ni los apoyos que cada estudiante con NEE necesite.

## Ruta de hoy y práctica espaciada
Cada pregunta tiene una **fecha de próximo repaso**: si se contesta bien, vuelve en 3, 7 o 14 días según la caja a la que llegó; si se falla, vuelve mañana. El botón principal de la pantalla de inicio (y la tarjeta "Ruta de hoy") arma una ruta corta de hasta 6 preguntas (versión 9-35; antes eran hasta 12, y así es más fácil llegar a una ronda perfecta, que desbloquea los premios): primero lo que toca recordar y, además, un poco de lo nuevo (al menos 3 preguntas nuevas al día, aunque haya muchas por recordar, y hasta 6 si no hay nada que recordar; lo nuevo se presenta tema por tema: primero el de la semana y luego en el orden de la ficha). Al completarla se gana un bono de 10 XP una vez al día y la ruta queda "Completada" hasta que haya algo que repasar. Si ya no toca nada, el botón ofrece 5 preguntas extra de práctica libre. Para probarlo sin esperar días, usa el botón "Día siguiente" del panel de pruebas (`?demo=1`).

## Seguridad al responder (lo sé, dudo, adiviné)
En el repaso y la ruta, después de elegir una respuesta y **antes** de ver si fue correcta, el estudiante marca "Lo sé", "Dudo" o "Adiviné". Decir la verdad nunca cuesta puntos. Acertar adivinando da los mismos puntos pero no sube de caja y la pregunta vuelve mañana; acertar con dudas vuelve en la mitad del tiempo; fallar estando seguro se anota como una idea confundida y vuelve mañana (ver "hipercorrección"). El reporte familiar y el panel docente (`maestro.html`) muestran cuántas veces estuvo seguro y se equivocó, y en qué preguntas. Se puede apagar en Ajustes. No se pregunta en los juegos ni en el reto final, para no presionar.

## Sellos y títulos
Cada ficha tiene un sello (una medalla con su número). Se gana cuando el estudiante domina la mitad de los temas de esa ficha (el mismo requisito que para desbloquear el reto final). Un sello ganado nunca se pierde. Según cuántos sellos junta en una materia, el estudiante recibe un título: Aprendiz, Explorador, Investigador, Experimentador, Científico, Gran científico y Leyenda de la ciencia. Los títulos y cuántos sellos pide cada uno están en `js/catalogo.js` (`TITULOS`); ajústalos cuando sepas cuántas fichas tendrá cada materia. Se ven en Inicio (debajo del nombre) y en Progreso (sección "Mis sellos"). El reporte para la familia y el panel docente incluyen el número de sellos.

## Ícono de la app
El ícono es un átomo sonriente sobre fondo azul marino (`icons/`). Hay versión normal, versión adaptable para Android (`icon-maskable-512.png`) y la de iPhone (`apple-touch-icon.png`).

## Respaldo del avance
En Ajustes, "Descargar mi respaldo" baja un archivo `.json` a **tu propio dispositivo** (incluye a todos los perfiles del dispositivo). "Restaurar desde archivo" lo recupera, mostrando antes un resumen y pidiendo confirmación. También existe la opción de copiar un código de texto. La app recuerda la fecha del último respaldo y, si pasan más de 14 días, ofrece una tarjeta amable para respaldar (sin culpas).

## Privacidad y seguridad para niñas y niños
- No hay cuentas, anuncios, compras, cookies, rastreadores ni enlaces a otros sitios.
- La app **no se conecta a internet para nada**: la política de seguridad del navegador (`Content-Security-Policy`, en `index.html` y `maestro.html`) bloquea cualquier conexión externa (`connect-src 'none'`), formularios, marcos y objetos incrustados.
- **Respaldo y archivos**: la app solo guarda un archivo de respaldo (.json) o lee uno que el estudiante elige. Antes de leerlo comprueba que sea .json o .txt y de menos de 1 MB; fotos, videos, audios u otros tipos se rechazan sin abrirse, y la app no puede ver ningún otro archivo del dispositivo.
- **Quién aloja la página**: GitHub Pages. La app no envía datos a nadie, pero GitHub, como cualquier sitio web, puede registrar visitas técnicas (como la dirección IP); no ve nombres ni avance.
- **No pide permisos por sí sola**: no usa ubicación, cámara, micrófono, notificaciones, contactos, portapapeles de lectura ni almacenamiento persistente. **Única excepción (desde la versión 9-20)**: el *Laboratorio de bolsillo* (Jugar) puede leer el acelerómetro y el giroscopio (sensores de movimiento; nunca el micrófono), pero solo después de que la persona toca "Activar sensor" y acepta el permiso de su celular. Los datos se muestran al instante y no se envían a ningún lado; lo único que se guarda, en el propio celular, es la mejor marca de cada herramienta (un número y la fecha) y los ajustes de sensibilidad. Los sensores se apagan al salir de esa pantalla, al tocar "Detener" o al cambiar de app. Si se rechaza el permiso, todo lo demás funciona igual. Solo guarda el avance en el propio navegador (`localStorage`). El único acceso a archivos es el que el estudiante inicia al elegir "Restaurar desde archivo".
- La lectura en voz alta usa únicamente voces en español que están instaladas en el propio dispositivo; las voces que funcionan en línea se descartan y, si no hay una local, los botones de escuchar no aparecen.
- Los datos viven solo en el dispositivo. El nombre del estudiante es opcional y solo aparece en el reporte que la familia decide compartir.
- Revisión automática: una prueba recorre la app registrando cualquier llamada a ubicación, micrófono, cámara, permisos, notificaciones, almacenamiento persistente, portapapeles, red o cookies. En la revisión de la versión 9-19 hubo cero; desde la 9-20 se esperan únicamente las lecturas de los sensores de movimiento del Laboratorio de bolsillo, y solo después de tocar "Activar sensor".
- Esto no sustituye el aviso de privacidad de tu escuela; si tu escuela lo pide, la información de arriba sirve para redactarlo.

## Música y sonidos (9-28)

La app tiene música tranquila de fondo y sonidos suaves, todo generado con código dentro del teléfono (`js/musica.js` y `js/sfx.js`): no hay archivos de audio, no usa internet y funciona en modo avión. Cada materia tiene su propio ambiente: Biología cálida, Física luminosa y Química misteriosa. La música nunca se repite igual.

- **Botón de bocina** (arriba, junto a Ajustes): silencia sonidos y música a la vez; al tocarlo de nuevo vuelve a lo que estaba antes.
- **Ajustes → Sonido y movimiento**: "Sonidos" y "Música tranquila" se activan por separado y la música tiene volumen propio.
- La música no suena hasta el primer toque (los navegadores no lo permiten antes), se detiene al salir de la app o cuando la mascota duerme, baja de volumen mientras se contestan preguntas y casi se apaga mientras la app lee en voz alta.
- Para quien quiere escuchar su propia música: con sonidos y música apagados, la app no toca el audio del teléfono, así no interrumpe lo que esté sonando.
- Quien ya tenía los sonidos apagados antes de esta versión no estrena la música encendida.

## Otras adecuaciones de 9-28

- Los dos botones principales del inicio ("Repasar para crecer" y "Jugar") quedan fijos pegados al borde de arriba del menú en cualquier celular en vertical (desde la 9-38 también en pantallas altas, como las del iPhone; desde la 9-39 sin rendija entre los botones y el menú), para no tener que bajar a buscarlos.
- La etiqueta "Nuevo" de los juegos desaparece cuando la persona ya lo jugó.
- Nuevo apartado **Ajustes → Para familias y docentes** (privacidad, contenido y convivencia, tiempo de uso y cómo conocer el avance de un estudiante).
- Recordatorio amable de descanso al terminar una actividad cuando llevan más de 25 minutos usando la app (como máximo uno cada 25 minutos).

## Juegos

Cada materia tiene su lista de juegos en la pestaña **Jugar**. No necesitan datos extra, salvo "Armar el átomo":

- **Verdadero o falso** (tarjetas que se arrastran): usa las preguntas de verdadero o falso de las fichas. Cada partida es de 6 tarjetas (versión 9-35).
- **Armar el átomo**: se configura en `data/fisica/juegos.js`.
- **Corrige a tu mascota**: la mascota "se equivocó" y el estudiante la ayuda a corregirse (preguntas marcadas como error común).
- **Plato del Bien Comer** (Biología), **Neurona y sinapsis** (Biología), **Separar la mezcla** y **Preparar la disolución** (Química), **Convierte la unidad**, **Cambios de estado** y **Línea del tiempo del átomo** (Física): juegos de simulación de cada materia; se configuran en `data/<materia>/juegos.js`.
- **Mini laboratorio**: una simulación para experimentar con la materia.
- **Álbum de cartas**: una carta con dato curioso por cada ficha repasada.
- **Duelo**: reta a un compañero, por turnos en un celular o con un código.
- **Hora de dormir**: se abre desde el botón "Dormir" de la mascota; funciona siempre, incluso antes de que haya fichas. Solo da felicidad, no puntos de nivel.
- **Premios de ronda perfecta** (9-27, ampliado en 9-29): no están en la lista de juegos. Cuando una ronda de preguntas sale perfecta (repaso, ruta, verdadero o falso, alimenta a tu mascota, plato, neurona, separar, disolución, conversiones, línea del tiempo, lectura o átomo), la pantalla de resultados ofrece dos premios para elegir. Los dos solo dan felicidad (no puntos ni nivel) y no hay nada que perder. La "Lluvia de respuestas" se quitó en 9-27.
  - **Dónde está la mascota**: 3 rondas siguiendo los vasos.
  - **Paseo en kart** (9-29, `js/paseo.js`): manejo libre de unos 45 segundos por un camino en perspectiva, sin preguntas, sin rivales y sin perder. Se dirige con los botones Izquierda y Derecha, deslizando el dedo sobre la pista o con las flechas del teclado. Salirse del camino solo va más despacio; tres estrellas seguidas dan turbo (una sola llama). Con "Juegos tranquilos" va más lento y con "Reducir movimiento" no hay turbo animado. Todo se dibuja con código, sin imágenes ni internet.

- **Alimenta a tu mascota**: arrastra la respuesta correcta hasta la boca (o tócala). Desde la 9-20 la mascota se queda fija arriba mientras se baja a ver las respuestas.
- **Gran premio de mascotas** (9-23 a 9-28): se retiró en 9-29. Las otras mascotas eran simuladas porque la app no tiene servidor, así que no había carrera real. Se reemplazó por el premio "Paseo en kart" (manejo libre), arriba.
- **Laboratorio de bolsillo** (9-20, ampliado en 9-36; `js/sensores.js` es el marco y `js/bolsillo.js` las herramientas nuevas): 18 herramientas, **6 por materia**, para que ninguna materia quede con más que otra. Se elige la materia arriba y cada una tiene las suyas:
  - **Física**: acelerómetro, ¿cuánto salto?, giro, péndulo, inclinómetro y sismógrafo de mesa (este último se conecta con la guía del detector sísmico).
  - **Biología**: contador de pasos, equilibrio, mi pulso, mi respiración, punto ciego y memoria de dígitos (ligadas a la Ficha 1: sistema nervioso).
  - **Química**: densidad, concentración, cucharadas y gramos, cronómetro de reacciones, escala de pH y ebullición y altura (Fichas 4, 8 y 9 y la guía de calidad del agua).
  - Siete usan el sensor de movimiento (se activan con un toque y piden permiso al celular); las otras once usan solo toques en la pantalla. Química no usa sensores a propósito: es la materia donde menos sentido tiene medir el movimiento del celular.
  - Cada herramienta pide primero una **predicción** (el alumno elige entre tres opciones antes de medir) y después la compara con lo medido. Tiene 3 retos, una explicación de «qué estoy midiendo» y una nota de «qué tan exacto es».
  - Se guarda la **mejor marca** en salto, pasos, equilibrio (un pie) y memoria de dígitos: solo un número y la fecha, sin datos personales.
  - Funciona sin internet. La altura del salto se calcula con h = g·t²/8 a partir del tiempo en el aire.
  - **Calibración**: el salto y los pasos son estimaciones y cambian según el celular y dónde se lleve. Cada herramienta tiene en «Ajustar para tu celular» una opción de sensibilidad (y el inclinómetro, «Poner en cero»). Los sensores se probaron con datos simulados, no con celulares reales; antes de presentarlos como medida, haz esta comprobación con 2 o 3 celulares de tus alumnos: (1) acelerómetro quieto sobre la mesa: debe marcar entre 9.6 y 10.0 m/s²; (2) pasos: camina 20 pasos contándolos y compara (si difiere más de 3, cambia la sensibilidad); (3) inclinómetro sobre una mesa plana: debe marcar menos de 2°, si no usa «Poner en cero»; (4) salto: compara con una marca en la pared (cinta métrica) y recuerda que es solo para comparar saltos propios; (5) péndulo, pulso y respiración se prueban con un cronómetro aparte.

Ningún juego usa la cámara, el micrófono ni la ubicación. Todos se juegan tocando la pantalla, salvo el Laboratorio de bolsillo, que además lee el movimiento del celular si la persona lo permite.

## Identidad, personajes y ambientes (versión 9-32)

- **Nombre y estrella**: el nombre "Citlalab" lleva una estrella dorada como punto de la i y titila suavemente. Al abrir la app sale una pantalla de inicio breve (unos 3 segundos) con el nombre, la estrella destellando y "citlali · звезда" (citlali significa "estrella" en náhuatl y звезда, en ruso). Se salta tocando la pantalla, y con "Reducir movimiento" no hay destellos. Esa pantalla se oculta sola aunque falle el JavaScript.
- **Personajes** (pestaña Personalizar → Personaje, `js/personajes.js`): Nerd, Detective, DJ, Lucha libre y Ushanka (gorro ruso con bufanda) están libres. Capa y antifaz se desbloquea con racha de 3 días; Ciencia loca, Cosmonauta y Chef con 1, 2 y 3 temas dominados. Mientras un personaje está puesto, la ropa se oculta. Se dibujan con código para las tres mascotas y todas sus etapas. El cosmonauta lleva casco de vidrio, cuello naranja con una estrella roja (guiño a la carrera espacial; la nota para familias está en Ajustes → Información para familias) y el "Поехали!" de Gagarin. Ciencia loca lleva googles de laboratorio de latón, sin nada encima de la cabeza.
- **Ambiente** (Personalizar → Ambiente): "Habitación" (con zócalo alternado de azulejo de talavera y bordado en punto de cruz) u "Observatorio" (estación nocturna calmada: estrellas, luna y la placa "citlali · звезда" con "N de M estrellas"; el fondo no lleva constelación para no competir con la mascota, y todo el cielo del observatorio (más el telescopio, cuando el espacio D está libre) es un botón que abre la pestaña Cielo, así que siempre se puede entrar aunque haya un objeto en ese espacio (versión 9-33); donde está la constelación de la materia: Leo en Biología, Orión en Física y Escorpio en Química).
- **Hora del día en la habitación (9-34, ajustada en 9-38)**: la ventana del cuarto y el momento del día de la mascota (día, tarde, noche) siguen al Sol, no el tema claro/oscuro. Cada día se calcula la salida y la puesta del Sol con la fecha y la zona horaria del celular (fórmula simplificada; sin ubicación: usa la latitud del centro de México y la longitud de Puebla). «Tarde» va desde una hora antes de la puesta hasta media hora después, y «noche» llega después. Por eso cambia con las estaciones: en diciembre anochece cerca de las 6 pm y en junio cerca de las 8 pm. La ventana se actualiza sola cada minuto y al volver a la app, aunque haya quedado abierta desde la mañana. El observatorio siempre es de noche.

- **Créditos**: bordado al lado de Sofiya y azulejo al lado de Uriel, con el texto "La idea y el concepto" para Sofiya. El texto gris del autor aparece solo en Información para familias, donde también se explica el nombre.
- Los datos nuevos por materia son `pj` y `amb`; los guardados anteriores se normalizan solos.

## Probar la app (para ti)

Agrega `?demo=1` al final de la dirección para ver un panel con botones: sumar puntos, saltar de etapa, pasar al día siguiente, dominar temas o reiniciar. Los estudiantes no ven ese panel.

## Estructura

```
index.html            página principal
maestro.html          panel docente (junta los reportes de las familias)
css/styles.css        estilos
js/core.js            registro de fichas y lecturas (REPASO.agregar, REPASO.lectura, O, VF, ORD, LO, LV, LE, LS)
js/catalogo.js        materias, ropa, colores, cuarto, desbloqueos y ritmo de puntos
js/personajes.js      los personajes (disfraces) de las mascotas, dibujados con código
js/art.js             dibujo de las mascotas, su forma inicial y el cuarto (todo vectorial)
js/store.js           guardado del avance, dominio de temas y racha
js/app.js             pantallas y juegos (premio de vasos, dormir, tarjetas, átomo y reto final)
js/paseo.js          premio: paseo en kart (manejo libre)
js/sensores.js        laboratorio de bolsillo: marco (materias, predicción, mejor marca) y las 4 herramientas originales
js/bolsillo.js        laboratorio de bolsillo: las 14 herramientas nuevas (péndulo, inclinómetro, sismógrafo, equilibrio, pulso, respiración, punto ciego, memoria, densidad, concentración, cucharadas, cronómetro, pH, ebullición)
js/lectura.js         lecturas científicas (texto, preguntas, voz)
js/extras.js          panel de pruebas, revisión de fichas y resumen para docentes
data/lista.js         lista de fichas que se cargan
data/semana.js        tema de la semana
data/<materia>/       las fichas, lecturas y juegos de cada materia
data/PLANTILLA_*.js   plantillas para fichas y lecturas nuevas
sw.js, manifest.*     para que funcione sin internet y se pueda instalar
```

Creada por Uriel Lara Guzmán, docente de Ciencias.

## Créditos
Se editan en un solo lugar: el objeto `CREDITOS` al final de `js/catalogo.js`. Cada persona es un renglón con su `rol` (lo que hizo), su `nombre` (como quiere aparecer) y un `icono` (`idea`, `codigo` o `estrella`). En Ajustes se muestran como una tarjeta "El equipo de Citlalab", en el orden de la lista, y el mismo texto se usa en "Información para familias" (ahí puedes poner un `familias` con más detalle, por ejemplo "Uriel Lara Guzmán, docente de Ciencias"). Si un renglón no tiene nombre, no se muestra. Después de cambiarlo, sube `js/catalogo.js` y cambia `VERSION` en `sw.js`.


## Científicas (versión 9-31, `js/cientificas.js`)

- **Aviso para familias (versión 9-33)**: en Ajustes, "Para familias", la línea "Científicas" aclara que el espacio destaca a mujeres que aparecen en los libros de clase y que la ciencia es para todas las personas.
- **Científica del día**: tarjeta en el inicio, una por día (la misma todo el día) y de la materia activa. Al abrirla queda guardada en el **estante "Científicas"** del Álbum (se guarda en el perfil, solo en el dispositivo). El 11 de febrero (Día Internacional de la Mujer y la Niña en la Ciencia, ONU 2016) la tarjeta y el texto lo mencionan.
- **Contenido**: todo sale de los libros de la clase y cada texto repite lo que dice la fuente. Física, ficha 2 (pp. 14 y 15): Julieta Fierro, Carmen Victoria Félix Chaidez, Ali Guarneros, Antígona Segura, Yilen Gómez Maqueo, Xioly Pérez Campos, Julia Tagüeña, Laura Oropeza; esas mismas páginas aportan a Biología (María Esperanza Martínez Romero, Ana María López Colomé, Sandra Luz Gómez Arroyo) y Química (Sandra Pascoe). Química, ficha 2: Norma Alcantar y el dato de la Facultad de Química. Biología, ficha 6: el estereotipo "a las mujeres no les interesa la ciencia". Marie Curie (ya estaba en el álbum de Física) aparece en Física y Química.
- **Valentina Tereshkova** (primera mujer en el espacio: 16 de junio de 1963, nave Vostok 6; Britannica, ESA e History.com coinciden): llega como científica del día cuando se usa el personaje Cosmonauta, y después entra al azar en la rotación de Física.
- **No se incluyó** a Eva Ramón Gallegos (la lista del libro, por tratar de un virus de transmisión sexual) ni se inventaron científicas para Biología: el libro de Biología 1 no nombra a ninguna, por eso Biología usa las tres del libro de Física y el estereotipo de la ficha 6.
