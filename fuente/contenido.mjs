export const grupos = [
  {
    id: 'peque', nombre: 'Peque Maker', edad: '4–7', tema: 'peque',
    titulo: 'Sus primeros robots', resumen: 'Piezas, instrucciones sencillas y pequeños retos para descubrir cómo se mueve un robot.',
    foto: 'peque.webp', alt: 'Un niño prueba un pequeño robot en una mesa', pie: 'Robótica de iniciación',
    materias: ['Robótica educativa', 'Primeros pasos en programación', 'Electrónica y ciencia'],
    proyecto: 'Guiar un robot hasta su destino',
    descripcionProyecto: 'Preparar un recorrido sobre la mesa, elegir los movimientos y cambiar las instrucciones cuando el robot toma otro camino.',
    pasos: ['Ordenar los movimientos', 'Probar el recorrido', 'Ajustar las instrucciones'],
  },
  {
    id: 'mini', nombre: 'Mini Maker', edad: '8–10', tema: 'mini',
    titulo: 'Un reto, varias soluciones', resumen: 'Montan mecanismos, prueban secuencias de programación y dan forma a sus ideas con diseño 3D.',
    foto: 'montaje-robot.jpg', alt: 'Manos ajustando los cables de un robot rojo de ruedas', pie: 'Montaje y programación',
    materias: ['Robótica y programación básica', 'Electrónica', 'Diseño e impresión 3D'],
    proyecto: 'Diseñar una pieza para un robot',
    descripcionProyecto: 'Tomar una medida, dibujar una pieza en 3D y comprobar si encaja en el montaje. Si cambia el diseño, cambia la pieza.',
    pasos: ['Medir la pieza', 'Diseñar en 3D', 'Comprobar el encaje'],
  },
  {
    id: 'creative', nombre: 'Creative Maker', edad: '11–14', tema: 'creative',
    titulo: 'Del prototipo al proyecto', resumen: 'Combinar programación, electrónica y fabricación digital para dar forma a ideas propias en la Zona Maker.',
    foto: 'prototipo-taller.jpg', alt: 'Dos jóvenes ajustan un prototipo electrónico en una mesa de trabajo', pie: 'Electrónica y prototipado',
    materias: ['Robótica y programación avanzada', 'Creación de apps', 'Diseño e impresión 3D'],
    proyecto: 'Programar un indicador de luz',
    descripcionProyecto: 'Un montaje de ejemplo con Arduino conecta un sensor y un LED. El programa decide cuándo encender el LED según la luz detectada.',
    pasos: ['Conectar los componentes', 'Leer el sensor', 'Ajustar el programa'],
  },
  {
    id: 'professional', nombre: 'Professional', edad: '15+', tema: 'professional',
    titulo: 'Videojuegos, web y proyectos propios', resumen: 'Profundizar en las herramientas que más les interesan, desde la programación de videojuegos hasta la robótica avanzada.',
    foto: 'professional.webp', alt: 'Manos utilizando un teclado en un puesto de ordenador', pie: 'Creación digital',
    materias: ['Programación de videojuegos', 'Modelado 3D e ilustración digital', 'Robótica y técnicas audiovisuales'],
    proyecto: 'Crear el primer nivel de un juego',
    descripcionProyecto: 'Un ejemplo con Unity parte de un escenario sencillo. Después se añaden controles, una meta y una prueba con otra persona que lo juegue.',
    pasos: ['Construir la escena', 'Programar los controles', 'Probar el nivel'],
  },
];

