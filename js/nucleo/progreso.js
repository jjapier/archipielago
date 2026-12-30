/* Perfiles y progreso. Todo se queda en este navegador: no se envía nada. */
window.AN = window.AN || {};
{
  const CLAVE = 'archipielago-n';
  const MAX_PERFILES = 8;
  const COLORES = AN.COLORES = ['coral', 'lima', 'violeta', 'sol'];

  const num = (x, max, def = 0) => Number.isFinite(x) ? Math.min(max, Math.max(0, x)) : def;
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const propio = (o, k) => Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined;
  const id = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => b.toString(16).padStart(2, '0')).join('');
  AN.hoy = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  /* Reconstruye un perfil campo a campo: lo que no se reconoce, se descarta. */
  const limpiar = bruto => {
    const b = obj(bruto), p = { id: /^[0-9a-f]{12}$/.test(b.id) ? b.id : id() };
    p.alias = (typeof b.alias === 'string' ? b.alias : '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 16) || 'Explorador';
    p.color = COLORES.includes(b.color) ? b.color : COLORES[0];
    p.sonido = b.sonido !== false;
    p.lecciones = {}; p.teclas = {}; p.dias = {};
    for (const l of AN.lecciones) {
      const x = propio(obj(b.lecciones), l.id);
      if (x && typeof x === 'object') p.lecciones[l.id] = {
        estrellas: Math.round(num(x.estrellas, 3)), precision: num(x.precision, 1), ppm: Math.round(num(x.ppm, 1200)), veces: Math.round(num(x.veces, 99999)) };
    }
    for (const k of AN.HABILIDADES) {
      const x = propio(obj(b.teclas), k);
      if (x && typeof x === 'object') p.teclas[k] = { a: num(x.a, 1000), e: num(x.e, 1000) };
    }
    for (const [d, ms] of Object.entries(obj(b.dias)).filter(([d]) => /^\d{4}-\d\d-\d\d$/.test(d)).sort().slice(-60)) p.dias[d] = num(ms, 864e5);
    return p;
  };

  const P = AN.progreso = { perfiles: [], activo: null, guardable: true };

  P.cargar = () => {
    let d = {};
    try { d = obj(JSON.parse(localStorage.getItem(CLAVE))); } catch { /* datos dañados o sin acceso */ }
    P.perfiles = (Array.isArray(d.perfiles) ? d.perfiles : []).slice(0, MAX_PERFILES).map(limpiar);
    P.activo = P.perfiles.find(p => p.id === d.activo) || null;
    P.guardar();
  };
  P.guardar = () => {
    try { localStorage.setItem(CLAVE, JSON.stringify({ v: 1, activo: P.activo?.id ?? null, perfiles: P.perfiles })); P.guardable = true; }
    catch { P.guardable = false; }
  };
  P.lleno = () => P.perfiles.length >= MAX_PERFILES;
  P.crear = (alias, color) => {
    if (P.lleno()) return null;
    const p = limpiar({ alias, color }); P.perfiles.push(p); P.activo = p; P.guardar(); return p;
  };
  P.elegir = pid => { P.activo = P.perfiles.find(p => p.id === pid) || null; P.guardar(); };
  P.borrar = pid => { P.perfiles = P.perfiles.filter(p => p.id !== pid); if (P.activo?.id === pid) P.activo = null; P.guardar(); };

  P.superada = (p, lid) => (p.lecciones[lid]?.estrellas || 0) > 0;
  P.abierta = (p, lid) => { const i = AN.lecciones.findIndex(l => l.id === lid); return i === 0 || (i > 0 && P.superada(p, AN.lecciones[i - 1].id)); };
  P.actual = p => AN.lecciones.find(l => !P.superada(p, l.id)) || null;

  /* Guarda el resultado sin empeorar nunca lo conseguido. Devuelve si hay criatura nueva. */
  P.anotar = (p, lec, r) => {
    const antes = p.lecciones[lec.id] || { estrellas: 0, precision: 0, ppm: 0, veces: 0 };
    const nueva = antes.estrellas === 0 && r.estrellas > 0;
    p.lecciones[lec.id] = { estrellas: Math.max(antes.estrellas, r.estrellas), precision: Math.max(antes.precision, r.precision),
      ppm: Math.max(antes.ppm, r.ppm), veces: antes.veces + 1 };
    P.sumarPractica(p, r.porTecla, r.ms);
    return nueva;
  };
  P.sumarPractica = (p, porTecla, ms) => {
    for (const [c, x] of Object.entries(porTecla)) {
      const k = AN.habilidad(c);
      const t = p.teclas[k] || (p.teclas[k] = { a: 0, e: 0 });
      t.a += x.a; t.e += x.e;
      if (t.a + t.e > 150) { t.a /= 2; t.e /= 2; } // pesa más lo reciente
    }
    const d = AN.hoy(); p.dias[d] = (p.dias[d] || 0) + ms;
    P.guardar();
  };

  P.exportar = p => 'AN1.' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(p))));
  P.importar = codigo => {
    const c = String(codigo).replace(/\s+/g, '');
    if (!c.startsWith('AN1.') || c.length > 60000) return null;
    let bruto;
    try { bruto = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.slice(4)), x => x.charCodeAt(0)))); } catch { return null; }
    if (!bruto || typeof bruto !== 'object' || typeof bruto.alias !== 'string') return null;
    const p = limpiar(bruto), i = P.perfiles.findIndex(x => x.id === p.id);
    if (i >= 0) P.perfiles[i] = p; else if (P.lleno()) return null; else P.perfiles.push(p);
    P.activo = p; P.guardar(); return p;
  };
}
