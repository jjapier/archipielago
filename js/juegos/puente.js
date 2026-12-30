/* Cada letra coloca una tabla. La niebla persigue sin prisa: si te alcanza pierdes una luz, nunca la partida. */
AN.juegos.puente = ctx => {
  const PASO = 52, texto = AN.generador.linea(ctx.lec, ctx.historial, 14);
  const motor = AN.crearMotor(texto, ctx.marcador), n = motor.letras.length;
  ctx.escena.innerHTML = AN.arte[ctx.lec.isla.fondo]() + `<div class="mundo"><div class="roca inicio"></div><div class="roca final"></div><div class="tablas"></div><div class="heroe">${AN.arte.explorador(ctx.perfil.color)}</div><div class="perseguidora">${AN.arte.niebla()}${AN.arte.niebla()}</div></div><div class="luces" role="img"></div>`;
  const $ = s => ctx.escena.querySelector(s), mundo = $('.mundo'), heroe = $('.heroe'), niebla = $('.perseguidora'), luces = $('.luces');
  const tablas = motor.letras.map((c, i) => {
    const t = document.createElement('span'); t.className = 'tabla' + (c === ' ' ? ' hueco' : ''); t.textContent = c === ' ' ? '␣' : c; t.style.left = i * PASO + 'px'; $('.tablas').append(t); return t;
  });
  $('.roca.final').style.left = n * PASO + 'px';
  let pos = -10, vivas = 3, empezado = false;
  const vel = ctx.lec.meta * .5 / 60;
  const pintarLuces = () => { luces.innerHTML = [0, 1, 2].map(i => `<i class="${i < vivas ? 'viva' : ''}"></i>`).join(''); luces.setAttribute('aria-label', `${vivas} de 3 luces`); };
  const pintar = () => {
    tablas.forEach((t, i) => { t.classList.toggle('puesta', i < motor.pos); t.classList.toggle('toca', i === motor.pos); t.classList.toggle('fallada', motor.falladas.has(i)); });
    heroe.style.transform = `translateX(${(motor.pos - 1) * PASO}px)`;
    mundo.style.transform = `translateX(${ctx.escena.clientWidth * .36 - motor.pos * PASO}px)`;
  };
  const pintarNiebla = () => { niebla.style.transform = `translateX(${pos * PASO}px)`; };
  pintar(); pintarNiebla(); pintarLuces();
  return { siguiente: motor.siguiente, avance: () => motor.pos / n, medir: pintar,
    tecla: (c, t) => {
      const r = motor.pulsar(c, t); if (r === 'bien') empezado = true;
      if (r === 'bien' && motor.letras[motor.pos] === ' ') AN.sonar('palabra');
      pintar(); if (motor.fin()) ctx.terminar(vivas === 3 ? 'Has cruzado con las tres luces encendidas.' : ''); return r;
    },
    tick: dt => {
      if (!empezado || motor.fin()) return;
      pos = Math.max(pos + vel * dt, motor.pos - 14); // nunca se queda tan atrás que deje de verse
      if (pos >= motor.pos - 1) {
        pos = motor.pos - 11;
        if (vivas > 0) { vivas--; pintarLuces(); ctx.aviso('La niebla te ha rozado. Respira y sigue.'); }
        AN.sonar('niebla');
      }
      pintarNiebla();
    } };
};
