/* Pantallas fuera de la lección. El texto del usuario entra siempre con textContent. */
window.AN = window.AN || {};
{
  const $ = s => document.querySelector(s), P = AN.progreso;
  const pct = x => Math.floor(x * 100) + ' %';
  const nodo = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };
  const estrellas = n => { const c = nodo('span', 'estrellas'); c.innerHTML = [1, 2, 3].map(i => AN.arte.estrella().replace('class=""', `class="${i <= n ? 'si' : ''}"`)).join(''); c.setAttribute('role', 'img'); c.setAttribute('aria-label', `${n} de 3 estrellas`); return c; };
  AN.util = { $, pct, nodo, estrellas };
  AN.vistas = {};

  let elegida = null;

  AN.vistas.inicio = () => {
    const hay = P.perfiles.length > 0, ul = $('#perfiles');
    $('#existentes').hidden = !hay; $('#nuevo').hidden = P.lleno(); $('#sin-guardar').hidden = P.guardable;
    ul.replaceChildren(...P.perfiles.map(p => {
      const li = nodo('li'), b = nodo('button', 'perfil'), cara = nodo('span', 'cara'); b.type = 'button'; cara.innerHTML = AN.arte.explorador(p.color);
      b.append(cara, nodo('span', '', p.alias)); b.onclick = () => { P.elegir(p.id); elegida = null; AN.ir('mapa'); }; li.append(b); return li;
    }));
    if (!hay) $('#alias').focus({ preventScroll: true });
  };

  AN.vistas.mapa = () => {
    const p = P.activo, m = $('#mapa');
    if (!elegida || !P.abierta(p, elegida.id)) elegida = P.actual(p) || AN.lecciones.at(-1);
    const { isla } = elegida, lecs = AN.lecciones.filter(l => l.isla === isla);
    if (m.dataset.isla !== isla.id) { m.innerHTML = AN.arte.mapas[isla.id](); m.dataset.isla = isla.id; }
    m.querySelectorAll('.pieza').forEach(e => e.remove());
    const poner = (e, x, y) => { e.classList.add('pieza'); e.style.left = x + '%'; e.style.top = y + '%'; m.append(e); return e; };
    // Las demás islas asoman en el horizonte: si están abiertas, llevan a su primera parada pendiente.
    AN.islas.filter(i => i !== isla).forEach(i => {
      const suyas = AN.lecciones.filter(l => l.isla === i), abierta = suyas.length && P.abierta(p, suyas[0].id), b = poner(nodo(abierta ? 'button' : 'span', 'lejos' + (abierta ? ' viaje' : ''), i.nombre), isla.mapa.lejos[i.id], 31);
      if (abierta) { b.type = 'button'; b.setAttribute('aria-label', 'Viajar a ' + i.nombre); b.onclick = () => { elegida = suyas.find(l => !P.superada(p, l.id)) || suyas.at(-1); AN.vistas.mapa(); }; }
    });
    lecs.forEach((l, i) => {
      const [x, y, cx, cy] = isla.mapa.sitios[i], hecha = P.superada(p, l.id), abierta = P.abierta(p, l.id);
      if (hecha) { const c = nodo('span', 'bicho' + (l.jefe ? ' jefe' : '')); c.innerHTML = AN.arte.criatura(l.criatura); poner(c, cx, cy); }
      else if (l.jefe) { const c = nodo('span', 'bicho jefe dormida'); c.innerHTML = AN.arte.criatura(l.criatura); poner(c, cx, cy); }
      if (!abierta || l.jefe && !hecha) { const n = nodo('span', 'niebla-mapa' + (l.jefe ? ' jefe' : '')); n.innerHTML = AN.arte.niebla(); poner(n, ...(l.jefe ? isla.mapa.nieblaJefe : [x, y - 2])); }
      const b = poner(nodo('button', 'parada' + (hecha ? ' hecha' : '') + (l === elegida ? ' elegida' : '')), x, y);
      b.type = 'button'; b.disabled = !abierta; b.setAttribute('aria-label', l.nombre + (abierta ? '' : ', cubierta por la niebla')); b.setAttribute('aria-pressed', l === elegida);
      b.append(nodo('span', '', l.jefe ? 'Ñ' : i + 1)); if (hecha) b.append(estrellas(p.lecciones[l.id].estrellas));
      b.onclick = () => { elegida = l; AN.vistas.mapa(); $('#f-jugar').focus({ preventScroll: true }); };
      if (l === elegida) { const h = nodo('span', 'yo'); h.innerHTML = AN.arte.explorador(p.color); poner(h, x, y - 4); }
    });
    $('#f-nombre').textContent = elegida.nombre; $('#f-consejo').textContent = elegida.consejo;
    const r = p.lecciones[elegida.id], est = $('#f-estado'); est.replaceChildren();
    if (elegida.nuevas.length) (elegida.muestra || elegida.nuevas).forEach(k => est.append(nodo('kbd', '', /^[a-zñ]$/.test(k) ? k.toUpperCase() : k)));
    if (r?.estrellas) est.append(nodo('span', 'nota', `Tu récord: ${pct(r.precision)}, ${r.ppm} ppm`));
    $('#f-jugar').onclick = () => AN.jugar(elegida);
    const min = Math.floor((p.dias[AN.hoy()] || 0) / 60000);
    $('#hoy-texto').textContent = min >= 10 ? 'Objetivo de hoy cumplido' : `Hoy: ${min} de 10 min`;
    $('#hoy-barra').style.width = Math.min(100, min * 10) + '%';
  };
  AN.elegirLeccion = l => { elegida = l; };

  AN.vistas.album = () => {
    const p = P.activo, n = AN.lecciones.filter(l => P.superada(p, l.id)).length;
    $('#a-cuenta').textContent = `Has despertado ${n} de ${AN.lecciones.length} criaturas.`;
    const ficha = l => {
      const si = P.superada(p, l.id), c = AN.criaturas[l.criatura], li = nodo('li', si ? '' : 'pendiente'), d = nodo('div', 'retrato'); d.innerHTML = AN.arte.criatura(l.criatura);
      li.append(d, nodo('h3', '', si ? c.nombre : 'Aún en la niebla'), nodo('p', '', si ? c.texto : `La encontrarás en «${l.nombre}».`)); if (si) d.append(estrellas(p.lecciones[l.id].estrellas));
      return li;
    };
    $('#a-lista').replaceChildren(...AN.islas.filter(i => i.lecciones.length).flatMap(i => { const ul = nodo('ul'); ul.append(...AN.lecciones.filter(l => l.isla === i).map(ficha)); return [nodo('h2', 'isla', i.nombre), ul]; }));
  };

  AN.vistas.bitacora = () => {
    const p = P.activo, rs = Object.values(p.lecciones), usadas = Object.entries(p.teclas).filter(([k, x]) => k !== ' ' && x.a + x.e >= 5);
    const cifras = [['Estrellas', `${rs.reduce((s, r) => s + r.estrellas, 0)} de ${AN.lecciones.length * 3}`], ['Mejor velocidad', Math.max(0, ...rs.map(r => r.ppm)) + ' ppm'],
      ['Días de práctica', Object.keys(p.dias).length], ['Tiempo total', Math.round(Object.values(p.dias).reduce((a, b) => a + b, 0) / 60000) + ' min']];
    $('#b-cifras').replaceChildren(...cifras.map(([a, b]) => { const d = nodo('div'); d.append(nodo('dt', '', a), nodo('dd', '', b)); return d; }));
    const t = AN.crearTeclado($('#b-teclado'), { mapaCalor: true });
    for (const [k, x] of usadas) { if (!t.por[k]) continue; const q = x.a / (x.a + x.e); t.por[k].classList.add(q >= .95 ? 'bien' : q >= .85 ? 'regular' : 'floja'); t.por[k].title = pct(q); }
    const peor = usadas.map(([k, x]) => [k, x.a / (x.a + x.e)]).filter(x => x[1] < .95).sort((a, b) => a[1] - b[1]).slice(0, 3);
    $('#b-teclas').textContent = !usadas.length ? 'Aquí verás qué teclas dominas cuando juegues tu primera lección.' : peor.length ? `Las que más se te resisten: ${peor.map(([k, q]) => `${AN.nombreTecla(k)} (${pct(q)})`).join(', ')}. El juego te las pondrá más a menudo.` : 'Dominas todas las teclas que has practicado.';
    const dias = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return [d, (p.dias[AN.hoy(d)] || 0) / 60000]; }), max = Math.max(10, ...dias.map(d => d[1]));
    $('#b-dias').replaceChildren(...dias.map(([d, m]) => { const c = nodo('div', 'dia'), b = nodo('i'); b.style.height = m / max * 100 + '%'; const h = nodo('span', 'hueco-barra'); h.append(b); c.append(nodo('b', '', m ? Math.max(1, Math.round(m)) : ''), h, nodo('span', '', d.getDate())); c.title = Math.round(m) + ' min'; return c; }));
    $('#b-sonido').checked = p.sonido; $('#b-codigo').hidden = true; $('#b-mensaje').textContent = '';
  };
}
