/* Teclado y manos en pantalla. */
window.AN = window.AN || {};
{
  const { filas, dedoDe } = AN.teclado;
  // Cada mano: palma y cinco dedos, con el índice hacia el centro.
  const mano = (lado) => {
    const D = [[14, 52, 40], [36, 28, 60], [58, 16, 70], [80, 28, 60]];
    const f = lado === 'i' ? [0, 1, 2, 3] : [8, 7, 6, 5];
    const forma = D.map(([x, y, h], i) => `<rect data-dedo="${f[i]}" x="${x}" y="${y}" width="18" height="${h + 26}" rx="9"/>`).join('');
    return `<svg viewBox="0 0 150 170" class="mano mano-${lado}" aria-hidden="true"><g${lado === 'd' ? ' transform="translate(150 0) scale(-1 1)"' : ''}>${forma}<path data-palma d="M12 96Q12 84 24 86H92Q102 88 102 104L98 140Q94 168 56 168T14 140Z"/><rect data-dedo="4" x="98" y="92" width="19" height="58" rx="9.5" transform="rotate(38 107 121)"/></g></svg>`;
  };

  AN.crearTeclado = (nodo, { mapaCalor } = {}) => {
    nodo.innerHTML = (mapaCalor ? '' : mano('i')) + '<div class="teclas"></div>' + (mapaCalor ? '' : mano('d'));
    const caja = nodo.querySelector('.teclas'), por = {};
    for (const fila of filas) {
      const f = document.createElement('div'); f.className = 'fila';
      for (const k of fila) {
        const e = document.createElement('span'); e.className = 'tecla'; e.style.flexGrow = k.ancho; e.textContent = k.etiqueta;
        if (k.tecla) { e.dataset.d = k.dedo; por[k.tecla] = e; if ('fj'.includes(k.tecla)) e.classList.add('ancla'); } else e.classList.add('muda');
        if (k.id) { e.dataset.d = k.dedo; por[k.id] = e; }
        f.append(e);
      }
      caja.append(f);
    }
    return {
      por,
      activas: cs => {
        const ts = cs.flatMap(c => AN.pasos(c).flatMap(p => p.mayus ? [p.tecla, AN.mayusPara(p.tecla)] : [p.tecla]));
        for (const [k, e] of Object.entries(por)) e.classList.toggle('activa', ts.includes(k));
      },
      // paso: { tecla, mayus } o null
      marcar: paso => {
        nodo.querySelectorAll('.ahora').forEach(e => e.classList.remove('ahora'));
        if (!paso || !por[paso.tecla]) return;
        const usa = [[por[paso.tecla], dedoDe[paso.tecla]]];
        if (paso.mayus) { const id = AN.mayusPara(paso.tecla); usa.push([por[id], id === 'mayus-d' ? 8 : 0]); }
        for (const [e, d] of usa) { e.classList.add('ahora'); nodo.querySelectorAll(`[data-dedo="${d}"]`).forEach(x => x.classList.add('ahora')); }
      },
      error: c => { const e = por[AN.pasos(c).at(-1).tecla]; if (!e) return; e.classList.remove('error'); void e.offsetWidth; e.classList.add('error'); },
    };
  };
  AN.nombreDedo = k => AN.teclado.dedos[dedoDe[k]];
}
