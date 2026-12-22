# Mantenimiento y entregas

## Cómo aplicar este parche

1. Conserva una copia de la carpeta que ya contiene la V1 y los parches hasta la V5.
2. Extrae el ZIP de cambios dentro de la carpeta que ya contiene `index.html`, `assets/` y `eventos/`. Acepta sustituir los archivos que coincidan.
3. Sirve esa carpeta con `python -m http.server 8000` y abre `http://localhost:8000/`. En Windows también puedes usar `py -m http.server 8000`.

El parche contiene los archivos nuevos o modificados respecto a la V5. Los accesos anteriores a Centros y Newsletter redirigen a Contacto.

La vista privada retira siete fotos sustituidas. Para limpiar una copia local que ya usaba V4, borra de `assets/` los archivos `mini.webp`, `montaje-robot.jpg`, `peque.webp`, `professional.webp`, `prototipo-taller.jpg`, `robotica-en-equipo.jpg` y `taller.webp`. Al superponer un ZIP, estos archivos antiguos quedan en el disco y las páginas V5 dejan de cargarlos.

## Cómo editar

| Cambio | Archivo principal |
| --- | --- |
| Grupo, proyecto, actividad o sede | `fuente/contenido.mjs` |
| Cabecera, pie, rutas o páginas informativas | `fuente/generar.mjs` |
| Portada o Xperience | `fuente/inicio-hero.html` o `fuente/eventos.html` |
| Color, formato o una interacción | `assets/sitio.css`, `assets/styles.css` o `assets/main.js` |

Tras modificar `fuente/`, ejecuta `node fuente/generar.mjs .` desde la carpeta descargada. El generador usa Node.js y el sitio generado se sirve como HTML, CSS y JavaScript estáticos. En el repositorio de la vista privada, ejecuta `node fuente/generar.mjs dist` y edita los estilos en `dist/assets/`.

En cada versión se actualiza `05_CAMBIOS.md` con fecha, alcance y pendientes. Si cambian las páginas, la marca, los contenidos o el proceso de publicación, actualiza también el documento correspondiente. Cada ZIP se compara con la versión anterior y conserva las rutas de los archivos nuevos o modificados para que se puedan superponer. Si una futura versión elimina rutas o archivos, registra cuáles y cómo migrarlos.

## Datos que requieren validación antes de publicar

- Horario de atención general, horarios de clase, edades y disponibilidad por sede. La oferta puede variar y la página anterior presenta una diferencia en el rango de edades de extraescolares.
- Enlace oficial de alta del boletín y política definitiva de privacidad de esa integración.
- Inventario de máquinas, fotografías con permiso, cobertura geográfica, precios y condiciones de alquiler, montaje y soporte de Xperience.
- Textos definitivos de privacidad y cookies. Las páginas actuales explican el funcionamiento de la maqueta y remiten a la política publicada por Conectados.
- Dominio, inventario de URL anterior y redirecciones. En particular, `/actividades/eventos/` debería dirigir a `/eventos/` en el alojamiento definitivo si se adopta esa nueva dirección. Esta decisión no cambia la web pública durante la fase de maqueta.

Las fotos, estilos y fuentes se sirven desde los archivos de la maqueta. Los mapas, enlaces sociales y políticas externas solo salen de la web cuando se pulsan. Contacto y Xperience abren el cliente de correo y la newsletter genera una solicitud por correo. Para envío directo desde la web hace falta configurar un servicio de envío autorizado. Para alta automática se necesita el formulario de la audiencia oficial de Mailchimp. La vista privada de fuera del ZIP requiere la sesión de ChatGPT del propietario.

Las fotos de V5 `assets/proyecto-*.webp` y `assets/xperience-vr.jpg` ya no se usan y se retiran en la publicación. Se pueden borrar de las copias locales si se van a publicar.

## Reemplazar imágenes del cuaderno

Mantén las rutas WebP en `assets/taller/`. Usa encuadres de los proyectos sin menores y confirma los permisos. Revisa las dimensiones y los textos alternativos en `fuente/`, regenera y comprueba el recorte en móvil y escritorio.

## V9 · Comprobar la interacción

1. Ejecuta `node fuente/generar.mjs .` desde la carpeta que contiene el index del ZIP aplicado. En el repositorio con directorio de publicación separado usa `node fuente/generar.mjs dist`.
2. Cambia a Noche y vuelve a Día. Las lecturas de ejemplo son 12 % y 80 %, con umbral del 35 %. Si sustituyes la imagen de proporción 3:2, ajusta el centro del halo y la máscara en cuaderno.css. El centro actual está al 61,45 % de ancho y 19,8 % de alto.
3. Comprueba los accesos a edades, actividades y consulta sin realizar ningún reto. Prueba Arriba, 40 mm, los límites de 30 y 10 cm, y el salto de cuatro bloques. Comprueba la respuesta con tabulador, flechas y espacio. Con movimiento reducido debe mantenerse el resultado sin animación.
4. Si el equipo sustituye un caso por uno del taller, verifica los textos en retos.mjs, los datos de contenido.mjs, la lógica del navegador y la autorización de las imágenes antes de publicar.

## V10

Edita las notas de cada reto en method y skill de fuente/retos.mjs. El texto y las imágenes de los formatos están en fuente/generar.mjs. La animación de Inicio y los estilos de Actividades están en assets/cuaderno.css. Si cambia el logo, revisa las franjas de la máscara. El acceso a Contacto se mantiene en el menú.
