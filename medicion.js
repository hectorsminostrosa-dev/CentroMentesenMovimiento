/* Flujo web Mentes en Movimiento.
   Anota en dataLayer cada sección vista y cada clic, y carga Google Tag Manager.
   El consentimiento parte denegado: Analytics y Ads no instalan cookies hasta que la persona acepte.
   Cuando exista el aviso de cookies, al aceptar debe llamar a:
     gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted' });
   Nunca agregar aquí nombre, teléfono, correo, RUT, diagnóstico ni el texto del mensaje. */
(() => {
  const GTM_ID = 'GTM-MLK6TMWQ';

  const PASOS = [ // selector, web_etapa, evento de vista
    ['#inicio',     'portada',    'web_portada_vista'],
    ['#servicios',  'servicios',  'web_servicios_vista'],
    ['#equipo',     'equipo',     'web_equipo_vista'],
    ['#reembolsos', 'reembolsos', 'web_reembolsos_vista'],
    ['#instagram',  'instagram',  'web_instagram_vista'],
    ['#ubicacion',  'ubicacion',  'web_ubicacion_vista'],
    ['#contacto',   'contacto',   'web_contacto_vista']
  ];
  const PAGINAS = { // <html data-etapa="...">
    atenciones: 'web_atenciones_vista',
    error: 'web_error_vista'
  };

  window.dataLayer = window.dataLayer || [];
  let etapa = document.documentElement.dataset.etapa || 'portada';
  let profesional;

  // web_boton y web_profesional van siempre, aunque vacíos: GTM recuerda el último valor si no se pisa.
  const push = (event, extra) => window.dataLayer.push(Object.assign({
    event, web_sistema: 'mentesenmovimiento', web_etapa: etapa,
    web_boton: undefined, web_profesional: undefined
  }, extra));

  // Solo en el dominio real, para no mezclar pruebas con visitas.
  if (GTM_ID && /(^|\.)mentesenmovimiento\.cl$/.test(location.hostname)) {
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  // Vistas: la sección cuenta si se ve al menos la mitad (o llena media pantalla) por medio segundo.
  // Así, saltar desde el menú no marca como vistas las secciones de paso.
  if (PAGINAS[etapa]) push(PAGINAS[etapa]);
  const pasos = PASOS.map(([sel, id, ev]) => ({ el: document.querySelector(sel), id, ev })).filter(p => p.el);
  if (pasos.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entradas => entradas.forEach(e => {
      const p = pasos.find(x => x.el === e.target);
      const visible = e.isIntersecting &&
        (e.intersectionRatio >= .5 || e.intersectionRect.height >= innerHeight * .5);
      if (!visible) { clearTimeout(p.t); p.t = 0; return; }
      if (p.t) return;
      p.t = setTimeout(() => {
        etapa = p.id;
        if (!p.vista) { p.vista = true; push(p.ev); }
      }, 500);
    }), { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
    pasos.forEach(p => io.observe(p.el));
  }

  // Clics
  const slug = t => t.trim().split(' ')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  document.addEventListener('click', e => {
    const ficha = e.target.closest('.pbtn');
    if (ficha) {
      profesional = slug(ficha.querySelector('b').textContent);
      push('web_profesional_vista', { web_etapa: 'ficha', web_profesional: profesional });
      return;
    }
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.hostname === 'wa.me') {
      const web_boton = a.dataset.boton || 'otro';
      push('generate_lead', web_boton === 'ficha'
        ? { web_etapa: 'ficha', web_boton, web_profesional: profesional }
        : { web_boton, web_etapa: PASOS.some(p => p[1] === web_boton) ? web_boton : etapa });
    } else if (a.hostname === 'share.google') {
      push('web_como_llegar_clic', { web_etapa: 'ubicacion' });
    } else if (/(^|\.)instagram\.com$/.test(a.hostname)) {
      push('web_instagram_clic');
    }
  }, true);
})();
