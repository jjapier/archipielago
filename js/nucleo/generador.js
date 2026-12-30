/* Crea los ejercicios. Insiste en las teclas nuevas y en las que más se fallan. */
window.AN = window.AN || {};
{
  // Los grupos son letras al azar: se descartan los que formen algo malsonante.
  const EVITAR = /kkk|kak|kag|fag|put|pol|ped|peo|pis|pit|tet|tit|jod|gay|fol|gil|eta|sid|ass|cul|cac|cag|coj|mea|sex|ano|pen|nab|vag|zor|cum|cun|fuc|nig|(.)\1\1/;

  // Peso de una tecla según su historial: de 1 (dominada) a 5 (se falla siempre).
  const peso = (tecla, historial) => {
    const h = historial[AN.habilidad(tecla)];
    if (!h || h.a + h.e < 5) return 1;
    return 1 + 4 * (h.e / (h.a + h.e));
  };
  const elegir = (opciones, pesos, azar) => {
    let r = azar() * pesos.reduce((s, p) => s + p, 0);
    for (let i = 0; i < opciones.length; i++) if ((r -= pesos[i]) < 0) return opciones[i];
    return opciones[opciones.length - 1];
  };

  const G = AN.generador = {};

  G.tecla = (lec, historial, azar = Math.random) =>
    elegir(lec.teclas, lec.teclas.map(k => peso(k, historial) * (lec.nuevas.includes(k) ? 2.5 : 1)), azar);

  const LETRA = /[a-zñ]/;
  // Coma y punto van detrás de una palabra; se ven mucho en su lección y de vez en cuando después.
  const signo = (lec, t, azar) => {
    if (/[?!:%)]$/.test(t)) return t;
    for (const s of [',', '.']) if (lec.teclas.includes(s) && azar() < (lec.nuevas.includes(s) ? .45 : .06)) return t + s;
    return t;
  };

  G.grupo = (lec, historial, azar = Math.random) => {
    const letras = { nuevas: lec.nuevas, teclas: lec.teclas.filter(k => LETRA.test(k)) };
    for (;;) {
      const n = 3 + Math.floor(azar() * 2);
      const g = Array.from({ length: n }, () => G.tecla(letras, historial, azar)).join('');
      if (EVITAR.test(g) || new Set(g).size < 2) continue;
      return lec.nuevas.includes('-') && azar() < .5 ? g.slice(0, 2) + '-' + g.slice(2) : signo(lec, g, azar);
    }
  };

  // Palabras que solo usan teclas ya aprendidas.
  const listas = new WeakMap();
  G.palabrasDe = lec => {
    if (!listas.has(lec)) listas.set(lec, [...new Set(lec.isla.palabras)].filter(p => [...p].every(c => lec.teclas.includes(c))));
    return listas.get(lec);
  };

  // Números de dos a cuatro cifras, solo con las ya aprendidas.
  G.numero = (lec, historial, azar = Math.random) => {
    const cifras = { nuevas: lec.nuevas, teclas: lec.teclas.filter(k => /[0-9]/.test(k)) };
    for (;;) {
      const n = Array.from({ length: 2 + Math.floor(azar() * 3) }, () => G.tecla(cifras, historial, azar)).join('');
      if (!/^0|69|666/.test(n)) return n;
    }
  };

  G.palabra = (lec, historial, azar = Math.random) => {
    if (lec.isla.conNumeros && azar() < (lec.nuevas.some(k => /[0-9]/.test(k)) ? .6 : .15)) return G.numero(lec, historial, azar);
    let lista = G.palabrasDe(lec);
    // La mitad de las veces se parte de una tecla nueva: así salen todas por igual, aunque tengan pocas palabras.
    if (lec.isla.sinGrupos && lec.nuevas.length && azar() < .5) {
      const k = elegir(lec.nuevas, lec.nuevas.map(n => peso(n, historial)), azar), con = lista.filter(p => p.includes(k));
      if (con.length) return signo(lec, elegir(con, con.map(() => 1), azar), azar);
    }
    if (lista.length < 8) return G.grupo(lec, historial, azar);
    return signo(lec, elegir(lista, lista.map(p =>
      Math.max(...[...p].map(c => peso(c, historial))) * (p.includes('-') && lec.nuevas.includes('-') ? 8 : [...p].some(c => lec.nuevas.includes(c)) ? (lec.isla.sinGrupos ? 6 : 2) : 1)), azar), azar);
  };

  const juntar = (n, crear) => {
    const r = [];
    while (r.length < n) { const x = crear(r.length); if (x !== r[r.length - 1]) r.push(x); }
    return r;
  };

  // Mezcla grupos sueltos (para fijar la tecla) y palabras reales (para fijar el ritmo).
  G.linea = (lec, historial, n, azar = Math.random) =>
    juntar(n, i => i % 3 === 0 && !lec.isla.sinGrupos ? G.grupo(lec, historial, azar) : G.palabra(lec, historial, azar)).join(' ');

  G.explora = lec => {
    const teclas = lec.muestra || lec.nuevas, [a, b] = teclas;
    if (teclas.length > 2) return [...teclas, ...teclas, ...teclas.slice().reverse()].join('');
    return a + b + a + b + a + a + b + b + a + b;
  };

  G.frases = (lec, n, azar = Math.random) => {
    const f = lec.isla.frases.slice();
    if (lec.isla.frasesEnOrden) return f.slice(0, n);
    for (let i = f.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [f[i], f[j]] = [f[j], f[i]]; }
    return f.slice(0, n);
  };
}
