export const grupos = [
  {
    id: 'peque', nombre: 'Peque Maker', edad: '4–7', tema: 'peque',
    titulo: 'Sus primeros robots', resumen: 'Piezas, instrucciones sencillas y pequeños retos para descubrir cómo se mueve un robot.',
    materias: ['Robótica educativa', 'Primeros pasos en programación', 'Electrónica y ciencia'],
    proyecto: 'Guiar un robot hasta su destino',
    descripcionProyecto: 'Recoge la estrella y guía al robot hasta la bandera con el menor número de pasos.',
    pasos: ['Ordenar los movimientos', 'Probar el recorrido', 'Ajustar las instrucciones'],
  },
  {
    id: 'mini', nombre: 'Mini Maker', edad: '8–10', tema: 'mini',
    titulo: 'Diseño e impresión 3D', resumen: 'Montan mecanismos, prueban secuencias de programación y dan forma a sus ideas con diseño 3D.',
    materias: ['Robótica y programación básica', 'Electrónica', 'Diseño e impresión 3D'],
    proyecto: 'Construir una caja de cambios',
    descripcionProyecto: 'Diseña e imprime dos engranajes y descubre por qué uno gira más rápido que el otro.',
    pasos: ['Diseñar las ruedas', 'Imprimir las piezas', 'Contar las vueltas'],
  },
  {
    id: 'creative', nombre: 'Creative Maker', edad: '11–14', tema: 'creative',
    titulo: 'Electrónica y programación', resumen: 'Combinan programación, electrónica y fabricación digital para dar forma a sus ideas en la Zona Maker.',
    materias: ['Robótica y programación avanzada', 'Creación de apps', 'Diseño e impresión 3D'],
    proyecto: 'Programar un aviso de distancia',
    descripcionProyecto: 'Programa una pantalla que te pide espacio cuando acercas la mano al sensor.',
    pasos: ['Conectar los componentes', 'Leer el sensor', 'Ajustar el programa'],
  },
  {
    id: 'professional', nombre: 'Professional', edad: '15+', tema: 'professional',
    titulo: 'Videojuegos, web y proyectos propios', resumen: 'Profundizan en las herramientas que más les interesan, desde la programación de videojuegos hasta la robótica avanzada.',
    materias: ['Programación de videojuegos', 'Modelado 3D e ilustración digital', 'Robótica y técnicas audiovisuales'],
    proyecto: 'Crear el primer nivel de un juego',
    descripcionProyecto: 'En Unity se ajusta el impulso del personaje hasta que pueda superar el hueco entre las plataformas.',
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
];

export const tecnologias = [
  {
    "nombre": "Robótica",
    "area": "montar",
    "grupo": "peque",
    "aprenden": "Combinar motores y órdenes para dar movimiento a un mecanismo.",
    "ideas": "Una barrera automática, un brazo con pinza o un coche que esquiva obstáculos."
  },
  {
    "nombre": "Arduino",
    "area": "montar",
    "grupo": "creative",
    "aprenden": "Leer sensores y programar la respuesta de un circuito.",
    "ideas": "Un medidor de humedad para macetas, un piano de botones o un termómetro digital."
  },
  {
    "nombre": "Impresión 3D",
    "area": "disenar",
    "grupo": "mini",
    "aprenden": "Preparar el modelo, elegir la orientación y comprobar el acabado.",
    "ideas": "Un sello con iniciales, una guía para cables o una caja con tapa."
  },
  {
    "nombre": "Diseño 3D",
    "area": "disenar",
    "grupo": "mini",
    "aprenden": "Combinar formas, ajustar medidas y comprobar el encaje en pantalla.",
    "ideas": "Un engranaje, una maqueta de habitación o un laberinto para canicas."
  },
  {
    "nombre": "Unity",
    "area": "programar",
    "grupo": "professional",
    "aprenden": "Programar controles, detectar colisiones y guardar la puntuación.",
    "ideas": "Un circuito contrarreloj, un puzle de puertas o una aventura con objetos ocultos."
  },
  {
    "nombre": "Páginas web",
    "area": "programar",
    "grupo": "professional",
    "aprenden": "Estructurar una página con HTML, darle estilo con CSS y añadir acciones con JavaScript.",
    "ideas": "Una galería con filtros, un cuestionario o una agenda de conciertos."
  }
];
