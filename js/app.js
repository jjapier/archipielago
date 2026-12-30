/* Arranque y navegación. */
{
  const { $ } = AN.util, P = AN.progreso, VISTAS = ['inicio', 'mapa', 'album', 'bitacora'];

  AN.mostrar = v => {
    document.querySelectorAll('main > section').forEach(s => { s.hidden = s.id !== 'v-' + v; });
    document.body.dataset.vista = v; $('#barra').hidden = v === 'inicio' || v === 'leccion';
    document.querySelectorAll('#barra nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (P.activo) { $('#quien .alias').textContent = P.activo.alias; $('#quien .cara').innerHTML = AN.arte.explorador(P.activo.color); }
    scrollTo(0, 0);
  };
  const pintar = v => { AN.dejarLeccion(); if (!P.activo || !VISTAS.includes(v)) v = P.activo ? 'mapa' : 'inicio'; AN.mostrar(v); AN.vistas[v](); };
  AN.ir = v => { if (location.hash === '#' + v) pintar(v); else location.hash = v; };
  addEventListener('hashchange', () => pintar(location.hash.slice(1)));

  // El enlace a la vista ya abierta no dispara hashchange (por ejemplo, Mapa desde un resultado).
  $('#barra').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.hash === location.hash) { e.preventDefault(); pintar(a.hash.slice(1)); } });
  $('#quien').onclick = () => AN.ir('inicio');

  $('[data-arte]').innerHTML = AN.arte.mapas.playa('fondo');
  $('#colores').innerHTML = AN.COLORES.map((c, i) => `<label><input type="radio" name="color" id="color-${c}" value="${c}"${i ? '' : ' checked'} aria-label="${c}">${AN.arte.explorador(c)}</label>`).join('');
  $('#nuevo').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target); if (!String(f.get('alias')).trim()) return;
    P.crear(f.get('alias'), f.get('color')); e.target.reset(); AN.elegirLeccion(null); AN.ir('mapa');
  };

  $('#b-sonido').onchange = e => { P.activo.sonido = e.target.checked; P.guardar(); };
  $('#b-copiar').onclick = async () => {
    const t = $('#b-codigo'); t.value = P.exportar(P.activo); t.hidden = false; t.select();
    try { await navigator.clipboard.writeText(t.value); $('#b-mensaje').textContent = 'Código copiado.'; } catch { $('#b-mensaje').textContent = 'Cópialo tú: está seleccionado, pulsa Ctrl + C.'; }
  };
  $('#b-importar').onclick = () => {
    const p = P.importar($('#b-pegar').value);
    if (!p) { $('#b-mensaje').textContent = P.lleno() ? 'No caben más exploradores en este navegador.' : 'Ese código no vale. Comprueba que lo has pegado entero.'; return; }
    $('#b-pegar').value = ''; AN.elegirLeccion(null); AN.mostrar('bitacora'); AN.vistas.bitacora(); $('#b-mensaje').textContent = `Progreso de ${p.alias} recuperado.`;
  };
  $('#b-borrar').onclick = () => { $('#borrar').returnValue = 'no'; $('#borrar').showModal(); };
  $('#borrar').addEventListener('close', e => { if (e.target.returnValue === 'si') { P.borrar(P.activo.id); AN.elegirLeccion(null); AN.ir('inicio'); } });
  document.querySelectorAll('dialog button').forEach(b => { b.onclick = () => b.closest('dialog').close(b.value); });

  const arrancar = () => { P.cargar(); pintar(location.hash.slice(1) || 'mapa'); };
  arrancar();
  // Si la página se recarga con campos a medio rellenar, los recupera.
  const campos = ['alias', 'b-pegar'], hot = window.claude?.hot;
  hot?.snapshot?.(() => Object.fromEntries(campos.map(i => [i, $('#' + i).value])));
  hot?.ready?.(d => campos.forEach(i => { if (d?.[i] && !$('#' + i).value) $('#' + i).value = d[i]; }));

  if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {});
}
