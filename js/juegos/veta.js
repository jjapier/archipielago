/* La veta: ocho cristales a la vez y se pican en el orden que se quiera. Encadenar el mismo color da más gemas. */
AN.juegos.veta = ctx => {
  const { lec, historial, marcador } = ctx, RONDAS = 2, POR_RONDA = 8, COLORES = ['rosa', 'oro', 'mar'];
  marcador.medir = false; // buscar el siguiente cristal lleva un momento: no mide velocidad
  ctx.escena.innerHTML = AN.arte[lec.isla.fondo]() + `<div class="veta"></div><div class="cesta">${AN.arte.gema()}<b>0</b></div>`;
  const muro = ctx.escena.querySelector('.veta'), cuenta = ctx.escena.querySelector('.cesta b');
  let ronda = 0, vivos = [], fija = null, gemas = 0, color = null, cadena = 0, fallo = false, fin = false;

  // Palabras con iniciales distintas, para que cada una señale un solo cristal.
  const palabras = () => {
    const por = new Map();
    for (let i = 0; i < 300 && por.size < POR_RONDA; i++) { const p = AN.generador.palabra(lec, historial); if (!por.has(p[0])) por.set(p[0], p); }
    return [...por.values()];
  };
  const pintar = c => { const h = document.createElement('i'); h.textContent = c.texto.slice(0, c.pos); c.letrero.replaceChildren(h, c.texto.slice(c.pos)); c.nodo.classList.toggle('fijada', c === fija); };
  const nueva = () => {
    const colores = Array.from({ length: POR_RONDA }, (_, i) => COLORES[i % 3]).sort(() => Math.random() - .5);
    vivos = palabras().map((texto, i) => {
      const nodo = document.createElement('div'), letrero = document.createElement('span'); nodo.className = 'cristal ' + colores[i]; nodo.innerHTML = AN.arte.cristal(); letrero.className = 'letrero'; nodo.append(letrero);
      const c = { texto, pos: 0, nodo, letrero, color: colores[i] }; pintar(c); return c;
    });
    muro.replaceChildren(...vivos.map(c => c.nodo));
  };
  nueva();
  // La pista apunta a un cristal del color de la cadena, si queda alguno.
  const pista = () => fija || vivos.find(c => c.color === color) || vivos[0];

  return { siguiente: () => { const c = pista(); return c ? c.texto[c.pos] : null; }, avance: () => fin ? 1 : (ronda + 1 - vivos.length / POR_RONDA) / RONDAS,
    tecla: (k, ahora) => {
      if (fin || k === ' ') return null;
      const c = fija || vivos.find(x => x.texto[0] === k);
      if (!c || c.texto[c.pos] !== k) { fallo = true; marcador.fallo(); return 'mal'; }
      marcador.registrar(k, !fallo, ahora); marcador.acierto(); fallo = false; c.pos++; fija = c; pintar(c);
      if (c.pos < c.texto.length) return 'bien';
      cadena = c.color === color ? cadena + 1 : 1; color = c.color; gemas += cadena; cuenta.textContent = gemas;
      if (cadena > 1) ctx.aviso(`Cadena de ${cadena}: ${cadena} gemas`);
      c.nodo.classList.remove('fijada'); c.nodo.classList.add('picado'); vivos = vivos.filter(x => x !== c); fija = null; AN.sonar('palabra');
      if (!vivos.length) { if (ronda + 1 >= RONDAS) { fin = true; ctx.terminar(`Has sacado ${gemas} gemas.`); } else { ronda++; nueva(); } }
      return 'bien';
    } };
};
