import { escena } from './escenas.mjs';
import { ejemplo, retos } from './retos.mjs';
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
      <a class="nav-ages-all" href="${page('edades')}"${route === 'edades' ? ' aria-current="page"' : ''}>${route.startsWith('edades') ? 'Comparar edades' : 'Ver todos los grupos'}</a>
    </div>
  </details>`;
  const brand = event
    ? `<a class="brand brand-xperience" href="${page('eventos')}" aria-label="Conectados Xperience"><img src="${assets}/marca/xperience-transparente.webp" width="2172" height="724" alt="Conectados Xperience"></a>`
    : `<a class="brand${route === '' ? ' draw10' : ''}" href="${page()}" aria-label="Conectados, inicio"><img src="${assets}/conectados.png" width="188" height="33" alt="Conectados.es"></a>`;
  return `<header class="site-header${event ? ' header-xperience' : ''}"><div class="container header-inner">
    ${brand}
    <nav class="header-social" aria-label="Redes sociales en la cabecera">${socialLinks(true)}</nav>
    <button class="menu-toggle" type="button" aria-controls="menu-principal" aria-expanded="false" hidden><span class="menu-icon" aria-hidden="true"></span><span class="menu-label">Menú</span></button>
    <nav class="site-nav" id="menu-principal" aria-label="Principal">${navLink(page(), 'Inicio', route === '')}${ageMenu}${navLink(page('actividades'), 'Actividades', route === 'actividades')}${navLink(page('eventos'), 'Xperience', route === 'eventos')}<a class="button button-small" href="${page('contacto')}"${route === 'contacto' ? ' aria-current="page"' : ''}>Contacto</a></nav>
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

const projectPhotos = {
  peque: ['mesa-0', 'Robot educativo siguiendo una pista'],
  mini: ['mesa-1', 'Impresora 3D fabricando una pieza azul'],
  creative: ['mesa-2', 'Circuito con una placa y un LED encendido'],
  professional: ['mesa-3', 'Diseño de un nivel de plataformas en el ordenador'],
};

function projectPhoto(links, group) {
  const [file, alt] = projectPhotos[group.id];
  return `<img class="project-photo" src="${links.assets}/taller/${file}.webp" alt="${alt}" loading="lazy">`;
}

