// node --test pruebas/nucleo.test.js
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const cargar = (guardado, falla) => {
  const datos = { 'archipielago-n': guardado };
  const ctx = { crypto, TextEncoder, TextDecoder, btoa, atob, localStorage: {
    getItem: k => { if (falla) throw Error('no'); return datos[k] ?? null; }, setItem: (k, v) => { if (falla) throw Error('no'); datos[k] = v; } } };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of ['datos/teclado', 'datos/islas', 'nucleo/motor', 'nucleo/generador', 'nucleo/progreso'])
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8'), ctx);
  ctx.AN.progreso.cargar();
  return ctx.AN;
};

test('los ejercicios solo usan teclas ya aprendidas', () => {
  const AN = cargar();
  for (const l of AN.lecciones) for (let i = 0; i < 300; i++) {
    const t = AN.generador.linea(l, {}, 6);
    for (const c of t) assert.ok(c === ' ' || l.teclas.includes(c), `${l.id}: ${c}`);
    assert.ok(!/kkk|kak|kag/.test(t));
    assert.ok(!/(^| )[,.-]|[,.-]{2}|-( |$)/.test(t), 'signo mal puesto: ' + t);
    if (i === 0) for (const k of l.muestra || l.nuevas) assert.ok(Array.from({ length: 40 }, () => AN.generador.linea(l, {}, 6)).join('').split(k).length > 5, `${l.id} apenas usa ${k}`);
  }
});
test('palabras y frases usan solo las teclas de su isla', () => {
  const AN = cargar();
  for (const isla of AN.islas.filter(i => i.lecciones.length)) {
    const lecs = AN.lecciones.filter(l => l.isla === isla), ult = lecs.at(-1).teclas;
    for (const t of [...isla.palabras, ...isla.frases]) for (const c of t) assert.ok(c === ' ' || ult.includes(c), t);
    for (const l of lecs) for (const t of l.textos || []) for (const c of t) assert.ok(c === ' ' || l.teclas.includes(c), `${t}: ${c}`);
    for (const l of lecs) { assert.ok(AN.criaturas[l.criatura], l.criatura); if (isla.id !== 'playa') assert.ok(AN.generador.palabrasDe(l).length >= 40, l.id); }
    assert.equal(isla.mapa.sitios.length, lecs.length);
  }
});
test('insiste en la tecla que se falla', () => {
  const AN = cargar(), l = AN.lecciones[5]; let con = 0, sin = 0;
  for (let i = 0; i < 4000; i++) { con += AN.generador.tecla(l, { s: { a: 10, e: 10 } }) === 's'; sin += AN.generador.tecla(l, {}) === 's'; }
  assert.ok(con > sin * 1.8, `${con} / ${sin}`);
});
test('cada letra cuenta una vez y el tiempo ignora pausas', () => {
  const AN = cargar(), m = AN.crearMarcador(), t = AN.crearMotor('fjf', m);
  assert.equal(t.pulsar('f', 0), 'bien'); assert.equal(t.pulsar('x', 100), 'mal'); assert.equal(t.pulsar('x', 200), 'mal');
  assert.equal(t.pulsar('j', 500), 'bien'); assert.equal(t.pulsar('f', 60000), 'bien');
  assert.ok(t.fin()); assert.equal(m.limpias, 2); assert.equal(m.falladas, 1); assert.equal(m.ms, 3000); assert.equal(m.ppm(), 40);
  assert.equal(t.pulsar('f', 1), null);
});
test('las fases que imponen el ritmo no bajan la velocidad', () => {
  const m = cargar().crearMarcador(); [0, 500, 1000].forEach(t => m.registrar('f', true, t));
  m.medir = false; m._ultima = null; [5000, 7000, 9000].forEach(t => m.registrar('j', true, t));
  assert.equal(m.ppm(), 120); assert.equal(m.ms, 5000);
});
test('estrellas', () => {
  const { estrellas } = cargar();
  assert.deepEqual([[.89, 200], [.9, 200], [.95, 10], [.95, 60]].map(([p, v]) => estrellas(p, v, 60)), [0, 1, 2, 3]);
});
test('progreso: desbloqueo, sin empeorar, exportar e importar', () => {
  const AN = cargar(), P = AN.progreso, [a, b] = AN.lecciones, p = P.crear('Íñigo Ñ', 'lima');
  assert.ok(P.abierta(p, a.id) && !P.abierta(p, b.id));
  assert.equal(P.anotar(p, a, { estrellas: 0, precision: .5, ppm: 9, ms: 10, porTecla: {} }), false);
  assert.equal(P.anotar(p, a, { estrellas: 3, precision: 1, ppm: 90, ms: 10, porTecla: { f: { a: 5, e: 1 } } }), true);
  assert.equal(P.anotar(p, a, { estrellas: 1, precision: .9, ppm: 20, ms: 10, porTecla: {} }), false);
  assert.equal(p.lecciones[a.id].estrellas, 3); assert.ok(P.abierta(p, b.id));
  const codigo = P.exportar(p), otro = cargar(), q = otro.progreso.importar(codigo);
  assert.equal(q.alias, 'Íñigo Ñ'); assert.equal(JSON.stringify(q), JSON.stringify(p));
});
test('datos dañados o maliciosos no rompen nada', () => {
  for (const g of ['{', 'null', '[]', '{"perfiles":[null,5,{"alias":7,"color":"<x>","lecciones":{"playa-1":{"estrellas":1e9}},"dias":{"x":1},"teclas":{"__proto__":{"a":1}}}]}']) {
    const AN = cargar(g), p = AN.progreso.perfiles.at(-1);
    if (p) { assert.equal(p.color, 'coral'); assert.equal(p.lecciones['playa-1'].estrellas, 3); assert.equal(Object.keys(p.dias).length, 0); }
  }
  const P = cargar().progreso;
  for (const c of ['', 'hola', 'AN1.@@', 'AN1.' + btoa('5'), 'AN1.' + 'A'.repeat(70000)]) assert.equal(P.importar(c), null);
});
test('todo lo que se pide se puede escribir con el teclado dibujado', () => {
  const AN = cargar(), hay = AN.teclado.dedoDe;
  for (const isla of AN.islas) for (const t of [...(isla.palabras || []), ...(isla.frases || []), ...isla.lecciones.flatMap(l => l.textos || [])]) {
    assert.equal(t, t.normalize('NFC'));
    for (const c of t) { for (const p of AN.pasos(c)) assert.ok(p.tecla in hay, `${t}: ${c}`); assert.ok(AN.HABILIDADES.includes(AN.habilidad(c)), c); }
  }
  assert.equal(AN.explicar('á'), 'Tilde y después A'); assert.equal(AN.explicar('Á'), 'Tilde y después Mayús derecha + A');
  assert.equal(AN.explicar('ü'), 'Mayús izquierda + Tilde y después U'); assert.equal(AN.explicar('L'), 'Mayús izquierda + L');
  assert.equal(AN.pasos('ñ').length, 1); assert.equal(AN.explicar('Ñ'), 'Mayús izquierda + Ñ');
});
test('la tilde se entiende en todos los sistemas', () => {
  const AN = cargar(); let avisos = 0;
  const leer = (...es) => { const t = AN.crearTraductor(() => avisos++); let r; for (const [key, code, x = {}] of es) r = t.leer({ key, code, shiftKey: false, isComposing: false, getModifierState: () => !!x.caps, ...x }); return r?.c ?? null; };
  const M = ['Dead', 'Quote'], D = ['Dead', 'Quote', { shiftKey: true }];
  assert.equal(leer(M, ['á', 'KeyA']), 'á'); // Windows
  assert.equal(leer(M, ['a', 'KeyA']), 'á'); // navegadores que no combinan
  assert.equal(leer(M, ['Process', 'KeyA', { isComposing: true }]), 'á'); // composición
  assert.equal(leer(M, ['á', 'KeyA', { isComposing: true }]), 'á'); // Mac
  assert.equal(leer(M, ['O', 'KeyO', { shiftKey: true }]), 'Ó'); assert.equal(leer(D, ['u', 'KeyU']), 'ü'); assert.equal(leer(D, ['ü', 'KeyU']), 'ü');
  assert.equal(leer(M, ['s', 'KeyS']), 's'); assert.equal(leer(M, M, ['e', 'KeyE']), 'é'); assert.equal(leer(M, ['´', 'Space'], ['a', 'KeyA']), 'a'); assert.equal(leer(M, ['Shift', 'ShiftLeft'], ['A', 'KeyA', { shiftKey: true }]), 'Á');
  assert.equal(avisos, 0);
  assert.equal(leer(["'", 'Quote'], ['a', 'KeyA']), 'á'); assert.equal(leer([';', 'Semicolon']), 'ñ'); assert.equal(leer([':', 'Semicolon', { shiftKey: true }]), 'Ñ'); assert.equal(avisos, 3); // teclado en inglés
  assert.equal(leer(['A', 'KeyA', { caps: true }]), 'a'); assert.equal(leer(['a', 'KeyA', { caps: true, shiftKey: true }]), 'A'); assert.equal(leer(['Ñ', 'Semicolon', { caps: true }]), 'ñ');
  assert.equal(leer(['Enter', 'Enter']), null);
});
test('sin almacenamiento se puede jugar igual', () => {
  const P = cargar(null, true).progreso; assert.ok(P.crear('A', 'sol')); assert.equal(P.guardable, false);
});
