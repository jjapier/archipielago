/* El globo: un texto completo, renglón a renglón. Cada letra lo sube un poco más. */
AN.juegos.globo = ctx => {
  const { lec, perfil } = ctx, MAX = 36;
  // No repite el último texto jugado, si hay otros.
  const libres = lec.textos.filter(t => t !== AN.juegos.globo.ultimo), texto = libres[Math.floor(Math.random() * libres.length)]; AN.juegos.globo.ultimo = texto;
  const lineas = [];
  for (const p of texto.split(' ')) { const u = lineas.at(-1); if (u !== undefined && (u + p).length < MAX) lineas[lineas.length - 1] += p + ' '; else lineas.push(p + ' '); }
  lineas[lineas.length - 1] = lineas.at(-1).trimEnd();
  const total = texto.length;
  ctx.escena.innerHTML = AN.arte[lec.isla.fondo]() + `<div class="globo">${AN.arte.globo(perfil.color)}</div><div class="cesta altura"><b>0 m</b></div><div class="zona-tira"></div>`;
  const globo = ctx.escena.querySelector('.globo'), altura = ctx.escena.querySelector('.altura b'), zona = ctx.escena.querySelector('.zona-tira');
  let i = 0, antes = 0, motor, tira;
  const avance = () => Math.min(1, (antes + motor.pos) / total);
  const pintar = () => { tira.pintar(); const a = avance(); globo.style.left = 5 + a * 78 + '%'; globo.style.bottom = 40 + a * 24 + '%'; altura.textContent = Math.round(a * 1000) + ' m'; };
  const nueva = () => {
    motor = AN.crearMotor(lineas[i], ctx.marcador); tira = AN.crearTira(motor);
    const luego = document.createElement('p'); luego.className = 'luego'; luego.textContent = lineas[i + 1] || '\u00a0'; zona.replaceChildren(tira.nodo, luego); pintar();
  };
  nueva();
  return { siguiente: () => motor.siguiente(), avance,
    tecla: (c, t) => {
      const r = motor.pulsar(c, t); pintar();
      if (motor.fin()) { if (i + 1 < lineas.length) { antes += lineas[i].length; i++; AN.sonar('palabra'); nueva(); } else ctx.terminar('Texto completo: has llegado a 1000 metros.'); }
      return r;
    } };
};
