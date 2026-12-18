# Centro Mentes en Movimiento — landing

Sitio web del Centro Mentes en Movimiento, centro de terapias para niños y niñas con TEA y TDAH en Peñuelas, Coquimbo (Región de Coquimbo), a minutos de La Serena.

Es una página estática: `index.html` con su CSS y JS incluidos, más las imágenes. No necesita instalación ni build.

## Archivos

- `index.html` — la página completa
- `logo.webp` — logo oficial
- `fachada.webp` — foto de la fachada (sección "Dónde estamos")
- `equipo/` — aquí van las fotos del equipo

## Cosas que se editan a mano en `index.html`

- **Fotos del equipo:** sube cada foto a `equipo/` (vertical 4:5, .webp o .jpg) y escribe la ruta en el campo `foto` de esa persona en la lista `T`, por ejemplo `foto:"equipo/veronica.webp"`.
- **Posts de Instagram:** pega las URLs de las publicaciones en `const IG_POSTS = []`.
- El mapa de Google se carga solo cuando la página está en un dominio propio.

## Publicar en Vercel

Importa este repositorio en vercel.com → New Project. No hace falta configurar nada: Framework "Other", sin comando de build.
