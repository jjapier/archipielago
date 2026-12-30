/* La carrera: contra tu sombra, que corre a tu mejor velocidad en esta lección (o a una cómoda, si es la primera vez). */
AN.juegos.carrera = ctx => {
  const { lec, perfil } = ctx, marca = perfil.lecciones[lec.id]?.ppm || 0, ritmo = Math.min(400, Math.max(lec.meta * .7, marca)) / 60;
  const palabras = AN.generador.linea(lec, ctx.historial, 16).split(' '), grupos = [];
  for (const p of palabras) { const u = grupos.at(-1); if (u && (u + ' ' + p).length <= 34) grupos[grupos.length - 1] += ' ' + p; else grupos.push(p); }
  const total = grupos.reduce((s, g) => s + g.length, 0);
  ctx.escena.innerHTML = AN.arte[lec.isla.fondo]() + `<div class="pista"><i class="meta-carrera"></i><div class="corredor rival">${AN.arte.explorador(perfil.color)}</div><div class="corredor">${AN.arte.explorador(perfil.color)}</div></div><p class="rotulo"></p><div class="zona-tira"></div>`;
  const $ = s => ctx.escena.querySelector(s), yo = $('.corredor:not(.rival)'), rival = $('.rival'), zona = $('.zona-tira');
  $('.rotulo').textContent = marca > lec.meta * .7 ? `Tu sombra corre a tu récord: ${Math.min(400, marca)} ppm` : 'Tu sombra sale tranquila. Adelántala.';
  let i = 0, antes = 0, motor, tira, sombra = 0, empezado = false;
  const nueva = () => { motor = AN.crearMotor(grupos[i], ctx.marcador); tira = AN.crearTira(motor); zona.replaceChildren(tira.nodo); };
  const hechas = () => antes + motor.pos;
  const mover = () => { yo.style.left = hechas() / total * 88 + '%'; rival.style.left = Math.min(total, sombra) / total * 88 + '%'; };
  nueva(); mover();
  return { siguiente: () => motor.siguiente(), avance: () => hechas() / total,
    tecla: (c, t) => {
      const r = motor.pulsar(c, t); if (r === 'bien') empezado = true; tira.pintar(); mover();
      if (motor.fin()) {
        if (i + 1 < grupos.length) { antes += grupos[i].length; i++; AN.sonar('palabra'); nueva(); }
        else { const d = Math.round(total - sombra); ctx.terminar(d > 0 ? `Has ganado a tu sombra por ${d} ${d === 1 ? 'letra' : 'letras'}.` : 'Tu sombra ha llegado antes. Otra vez será.'); }
      }
      return r;
    },
    tick: dt => { if (empezado) { sombra += ritmo * dt; mover(); } } };
};
