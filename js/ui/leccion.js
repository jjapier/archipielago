/* Dirige una lección: encadena sus fases, reparte las teclas y calcula el resultado. */
window.AN = window.AN || {};
{
  const { $, pct, estrellas } = AN.util, P = AN.progreso;
  const FASES = {
    explora: ['Teclas nuevas', 'Pulsa cada tecla con el dedo que se ilumina y vuelve siempre a F y J.'],
    practica: ['Práctica', 'Despeja la niebla escribiendo las líneas. Si fallas, busca la tecla buena y sigue.'],
    puente: ['El puente', 'Cada letra coloca una tabla. La niebla te sigue: que no te alcance.'],
    burbujas: ['Burbujas', 'Revienta las burbujas escribiendo lo que llevan dentro. Las que escapan vuelven.'],
    trepa: ['El gran árbol', 'Escribe una de las dos palabras para subir por su rama. La larga cuesta más, pero lleva fruta.'],
    eco: ['El guardián del eco', 'Seis frases sin ver el teclado, y cada palabra se esconde al empezarla. Si fallas, vuelve a aparecer.'],
    veta: ['La veta', 'Pica los cristales en el orden que quieras escribiendo su palabra. Si encadenas el mismo color, sacas más gemas.'],
    linterna: ['El guardián de cristal', 'Seis frases a la luz de tu linterna. Si paras, se apaga; si sigues el ritmo, verás más lejos.'],
    carrera: ['La carrera', 'Corre contra tu sombra: va a tu mejor velocidad en esta parada. Avanzas con cada letra bien escrita.'],
    lava: ['La guardiana del cráter', 'Seis frases sin ver el teclado, con mayúsculas, tildes y signos. Si paras, la lava sube; con cada letra se enfría.'],
    globo: ['El globo', 'Un texto entero, renglón a renglón. Cada letra bien escrita sube el globo un poco más.'],
    final: ['El corazón de la niebla', 'Escribe el final de la historia sin ver el teclado. Con cada frase llega un guardián a ayudarte.'],
    guardiana: ['La guardiana de la niebla', 'Seis frases, sin ver el teclado. Si te atascas, una pista te echará una mano.'],
  };
  const traductor = AN.crearTraductor(t => aviso(t));
  let S = null, teclado = null, tAviso = 0;

  const aviso = t => { const a = $('#aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove('ver'), 2600); };
  const refrescar = () => {
    const f = S.fase, k = f.siguiente(), ver = !f.aCiegas || f.pista();
    const pasos = k ? AN.pasos(k) : [], n = pasos.length > 1 && traductor.pendiente() ? 1 : 0; // con la tilde ya pulsada, toca la vocal
    teclado.marcar(ver && k ? pasos[n] : null); $('#dedo').dataset.toca = k ?? ''; $('#consola').classList.toggle('tapada', !ver);
    $('#dedo').textContent = !ver ? 'El teclado está bajo la niebla' : !k ? '' : AN.teclado.dedoDe[k] != null ? `${AN.nombreTecla(k)}: ${AN.nombreDedo(k)}` : `${k === ':' ? 'Dos puntos' : k}: ${AN.explicar(k, n)}`;
    const a = Math.round((S.i + f.avance()) / S.lec.fases.length * 100);
    $('#l-avance').style.width = a + '%'; $('#l-avance').parentNode.setAttribute('aria-valuenow', a);
    $('#l-precision').textContent = pct(S.m.precision()); $('#l-racha').textContent = S.m.racha;
  };

  const abrirFase = () => {
    const nombre = S.lec.fases[S.i], sesion = S; S.corre = false; traductor.limpiar();
    S.fase?.destruir?.(); S.m._ultima = null; S.m.medir = true;
    let acabada = false;
    S.fase = AN.juegos[nombre]({ escena: $('#escena'), marcador: S.m, lec: S.lec, historial: S.perfil.teclas, perfil: S.perfil, aviso,
      terminar: texto => { if (acabada) return; acabada = true; S.corre = false; if (texto) aviso(texto); setTimeout(() => { if (S !== sesion) return; S.i++; S.i < S.lec.fases.length ? abrirFase() : acabar(); }, 750); } });
    const [t, d] = FASES[nombre] || [nombre, '']; $('#entrada h2').textContent = t; $('#entrada p').textContent = d; $('#entrada').hidden = false; S.espera = true; S.desde = performance.now(); refrescar();
    $('#entrada button').focus({ preventScroll: true });
  };
  const empezar = () => { if (!S?.espera) return; S.espera = false; S.corre = true; $('#entrada').hidden = true; document.activeElement?.blur(); };

  AN.jugar = lec => {
    S = { lec, perfil: P.activo, i: 0, m: AN.crearMarcador(), fase: null, corre: false, espera: false };
    AN.mostrar('leccion'); $('#l-nombre').textContent = lec.nombre;
    teclado = AN.crearTeclado($('#teclado')); teclado.activas([...lec.teclas, ' ']);
    abrirFase();
  };

  const acabar = () => {
    const { lec, perfil, m } = S; S = null;
    const precision = m.precision(), ppm = m.ppm(), n = AN.estrellas(precision, ppm, lec.meta), c = AN.criaturas[lec.criatura];
    const nueva = P.anotar(perfil, lec, { estrellas: n, precision, ppm, ms: m.ms, porTecla: m.porTecla });
    AN.mostrar('resultado'); AN.sonar(n ? 'premio' : 'fin');
    $('#v-resultado').classList.toggle('niebla-aun', !n); $('#r-criatura').innerHTML = AN.arte.criatura(lec.criatura) + (n ? '' : AN.arte.niebla());
    $('#r-estrellas').replaceChildren(...estrellas(n).childNodes); $('#r-estrellas').setAttribute('role', 'img'); $('#r-estrellas').setAttribute('aria-label', `${n} de 3 estrellas`);
    $('#r-titulo').textContent = !n ? 'La niebla aún resiste' : nueva ? `Has despertado a ${c.nombre}` : 'Lección superada';
    $('#r-texto').textContent = !n ? 'Te falta precisión. Ve más despacio: con un 90 % se despeja.' : lec.jefe && nueva ? (lec === AN.lecciones.at(-1) ? 'Has liberado el archipiélago entero. ' : `${lec.isla.nombre} está libre de niebla. `) + c.texto : c.texto;
    $('#r-precision').textContent = pct(precision); $('#r-ppm').textContent = ppm; $('#r-racha').textContent = m.mejorRacha;
    const porHabilidad = {};
    for (const [c, x] of Object.entries(m.porTecla)) (porHabilidad[AN.habilidad(c)] ||= { e: 0 }).e += x.e;
    const flojas = Object.entries(porHabilidad).filter(([, x]) => x.e >= 2).sort((a, b) => b[1].e - a[1].e).slice(0, 3).map(([k]) => AN.nombreTecla(k));
    $('#r-flojas').textContent = flojas.length ? `Para repasar: ${flojas.join(', ')}. Te saldrán más a menudo.` : '';
    $('#r-meta').textContent = n === 1 ? 'Segunda estrella: 95 % de precisión.' : n === 2 ? `Tercera estrella: ${lec.meta} pulsaciones por minuto.` : '';
    const sig = AN.lecciones[AN.lecciones.indexOf(lec) + 1], b = $('#r-seguir');
    b.textContent = !n ? 'Intentarlo otra vez' : sig ? 'Seguir el camino' : 'Volver al mapa';
    b.onclick = () => { if (!n) return AN.jugar(lec); AN.elegirLeccion(sig || lec); AN.ir('mapa'); };
    $('#r-repetir').hidden = !n; $('#r-repetir').onclick = () => AN.jugar(lec);
    setTimeout(() => { if (!$('#v-resultado').hidden) b.focus({ preventScroll: true }); }, 500);
  };

  const pausa = $('#pausa');
  const pausar = () => { if (S && !pausa.open) { S.m._ultima = null; pausa.returnValue = 'seguir'; pausa.showModal(); } };
  pausa.addEventListener('close', () => { if (pausa.returnValue === 'salir') AN.ir('mapa'); else if (S) document.activeElement?.blur(); });
  AN.dejarLeccion = () => {
    if (!S) return;
    if (S.m.total()) P.sumarPractica(S.perfil, S.m.porTecla, S.m.ms); // lo practicado cuenta aunque se salga
    S.fase?.destruir?.(); S = null; if (pausa.open) pausa.close('seguir');
  };
  $('#pausar').onclick = pausar; $('#entrada button').onclick = empezar;
  addEventListener('blur', () => { if (S?.corre) pausar(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S?.corre) pausar(); });
  addEventListener('resize', () => S?.fase?.medir?.());

  addEventListener('keydown', e => {
    if (!S || pausa.open) return;
    if (e.key === 'Escape') { e.preventDefault(); return pausar(); }
    if (S.espera) { if ((e.key === ' ' || e.key === 'Enter') && e.target.id !== 'pausar') { e.preventDefault(); if (!e.repeat && performance.now() - S.desde > 350) empezar(); } return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab') return;
    if (e.repeat || !S.corre) { if (e.key.length === 1 || e.key === 'Dead') e.preventDefault(); return; }
    const leido = traductor.leer(e);
    if (!leido) return;
    e.preventDefault();
    if (leido.tilde) return refrescar();
    const { c } = leido, pedida = S.fase.siguiente();
    if (pedida && AN.pasos(pedida).length > 1 && c === pedida.normalize('NFD')[0]) aviso(pedida.toLowerCase() === 'ü' ? 'Primero la diéresis, después la vocal.' : 'Primero la tilde, después la vocal.');
    const r = S.fase.tecla(c, performance.now());
    if (!S || !r) return;
    if (r === 'mal') { teclado.error(c); AN.sonar('mal'); $('#escena').classList.remove('tiembla'); void $('#escena').offsetWidth; $('#escena').classList.add('tiembla'); }
    else { AN.sonar('bien', S.m.racha); if (S.m.racha && S.m.racha % 25 === 0) aviso(`Racha de ${S.m.racha}`); }
    refrescar();
  });

  let antes = 0;
  const bucle = t => {
    const dt = Math.min(.05, (t - antes) / 1000); antes = t;
    if (S?.corre && !pausa.open && S.fase.tick) { S.fase.tick(dt); const k = S.fase.siguiente(); if (k !== S.vista) { S.vista = k; refrescar(); } }
    requestAnimationFrame(bucle);
  };
  requestAnimationFrame(bucle);
}
