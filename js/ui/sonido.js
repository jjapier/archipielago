/* Sonidos sintetizados: no hay archivos que descargar. */
window.AN = window.AN || {};
{
  let ctx = null;
  const nota = (f, t = 0, dur = .09, tipo = 'triangle', vol = .07) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), i = ctx.currentTime + t;
    o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(vol, i); g.gain.exponentialRampToValueAtTime(.0001, i + dur);
    o.connect(g).connect(ctx.destination); o.start(i); o.stop(i + dur);
  };
  const ESCALA = [262, 294, 330, 392, 440, 523, 587, 659];
  const S = {
    bien: r => nota(ESCALA[Math.floor(r / 5) % 8]), mal: () => nota(130, 0, .12, 'sine', .1),
    palabra: () => { nota(523); nota(784, .06, .14); }, niebla: () => { nota(180, 0, .4, 'sine', .1); nota(140, .1, .4, 'sine', .1); },
    premio: () => [392, 523, 659, 784, 1047].forEach((f, i) => nota(f, i * .1, .3)), fin: () => [392, 440].forEach((f, i) => nota(f, i * .14, .25)),
  };
  AN.sonar = (n, x) => {
    if (!AN.progreso.activo?.sonido) return;
    try { ctx ||= new AudioContext(); if (ctx.state === 'suspended') ctx.resume().catch(() => {}); S[n](x); } catch { /* sin audio se juega igual */ }
  };
}
