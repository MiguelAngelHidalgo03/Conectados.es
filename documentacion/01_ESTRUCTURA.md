# Estructura de la web

| Apartado | Ruta | Contenido |
| --- | --- | --- |
| Inicio | `/` | Presentación del taller, proceso de una clase, mesa de intereses, y formatos de actividad. Xperience y Newsletter se abren desde la navegación. |
| Grupos por edad | `/edades/` | Comparación de tramos y acceso a fichas |
| Fichas de edad | `/edades/peque/`, `/edades/mini/`, `/edades/creative/`, `/edades/professional/` | Contenidos, proyecto de ejemplo y consulta |
| Actividades | `/actividades/` | Formatos y lista filtrable de tecnologías |
| Actividades específicas | `/actividades/extraescolares-tecnologicas/`, `/actividades/escuela-tecnologicas/`, `/actividades/sabados-tecnologicos/` | Metodología, formato y consultas |
| Contacto | `/contacto/` | Sedes, mapas, formulario por correo, horario y newsletter |
| Redirección de Centros | `/centros/` | Envía a Contacto los enlaces guardados de versiones anteriores |
| Fichas de sede | `/contacto/murcia/`, `/contacto/tres-cantos/`, `/contacto/huercal-overa/` | Teléfono, correo y Google Maps. WhatsApp donde está publicado. |
| Academia y franquicia | `/conocenos/`, `/franquiciate/` | Método de aprendizaje y contacto de franquicias |
| Xperience | `/eventos/` | Marca propia, tipos de evento, experiencias, consulta de alquiler y presupuesto |
| Newsletter | `/contacto/#newsletter` | Solicitud de suscripción por correo. El enlace anterior redirige aquí. |
| Información legal y técnica | `/privacidad/`, `/cookies/` | Funcionamiento de la maqueta y enlaces a los textos publicados por la empresa |

## Archivos

| Ruta en la copia descargable | Función |
| --- | --- |
| `fuente/contenido.mjs` | Datos de grupos, centros, actividades y ejemplos de proyectos |
| `fuente/generar.mjs` | Genera las 22 páginas y dos redirecciones |
| `fuente/inicio-hero.html` | Contenido principal de la portada |
| `fuente/eventos.html` | Contenido y formulario de Xperience |
| `assets/styles.css` | Estilos base de la V1 |
| `assets/taller/` | Doce imágenes WebP de proyectos, procesos y equipos |
| `assets/sitio.css` | Páginas interiores, navegación, pie, portada visual, sedes y marca de Xperience |
| `assets/main.js` | Menú móvil, desplegable de edades, selector, filtro, contacto y presupuesto |
| `assets/marca/` | Logotipo de referencia de Xperience, logos institucionales y siluetas de sede |
| `assets/proyecto-*.webp` | Fotografías externas de V5, retiradas de la publicación en V6 |
| `assets/xperience-vr.jpg` | Fotografía externa de V5, retirada de la publicación en V6 |
| `documentacion/` | Contexto, estructura, diseño, fuentes, mantenimiento, registro de cambios y revisión comparativa |

En la copia descargable, los HTML se generan en la raíz y sus subcarpetas. En el repositorio de la maqueta privada se generan en `dist/`. La salida se elige con el primer argumento de `generar.mjs`.

## Comparativa privada de la V8

Las rutas `propuestas/a/index.html`, `propuestas/b/index.html` y `propuestas/c/index.html` reúnen ejemplos de portada, edades y actividades en una página por variante. La barra de comparación permite cambiar de diseño. Se generan desde `fuente/propuestas.mjs` y comparten `propuestas/comparar.css` y `propuestas/comparar.js`. Las fichas de detalle enlazan con la versión común.

## V9 · Proyectos

- Portada en `fuente/inicio-hero.html` con el selector de grupos generado desde `fuente/generar.mjs`.
- Directorio de cuatro fichas en `edades/index.html`. Cada ficha incluye el ancla `#proyecto` y una explicación del montaje y del aprendizaje.
- Ejemplos y controles en `fuente/retos.mjs`, datos de grupos en `fuente/contenido.mjs` e interacción en `assets/cuaderno.js` y `assets/cuaderno.css`.

## V16
Las escenas interactivas proceden de fuente/escenas.mjs. El generador las incorpora a la portada y a las cuatro fichas. Para cambiar el contenido se editan fuente/retos.mjs y fuente/contenido.mjs. El navegador solo necesita los recursos estáticos.

## V17
La mesa y las ventanas comparten el objeto de Inicio. Las escenas SVG de fuente/escenas.mjs se usan en las fichas. La comparación de Mini Maker está en propuestas/mini-maker/index.html con sus propios estilos y guion. Se mantiene fuera del menú y se excluye de producción junto al resto de propuestas.

## V18
La impresora de Inicio utiliza assets/taller/impresora18.png y la animación de assets/cuaderno.css. La cabecera de la academia se compacta desde assets/main.js y assets/sitio.css. El mapa y los engranajes se generan en fuente/escenas.mjs y se controlan en assets/cuaderno.js.

## V19 · Propuesta independiente de Xperience
La ruta propuestas/xperience/index.html combina fuente/xperience19.html con el formulario y las dudas frecuentes de fuente/eventos.html. Usa assets/xperience19.css, assets/xperience19.js y assets/taller/escenario19.png. Se regenera con el resto de páginas. El menú general sigue enlazando a eventos/index.html.

## V20
El menú Xperience abre eventos/index.html. La fuente vigente para ambas rutas es fuente/eventos.html. La ruta propuestas/xperience/index.html conserva la misma página por compatibilidad. El archivo fuente/xperience19.html queda como referencia histórica. La página principal funciona sin la carpeta de propuestas.
