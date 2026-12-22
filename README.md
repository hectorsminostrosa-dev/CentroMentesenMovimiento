# Centro Mentes en Movimiento — landing

Sitio web del Centro Mentes en Movimiento, centro de terapias para niños y niñas con TEA y TDAH en Peñuelas, Coquimbo (Región de Coquimbo), a minutos de La Serena.

Es una página estática: `index.html` con su CSS y JS incluidos, más las imágenes. No necesita instalación ni build.

## Archivos

- `index.html` — la página completa
- `logo.webp` — logo oficial
- `fachada.webp` — foto de la fachada (sección "Dónde estamos")
- `equipo/` — aquí van las fotos del equipo
- `privacidad.html`, `terminos.html` — textos legales en BORRADOR: completar los [RELLENAR] y revisarlos con un abogado
- `404.html` — página de error propia
- `fonts/` — tipografías alojadas en la propia web (sin Google Fonts)
- `favicon.*`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest` — íconos
- `og.jpg` — imagen al compartir el link
- `robots.txt`, `sitemap.xml` — para Google
- `_headers` — cabeceras de seguridad (Cloudflare Pages)

## Cosas que se editan a mano en `index.html`

- **Fotos del equipo:** sube cada foto a `equipo/` (vertical 4:5, .webp o .jpg) y escribe la ruta en el campo `foto` de esa persona en la lista `T`, por ejemplo `foto:"equipo/veronica.webp"`.
- **Posts de Instagram:** pega las URLs de las publicaciones en `const IG_POSTS = []`.
- El mapa de Google y las publicaciones de Instagram se cargan solo cuando la persona hace clic (dejan cookies de terceros).
- **Analítica:** al final de `index.html` está comentado el código de Cloudflare Web Analytics (sin cookies). Pega el token y descoméntalo.

## Publicación

Está en Cloudflare Pages (proyecto `centromentesenmovimiento`), conectado a este repo: cada push a `main` se publica solo. Dominio: mentesenmovimiento.cl (DNS en Cloudflare). Plan gratis: hasta 500 publicaciones al mes.

## Medición

`medicion.js` anota en `dataLayer` cada sección vista y cada clic a WhatsApp, Instagram y Cómo llegar. Carga Google Tag Manager (GTM-MLK6TMWQ) solo en mentesenmovimiento.cl, con el consentimiento denegado por defecto. Falta el aviso de cookies que lo active y actualizar `privacidad.html`. Un botón nuevo de WhatsApp necesita `data-boton="..."`.
