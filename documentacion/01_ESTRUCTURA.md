# Estructura de la web

| Apartado | Ruta | Contenido |
| --- | --- | --- |
| Inicio | `/` | Presentación del taller, proceso de una clase, selector de edades, formatos y sedes. Xperience y Newsletter se abren desde la navegación. |
| Grupos por edad | `/edades/` | Comparación de tramos y acceso a fichas |
| Fichas de edad | `/edades/peque/`, `/edades/mini/`, `/edades/creative/`, `/edades/professional/` | Contenidos, proyecto de ejemplo y consulta |
| Actividades | `/actividades/` | Directorio y filtro de proyectos tecnológicos |
| Actividades específicas | `/actividades/extraescolares-tecnologicas/`, `/actividades/escuela-tecnologicas/`, `/actividades/sabados-tecnologicos/` | Metodología, formato y consultas |
| Formación y centros educativos | `/actividades/centros-educativos/`, `/actividades/escuela-de-adultos/`, `/actividades/cursos/` | Propuestas para colegios, docentes, adultos y grupos |
| Centros | `/centros/` | Tarjetas que abren cada sede y un enlace directo en Google Maps |
| Contacto | `/contacto/` | Contactos de sede con asunto contextual cuando procede de otra página |
| Fichas de sede | `/contacto/murcia/`, `/contacto/tres-cantos/`, `/contacto/huercal-overa/` | Teléfono, correo y Google Maps. WhatsApp donde está publicado. |
| Academia y franquicia | `/conocenos/`, `/franquiciate/` | Método de aprendizaje y contacto de franquicias |
| Xperience | `/eventos/` | Marca propia, tipos de evento, experiencias, consulta de alquiler y presupuesto |
| Newsletter | `/newsletter/` | Solicitud de suscripción por correo |
| Información legal y técnica | `/privacidad/`, `/cookies/` | Funcionamiento de la maqueta y enlaces a los textos publicados por la empresa |

## Archivos

| Ruta en la copia descargable | Función |
| --- | --- |
| `fuente/contenido.mjs` | Datos de grupos, centros, actividades y ejemplos de proyectos |
| `fuente/generar.mjs` | Genera las 24 páginas estáticas con cabecera, pie y enlaces compartidos |
| `fuente/inicio-hero.html` | Contenido principal de la portada |
| `fuente/eventos.html` | Contenido y formulario de Xperience |
| `assets/styles.css` | Estilos base de la V1 |
| `assets/sitio.css` | Páginas interiores, navegación, pie, portada visual, sedes y marca de Xperience |
| `assets/main.js` | Menú móvil, desplegable de edades, selector, filtro, contacto y presupuesto |
| `assets/marca/` | Logotipo de referencia de Xperience, logos institucionales y siluetas de sede |
| `assets/xperience-vr.jpg` | Fotografía ilustrativa para la cabecera de Xperience |
| `documentacion/` | Contexto, estructura, diseño, fuentes, mantenimiento, registro de cambios y revisión comparativa |

En la copia descargable, los HTML se generan en la raíz y sus subcarpetas. En el repositorio de la maqueta privada se generan en `dist/`. La salida se elige con el primer argumento de `generar.mjs`.
