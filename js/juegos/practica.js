/* Presentación de teclas nuevas y práctica guiada. */
AN.juegos.explora = ctx => {
  const motor = AN.crearMotor(AN.generador.explora(ctx.lec), ctx.marcador);
  ctx.escena.innerHTML = AN.arte[ctx.lec.isla.fondo]() + '<div class="explora"><h2></h2><div class="grandes"></div></div>';
  ctx.escena.querySelector('h2').textContent = 'Teclas nuevas: siente dónde están';
  const caja = ctx.escena.querySelector('.grandes'), teclas = {};
  for (const k of ctx.lec.muestra || ctx.lec.nuevas) {
    const d = document.createElement('div'), b = document.createElement('b'), t = document.createElement('span');
    d.className = 'grande'; const simple = /^[a-zñ]$/.test(k); b.textContent = simple ? k.toUpperCase() : k;
    t.textContent = simple ? AN.nombreDedo(k) : AN.teclado.dedoDe[k] != null ? AN.nombreTecla(k) + ', ' + AN.nombreDedo(k) : AN.explicar(k); d.append(b, t); caja.append(d); teclas[k] = d;
  }
  const pintar = () => { for (const k in teclas) teclas[k].classList.toggle('toca', k === motor.siguiente()); };
  caja.classList.toggle('muchas', caja.children.length > 2);
  pintar();
  return { siguiente: motor.siguiente, avance: () => motor.pos / motor.letras.length,
    tecla: (c, t) => { const r = motor.pulsar(c, t); pintar(); if (motor.fin()) ctx.terminar(); return r; } };
};

AN.juegos.practica = ctx => {
  const LINEAS = 4, MAX = 36; // letras que caben en un renglón
  const texto = () => { const p = AN.generador.linea(ctx.lec, ctx.historial, 6).split(' '); while (p.join(' ').length > MAX) p.pop(); return p.join(' '); };
  ctx.escena.innerHTML = AN.arte[ctx.lec.isla.fondo]() + `<div class="oculta"><div class="silueta">${AN.arte.criatura(ctx.lec.criatura)}</div><div class="bruma">${AN.arte.niebla()}</div></div><div class="zona-tira"></div>`;
  const bruma = ctx.escena.querySelector('.bruma'), zona = ctx.escena.querySelector('.zona-tira');
  let linea = 0, motor, tira;
  const nueva = () => { motor = AN.crearMotor(texto(), ctx.marcador); tira = AN.crearTira(motor); zona.replaceChildren(tira.nodo); };
  const avance = () => Math.min(1, (linea + motor.pos / motor.letras.length) / LINEAS);
  nueva();
  return { siguiente: () => motor.siguiente(), avance,
    tecla: (c, t) => {
      const r = motor.pulsar(c, t); tira.pintar(); bruma.style.opacity = 1 - avance() * .55;
      if (motor.fin()) { linea++; if (linea >= LINEAS) ctx.terminar(); else { AN.sonar('palabra'); nueva(); } }
      return r;
    } };
};
