---
name: nuevo-proyecto
description: Arranca un proyecto nuevo, o pone en orden uno existente, con preguntas, plan, CLAUDE.md y ESTADO.md.
disable-model-invocation: true
---
Petición del usuario: $ARGUMENTS

Mira primero la carpeta actual. Si ya contiene un proyecto, sigue "Proyecto existente"; si no, "Proyecto nuevo".

## Proyecto nuevo
1. Pregunta solo lo que falte y cambie el resultado: para quién es, plataformas, funciones imprescindibles de la primera versión, datos y privacidad, presupuesto de servicios y dónde se publicará.
2. Presenta un plan: arquitectura y por qué, estructura de carpetas, datos, seguridad, diseño, pruebas y fases pequeñas que se puedan probar por separado. Espera la aprobación antes de programar.
3. Tras la aprobación, crea la estructura mínima, `.gitignore` (con secretos excluidos), `CLAUDE.md` y `ESTADO.md`, e inicia git si no existe. Pregunta antes de crear un repositorio remoto.
4. Implementa la fase 1 y pruébala.

## Proyecto existente
1. Explora el código sin cambiarlo.
2. Crea o completa `CLAUDE.md` y `ESTADO.md`. Conserva lo que ya digan y comprueba los comandos antes de anotarlos.
3. Señala los riesgos que encuentres (secretos en el repositorio, falta de copia remota, falta de pruebas) sin arreglarlos hasta que el usuario lo apruebe.

## Contenido de los archivos
- `CLAUDE.md`, menos de 100 líneas: qué es, tecnologías, estructura, comandos para arrancar, probar y publicar, normas propias y zonas delicadas.
- `ESTADO.md`, menos de 80 líneas: fecha, versión, hecho, en curso, pendiente por prioridad, y decisiones con su motivo. Se reescribe; no es un diario.
- Ninguno contiene claves ni datos personales.
