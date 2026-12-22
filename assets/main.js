'use strict';

const menuButton = document.querySelector('.menu-toggle');
if (menuButton) {
  const menu = document.getElementById(menuButton.getAttribute('aria-controls'));
  const label = menuButton.querySelector('.menu-label');
  const ageMenu = menu.querySelector('[data-age-menu]');
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Cerrar' : 'Menú';
    if (!open && ageMenu) ageMenu.open = false;
  };
  menu.classList.add('enhanced');
  menuButton.classList.add('enhanced');
  menuButton.hidden = false;
  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || !menu.classList.contains('is-open')) return;
    setMenu(false);
    const localTarget = link.hash && link.pathname === location.pathname && document.getElementById(link.hash.slice(1));
    if (localTarget) {
      localTarget.tabIndex = -1;
      localTarget.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (ageMenu?.open) {
      ageMenu.open = false;
      ageMenu.querySelector('summary').focus();
      event.preventDefault();
    } else if (menu.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  if (ageMenu) {
    document.addEventListener('pointerdown', (event) => {
      if (ageMenu.open && !ageMenu.contains(event.target)) ageMenu.open = false;
    });
    ageMenu.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !ageMenu.contains(event.relatedTarget)) ageMenu.open = false;
    });
  }
  window.matchMedia('(max-width: 1020px)').addEventListener('change', () => setMenu(false));
}

const ageTabs = document.querySelector('.age-tabs');
if (ageTabs) {
  const tabs = Array.from(ageTabs.querySelectorAll('[data-age]'));
  const panels = tabs.map((tab) => document.getElementById(tab.dataset.age));
  const keyMoves = { ArrowRight: 1, ArrowDown: 2, ArrowLeft: -1, ArrowUp: -2 };

  function selectAge(selectedIndex, shouldFocus = false) {
    tabs.forEach((tab, index) => {
      const active = selectedIndex === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    });
    if (shouldFocus) tabs[selectedIndex].focus();
  }

  ageTabs.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    const panel = panels[index];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', (event) => {
      event.preventDefault();
      selectAge(index, true);
    });
    tab.addEventListener('keydown', (event) => {
      let nextIndex;
      if (event.key in keyMoves) nextIndex = (index + keyMoves[event.key] + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (event.key === ' ' || event.key === 'Enter') nextIndex = index;
      if (nextIndex === undefined) return;
      event.preventDefault();
      selectAge(nextIndex, true);
    });
  });
  const requestedIndex = panels.findIndex((panel) => `#${panel.id}` === location.hash);
  selectAge(Math.max(0, requestedIndex));
}

const centerContext = document.getElementById('center-context');
if (centerContext) {
  const topic = new URLSearchParams(location.search).get('consulta')?.trim().slice(0, 140);
  if (topic) {
    const centerLinks = document.querySelectorAll('.visit-hit');
    const nextStep = centerLinks.length ? ' Elige un centro para contactar.' : '';
    centerContext.textContent = `Consulta sobre ${topic}.${nextStep}`;
    for (const link of centerLinks) {
      const url = new URL(link.getAttribute('href'), location.href);
      url.searchParams.set('consulta', topic);
      link.href = url.href;
    }
    centerContext.hidden = false;
    for (const link of document.querySelectorAll('.center-email[data-email]')) {
      link.href = `mailto:${link.dataset.email}?subject=${encodeURIComponent(`Consulta sobre ${topic}`)}`;
    }
  }
}

function composeEmail(recipient, subject, lines) {
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
  return `mailto:${recipient}?${query}`;
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const fields = contactForm.elements;
  const topic = new URLSearchParams(location.search).get('consulta')?.trim().slice(0, 140);
  const requiredText = ['nombre', 'apellidos', 'mensaje'].map((name) => fields.namedItem(name));
  for (const field of requiredText) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }
  contactForm.hidden = false;
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const field of requiredText) {
      field.setCustomValidity(field.value.trim() ? '' : 'Completa este campo.');
    }
    if (!contactForm.reportValidity()) return;

    const value = (name) => fields.namedItem(name).value.trim();
    const lines = [
      value('mensaje'),
      '',
      `Nombre: ${value('nombre')} ${value('apellidos')}`,
      `Correo: ${value('correo')}`,
    ];
    const phone = value('telefono');
    if (phone) lines.push(`Teléfono: ${phone}`);
    const center = fields.namedItem('destino').selectedOptions[0];
    const subject = topic ? `Consulta sobre ${topic}` : `Consulta · ${center.textContent}`;
    location.href = composeEmail(center.value, subject, lines);
  });
}

