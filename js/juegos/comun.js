/* Contrato de una fase:
   AN.juegos.nombre = ctx => ({ tecla(c, ahora) → 'bien' | 'mal' | null, siguiente() → tecla o null,
                                 avance() → 0..1, tick(dt)?, destruir()? })
   ctx: { escena, marcador, lec, historial, perfil, terminar(), aviso(texto) } */
window.AN = window.AN || {};
AN.juegos = {};

/* Tira de texto que se va marcando al teclear. */
AN.crearTira = (motor, clase = '') => {
  const nodo = document.createElement('p'); nodo.className = 'tira ' + clase + (motor.letras.length > 36 ? ' apretada' : ''); nodo.lang = 'es';
  let palabra = null; const spans = [];
  for (const c of motor.letras) {
    const s = document.createElement('span'); s.className = 'letra'; s.textContent = c === ' ' ? '\u00a0' : c;
    if (c === ' ') { s.classList.add('hueco'); nodo.append(s, document.createElement('wbr')); palabra = null; }
    else { if (!palabra) { palabra = document.createElement('span'); palabra.className = 'palabra'; nodo.append(palabra); } palabra.append(s); }
    spans.push(s);
  }
  const pintar = () => spans.forEach((s, i) => {
    s.classList.toggle('hecha', i < motor.pos); s.classList.toggle('fallada', motor.falladas.has(i)); s.classList.toggle('toca', i === motor.pos);
  });
  pintar();
  return { nodo, pintar };
};