function agePicker(links) {
  const title = '¿Qué edad tiene?';
  const tabs = grupos.map((group) => `<a class="age-tab" id="tab-${group.id}" href="#${group.id}" data-age="${group.id}"><span class="age-range"><strong>${group.edad}</strong> años</span><span class="age-name">${group.nombre}</span></a>`).join('');
  const panels = grupos.map((group) => `<article class="age-panel" id="${group.id}">
    <div class="age-copy"><h3>${group.titulo}</h3><p>${group.resumen}</p><a class="button button-outline" href="${links.page(`edades/${group.id}`)}">Conocer ${group.nombre}</a></div>
    ${projectPhoto(links, group)}
  </article>`).join('');
  return `<section class="container ages-section home9" id="edades" aria-labelledby="edades-titulo"><div class="section-heading age-heading"><div><h2 id="edades-titulo">${title}</h2><p>Elige un grupo para conocer el taller.</p></div><a class="text-link" href="${links.page('actividades/extraescolares-tecnologicas')}">Cómo son las extraescolares</a></div><div class="age-tabs" aria-label="Grupos de extraescolares">${tabs}</div><div class="age-panels">${panels}</div></section>`;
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

function visitCenters(links) {
  return `<div class="locations-grid visit-grid">${sedes.map((center) => `<article class="visit-card">
    <div class="visit-region"><span>${center.provincia}</span><img src="${links.assets}/marca/${center.mapa}" width="${center.dimensiones[0]}" height="${center.dimensiones[1]}" alt="" loading="lazy"></div>
    <div class="visit-details"><h3><a class="visit-hit" href="${links.page(`contacto/${center.id}`)}">${center.nombre}</a></h3><address>${center.direccion}<br>${center.postal}</address><a class="visit-map" href="${escape(googleMapsLink(center))}" aria-label="Google Maps de Conectados ${center.nombre}">Google Maps</a></div>
  </article>`).join('')}</div>`;
}

const pages = [];
function add(route, title, intro, render, options = {}) {
  pages.push({ route, title, intro, render, ...options });
}

const formatosPortada = [
  { id: 'extraescolares-tecnologicas', titulo: 'Extraescolares', momento: 'Una tarde a la semana', texto: 'Robótica y programación durante el curso.' },
  { id: 'escuela-tecnologicas', titulo: 'Vacaciones', momento: 'Verano, Navidad y Semana Santa', texto: 'Mañanas de proyectos tecnológicos.' },
  { id: 'sabados-tecnologicos', titulo: 'Sábados', momento: 'Talleres puntuales', texto: 'Para probar una actividad, también en familia.' },
];

add('', 'Escuela tecnológica', 'Extraescolares de robótica, programación y tecnología por edades.', (links) => `
  ${inicioHero.replace('{{tools}}', [3,4,1,0].map((n,i)=>{
    const t=tecnologias[n], g=gruposById[t.grupo];
    return `<a class="tool13 tool13-${i}" href="${links.page('edades/'+g.id)}" data-group="${g.nombre}" data-age="${g.edad}" data-info="${i===2?'Con Arduino puedes escribir en una pantalla y hacer que el mensaje cambie al acercar la mano a un sensor.':g.descripcionProyecto}" aria-describedby="help13"><span aria-hidden="true">${i===2?'<i class="lcd17"><i>Hola</i></i>':i===3?'<i class="rim17"></i>':''}</span><b>${t.nombre}</b></a>`;
  }).join(''))}
  <section class="container home-formats" aria-labelledby="actividades-titulo">
    <div class="section-heading"><h2 id="actividades-titulo">Cuándo venir al taller</h2><a class="text-link" href="${links.page('actividades')}">Ver todas las actividades</a></div>
    <div class="home-format-grid">${formatosPortada.map((format) => `<a class="home-format" href="${links.page(`actividades/${format.id}`)}"><div><p class="home-format-time">${format.momento}</p><h3>${format.titulo}</h3><p>${format.texto}</p></div></a>`).join('')}</div>
  </section>`);

add('edades', 'Grupos por edades', 'Desde los primeros montajes hasta proyectos propios de programación, electrónica y diseño 3D.', (links) => `
  <section class="paper15"><div class="container">
    <h1>Grupos por edades</h1>
    <div class="directory15">${grupos.map(g => `<a href="${links.page('edades/'+g.id)}" id="${g.id}">${projectPhoto(links,g)}<strong>${g.edad} años</strong><h2>${g.nombre}</h2><p>${g.titulo}</p><span aria-hidden="true">→</span></a>`).join('')}</div>
    <p class="guide15">¿Ya tiene experiencia? <a href="${links.consult('Grupos de extraescolares')}">Cuéntanos qué ha probado</a> y te orientamos.</p>
  </div></section>`);

for (const group of grupos) {
  add(`edades/${group.id}`, group.nombre, group.resumen, (links) => `
    <article class="paper15" id="${group.tema}">
      <div class="container">
        <nav class="tabs15" aria-label="Cambiar de grupo">${grupos.map(g=>`<a href="${links.page('edades/'+g.id)}" ${g===group?'aria-current="page"':''} aria-label="${g.nombre}, ${g.edad} años">${g.edad} años</a>`).join('')}</nav>
        <div class="spread15">
          <div class="story15">
            <h1>${group.nombre}</h1>
            <p>${group.resumen}</p>
            <figure>${escena(group.id)}<figcaption>${group.materias.join(' · ')}</figcaption></figure>
          </div>
          <div id="proyecto">${ejemplo(group)}
            <h3>Qué aprenden</h3><p>${retos[group.id].skill}</p>
          </div>
        </div>
      </div>
    </article>`);
}

add('actividades', 'Actividades tecnológicas', 'Extraescolares, vacaciones, talleres y formación para centros, docentes y adultos.', (links) => `
  <section class="agenda10"><div class="container">
    <h1>Actividades tecnológicas</h1>
    <p>Una tarde a la semana, unas mañanas en vacaciones o un sábado para probar.</p>
    <div class="formats10">${formatosPortada.map((f,i)=>`<a href="${links.page('actividades/'+f.id)}">
      <img src="${links.assets}/taller/${['pista','mesa-1','mesa-2'][i]}.webp" alt="">
      <strong>${['Durante el curso','Verano, Navidad y Semana Santa','Talleres puntuales'][i]}</strong>
      <h2>${f.titulo}</h2><p>${['En cada sesión retomamos el proyecto. Un robot que hoy avanza en línea recta puede aprender a seguir una pista.','Varias mañanas para desarrollar una idea, como diseñar una pieza en 3D, imprimirla y probar el encaje.','Una sesión para descubrir una técnica, como montar un circuito y encender el primer LED. También en familia.'][i]}</p>
      </a>`).join('')}</div>
  </div></section>
  <div class="container">
    <section class="technology-section" id="tecnologias" aria-labelledby="tecnologias-titulo">
      <div class="section-heading"><h2 id="tecnologias-titulo">Qué podrían construir</h2></div>
      <div class="tech-filter" hidden aria-label="Filtrar por actividad">${['Todos','Montar','Diseñar','Programar'].map((name,i)=>`<button type="button" data-filter="${['all','montar','disenar','programar'][i]}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
      <span class="sr-only" id="tech-results" role="status"></span>
      <ul class="technology-list list13">${tecnologias.map(t=>`<li data-area="${t.area}"><h3>${t.nombre}</h3><p><strong>Aprenden a</strong> ${t.aprenden[0].toLowerCase()+t.aprenden.slice(1)}</p><p><strong>Ejemplos</strong> ${t.ideas}</p></li>`).join('')}</ul>
    </section>
  </div>`);

for (const activity of actividades) {
  add(`actividades/${activity.id}`, activity.nombre, activity.intro, (links) => `
    <div class="container detail-page">${heading(activity.nombre, activity.intro, activity.momento)}
      <div class="content-layout">${sectionRows(activity.secciones)}<aside class="reading-aside"><h2>Qué se trabaja</h2><ul>${activity.temas.map((item) => `<li>${item}</li>`).join('')}</ul><a class="button button-outline" href="${escape(links.consult(activity.nombre))}">Consultar con un centro</a></aside></div>
      ${activity.id === 'extraescolares-tecnologicas' ? callout('Grupos por edad', 'Consulta los contenidos desde Peque Maker hasta Professional.', links.page('edades'), 'Ver itinerarios') : ''}
      ${faq(activity.preguntas)}
    </div>`);
}

add('contacto', 'Contacta con Conectados', 'Contacta con la sede que te interese para consultar actividades y plazas.', (links) => `
  <div class="container detail-page">${heading('Contacto', 'Pregúntanos por horarios, plazas o por el grupo que mejor encaja.')}
    <p id="center-context" class="contact-context" role="status" hidden></p>
    <section class="contact-centers" aria-labelledby="centros-titulo"><h2 id="centros-titulo">Nuestros centros</h2>${visitCenters(links)}</section>
    <div class="contact-layout">
      <section class="contact-panel" id="escribenos" aria-labelledby="mensaje-titulo">
        <h2 id="mensaje-titulo">Escríbenos</h2>
        <form class="contact-form" id="contact-form" hidden>
          <div class="contact-fields">
            <label>Nombre<input name="nombre" autocomplete="given-name" maxlength="70" required></label>
            <label>Apellidos<input name="apellidos" autocomplete="family-name" maxlength="100" required></label>
            <label>Correo electrónico<input name="correo" type="email" autocomplete="email" maxlength="254" required></label>
            <label><span>Teléfono <small>(opcional)</small></span><input name="telefono" type="tel" autocomplete="tel" maxlength="35"></label>
          </div>
          <label>¿A qué sede quieres escribir?<select name="destino"><option value="info@conectados.es">Consulta general</option>${sedes.map((center) => `<option value="${center.email}">${center.nombre}</option>`).join('')}</select></label>
          <label>Mensaje<textarea name="mensaje" rows="5" maxlength="1500" placeholder="¿En qué podemos ayudarte?" required></textarea></label>
          <button class="button" type="submit">Abrir consulta en mi correo</button>
        </form>
        <noscript><p>Escríbenos a <a href="mailto:info@conectados.es">info@conectados.es</a>.</p></noscript>
      </section>
      <div class="contact-side">
      <aside class="contact-hours" aria-labelledby="horario-titulo">
        <h2 id="horario-titulo">Horario de atención</h2>
        <dl><div><dt>Lunes a viernes</dt><dd>8:00–19:00</dd></div><div><dt>Sábado</dt><dd>8:00–14:00</dd></div><div><dt>Domingo</dt><dd>Cerrado</dd></div></dl>
        <a class="text-link" href="mailto:info@conectados.es">info@conectados.es</a>
      </aside>
    <section class="contact-newsletter" id="newsletter" aria-labelledby="newsletter-titulo">
      <div><h2 id="newsletter-titulo">Novedades de Conectados</h2><p>Recibe noticias sobre matrículas, talleres y escuelas de vacaciones.</p></div>
      <div>
        <form class="newsletter-form" id="newsletter-form" hidden>
          <label class="sr-only" for="newsletter-email">Tu correo electrónico</label>
          <input id="newsletter-email" name="correo" type="email" autocomplete="email" maxlength="254" placeholder="Tu correo electrónico" required>
          <button class="button" type="submit">Solicitar suscripción</button>
        </form>
        <noscript><a class="text-link" href="mailto:info@conectados.es?subject=Solicitud%20de%20suscripci%C3%B3n">Solicitar suscripción por correo</a></noscript>
        <a class="newsletter-privacy" href="${links.page('privacidad')}">Política de privacidad</a>
      </div>
    </section>
      </div>
    </div>
  </div>`);

for (const center of sedes) {
  add(`contacto/${center.id}`, center.nombre, `Academia de Conectados en ${center.nombre}.`, (links) => {
    const phone = `+34${center.telefono.replaceAll(' ', '')}`;
    const email = escape(mailto(center.email, `Consulta al centro de ${center.nombre}`));
    return `<div class="container detail-page"><p id="center-context" class="contact-context" role="status" hidden></p><div class="location-detail"><div>${heading(center.nombre, 'Consulta las actividades, niveles y próximas fechas de esta sede.', center.provincia)}<address>${center.direccion}<br>${center.postal}</address><div class="actions"><a class="button" href="tel:${phone}">Llamar</a><a class="button button-outline center-email" href="${email}" data-email="${center.email}">Escribir por correo</a>${center.whatsapp ? `<a class="text-link" href="https://wa.me/${phone.slice(1)}">WhatsApp</a>` : ''}</div></div><div class="location-art location-detail-art"><span>${center.provincia}</span><img src="${links.assets}/marca/${center.mapa}" width="${center.dimensiones[0]}" height="${center.dimensiones[1]}" alt=""><a class="button button-ice" href="${escape(googleMapsLink(center))}">Ver en Google Maps</a></div></div>
      <div class="content-rows">${actividades.slice(0, 3).map((activity) => `<section class="content-row"><h2><a href="${links.page(`actividades/${activity.id}`)}">${activity.nombre}</a></h2><p>${activity.intro}</p></section>`).join('')}</div></div>`;
  });
}

add('conocenos', 'Conócenos', 'Cómo se aprende tecnología en Conectados.', (links) => `
  <div class="container detail-page">${heading('Cómo trabajamos en Conectados', 'Una escuela tecnológica para niños y adolescentes, donde la práctica empieza con un reto que se puede construir y comprobar.')}
  <img class="bench" src="${links.assets}/taller/mesa-4.webp" alt="Cuaderno de diseño y engranajes sobre la mesa de trabajo">
  ${sectionRows([['Aprendizaje práctico', 'Cada grupo parte de un problema concreto. Primero lo descompone en pasos, después prueba una solución y ajusta lo que no funciona.'], ['Trabajo por edades y nivel', 'La forma de trabajar cambia con la edad. Los pequeños construyen y prueban instrucciones sencillas. Los mayores profundizan en programación, diseño y electrónica.'], ['Una escuela abierta a los centros', 'Además de los grupos de academia, trabajamos con centros educativos en extraescolares, talleres y jornadas tecnológicas.']])}
  ${callout('¿Quieres saber qué grupo encaja?', 'Consulta los tramos de edad y los proyectos de ejemplo.', links.page('edades'), 'Ver grupos por edad')}
</div>`);

add('franquiciate', 'Franquíciate', 'Consulta sobre la red de escuelas tecnológicas Conectados.', (links) => `
  <div class="container detail-page">${heading('Franquíciate con Conectados', 'Si te interesa abrir una escuela tecnológica, contacta con el equipo para conocer cómo funciona la red.')}
  ${sectionRows([['El modelo educativo', 'Extraescolares de programación, robótica y tecnología desde los 4 años, con talleres y escuelas en vacaciones.'], ['Primera conversación', 'Cuéntanos la ciudad, tu experiencia y en qué punto está el proyecto. El equipo puede explicarte el modelo y las condiciones vigentes.']])}
  ${callout('Habla con el equipo', 'Indica la localidad en la que te gustaría abrir la escuela.', mailto('info@conectados.es', 'Consulta sobre franquicias Conectados'), 'Consultar franquicia')}</div>`);

add('privacidad', 'Privacidad', 'Política de privacidad de Conectados.', (links) => `
  <div class="container detail-page">${heading('Privacidad', 'Información sobre el tratamiento de datos en Conectados.')}<p><a class="text-link" href="https://www.conectados.es/privacidad/">Consultar la política de privacidad de Conectados</a></p><p><a class="text-link" href="${links.page('contacto')}">Contactar con Conectados</a></p></div>`);

add('cookies', 'Cookies', 'Política de cookies de Conectados.', (links) => `
  <div class="container detail-page">${heading('Cookies', 'Información sobre cookies y enlaces externos.')}
  ${sectionRows([['Enlaces externos', 'Google Maps y las redes sociales aplican sus propias políticas de cookies.']])}<p><a class="text-link" href="https://www.conectados.es/cookies/">Consultar la política de cookies de Conectados</a></p><p><a class="text-link" href="${links.page('privacidad')}">Privacidad</a></p></div>`);

for (const route of ['eventos', 'propuestas/xperience']) {
  add(route, 'Conectados Xperience · Diseña tu evento', 'Elige experiencias para tu evento y consulta disponibilidad.',
    links => eventosBody.replaceAll('{{assets}}',links.assets), { event:true });
}

if (process.argv.includes('--propuestas')) {
  const { registrar } = await import('./propuestas.mjs');
  registrar(add, formatosPortada);
}

for (const specification of pages) {
  const { route, title, intro, render, event = false } = specification;
  const links = makeLinks(route);
  const preview19 = route === 'propuestas/xperience';
  const review = !preview19 && route.startsWith('propuestas/');
  const nav = review ? { ...links, page: (to) => {
    if (!to) return '#contenido';
    if (to === 'edades' || to === 'actividades') return '#' + to;
    return links.page(to);
  }} : links;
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
  ${event ? `<link rel="stylesheet" href="${links.assets}/xperience19.css"><script defer src="${links.assets}/xperience19.js"></script>` : ''}<script defer src="${links.assets}/main.js"></script>${(route === '' || route === 'actividades' || route === 'edades' || route.startsWith('edades/')) ? `
  <link rel="stylesheet" href="${links.assets}/cuaderno.css">
  <script defer src="${links.assets}/cuaderno.js"></script>` : ''}${review ? `
  <link rel="stylesheet" href="../comparar.css">
  <script defer src="../comparar.js"></script>` : ''}
</head>
<body class="${event ? 'events' : 'academy'}">
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  ${header(preview19 ? 'eventos' : route, preview19 ? {...links, page: (to) => to === 'eventos' ? '#contenido' : links.page(to)} : nav, event)}
  <main id="contenido">${render(links)}</main>
  ${footer(links)}
</body>
</html>
`;
  const directory = path.join(output, route);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), markup, 'utf8');
}

const redirects = [
  ...['centros-educativos','escuela-de-adultos','cursos'].map(slug => ['actividades/'+slug,'actividades','','Ir a Actividades']),
  ['centros', 'contacto', '', 'Ir a Contacto'],
  ['newsletter', 'contacto', '#newsletter', 'Ir a la newsletter'],
];

for (const [oldRoute, newRoute, hash, label] of redirects) {
  const directory = path.join(output, oldRoute);
  const target = href(oldRoute, newRoute, hash);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta http-equiv="refresh" content="0; url=${target}">
  <title>${label} · Conectados</title>
</head>
<body><main><h1>${label}</h1><p><a href="${target}">${label}</a></p></main></body>
</html>
`, 'utf8');
}

console.log(`${pages.length} páginas y ${redirects.length} redirecciones generadas en ${output}`);
