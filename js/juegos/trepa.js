/* Trepar al gran árbol: en cada altura se elige entre dos ramas. La palabra larga da fruta. */
AN.juegos.trepa = ctx => {
  const { lec, historial, marcador } = ctx, TOTAL = 14, ALTO = 128;
  marcador.medir = false; // elegir rama lleva un momento: no mide velocidad
  ctx.escena.innerHTML = AN.arte[lec.isla.fondo]() + `<div class="arbol"><div class="tronco"></div><div class="heroe">${AN.arte.explorador(ctx.perfil.color)}</div></div><div class="cesta">${AN.arte.fruta()}<b>0</b></div>`;
  const $ = s => ctx.escena.querySelector(s), arbol = $('.arbol'), heroe = $('.heroe');
  let nivel = 0, frutas = 0, ramas = [], fija = null, fin = false;

  const pintar = r => { const h = document.createElement('i'); h.textContent = r.texto.slice(0, r.pos); r.cartel.replaceChildren(h, r.texto.slice(r.pos)); r.nodo.classList.toggle('fijada', r === fija); };
  const mirar = () => { arbol.style.transform = `translateY(${nivel * ALTO}px)`; };
  const nuevas = () => {
    let a, b, i = 0;
    do { a = AN.generador.palabra(lec, historial); b = AN.generador.palabra(lec, historial); }
    while (++i < 200 && (a[0] === b[0] || Math.abs(a.length - b.length) < 2));
    if (a[0] === b[0]) b = lec.teclas.find(k => k !== a[0]).repeat(2); // caso extremo: siempre dos iniciales distintas
    if (Math.random() < .5) [a, b] = [b, a];
    const larga = Math.max(a.length, b.length);
    ramas = [a, b].map((texto, l) => {
      const nodo = document.createElement('div'), cartel = document.createElement('span'), premio = texto.length === larga && a.length !== b.length;
      nodo.className = 'rama ' + (l ? 'dcha' : 'izda'); nodo.style.bottom = (nivel + 1) * ALTO + 'px'; cartel.className = 'letrero'; nodo.append(cartel);
      if (premio) { const f = document.createElement('span'); f.className = 'fruta'; f.innerHTML = AN.arte.fruta(); nodo.append(f); }
      arbol.insertBefore(nodo, heroe); const r = { texto, pos: 0, nodo, cartel, premio, lado: l, fallada: false }; pintar(r); return r;
    });
  };
  nuevas(); mirar();
  const corta = () => ramas[0].texto.length <= ramas[1].texto.length ? ramas[0] : ramas[1];

  return { siguiente: () => { const r = fija || corta(); return r.texto[r.pos] ?? null; }, avance: () => nivel / TOTAL,
    tecla: (c, ahora) => {
      if (fin || c === ' ') return null;
      const r = fija || ramas.find(x => x.texto[0] === c);
      if (!r || r.texto[r.pos] !== c) { (fija || corta()).fallada = true; marcador.fallo(); return 'mal'; }
      marcador.registrar(c, !r.fallada && !(r.pos === 0 && ramas.some(x => x.fallada)), ahora); marcador.acierto(); r.fallada = false; r.pos++; fija = r; pintar(r);
      if (r.pos < r.texto.length) return 'bien';
      if (r.premio) { frutas++; $('.cesta b').textContent = frutas; }
      ramas.forEach(x => { x.nodo.classList.remove('fijada'); x.nodo.classList.add(x === r ? 'subida' : 'descartada'); });
      nivel++; fija = null; AN.sonar('palabra');
      heroe.style.bottom = nivel * ALTO + 14 + 'px'; heroe.classList.toggle('en-izda', !r.lado); heroe.classList.toggle('en-dcha', !!r.lado); mirar();
      if (nivel >= TOTAL) { fin = true; ctx.terminar(`Has llegado a la copa con ${frutas} ${frutas === 1 ? 'fruta' : 'frutas'}.`); } else nuevas();
      return 'bien';
    } };
};
