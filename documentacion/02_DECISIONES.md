# Decisiones de diseño y contenido

| Decisión | Aplicación |
| --- | --- |
| Opción B como base | El selector por edades aparece con prioridad en portada. Las fichas tienen una URL y un proyecto de ejemplo. |
| Marca de academia | Logo original, azul `#2D5E9C`, amarillo `#D7CA59` y celeste `#C2E8F2`. Separaciones rectas, bloques de color y fotografía de proyectos. |
| Personalidad por tramos | Peque Maker usa amarillo suave, Mini Maker celeste, Creative Maker azul claro y Professional azul profundo. Cada grupo cambia también la imagen, el proyecto y la forma de explicarlo. |
| Identidad Xperience | Se conserva la X de circuito, la rotulación amplia inclinada y el lema de la imagen aportada. La cabecera utiliza `assets/marca/xperience-transparente.webp`, una adaptación en alta resolución con canal alfa. La paleta es azul marino `#0B1A3C`, azul eléctrico `#00A8FF` y blanco `#FFFFFF`. |
| Diseño de Eventos | La marca se integra en la cabecera oscura de Xperience y el índice de equipos enlaza a cada experiencia. Tipologías, experiencias y presupuesto se apoyan en una composición oscura continua. |
| Núcleo visual de la academia | Los proyectos y equipos se presentan con enlaces y descripciones concretas. La cuadrícula de cuaderno une la portada y las fichas. Las imágenes generadas muestran ejemplos sin menores. Para la publicación se recomienda fotografiar el material propio. |
| Detalles para familias | Un filtro en Actividades permite ver proyectos de montar, diseñar o programar. Las preguntas frecuentes aclaran formatos y disponibilidad. |
| Presupuestos | El formulario prepara un correo visible y copiable. Puede incluir modalidad, localidad, fecha, aforo y equipo de interés. |
| Newsletter | Franja en Contacto con campo de correo y solicitud de alta por correo. El alta automática requiere el enlace autorizado del proveedor. |
| Navegación | Mismo menú en toda la web. Xperience tiene cabecera oscura, marca propia y acento azul eléctrico. Edades abre las fichas del selector de portada. Cada vista interior comienza con su encabezado. |
| Portada | Farola interactiva con tres pasos y accesos directos a edades y actividades. Resumen visual de extraescolares, vacaciones y sábados. Xperience se enlaza desde la cabecera. La newsletter está dentro de Contacto. |
| Ubicación | Contacto reúne las tres tarjetas de sede. Cada tarjeta abre su ficha y contiene una acción independiente para Google Maps. |
| Pie e información institucional | Sedes con nombre, dirección y teléfono. Redes arriba y abajo. Las entidades financiadoras comparten un solo pie oscuro. El área de la imagen de Kit Digital tiene fondo claro para preservar su legibilidad. |
| Accesibilidad | Menú operable con teclado, estados de selección, foco visible, encabezados de página y enlaces que expresan su destino. |