const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.hidden = false;
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = newsletterForm.elements.namedItem('correo').value.trim();
    location.href = composeEmail('info@conectados.es', 'Solicitud de suscripción a la newsletter', [
      'Me gustaría recibir las novedades de Conectados.',
      '',
      `Correo: ${email}`,
    ]);
  });
}

const techFilter = document.querySelector('.tech-filter');
if (techFilter) {
  const filters = Array.from(techFilter.querySelectorAll('[data-filter]'));
  const projects = Array.from(document.querySelectorAll('.technology-list [data-area]'));
  const techResults = document.getElementById('tech-results');
  techFilter.hidden = false;
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      const area = filter.dataset.filter;
      for (const choice of filters) {
        choice.setAttribute('aria-pressed', String(choice === filter));
      }
      let visible = 0;
      for (const project of projects) {
        project.hidden = area !== 'all' && project.dataset.area !== area;
        if (!project.hidden) visible += 1;
      }
      techResults.textContent = `${visible} ${visible === 1 ? 'proyecto disponible' : 'proyectos disponibles'}.`;
    });
  }
}

const quote = document.getElementById('quote-form');
if (quote) {
  const result = document.getElementById('quote-result');
  const emailLink = document.getElementById('quote-link');
  const draft = document.getElementById('quote-draft');
  const status = document.getElementById('quote-status');
  const subject = 'Presupuesto · Conectados Xperience';
  const eventType = quote.elements.namedItem('tipo');
  const locality = quote.elements.namedItem('localidad');
  const resetDraft = () => {
    result.hidden = true;
    draft.hidden = true;
    status.textContent = '';
  };

  quote.hidden = false;
  for (const link of document.querySelectorAll('[data-event-type]')) {
    link.addEventListener('click', () => {
      eventType.value = link.dataset.eventType;
      resetDraft();
    });
  }
  locality.addEventListener('input', () => locality.setCustomValidity(''));
  quote.addEventListener('input', resetDraft);
  quote.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!locality.value.trim()) {
      locality.setCustomValidity('Escribe la localidad del evento.');
      locality.reportValidity();
      return;
    }
    const values = new FormData(quote);
    const date = values.get('fecha');
    const people = values.get('asistentes');
    const mode = values.get('modalidad');
    const message = values.get('mensaje').trim();
    const lines = [
      'Hola, me gustaría consultar disponibilidad y presupuesto para un evento.',
      '',
      `Tipo de evento: ${values.get('tipo')}`,
      `Localidad: ${locality.value.trim()}`,
    ];
    if (date) lines.push(`Fecha: ${date.split('-').reverse().join('/')}`);
    if (people) lines.push(`Asistentes estimados: ${people}`);
    if (mode) lines.push(`Modalidad: ${mode}`);
    if (message) lines.push('', message);
    lines.push('', 'Gracias.');
    draft.value = lines.join('\r\n');
    emailLink.href = `mailto:info@conectados.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft.value)}`;
    result.hidden = false;
    emailLink.click();
  });
  document.getElementById('quote-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'Texto copiado.';
    } catch {
      draft.hidden = false;
      draft.focus();
      draft.select();
      status.textContent = 'Texto seleccionado para copiar.';
    }
  });
}

const academyBar=document.querySelector('.academy .site-header');
if(academyBar){
  function resizeBar(){
    if(scrollY>48) academyBar.classList.add('compact18');
    else if(scrollY<12) academyBar.classList.remove('compact18');
  }
  window.addEventListener('scroll',resizeBar,{passive:true});
  window.addEventListener('pageshow',resizeBar);
  resizeBar();
}