export const sedes = [
  { id: 'murcia', provincia: 'Murcia', nombre: 'Murcia', direccion: 'Paseo Duques de Lugo, 9', postal: '30007 Murcia', telefono: '968 100 200', email: 'info@conectados.es', mapa: 'mapa-murcia.png', dimensiones: [284, 300], placeId: 'ChIJYcfX1pOBYw0RPMhGnnewMWw' },
  { id: 'tres-cantos', provincia: 'Madrid', nombre: 'Tres Cantos', direccion: 'Sector Músicos, 15, locales 5–7', postal: '28760 Tres Cantos, Madrid', telefono: '632 369 268', email: '3cantos@conectados.es', mapa: 'mapa-madrid.png', dimensiones: [271, 300], placeId: 'ChIJbzjO1ojVQw0RjqqPX_rc-hk', whatsapp: true },
  { id: 'huercal-overa', provincia: 'Almería', nombre: 'Huércal-Overa', direccion: 'Calle Dr. Jiménez Díaz, 17, local 5', postal: '04600 Huércal-Overa, Almería', telefono: '671 080 851', email: 'huercalovera@conectados.es', mapa: 'mapa-almeria.png', dimensiones: [300, 300], placeId: 'ChIJ8XHaLAAvZQ0RmWW5gcm_XP8', whatsapp: true },
];