La revisión visual siguió el enfoque de [Unslop, de Damir Sokolovsky](https://github.com/heydamir/unslop): construir la identidad a partir del taller y de la marca, ordenar la jerarquía, recortar adornos y usar movimiento solo si aclara una interacción. Se mantiene la tipografía Barlow y Barlow Condensed de la maqueta aprobada.

La comparación de referencias y las decisiones aplicadas en V4 se recogen en [06_REVISION_DISENO.md](06_REVISION_DISENO.md).

Las ideas iniciales para la portada, Edades y Actividades se recogen en [07_IDEAS_PROXIMA_VERSION.md](07_IDEAS_PROXIMA_VERSION.md).

## V8 · Decisiones y alternativas

En Inicio se dedica el 41 % del ancho del bloque a la imagen en escritorio. El detalle del sensor aparece al desplegar la pregunta. Se conserva «¿Qué edad tiene?». En cada ficha de edad basta con la consulta superior. Se elimina el reclamo duplicado sobre sedes. Xperience queda intacto.

La comparación de [tres diseños](09_INVESTIGACION.md) está separada del menú general. Las letras A, B y C de esta ronda identifican solo estas pruebas. La elección definitiva de Edades y Actividades queda pendiente.

## V9 · Cuaderno y laboratorio

La pregunta de Inicio muestra el proceso de una clase. La familia puede ir directamente al selector o al catálogo. Día y Noche solo afectan a la portada del cuaderno. La lectura del sensor y el LED cambian a la vez. No hay temporizadores ni petición de acceso a sensores del dispositivo.

En Edades se recupera la galería de B con los años y el grupo siempre visibles. Cada enlace abre su ficha. El ejemplo interactivo se limita a una decisión por grupo y tiene su propio acceso debajo del nombre, junto a la consulta. La información del curso se puede leer sin completar el ejemplo. Se conservan Actividades y Xperience.

## V10 · Menos controles y más contexto

En las fichas, el ejemplo y las notas del taller comparten espacio. El menú general permite cambiar de grupo o contactar. Se retiran las llamadas locales de la V9. Los ejemplos explican una posible práctica, sin prometer resultados individuales ni atribuir proyectos a una sede.

Actividades distingue la continuidad del curso, la concentración en vacaciones y el sábado puntual. Cada bloque entero enlaza a su ficha. El logo original se revela en Inicio mediante tres máscaras CSS. Los dos trazos se dibujan en sentidos opuestos antes de que aparezca el nombre. El efecto se omite si se pide reducir el movimiento.

## V11 · Oferta y jerarquía

La [página oficial de actividades](https://www.conectados.es/actividades/) menciona extraescolares en colegios, Escuela de adultos con orientación a profesores y cursos tecnológicos a medida. No confirma en esa página una línea específica para institutos ni una metodología por proyectos para todos los cursos. Se conserva la ruta de cada ficha por compatibilidad y se retiran los detalles sin verificar. No se ha comprobado si hay convocatorias abiertas. Xperience queda fuera de esta revisión.

En Contacto, las novedades ocupan el espacio libre bajo el horario. En pantallas estrechas quedan después del horario y del formulario principal. Para la siguiente revisión se propone probar una portada centrada en la escuela y una ficha continua por edad.

## V13 · Mesa de trabajo

En Inicio se elige un interés. La primera activación muestra una edad orientativa y el acceso al grupo, la segunda abre la ficha. Sin JavaScript se accede directamente a las fichas. El enlace general permanece visible. La imagen generada mesa13.webp contiene cuatro cuadrantes transparentes. La posición de cada objeto se define en cuaderno.css y la interacción en cuaderno.js. Los ejemplos de Actividades son ilustrativos y se editan en fuente/contenido.mjs.

## V15 · Interacción
El objeto elegido se anima dentro de la ventana para que se vea completo. El diálogo nativo se cierra con Volver, Escape o pulsando fuera. Sin JavaScript se conserva la navegación directa. El movimiento respeta la preferencia del dispositivo. Los datos se toman de los grupos de fuente/contenido.mjs y los retos de fuente/retos.mjs.

## V16 · Del objeto al proyecto
Se mantienen las fotos de la mesa y del índice de edades. Las ventanas y fichas usan escenas SVG para que la imagen represente el resultado del ejercicio. En móvil la escena precede a los controles. Las iniciales del llavero se procesan solo en la página. El giro de cada rueda depende del recorrido y de su radio. Las animaciones respetan la preferencia de movimiento reducido.

## V17 · Identidad y edades
Clonar el objeto de la mesa al abrir el diálogo conserva la fotografía y los accesorios. La pantalla de Inicio solo escribe Hola. El sensor sigue en Creative Maker. Peque usa botones redondos, un mapa y un robot con cara. Mini enfatiza material y color. Creative y Professional usan controles más técnicos. Se mantiene el llavero hasta elegir entre mecanismos, estructuras o canicas.

## V18
El mapa de seis por cinco introduce un objetivo intermedio y deja que cada participante descubra el mínimo. Al editarlo, revisar la posición de la estrella, la meta y el mínimo de nueve pasos. La caja de cambios sustituye al llavero y permite anticipar el resultado antes de ver la animación. La impresora de portada es una ilustración generada para la maqueta. Los grupos mayores tienen estilos diferenciados de laboratorio y videojuego. La cabecera compacta solo se aplica a la academia.

## V19
«Qué aprenden» explica una habilidad cotidiana y una situación en la que les será útil. En la alternativa de Xperience, el formato sugiere una experiencia sin añadirla automáticamente. Las selecciones se conservan al cambiar de formato y se incorporan al mensaje cuando se prepara el correo. La imagen del cuadrúpedo es una recreación generada para valorar el diseño. Sustituir por material propio y confirmar la oferta antes de publicar.
