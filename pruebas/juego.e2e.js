// Juega la isla entera en un navegador real, con las cabeceras de seguridad puestas. node pruebas/juego.e2e.js inicio|2-3|4-5|6-7|8-9|10-11|12-13|14-15|16-17|18-19|20-21|22-23|24-25|26-26|27-28|29-30|31-32|33-34|35-35|gestion [carpeta-capturas] (los tramos pueden ir en paralelo)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const raiz = path.join(__dirname, '..'), tramo = process.argv[2], out = process.argv[3];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const csp = /Content-Security-Policy: (.*)/.exec(fs.readFileSync(raiz + '/_headers', 'utf8'))[1];
const srv = http.createServer((q, r) => { const f = path.join(raiz, q.url === '/' ? 'index.html' : path.normalize(decodeURIComponent(q.url.split('?')[0])));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'text/plain', 'Content-Security-Policy': csp }); r.end(d); }); });
(async () => {
  await new Promise(ok => srv.listen(0, ok)); const url = 'http://localhost:' + srv.address().port + '/';
  const nav = await chromium.launch(), pag = await nav.newPage({ viewport: { width: 1280, height: 760 } }), errores = [];
  pag.on('pageerror', e => errores.push(e.message)); pag.on('console', m => m.type() === 'error' && errores.push(m.text())); pag.on('requestfailed', r => errores.push(r.url()));
  const foto = async n => { if (out) await pag.screenshot({ path: `${out}/${n}.png` }); };
  const hechas = n => pag.waitForFunction(n => !document.querySelector('#v-mapa').hidden && document.querySelectorAll('.parada.hecha').length === n, n, { timeout: 5000 });
  const enMapa = n => n === 35 ? 7 : n % 7; // paradas hechas en la isla donde toca seguir
  // Deja un explorador con las primeras n lecciones superadas.
  const sembrar = n => pag.evaluate(n => { const P = AN.progreso; P.crear('Ñu', 'sol'); AN.lecciones.slice(0, n).forEach(l => P.anotar(P.activo, l, { estrellas: 3, precision: 1, ppm: 100, ms: 9e4, porTecla: {} })); AN.elegirLeccion(null); AN.ir('mapa'); }, n);
  const ancho = async n => { const [a, b] = await pag.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); assert.ok(a <= b, `${n}: se desborda ${a} > ${b}`); };
  await pag.goto(url); await foto('01-inicio');
  if (tramo === 'inicio') {
  await pag.fill('#alias', '<b>Ñu</b>'); await pag.check('#color-lima', { force: true }); await pag.click('#nuevo button');
  await hechas(0); assert.equal(await pag.textContent('#quien .alias'), '<b>Ñu</b>'); await foto('02-mapa');
  }
  // Pulsa la tecla que el propio juego señala como siguiente.
  const teclear = async (fallar = 0) => {
    const t = await pag.evaluate(() => { const v = document.body.dataset.vista; if (v !== 'leccion') return 'FUERA'; if (!document.querySelector('#entrada').hidden) return 'ENTRADA';
return document.querySelector('#dedo').dataset.toca || null; });
    if (t === 'FUERA') return false;
    if (t === 'ENTRADA') { await pag.waitForTimeout(380); await pag.keyboard.press(' '); return true; }
    if (!t) { await pag.waitForTimeout(30); return true; }
    if (Math.random() < fallar) await pag.keyboard.press('x');
    if (/^[a-z ]$/.test(t)) { await pag.keyboard.press(t); return true; }
    // Lo demás se simula como lo envía un teclado español: Mayús, tilde muerta (con y sin combinar) y signos.
    await pag.evaluate(t => { const [b, m] = t.toLowerCase() === 'ñ' ? [t] : t.normalize('NFD'), mayus = b !== b.toLowerCase(), code = /ñ/i.test(b) ? 'Semicolon' : /[a-z]/i.test(b) ? 'Key' + b.toUpperCase() : 'X';
      const e = (key, code, shiftKey) => window.dispatchEvent(new KeyboardEvent('keydown', { key, code, shiftKey, cancelable: true }));
      if (m) e('Dead', 'Quote', m === '\u0308'); if (mayus) e('Shift', 'ShiftLeft', true); e(m && Math.random() < .5 ? b : t, code, mayus); }, t);
    return true;
  };
  const jugar = async (n, fallar) => { await pag.click('#f-jugar'); let i = 0, fase = -1; const t0 = Date.now();
    while (await teclear(fallar)) { i++; const f = await pag.evaluate(() => document.querySelector('#entrada').hidden ? document.querySelector('.globo') ? 'globo' : document.querySelector('.pista') ? 'carrera' : document.querySelector('.veta') ? 'veta' : document.querySelector('.explora') ? 'explora' : document.querySelector('.mundo') ? 'puente' : document.querySelector('.mar') ? 'burbujas' : document.querySelector('.arbol') ? 'trepa' : document.querySelector('.ballena') ? 'guardiana' : 'practica' : null);
      if (f && f !== fase) { fase = f; for (let j = 0; j < (f === 'puente' ? 9 : 5); j++) await teclear(0); if (f === 'burbujas') await pag.waitForTimeout(2500); await foto(`${n}-${f}`); }
      assert.ok(Date.now() - t0 < 120000, 'lección sin fin'); } };
  if (tramo === 'inicio') {
  await jugar('03', .5); assert.equal(await pag.textContent('#r-titulo'), 'La niebla aún resiste'); await foto('04-fallo'); await pag.waitForTimeout(550); await pag.click('#barra .marca');
  assert.equal(await pag.locator('.parada:not(:disabled)').count(), 1);
  }
  if (tramo !== 'gestion') {
  const [de, a] = tramo === 'inicio' ? [1, 1] : tramo.split('-').map(Number); if (de > 1) await sembrar(de - 1);
  for (let l = de; l <= a; l++) { await jugar('1' + l, 0); await pag.waitForTimeout(600); if (l % 7 < 2) await foto(`2${l}-resultado`);
    assert.equal(await pag.locator('#r-estrellas .si').count(), 3, 'lección ' + l); await pag.click('#r-seguir'); if (l === 3) await foto('23-mapa'); }
  await hechas(enMapa(a)); await foto('30-mapa-' + tramo);
  }
  if (tramo === 'gestion') {
  await sembrar(35); await hechas(7); await foto('33-nube'); await pag.click('[aria-label="Viajar a Playa Base"]'); await hechas(7); assert.equal(await pag.getAttribute('#mapa', 'data-isla'), 'playa'); await pag.click('[aria-label="Viajar a Ciudad Nube"]'); assert.equal(await pag.getAttribute('#mapa', 'data-isla'), 'nube');
  await pag.click('a[href="#album"]'); await foto('31-album'); assert.equal(await pag.locator('#a-lista .pendiente').count(), 0);
  await pag.click('a[href="#bitacora"]'); if (out) await pag.screenshot({ path: out + '/32-bitacora.png', fullPage: true });
  // Exportar, borrar y recuperar.
  await pag.click('#b-copiar'); const cod = await pag.inputValue('#b-codigo'); await pag.click('#b-borrar'); await pag.click('#borrar [value=si]');
  assert.equal(await pag.locator('.perfil').count(), 0); await pag.fill('#alias', 'Otro'); await pag.click('#nuevo button'); await pag.click('a[href="#bitacora"]');
  await pag.fill('#b-pegar', 'basura'); await pag.click('#b-importar'); assert.match(await pag.textContent('#b-mensaje'), /no vale/);
  await pag.fill('#b-pegar', cod); await pag.click('#b-importar'); await pag.click('a[href="#mapa"]'); await hechas(7);
  await pag.reload(); await hechas(7);
  // Pausa y salida.
  await pag.click('#f-jugar'); await pag.waitForTimeout(400); await pag.keyboard.press(' '); await pag.keyboard.press('Escape'); assert.ok(await pag.locator('#pausa[open]').count());
  await pag.keyboard.press('Escape'); assert.equal(await pag.locator('#pausa[open]').count(), 0); await pag.click('#pausar'); await pag.click('#pausa [value=salir]'); await hechas(7);
  // Tamaños pequeños.
  for (const [w, h] of [[720, 760], [400, 800]]) { await pag.setViewportSize({ width: w, height: h });
    for (const v of ['mapa', 'album', 'bitacora', 'inicio']) { await pag.evaluate(x => AN.ir(x), v); await pag.waitForTimeout(80); await ancho(v + w); await foto(`4-${w}-${v}`); }
    await pag.evaluate(() => AN.jugar(AN.lecciones[31])); await pag.waitForTimeout(400); await pag.keyboard.press(' '); await ancho('leccion' + w); await foto(`4-${w}-leccion`); }
  }
  assert.deepEqual(errores, []); console.log(tramo + ': correcto'); await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
