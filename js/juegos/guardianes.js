/* Retos finales: frases sin ver el teclado. Cada frase aparta una capa de niebla.
   velar: además, cada palabra se esconde al empezarla; un fallo la vuelve a enseñar.
   linterna: solo se ve el texto que alcanza la luz, que crece al teclear y mengua al parar. La letra que toca se ve siempre.
   lava: sube con el tiempo y cada acierto la enfría. Si llega al texto se pierde un escudo, nunca la partida.
   amigos: con cada frase llega un guardián de las islas anteriores. */
{
  const GUARDIANES = AN.lecciones.filter(l => l.jefe).slice(0, -1).map(l => l.criatura);
  const reto = ({ velar, linterna, lava, amigos } = {}) => ctx => {
    const frases = AN.generador.frases(ctx.lec, 6);
    ctx.escena.innerHTML = AN.arte[ctx.lec.isla.fondo]() + `<div class="ballena">${AN.arte.criatura(ctx.lec.criatura)}</div><div class="capas">${frases.map(() => `<div>${AN.arte.niebla()}</div>`).join('')}</div>${amigos ? `<div class="amigos">${GUARDIANES.map(g => `<div>${AN.arte.criatura(g)}</div>`).join('')}</div>` : ''}${linterna ? '<div class="sombra"></div>' : ''}${lava ? '<div class="lava"></div><div class="luces escudos" role="img"></div>' : ''}<div class="zona-tira"></div>`;
    const capas = [...ctx.escena.querySelectorAll('.capas div')], zona = ctx.escena.querySelector('.zona-tira');
    const sombra = ctx.escena.querySelector('.sombra');
    let i = 0, motor, tira, letras, luz = 1, empezado = false;
    const alumbrar = () => {
      const hasta = motor.pos + Math.round(luz * 16);
      letras.forEach((s, j) => s.classList.toggle('a-oscuras', j > hasta)); sombra.style.opacity = .82 - luz * .62;
    };
    const pintar = () => {
      tira.pintar(); if (linterna) alumbrar(); if (!velar) return;
      const { pos } = motor, dentro = pos > 0 && motor.letras[pos - 1] !== ' ' && motor.letras[pos] !== ' ';
      let fin = motor.letras.indexOf(' ', pos); if (fin < 0) fin = motor.letras.length;
      letras.forEach((s, j) => s.classList.toggle('velada', dentro && !motor.intentos && j >= pos && j < fin));
    };
    const nueva = () => { motor = AN.crearMotor(frases[i], ctx.marcador); tira = AN.crearTira(motor); letras = [...tira.nodo.querySelectorAll('.letra')]; zona.replaceChildren(tira.nodo); pintar(); };
    const magma = ctx.escena.querySelector('.lava'), escudos = ctx.escena.querySelector('.escudos');
    let calor = .1, quedan = 3;
    const arder = () => { magma.style.transform = `translateY(${(1 - calor) * 100}%)`; };
    const pintarEscudos = () => { escudos.innerHTML = [0, 1, 2].map(j => `<i class="${j < quedan ? 'viva' : ''}"></i>`).join(''); escudos.setAttribute('aria-label', `${quedan} de 3 escudos`); };
    if (lava) { arder(); pintarEscudos(); }
    nueva();
    return { aCiegas: true, siguiente: () => motor.siguiente(), pista: () => motor.intentos >= 2, avance: () => Math.min(1, (i + motor.pos / motor.letras.length) / frases.length),
      tecla: (c, t) => {
        const r = motor.pulsar(c, t); if (r === 'bien') { empezado = true; luz = Math.min(1, luz + .16); calor = Math.max(0, calor - .035); } pintar();
        if (motor.fin()) { capas[i].classList.add('fuera'); ctx.escena.querySelectorAll('.amigos div')[i]?.classList.add('llega'); i++; AN.sonar('palabra'); if (i >= frases.length) { i = frases.length - 1; ctx.terminar(); } else nueva(); }
        return r;
      },
      tick: dt => {
        if (linterna && empezado && !motor.fin()) { luz = Math.max(0, luz - dt * .3); alumbrar(); }
        if (!lava || !empezado || motor.fin()) return;
        calor += dt * .04;
        if (calor >= 1) { calor = .3; if (quedan > 0) { quedan--; pintarEscudos(); ctx.aviso('La lava ha alcanzado un escudo. Sigue, que se enfría.'); } AN.sonar('niebla'); }
        arder();
      } };
  };
  AN.juegos.guardiana = reto();
  AN.juegos.eco = reto({ velar: true });
  AN.juegos.final = reto({ amigos: true });
  AN.juegos.lava = reto({ lava: true });
  AN.juegos.linterna = reto({ linterna: true });
}
