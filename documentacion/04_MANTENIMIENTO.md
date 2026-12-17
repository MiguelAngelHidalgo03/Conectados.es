# Mantenimiento y entregas

## Cómo aplicar este parche

1. Conserva una copia de la carpeta que ya contiene la V1, la V2 y la V3.
2. Extrae el ZIP de cambios dentro de la carpeta que ya contiene `index.html`, `assets/` y `eventos/`. Acepta sustituir los archivos que coincidan.
3. Sirve esa carpeta con `python -m http.server 8000` y abre `http://localhost:8000/`. En Windows también puedes usar `py -m http.server 8000`.

El parche contiene los archivos nuevos o modificados respecto a la V3. Los recursos que ya existían, como las fuentes y varias fotos, se conservan en la carpeta base. Esta entrega no requiere eliminar archivos.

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

Las fotos, estilos y fuentes se sirven desde los archivos de la maqueta. Los mapas, enlaces sociales y políticas externas solo salen de la web cuando se pulsan. El borrador de presupuesto se prepara en el navegador. La vista privada de fuera del ZIP requiere la sesión de ChatGPT del propietario.
