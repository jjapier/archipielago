# Archipiélago Ñ

Juego web para aprender mecanografía con los diez dedos (11 a 13 años, teclado español). Sin dependencias, sin registro, sin rastreo.

## Probar y publicar
- Probar: abre `index.html` con doble clic.
- Publicar: sube la carpeta (sin `pruebas/`) a cualquier alojamiento estático con HTTPS. `_headers` aplica la política de seguridad en Netlify y Cloudflare Pages; `index.html` lleva además la misma política para alojamientos sin cabeceras propias, como GitHub Pages (si cambias una, cambia la otra).
- Tras cada cambio, sube `VERSION` en `sw.js`; si no, quien ya lo visitó seguirá viendo la versión guardada.

## Estructura
| Carpeta | Contenido |
|---|---|
| `js/datos` | Teclado, islas, lecciones, palabras y criaturas |
| `js/nucleo` | Tecleo, generador de ejercicios y progreso, sin pantalla |
| `js/juegos` | Un archivo por minijuego (contrato en `comun.js`) |
| `js/ui` | Ilustraciones, sonido, teclado en pantalla y vistas |

## Ampliar
- **Lección o palabras:** se añaden en `js/datos/islas.js`; las teclas conocidas se acumulan solas.
- **Textos:** los de Ciudad Nube están en `textos` de cada lección; la prueba avisa si llevan un signo que no se ha enseñado.
- **Minijuego:** un archivo nuevo en `js/juegos`, su texto en `FASES` (`js/ui/leccion.js`) y su nombre en `fases` de la lección.
- **Isla:** además de sus datos, necesita su dibujo en `AN.arte.mapas` (`js/ui/arte.js`). Cómo se escribe cada carácter (Mayús, tilde, signos) está en `js/datos/teclado.js`; un signo nuevo se añade en `CON_MAYUS`.
- Todo archivo nuevo va también en `index.html` y en la lista de `sw.js`.

## Pruebas
`node --test pruebas/nucleo.test.js` y, con Playwright, `node pruebas/juego.e2e.js inicio` (tramos: inicio, 2-3, 4-5, 6-7, 8-9, 10-11, 12-13, 14-15, 16-17, 18-19, 20-21, 22-23, 24-25, 26-26, 27-28, 29-30, 31-32, 33-34, 35-35, gestion).
