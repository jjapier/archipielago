/* Revienta las burbujas antes de que lleguen arriba. Las que se escapan vuelven a salir. El ritmo se adapta. */
AN.juegos.burbujas = ctx => {
  const { lec, historial, marcador } = ctx, conPalabras = AN.generador.palabrasDe(lec).length >= 8;
  const TOTAL = conPalabras ? 14 : 30, MAX = conPalabras ? 4 : 6;
  ctx.escena.innerHTML = AN.arte.fondo() + '<div class="mar"></div>';
  const mar = ctx.escena.querySelector('.mar');
  let vivas = [], reventadas = 0, espera = 0, sale = 0, fija = null, dura = conPalabras ? 15 : 11, carril = 0, fin = false;

  const crear = () => {
    let texto = null;
    for (let i = 0; i < 20 && !texto; i++) {
      const x = conPalabras ? AN.generador.palabra(lec, historial) : AN.generador.tecla(lec, historial);
      if (!conPalabras || !vivas.some(b => b.texto[0] === x[0])) texto = x; // así cada inicial señala una sola burbuja
    }
    if (!texto) return;
    const nodo = document.createElement('div'); nodo.className = 'burbuja' + (conPalabras ? ' larga' : '');
    carril = (carril + 2 + Math.floor(Math.random() * 2)) % 6;
    nodo.style.left = 9 + carril * 14.5 + '%'; mar.append(nodo);
    const b = { texto, pos: 0, nodo, y: .14, fallada: false }; vivas.push(b); pintar(b); mover(b);
  };
  const pintar = b => {
    const h = document.createElement('i'); h.textContent = b.texto.slice(0, b.pos);
    b.nodo.replaceChildren(h, b.texto.slice(b.pos)); b.nodo.classList.toggle('fijada', b === fija);
  };
  const mover = b => { b.nodo.style.transform = `translate(-50%, ${-b.y * (mar.clientHeight + 90)}px)`; };
  const urgente = () => fija || vivas.reduce((a, b) => !a || b.y > a.y ? b : a, null);
  const quitar = (b, clase) => { vivas = vivas.filter(x => x !== b); if (fija === b) fija = null; b.nodo.classList.add(clase); setTimeout(() => b.nodo.remove(), 260); };
  crear();
  marcador.medir = false; // hay que esperar a las burbujas: no mide velocidad

  return { siguiente: () => { const b = urgente(); return b ? b.texto[b.pos] : null; }, avance: () => reventadas / TOTAL,
    tecla: (c, ahora) => {
      if (fin || !vivas.length || c === ' ') return null;
      const b = fija || vivas.filter(x => x.texto[0] === c).sort((x, y) => y.y - x.y)[0];
      if (!b || b.texto[b.pos] !== c) { const u = urgente(); u.fallada = true; marcador.fallo(); return 'mal'; }
      marcador.registrar(c, !b.fallada, ahora); marcador.acierto(); b.fallada = false; b.pos++;
      if (b.pos < b.texto.length) { fija = b; pintar(b); return 'bien'; }
      quitar(b, 'pum'); reventadas++; dura = Math.max(conPalabras ? 8 : 5, dura * .98); if (conPalabras) AN.sonar('palabra');
      if (reventadas >= TOTAL) { fin = true; ctx.terminar(); }
      return 'bien';
    },
    tick: dt => {
      if (fin) return;
      espera += dt; sale -= dt;
      if ((sale <= 0 || !vivas.length) && vivas.length < MAX) { crear(); sale = dura / (MAX + 1); }
      let cambia = false;
      for (const b of [...vivas]) {
        b.y += dt / dura; mover(b);
        if (b.y >= 1) { quitar(b, 'escapa'); dura = Math.min(22, dura * 1.12); cambia = true; }
      }
      return cambia;
    } };
};
