/* Flujo web Mentes en Movimiento.
   Anota en dataLayer cada sección vista y cada clic. Google Tag Manager (y con él Analytics)
   se carga solo si la persona acepta en el aviso de cookies; al aceptar recibe también lo anotado antes.
   ad_personalization queda siempre denegado: es un sitio de salud infantil y no se hace remarketing.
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

  const CLAVE = 'cookies-analitica'; // 'si' | 'no'
  const leer = () => { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } };
  const guardar = v => { try { localStorage.setItem(CLAVE, v); } catch (e) {} };

  let cargado = false;
  function cargarGTM() {
    // Solo en el dominio real, para no mezclar pruebas con visitas.
    if (cargado || !/(^|\.)mentesenmovimiento\.cl$/.test(location.hostname)) return;
    cargado = true;
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const inicio = [];
    (function () { inicio.push(arguments); })('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied'
    });
    inicio.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    window.dataLayer.unshift(...inicio); // el consentimiento va antes que los eventos ya anotados
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function borrarCookies() {
    const dom = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_(ga|gcl|gid)/.test(n)).forEach(n =>
      ['', ';domain=' + location.hostname, ';domain=.' + dom].forEach(d => {
        document.cookie = n + '=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT' + d;
      }));
  }

  // Aviso de cookies
  function aviso(foco) {
    if (document.getElementById('avisoCookies')) return;
    const css = document.createElement('style');
    css.textContent = `
#avisoCookies{color-scheme:light dark;position:fixed;z-index:60;left:max(20px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));width:min(420px,calc(100vw - 40px));padding:20px 22px;border-radius:24px;border:1px solid light-dark(#E8E0D6,#3E3539);background:light-dark(#fff,#262125);color:light-dark(#2A2A29,#F7EFE6);box-shadow:0 18px 40px -16px rgba(0,0,0,.35);font:16px/1.5 "Atkinson Hyperlegible",Verdana,system-ui,sans-serif}
#avisoCookies p{margin:0;max-width:none}
#avisoCookies a{color:light-dark(#C2156F,#FF6FB5);text-underline-offset:3px}
#avisoCookies div{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
#avisoCookies button{min-height:46px;padding:10px 16px;border-radius:999px;border:2px solid light-dark(#2A2A29,#F7EFE6);background:transparent;color:inherit;font:700 16px/1.2 "Atkinson Hyperlegible",Verdana,system-ui,sans-serif;cursor:pointer}
#avisoCookies button:hover{background:light-dark(#F6EEE4,#3E3539)}
@media(max-width:600px){#avisoCookies{left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));width:auto;padding:18px}}`;
    const el = document.createElement('section');
    el.id = 'avisoCookies';
    el.setAttribute('aria-label', 'Aviso de cookies');
    const raiz = location.pathname.replace(/[^/]*$/, '');
    el.innerHTML = `<p>¿Nos dejas usar cookies de Google para saber qué partes de la web sirven y si nuestros anuncios funcionan? <a href="${raiz}privacidad.html#cookies">Más información</a></p>
<div><button type="button" data-r="no">Rechazar</button><button type="button" data-r="si">Aceptar</button></div>`;
    document.head.appendChild(css);
    document.body.appendChild(el);
    // En pantallas angostas el botón verde de WhatsApp sube para no quedar tapado.
    const wa = document.querySelector('.wa-float');
    const ajustar = () => { if (wa) wa.style.bottom = innerWidth <= 600 ? el.offsetHeight + 24 + 'px' : ''; };
    ajustar(); addEventListener('resize', ajustar);
    el.addEventListener('click', e => {
      const r = e.target.closest('button')?.dataset.r;
      if (!r) return;
      guardar(r);
      removeEventListener('resize', ajustar);
      if (wa) wa.style.bottom = '';
      el.remove(); css.remove();
      if (r === 'si') cargarGTM();
      else { borrarCookies(); if (cargado) location.reload(); }
    });
    if (foco) el.querySelector('button').focus();
  }

  if (leer() === 'si') cargarGTM();
  else if (leer() !== 'no') aviso();

  // "Cambiar mi elección" en la Política de privacidad
  document.getElementById('cambiarCookies')?.addEventListener('click', () => aviso(true));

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
