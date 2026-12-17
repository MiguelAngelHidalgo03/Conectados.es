import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { actividades, grupos, sedes, tecnologias } from './contenido.mjs';

const source = path.dirname(fileURLToPath(import.meta.url));
const output = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(source, '..');
const read = (file) => readFile(path.join(source, file), 'utf8');
const inicioHero = await read('inicio-hero.html');
const eventosBody = await read('eventos.html');
const gruposById = Object.fromEntries(grupos.map((group) => [group.id, group]));

function escape(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function href(from, to = '', fragment = '') {
  const target = path.posix.relative(from || '.', path.posix.join(to, 'index.html'));
  return `${target}${fragment}`;
}

function mailto(email, subject, body = '') {
  const query = new URLSearchParams({ subject });
  if (body) query.set('body', body);
  return `mailto:${email}?${query.toString().replaceAll('+', '%20')}`;
}

function makeLinks(from) {
  return {
    page: (to, fragment) => href(from, to, fragment),
    consult: (topic) => href(from, 'contacto', topic ? `?consulta=${encodeURIComponent(topic)}` : ''),
    assets: path.posix.relative(from || '.', 'assets'),
  };
}

function navLink(url, label, active) {
  return `<a href="${escape(url)}"${active ? ' aria-current="page"' : ''}>${escape(label)}</a>`;
}

const redes = [
  { name: 'Instagram', url: 'https://www.instagram.com/conectados.es/', css: 'ig', mark: '' },
  { name: 'Facebook', url: 'https://www.facebook.com/conectados.es/', css: 'fb', mark: 'f' },
  { name: 'X', url: 'https://x.com/conectados_es', css: 'x', mark: '𝕏' },
];

function socialLinks(iconOnly = false) {
  return redes.map(({ name, url, css, mark }) => `<a href="${url}"${iconOnly ? ` aria-label="${name}" title="${name}"` : ''}><span class="social-mark social-${css}" aria-hidden="true">${mark}</span>${iconOnly ? '' : name}</a>`).join('');
}

function header(route, { page, assets }, event) {
  const ageMenu = `<details class="nav-ages${route.startsWith('edades') ? ' nav-ages-active' : ''}" data-age-menu>
    <summary>Edades</summary>
    <div class="nav-ages-list">
      ${grupos.map((group) => `<a href="${page(`edades/${group.id}`)}"${route === `edades/${group.id}` ? ' aria-current="page"' : ''}><strong>${group.edad} años</strong><span>${group.nombre}</span></a>`).join('')}
      <a class="nav-ages-all" href="${page('edades')}"${route === 'edades' ? ' aria-current="page"' : ''}>Ver todos los grupos</a>
    </div>
  </details>`;
  const brand = event
    ? `<a class="brand brand-xperience" href="${page('eventos')}" aria-label="Conectados Xperience"><img src="${assets}/marca/xperience-transparente.webp" width="2172" height="724" alt="Conectados Xperience"></a>`
    : `<a class="brand" href="${page()}" aria-label="Conectados, inicio"><img src="${assets}/conectados.png" width="188" height="33" alt="Conectados.es"></a>`;
  return `<header class="site-header${event ? ' header-xperience' : ''}"><div class="container header-inner">
    ${brand}
    <nav class="header-social" aria-label="Redes sociales en la cabecera">${socialLinks(true)}</nav>
    <button class="menu-toggle" type="button" aria-controls="menu-principal" aria-expanded="false" hidden><span class="menu-icon" aria-hidden="true"></span><span class="menu-label">Menú</span></button>
    <nav class="site-nav" id="menu-principal" aria-label="Principal">${navLink(page(), 'Inicio', route === '')}${ageMenu}${navLink(page('actividades'), 'Actividades', route === 'actividades')}${navLink(page('centros'), 'Centros', route === 'centros')}${navLink(page('eventos'), 'Xperience', route === 'eventos')}${navLink(page('newsletter'), 'Newsletter', route === 'newsletter')}<a class="button button-small" href="${page('contacto')}"${route === 'contacto' ? ' aria-current="page"' : ''}>Contacto</a></nav>
  </div></header>`;
}

function footer({ page, assets }) {
  return `<footer class="site-footer site-footer-v4"><div class="container">
      <div class="footer-grid">
        <section class="footer-sedes"><h2>Nuestras sedes</h2><ul class="footer-centers">${sedes.map((center) => `<li><a href="${page(`contacto/${center.id}`)}">${center.nombre}</a><span>${center.direccion}</span><a href="tel:+34${center.telefono.replaceAll(' ', '')}" aria-label="Llamar a Conectados ${center.nombre}">${center.telefono}</a></li>`).join('')}</ul></section>
        <section class="footer-academia"><h2>Conectados</h2><nav aria-label="Conectados en el pie"><a href="${page('conocenos')}">Conócenos</a><a href="${page('franquiciate')}">Franquíciate</a><a href="${page('contacto')}">Contacto</a></nav></section>
        <section class="footer-social"><h2>Redes sociales</h2><nav aria-label="Redes sociales en el pie">${socialLinks()}</nav></section>
      </div>
      <section class="footer-funding" aria-labelledby="ayudas-footer">
        <div><h2 id="ayudas-footer">Ayudas públicas</h2><p>Esta empresa ha recibido una subvención de la Comunidad Autónoma de la Región de Murcia, mediante la financiación del Gobierno de España para la solvencia empresarial en respuesta a la pandemia de la COVID-19.</p><p>Conectados Academy, S.L. subvencionada con ayuda de:</p><div class="funding-logos"><img src="${assets}/marca/info-murcia.png" width="953" height="320" loading="lazy" alt="Instituto de Fomento de la Región de Murcia"><img src="${assets}/marca/feder.png" width="524" height="85" loading="lazy" alt="Unión Europea, Fondo Europeo de Desarrollo Regional"></div></div>
        <div class="footer-kit"><h2>Programa Kit Digital</h2><p>Cofinanciado por los fondos Next Generation EU del Mecanismo de Recuperación y Resiliencia.</p><a class="kit-image" href="${assets}/marca/kit-digital.png" aria-label="Ver los logotipos del programa Kit Digital a tamaño completo"><img src="${assets}/marca/kit-digital.png" width="2048" height="143" loading="lazy" alt="Gobierno de España, Red.es, Kit Digital, Plan de Recuperación y Unión Europea NextGenerationEU"></a></div>
      </section>
      <div class="footer-legal"><span>Conectados Academy, S.L.</span><nav aria-label="Información legal"><a href="${page('privacidad')}">Privacidad</a><a href="${page('cookies')}">Cookies</a></nav></div>
    </div></footer>`;
}

function heading(title, intro = '', meta = '') {
  return `<header class="page-heading">
    ${meta ? `<p class="hero-kicker">${escape(meta)}</p>` : ''}<h1>${escape(title)}</h1>
    ${intro ? `<p class="page-intro">${escape(intro)}</p>` : ''}
  </header>`;
}

function breadcrumb(links, ancestors, title) {
  return `<nav class="container breadcrumbs" aria-label="Ruta de navegación"><ol><li><a href="${links.page()}">Inicio</a></li>${ancestors.map(([route, name]) => `<li><a href="${links.page(route)}">${escape(name)}</a></li>`).join('')}<li aria-current="page">${escape(title)}</li></ol></nav>`;
}

function figure(assets, group, extraClass = 'age-image') {
  return `<figure class="${extraClass}"><img src="${assets}/${group.foto}" alt="${escape(group.alt)}" loading="lazy"><figcaption>${escape(group.pie)}</figcaption></figure>`;
}

function agePicker(links, overview = false) {
  const title = overview ? 'Elige un tramo' : '¿Qué edad tiene?';
  const tabs = grupos.map((group) => `<a class="age-tab" id="tab-${group.id}" href="#${group.id}" data-age="${group.id}"><span class="age-range"><strong>${group.edad}</strong> años</span><span class="age-name">${group.nombre}</span></a>`).join('');
  const panels = grupos.map((group) => `<article class="age-panel" id="${group.id}">
    <div class="age-copy"><p class="project-label">Proyecto de ejemplo</p><h3>${group.proyecto}</h3><p>${group.resumen}</p><ul class="subject-list">${group.materias.map((item) => `<li>${item}</li>`).join('')}</ul><a class="button button-outline" href="${links.page(`edades/${group.id}`)}">Conocer ${group.nombre}</a></div>
    ${figure(links.assets, group)}
  </article>`).join('');
  return `<section class="container ages-section${overview ? ' ages-overview' : ''}" id="edades" aria-labelledby="edades-titulo"><div class="section-heading age-heading"><div><h2 id="edades-titulo">${title}</h2><p>Elige su edad para ver qué podría construir en el taller.</p></div><a class="text-link" href="${links.page('actividades/extraescolares-tecnologicas')}">Cómo son las extraescolares</a></div><div class="age-tabs" aria-label="Grupos de extraescolares">${tabs}</div><div class="age-panels">${panels}</div></section>`;
}

function sectionRows(rows) {
  return `<div class="content-rows">${rows.map(([title, explanation]) => `<section class="content-row"><h2>${escape(title)}</h2><p>${escape(explanation)}</p></section>`).join('')}</div>`;
}

function faq(questions) {
  if (!questions.length) return '';
  return `<section class="faq" aria-labelledby="faq-titulo"><h2 id="faq-titulo">Preguntas frecuentes</h2>${questions.map(([question, answer]) => `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join('')}</section>`;
}

function callout(title, body, url, cta) {
  return `<section class="inline-callout"><div><h2>${escape(title)}</h2><p>${escape(body)}</p></div><a class="button" href="${escape(url)}">${escape(cta)}</a></section>`;
}

function googleMapsLink(center) {
  const place = `${center.direccion}, ${center.postal}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}&query_place_id=${center.placeId}`;
}

function centerAddresses(links) {
  return `<div class="locations-grid">${sedes.map((center) => `<article class="location"><div class="location-copy">
    <h2>${center.nombre}</h2><address>${center.direccion}<br>${center.postal}</address>
    <a class="center-phone" href="tel:+34${center.telefono.replaceAll(' ', '')}">${center.telefono}</a>
    <a class="text-link center-email" href="${escape(mailto(center.email, 'Consulta a Conectados'))}" data-email="${center.email}">${center.email}</a>
    <a class="button button-outline" href="${links.page(`contacto/${center.id}`)}">Ver sede de ${center.nombre}</a>
  </div></article>`).join('')}</div>`;
}

function visitCenters(links) {
  return `<div class="locations-grid visit-grid">${sedes.map((center) => `<article class="visit-card">
    <div class="visit-region"><span>${center.provincia}</span><img src="${links.assets}/marca/${center.mapa}" width="${center.dimensiones[0]}" height="${center.dimensiones[1]}" alt="" loading="lazy"></div>
    <div class="visit-details"><h2><a class="visit-hit" href="${links.page(`contacto/${center.id}`)}">${center.nombre}</a></h2><address>${center.direccion}<br>${center.postal}</address><a class="visit-map" href="${escape(googleMapsLink(center))}" aria-label="Google Maps de Conectados ${center.nombre}">Google Maps</a></div>
  </article>`).join('')}</div>`;
}

const pages = [];
function add(route, title, intro, render, options = {}) {
  pages.push({ route, title, intro, render, ...options });
}

const formatosPortada = [
  { id: 'extraescolares-tecnologicas', titulo: 'Extraescolares', momento: 'Una tarde a la semana', texto: 'Robótica y programación durante el curso.', imagen: 'montaje-robot.jpg', alt: 'Manos conectando cables a un robot de ruedas' },
  { id: 'escuela-tecnologicas', titulo: 'Vacaciones', momento: 'Verano, Navidad y Semana Santa', texto: 'Mañanas de proyectos tecnológicos.', imagen: 'prototipo-taller.jpg', alt: 'Dos jóvenes trabajan en un prototipo' },
  { id: 'sabados-tecnologicos', titulo: 'Sábados', momento: 'Talleres puntuales', texto: 'Para probar una actividad, también en familia.', imagen: 'peque.webp', alt: 'Un niño experimenta con un robot educativo' },
];

add('', 'Escuela tecnológica', 'Extraescolares de robótica, programación y tecnología por edades.', (links) => `
  ${inicioHero.replace('{{assets}}', links.assets).replace('{{actividades}}', links.page('actividades'))}
  <section class="container lesson-strip" aria-labelledby="metodo-titulo"><h2 id="metodo-titulo">Así es una clase</h2><ol><li><strong>Montar</strong><span>Un robot, un circuito o una pieza.</span></li><li><strong>Programar</strong><span>Dar instrucciones para que funcione.</span></li><li><strong>Probar</strong><span>Ajustar el proyecto y volver a intentarlo.</span></li></ol></section>
  ${agePicker(links)}
  <section class="container home-formats" aria-labelledby="actividades-titulo">
    <div class="section-heading"><h2 id="actividades-titulo">Cuándo venir al taller</h2><a class="text-link" href="${links.page('actividades')}">Ver todas las actividades</a></div>
    <div class="home-format-grid">${formatosPortada.map((format) => `<a class="home-format" href="${links.page(`actividades/${format.id}`)}"><img src="${links.assets}/${format.imagen}" loading="lazy" alt="${format.alt}"><div><p class="home-format-time">${format.momento}</p><h3>${format.titulo}</h3><p>${format.texto}</p></div></a>`).join('')}</div>
    <div class="home-more"><a href="${links.page('actividades', '#tecnologias')}">Qué se hace en el taller</a><a href="${links.page('actividades/centros-educativos')}">Colegios e institutos</a><a href="${links.page('actividades/escuela-de-adultos')}">Formación para adultos y docentes</a><a href="${links.page('actividades/cursos')}">Cursos a medida</a></div>
  </section>
  <section class="centers-section home-centers" aria-labelledby="centros-titulo"><div class="container"><div class="section-heading"><h2 id="centros-titulo">Encuentra tu sede</h2><a class="text-link" href="${links.page('centros')}">Ver ubicación y contactos</a></div><div class="home-locations">${sedes.map((center) => `<a href="${links.page(`contacto/${center.id}`)}"><strong>${center.nombre}</strong><span>${center.direccion}</span></a>`).join('')}</div></div></section>`);

add('edades', 'Grupos por edades', 'Desde los primeros montajes hasta proyectos propios de programación, electrónica y diseño 3D.', (links) => `
  <div class="container age-directory-heading">${heading('De un robot a un proyecto propio', 'Cuatro tramos para avanzar desde los montajes guiados hasta la programación, la electrónica y el diseño digital.', 'Grupos por edades')}</div>
  ${agePicker(links, true)}<div class="container page-end">${callout('¿Y si ya tiene experiencia?', 'Cuéntanos qué herramientas ha probado para que el centro pueda orientar el nivel.', links.consult('Grupos de extraescolares'), 'Consultar con un centro')}</div>`);

for (const group of grupos) {
  add(`edades/${group.id}`, group.nombre, group.resumen, (links) => `
    <section class="group-hero age-panel" id="${group.tema}"><div class="container group-hero-inner"><div>${heading(group.nombre, group.resumen, `${group.edad} años · Extraescolares`)}<a class="button button-outline" href="${escape(links.consult(`${group.nombre} (${group.edad} años)`))}">Consultar grupo</a></div>${figure(links.assets, group, 'age-image group-figure')}</div></section>
    <section class="container group-project"><div class="group-example"><p class="project-label">Proyecto de ejemplo</p><h2>${group.proyecto}</h2><p>${group.descripcionProyecto}</p><ol class="project-steps">${group.pasos.map((step) => `<li>${step}</li>`).join('')}</ol></div><aside><h2>Qué se trabaja</h2><ul>${group.materias.map((item) => `<li>${item}</li>`).join('')}</ul><p>Consulta programación y disponibilidad en tu sede.</p></aside></section>
    <div class="container page-end">${callout('Encuentra tu sede', 'Pregunta por horarios y plazas de este grupo.', links.consult(group.nombre), `Consultar ${group.nombre}`)}<p class="back-link"><a class="text-link" href="${links.page('edades')}">Ver todos los grupos</a></p></div>`, { ancestors: [['edades', 'Por edades']] });
}

add('actividades', 'Actividades tecnológicas', 'Extraescolares, vacaciones, talleres y formación para centros, docentes y adultos.', (links) => `
  <div class="container"><div class="activities-lead">${heading('Actividades tecnológicas', 'En el curso, en vacaciones o una mañana suelta. Elige el formato y mira qué puede hacer en el taller.')}</div>
    <section class="activity-formats" aria-label="Formatos para familias">
      <a class="activity-feature" href="${links.page('actividades/extraescolares-tecnologicas')}"><img src="${links.assets}/montaje-robot.jpg" width="1350" height="900" loading="lazy" alt="Manos montando un robot rojo"><div><p>Una tarde a la semana</p><h2>Extraescolares</h2><span>Robótica y programación durante el curso.</span></div></a>
      <div class="activity-format-list">${actividades.slice(1, 3).map((activity) => `<article><p>${activity.momento}</p><h2><a href="${links.page(`actividades/${activity.id}`)}">${activity.nombre}</a></h2><p>${activity.intro}</p></article>`).join('')}</div>
    </section>
    <section class="activity-other" aria-labelledby="otros-formatos"><h2 id="otros-formatos">Colegios, docentes y grupos</h2><div>${actividades.slice(3).map((activity) => `<a href="${links.page(`actividades/${activity.id}`)}"><strong>${activity.nombre}</strong><span>${activity.momento}</span></a>`).join('')}</div></section>
    <section class="technology-section" id="tecnologias" aria-labelledby="tecnologias-titulo"><div class="section-heading"><h2 id="tecnologias-titulo">Qué podrían construir</h2><p>Explora proyectos de ejemplo para montar, diseñar o programar.</p></div>
    <div class="tech-filter" aria-label="Filtrar proyectos" hidden><button type="button" data-filter="all" aria-pressed="true">Todos</button><button type="button" data-filter="montar" aria-pressed="false">Montar</button><button type="button" data-filter="disenar" aria-pressed="false">Diseñar</button><button type="button" data-filter="programar" aria-pressed="false">Programar</button></div>
    <p class="sr-only" id="tech-results" role="status"></p><ul class="technology-list">${tecnologias.map((tech) => `<li data-area="${tech.area}"><h3>${tech.nombre}</h3><p>${tech.proyecto}</p><a class="text-link" href="${links.page(`edades/${tech.grupo}`)}">${gruposById[tech.grupo].nombre}</a></li>`).join('')}</ul></section>
  </div>`);

for (const activity of actividades) {
  add(`actividades/${activity.id}`, activity.nombre, activity.intro, (links) => `
    <div class="container detail-page">${heading(activity.nombre, activity.intro, activity.momento)}
      <div class="content-layout">${sectionRows(activity.secciones)}<aside class="reading-aside"><h2>Qué se trabaja</h2><ul>${activity.temas.map((item) => `<li>${item}</li>`).join('')}</ul><a class="button button-outline" href="${escape(links.consult(activity.nombre))}">Consultar con un centro</a></aside></div>
      ${activity.id === 'extraescolares-tecnologicas' ? callout('Grupos por edad', 'Consulta los contenidos desde Peque Maker hasta Professional.', links.page('edades'), 'Ver itinerarios') : ''}
      ${activity.id === 'centros-educativos' ? callout('¿Organizáis una jornada TIC?', 'Explora opciones de robótica, realidad virtual y talleres para eventos.', links.page('eventos'), 'Ver Xperience') : ''}
      ${faq(activity.preguntas)}
    </div>`, { ancestors: [['actividades', 'Actividades']] });
}

add('centros', 'Nuestros centros', 'Murcia, Tres Cantos y Huércal-Overa.', (links) => `
  <section class="location-header"><div class="container">${heading('Nuestros centros', 'Elige una sede para consultar grupos, actividades, horarios y plazas.')}
  ${visitCenters(links)}</div></section>`);

add('contacto', 'Contacta con Conectados', 'Contacta con la sede que te interese para consultar actividades y plazas.', (links) => `
  <div class="container detail-page">${heading('Contacta con Conectados', 'Escribe o llama a tu sede para consultar grupos, horarios, talleres o plazas.')}
    <p id="center-context" class="contact-context" role="status" hidden></p>
    ${centerAddresses(links)}
    <section class="office-hours"><h2>Horario de atención publicado</h2><dl><div><dt>Lunes a viernes</dt><dd>8:00–19:00</dd></div><div><dt>Sábado</dt><dd>8:00–14:00</dd></div><div><dt>Domingo</dt><dd>Cerrado</dd></div></dl><p>Consulta con cada sede su horario de clases.</p></section>
    ${callout('¿Buscas tecnología para un evento?', 'Para consultar equipos, disponibilidad y montaje, cuéntanos qué estás organizando.', links.page('eventos', '#presupuesto'), 'Pedir presupuesto')}
  </div>`);

for (const center of sedes) {
  add(`contacto/${center.id}`, center.nombre, `Academia de Conectados en ${center.nombre}.`, (links) => {
    const phone = `+34${center.telefono.replaceAll(' ', '')}`;
    const email = escape(mailto(center.email, `Consulta al centro de ${center.nombre}`));
    return `<div class="container detail-page"><div class="location-detail"><div>${heading(center.nombre, 'Consulta las actividades, niveles y próximas fechas de esta sede.', center.provincia)}<address>${center.direccion}<br>${center.postal}</address><div class="actions"><a class="button" href="tel:${phone}">Llamar</a><a class="button button-outline" href="${email}">Escribir por correo</a>${center.whatsapp ? `<a class="text-link" href="https://wa.me/${phone.slice(1)}">WhatsApp</a>` : ''}</div></div><div class="location-art location-detail-art"><span>${center.provincia}</span><img src="${links.assets}/marca/${center.mapa}" width="${center.dimensiones[0]}" height="${center.dimensiones[1]}" alt=""><a class="button button-ice" href="${escape(googleMapsLink(center))}">Ver en Google Maps</a></div></div>
      <div class="content-rows">${actividades.slice(0, 3).map((activity) => `<section class="content-row"><h2><a href="${links.page(`actividades/${activity.id}`)}">${activity.nombre}</a></h2><p>${activity.intro}</p></section>`).join('')}</div></div>`;
  }, { ancestors: [['centros', 'Centros']] });
}

add('conocenos', 'Conócenos', 'Cómo se aprende tecnología en Conectados.', (links) => `
  <div class="container detail-page"><div class="about-lead"><div>${heading('Cómo trabajamos en Conectados', 'Una escuela tecnológica para niños y adolescentes, donde la práctica empieza con un reto que se puede construir y comprobar.')}</div>
  <figure class="hero-image about-photo"><img src="${links.assets}/taller.webp" width="1030" height="579" alt="Manos conectando cables a un circuito junto a un ordenador"><figcaption>Programación y electrónica</figcaption></figure></div>
  ${sectionRows([['Aprendizaje práctico', 'Cada grupo parte de un problema concreto. Primero lo descompone en pasos, después prueba una solución y ajusta lo que no funciona.'], ['Trabajo por edades y nivel', 'La forma de trabajar cambia con la edad. Los pequeños construyen y prueban instrucciones sencillas. Los mayores profundizan en programación, diseño y electrónica.'], ['Una escuela abierta a los centros', 'Además de los grupos de academia, trabajamos con centros educativos en extraescolares, talleres y jornadas tecnológicas.']])}
  ${callout('¿Quieres saber qué grupo encaja?', 'Consulta los tramos de edad y los proyectos de ejemplo.', links.page('edades'), 'Ver grupos por edad')}</div>`);

add('franquiciate', 'Franquíciate', 'Consulta sobre la red de escuelas tecnológicas Conectados.', (links) => `
  <div class="container detail-page">${heading('Franquíciate con Conectados', 'Si te interesa abrir una escuela tecnológica, contacta con el equipo para conocer cómo funciona la red.')}
  ${sectionRows([['El modelo educativo', 'Extraescolares de programación, robótica y tecnología desde los 4 años, con talleres y escuelas en vacaciones.'], ['Primera conversación', 'Cuéntanos la ciudad, tu experiencia y en qué punto está el proyecto. El equipo puede explicarte el modelo y las condiciones vigentes.']])}
  ${callout('Habla con el equipo', 'Indica la localidad en la que te gustaría abrir la escuela.', mailto('info@conectados.es', 'Consulta sobre franquicias Conectados'), 'Consultar franquicia')}</div>`);

add('newsletter', 'Newsletter', 'Consulta cómo recibir novedades de Conectados.', (links) => `
  <div class="container detail-page newsletter-page">${heading('Newsletter de Conectados', 'Recibe novedades sobre matrículas, escuelas de vacaciones y talleres tecnológicos.')}
    <section class="newsletter-request"><h2>Solicita el alta por correo</h2><p>Usa el correo en el que quieras recibir las novedades. Se abrirá un mensaje para que envíes tu solicitud al equipo.</p><a class="button" href="${escape(mailto('info@conectados.es', 'Solicitud de alta en la newsletter', 'Hola, me gustaría recibir las novedades de Conectados en esta dirección de correo. Gracias.'))}">Solicitar suscripción</a><p class="newsletter-note">El equipo deberá confirmar el alta. <a class="text-link" href="${links.page('privacidad')}">Información sobre privacidad</a></p></section>
  </div>`);

add('privacidad', 'Privacidad', 'Información sobre el uso de datos en esta maqueta.', (links) => `
  <div class="container detail-page">${heading('Privacidad', 'Información sobre las consultas realizadas desde esta maqueta.')}${sectionRows([['Consultas y presupuestos', 'La web prepara un borrador en tu navegador. Si decides enviarlo, la consulta se tramita desde tu aplicación de correo.'], ['Newsletter', 'La solicitud se envía por correo y requiere confirmación del equipo.']])}<p class="back-link"><a class="text-link" href="https://www.conectados.es/privacidad/">Consultar la política publicada por Conectados</a></p><p><a class="text-link" href="${links.page('contacto')}">Contactar con Conectados</a></p></div>`);

add('cookies', 'Cookies', 'Información sobre las cookies de esta maqueta.', (links) => `
  <div class="container detail-page">${heading('Cookies', 'La maqueta utiliza recursos locales y carece de scripts de seguimiento.')}${sectionRows([['Vista previa privada', 'El servicio que aloja la vista previa puede utilizar su propia sesión para controlar el acceso.'], ['Enlaces externos', 'Los enlaces a Google Maps, redes sociales y otras webs abren servicios externos que aplican sus propias políticas.']])}<p class="back-link"><a class="text-link" href="https://www.conectados.es/cookies/">Consultar la política publicada por Conectados</a></p><p><a class="text-link" href="${links.page('privacidad')}">Privacidad de la maqueta</a></p></div>`);

add('eventos', 'Conectados Xperience · Eventos', 'Alquiler de equipos de robótica y experiencias tecnológicas para eventos.', (links) => eventosBody.replaceAll('{{assets}}', links.assets), { event: true });

for (const specification of pages) {
  const { route, title, intro, render, ancestors = [], event = false } = specification;
  const links = makeLinks(route);
  const breadcrumbs = route && !event ? breadcrumb(links, ancestors, title) : '';
  const markup = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${escape(intro)}">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
  <title>${escape(event ? title : `${title} · Conectados`)}</title>
  <link rel="icon" href="${links.assets}/favicon.png">
  <link rel="stylesheet" href="${links.assets}/styles.css">
  <link rel="stylesheet" href="${links.assets}/sitio.css">
  <script defer src="${links.assets}/main.js"></script>
</head>
<body class="${event ? 'events' : 'academy'}">
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  ${header(route, links, event)}
  <main id="contenido">${breadcrumbs}${render(links)}</main>
  ${footer(links)}
</body>
</html>
`;
  const directory = path.join(output, route);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), markup, 'utf8');
}

console.log(`${pages.length} páginas generadas en ${output}`);