export const actividades = [
  {
    id: 'extraescolares-tecnologicas', nombre: 'Extraescolares tecnológicas', momento: 'Durante el curso',
    intro: 'Una tarde a la semana para programar, construir y probar proyectos de tecnología. En la academia o a través del centro educativo.',
    temas: ['Robótica', 'Programación', 'Electrónica', 'Diseño e impresión 3D'],
    secciones: [
      ['Una sesión a la semana', 'Las sesiones duran entre una hora y hora y media, según la edad. Los grupos se organizan por edad y nivel para ajustar los retos.'],
      ['Un recorrido desde los 4 años', 'Se empieza con montajes sencillos y programación por bloques. En los tramos avanzados, el trabajo se organiza en torno a proyectos con varias tecnologías.'],
      ['Horarios y grupos', 'Consulta con tu centro qué edades, horarios y plazas tiene disponibles.'],
    ],
    preguntas: [['¿Qué grupo corresponde por edad?', 'Los tramos publicados son 4–7, 8–10, 11–14 y 15 años en adelante. El centro te orientará si el nivel previo o la disponibilidad influyen en la elección.'], ['¿Puedo consultar extraescolares para un colegio?', 'Sí. La sección de centros educativos reúne las opciones que puede solicitar un colegio o instituto.']],
  },
  {
    id: 'escuela-tecnologicas', nombre: 'Escuelas de vacaciones', momento: 'Verano, Navidad y Semana Santa',
    intro: 'Mañanas de proyectos tecnológicos en vacaciones escolares. Una forma de probar varias actividades en una misma semana.',
    temas: ['Robótica', 'Videojuegos', 'Electrónica', 'Diseño e impresión 3D'],
    secciones: [
      ['Cómo se organiza', 'El formato publicado es de lunes a viernes, de 9 a 14 h, desde los 4 años. Cada sede te confirma los turnos y el horario de su próxima edición.'],
      ['Qué se puede hacer', 'Construir un robot, crear un juego, montar un circuito o diseñar una pieza para imprimirla. Los proyectos cambian con la edición y la edad del grupo.'],
      ['Antes de reservar', 'Consulta las semanas, las edades admitidas y el material necesario en la sede que te interese.'],
    ],
    preguntas: [['¿Hay escuela en las tres vacaciones?', 'Conectados publica este formato para Navidad, Semana Santa y verano. Las convocatorias se consultan por centro.'], ['¿Se pueden apuntar hermanos de edades distintas?', 'El centro puede revisar la disponibilidad de los grupos de ambos para las mismas fechas.']],
  },
  {
    id: 'sabados-tecnologicos', nombre: 'Sábados tecnológicos', momento: 'Talleres puntuales',
    intro: 'Una mañana para probar una actividad tecnológica. Hay propuestas para participar individualmente y talleres en familia.',
    temas: ['Robótica en familia', 'Videojuegos con Scratch', 'Realidad virtual'],
    secciones: [
      ['Una actividad, un objetivo', 'En un taller puedes pasar de montar un robot a probar que siga un recorrido, o salir con el primer nivel de un juego hecho en Scratch.'],
      ['Talleres en familia', 'Algunas convocatorias están pensadas para que un niño o niña participe con una persona adulta.'],
      ['Próxima fecha', 'La actividad, la edad recomendada y el horario dependen del taller. Pregunta en tu centro por la próxima convocatoria.'],
    ],
    preguntas: [['¿Todos los talleres son en familia?', 'Hay convocatorias individuales y en familia. Pregunta por el formato al consultar un taller.']],
  },
  {
    id: 'centros-educativos', nombre: 'Colegios e institutos', momento: 'Para centros educativos',
    intro: 'Extraescolares de tecnología y propuestas para trabajar con grupos de Primaria y Secundaria.',
    temas: ['Extraescolares', 'Jornadas tecnológicas', 'Formación docente'],
    secciones: [
      ['Extraescolares en el centro', 'Cuéntanos qué edades y horarios manejáis para estudiar una actividad durante el curso.'],
      ['Jornadas puntuales', 'Para una jornada TIC, visita de grupo o Semana Cultural, consulta las experiencias y equipos de Xperience.'],
      ['Formación para el profesorado', 'Solicita una propuesta para trabajar con programación, robótica u otros recursos tecnológicos en el aula.'],
    ],
    preguntas: [['¿Qué información os ayuda a preparar una propuesta?', 'Localidad, etapa educativa, número de participantes y fechas previstas. Si buscas una actividad puntual, indica también el espacio disponible.']],
  },
  {
    id: 'escuela-de-adultos', nombre: 'Escuela de adultos', momento: 'Para adultos y docentes',
    intro: 'Actividades para adultos con interés en tecnología y formación docente para llevar proyectos al aula.',
    temas: ['Robótica', 'Recursos para el aula', 'Competencias digitales'],
    secciones: [
      ['Si quieres aprender desde el principio', 'Explica qué herramienta te interesa y qué experiencia tienes para que el centro pueda orientarte.'],
      ['Si quieres aplicarlo en clase', 'Indica la etapa educativa y el material que usáis para enfocar la consulta en proyectos que puedas llevar al aula.'],
    ],
    preguntas: [['¿Hay horarios fijos?', 'Consulta con la sede las convocatorias y las opciones de formación.']],
  },
  {
    id: 'cursos', nombre: 'Cursos a medida', momento: 'Formación por proyectos',
    intro: 'Formación práctica en tecnología para grupos con un objetivo concreto.',
    temas: ['Programación', 'Diseño 3D', 'Tecnología aplicada'],
    secciones: [
      ['Define el objetivo', 'Puede ser empezar con una herramienta, preparar un proyecto o trabajar una competencia digital con un grupo.'],
      ['Cuéntanos cómo es el grupo', 'El nivel inicial, el número de participantes y el tiempo disponible sirven para plantear el contenido y el formato.'],
    ],
    preguntas: [['¿Puedo pedir una propuesta para mi organización?', 'Sí. Indica el objetivo y la localidad en la consulta para que el equipo pueda orientarte.']],
  },
];

export const tecnologias = [
  { nombre: 'Robótica', area: 'montar', proyecto: 'Programar un recorrido y comprobar qué hace el robot en cada tramo.', grupo: 'peque' },
  { nombre: 'Arduino', area: 'montar', proyecto: 'Leer un sensor y cambiar una luz con código.', grupo: 'creative' },
  { nombre: 'Impresión 3D', area: 'disenar', proyecto: 'Dibujar una pieza, ajustar sus medidas y probar cómo encaja.', grupo: 'mini' },
  { nombre: 'Diseño 3D', area: 'disenar', proyecto: 'Modelar un objeto y revisar su forma desde varios ángulos.', grupo: 'mini' },
  { nombre: 'Unity', area: 'programar', proyecto: 'Construir la primera escena de un videojuego jugable.', grupo: 'professional' },
  { nombre: 'Páginas web', area: 'programar', proyecto: 'Crear una página con HTML y CSS, y añadir una interacción con JavaScript.', grupo: 'professional' },
];
