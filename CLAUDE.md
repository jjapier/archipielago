# Archipiélago Ñ
Juego web para aprender mecanografía con los diez dedos (11 a 13 años, teclado español). Sin dependencias, sin registro y sin rastreo. La estructura y cómo ampliarlo están en `LEEME.md`.

## Comandos
- Abrir: `index.html` con doble clic.
- Pruebas rápidas: `node --test pruebas/nucleo.test.js`
- Navegador (Playwright): `node pruebas/juego.e2e.js inicio`. Los demás tramos están en `LEEME.md` y pueden ir en paralelo.

## Cuidado con
- **El repositorio es público.** No escribas nada que no pueda leer cualquiera.
- Tras cada cambio en la web, sube `VERSION` en `sw.js`.
- Todo archivo nuevo de la web va también en `index.html` y en la lista de `sw.js`.
- La política de seguridad está en `_headers` y en `index.html`: si cambias una, cambia la otra.
- Lo usan menores: nada de registro, rastreo, anuncios ni servicios externos sin aprobación expresa.

## Forma de trabajar
- Responde en español. Pregunta antes de empezar si falta algo que cambie el resultado.
- Lee `ESTADO.md` al empezar y actualízalo al terminar una funcionalidad. Después, sugiere seguir en una sesión nueva.
- Cambios pequeños: directamente. Trabajo grande: planifica, encarga partes cerradas al agente `ejecutor` y las pruebas al agente `verificador`. Puedes usarlos sin preguntar.
- Revisa tú los cambios antes de darlos por buenos, y siempre en persona si tocan seguridad, pagos o datos personales.
- Nunca guardes claves ni datos personales en el repositorio.
