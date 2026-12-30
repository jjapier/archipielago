/* Lógica pura de tecleo: sin pantalla, para poder probarla sola. */
window.AN = window.AN || {};
{
  const PAUSA_MAX = 2500; // una pausa larga no cuenta como tiempo tecleando

  /* Lleva la cuenta de aciertos, fallos, racha y tiempo. */
  AN.crearMarcador = () => {
    const m = { limpias: 0, falladas: 0, racha: 0, mejorRacha: 0, ms: 0, porTecla: {}, _ultima: null,
      ritmo: { n: 0, ms: 0 }, medir: true }; // medir=false: el juego impone el ritmo y no cuenta para la velocidad
    m.registrar = (tecla, limpia, ahora) => {
      const k = m.porTecla[tecla] || (m.porTecla[tecla] = { a: 0, e: 0 });
      if (limpia) { m.limpias++; k.a++; } else { m.falladas++; k.e++; }
      m.tiempo(ahora);
    };
    m.tiempo = ahora => {
      if (m._ultima !== null) {
        const d = Math.min(PAUSA_MAX, Math.max(0, ahora - m._ultima)); m.ms += d;
        if (m.medir) { m.ritmo.n++; m.ritmo.ms += d; }
      }
      m._ultima = ahora;
    };
    m.acierto = () => { m.racha++; m.mejorRacha = Math.max(m.mejorRacha, m.racha); };
    m.fallo = () => { m.racha = 0; };
    m.total = () => m.limpias + m.falladas;
    m.precision = () => m.total() ? m.limpias / m.total() : 1;
    m.ppm = () => m.ritmo.ms > 0 ? Math.round(m.ritmo.n / (m.ritmo.ms / 60000)) : 0;
    return m;
  };

  /* Recorre un texto. Cada letra cuenta una vez: limpia si se acierta a la primera. */
  AN.crearMotor = (texto, marcador) => {
    const letras = [...texto];
    const motor = { letras, pos: 0, intentos: 0, falladas: new Set() };
    motor.siguiente = () => letras[motor.pos] ?? null;
    motor.fin = () => motor.pos >= letras.length;
    motor.pulsar = (tecla, ahora) => {
      if (motor.fin()) return null;
      if (tecla !== letras[motor.pos]) {
        motor.intentos++; motor.falladas.add(motor.pos); marcador.fallo();
        return 'mal';
      }
      marcador.registrar(tecla, motor.intentos === 0, ahora);
      marcador.acierto();
      motor.pos++; motor.intentos = 0;
      return 'bien';
    };
    return motor;
  };

  AN.UMBRAL = 0.9;
  AN.estrellas = (precision, ppm, meta) =>
    precision < AN.UMBRAL ? 0 : precision < 0.95 ? 1 : ppm < meta ? 2 : 3;
}
