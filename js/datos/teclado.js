/* Distribución española (ISO). Para otra distribución basta con añadir otro mapa. */
window.AN = window.AN || {};
{
  // Dedos: 0 meñique izq · 1 anular izq · 2 corazón izq · 3 índice izq · 4 pulgar · 5 índice dcho · 6 corazón dcho · 7 anular dcho · 8 meñique dcho
  const t = (tecla, dedo) => ({ tecla, etiqueta: tecla.toUpperCase(), dedo, ancho: 1 });
  const m = (etiqueta, ancho) => ({ tecla: null, etiqueta, dedo: null, ancho });
  const fila = (letras, dedos) => [...letras].map((c, i) => t(c, +dedos[i]));

  AN.teclado = {
    filas: [
      [...fila("º1234567890'¡", '0012335567888'), m('⌫', 2)],
      [m('Tab', 1.5), ...fila('qwertyuiop`+', '012335567888'), m('Intro', 1.5)],
      [m('Bloq', 1.75), ...fila('asdfghjklñ´ç', '012335567888'), m('', 1.25)],
      [{ ...m('Mayús', 1.25), id: 'mayus-i', dedo: 0 }, ...fila('<zxcvbnm,.-', '00123355678'), { ...m('Mayús', 2.75), id: 'mayus-d', dedo: 8 }],
      [m('', 4.25), { tecla: ' ', etiqueta: 'Espacio', dedo: 4, ancho: 6.5 }, m('', 4.25)],
    ],
    dedos: ['meñique izquierdo', 'anular izquierdo', 'corazón izquierdo', 'índice izquierdo', 'pulgar',
      'índice derecho', 'corazón derecho', 'anular derecho', 'meñique derecho'],
  };
  // Nombre de las teclas que cuesta reconocer por su símbolo.
  AN.nombreTecla = k => ({ ' ': 'Espacio', ',': 'Coma', '.': 'Punto', '-': 'Guion', '´': 'Tilde', '⇧': 'Mayúsculas' })[k] || k.toUpperCase();
  AN.teclado.dedoDe = {};
  AN.teclado.filas.flat().forEach(k => { if (k.tecla) AN.teclado.dedoDe[k.tecla] = k.dedo; });

  /* Cómo se escribe cada carácter: uno o dos pasos, cada uno con su tecla y si lleva Mayús. */
  const CON_MAYUS = { '?': "'", '¿': '¡', '!': '1', ':': '.', '%': '5', '(': '8', ')': '9' };
  const TILDE = '\u0301', DIERESIS = '\u0308';
  AN.pasos = c => {
    const letra = x => ({ tecla: x.toLowerCase(), mayus: x !== x.toLowerCase() });
    if (CON_MAYUS[c]) return [{ tecla: CON_MAYUS[c], mayus: true }];
    const [base, marca] = c.normalize('NFD');
    if (marca === TILDE || marca === DIERESIS) return [{ tecla: '´', mayus: marca === DIERESIS }, letra(base)];
    return [letra(c)];
  };
  // Mayús se pulsa con la mano contraria a la de la letra.
  AN.mayusPara = tecla => AN.teclado.dedoDe[tecla] < 4 ? 'mayus-d' : 'mayus-i';
  AN.explicar = (c, desde = 0) => AN.pasos(c).slice(desde).map(p =>
    (p.mayus ? `Mayús ${AN.mayusPara(p.tecla) === 'mayus-d' ? 'derecha' : 'izquierda'} + ` : '') + AN.nombreTecla(p.tecla)).join(' y después ');
  // Para el historial, todas las mayúsculas cuentan como una habilidad, y todas las tildes como otra.
  const vistas = new Map();
  AN.habilidad = c => {
    if (!vistas.has(c)) { const p = AN.pasos(c); vistas.set(c, p.length > 1 ? '´' : CON_MAYUS[c] ? c : p[0].mayus ? '⇧' : c); }
    return vistas.get(c);
  };
  AN.HABILIDADES = [...Object.keys(AN.teclado.dedoDe), '⇧', ...Object.keys(CON_MAYUS)];

  /* Convierte los eventos del teclado en caracteres. La tilde llega de formas distintas según el sistema:
     «Dead» + vocal, «Dead» + vocal ya acentuada, o vocal en plena composición. Devuelve
     { c } al completar un carácter, { tilde: true } al pulsar la tilde, o null si no hay nada que tratar. */
  AN.crearTraductor = avisar => {
    let marca = null;
    const T = {
      pendiente: () => marca !== null, limpiar: () => { marca = null; },
      leer: e => {
        let c = e.key;
        if (e.code === 'Semicolon' && c.toLowerCase() !== 'ñ') { c = e.shiftKey ? 'Ñ' : 'ñ'; avisar('Tu ordenador no está en teclado español: la Ñ sale como otra tecla.'); }
        const otra = e.code === 'Quote' && (c === "'" || c === '"');
        if (otra) avisar('Tu ordenador no está en teclado español: la tilde sale como otra tecla.');
        if (c === 'Dead' || otra || (e.code === 'Quote' && '´¨'.includes(c))) { marca = e.code === 'BracketLeft' ? '\u0300' : e.shiftKey ? DIERESIS : TILDE; return { tilde: true }; }
        if ([...c].length !== 1 && /^Key[A-Z]$/.test(e.code) && (e.isComposing || c === 'Process' || c === 'Unidentified')) c = e.shiftKey ? e.code[3] : e.code[3].toLowerCase();
        if ([...c].length !== 1) return null;
        if ('´¨`'.includes(c)) { marca = null; return null; }
        if (e.getModifierState('CapsLock') && c.toLowerCase() !== c.toUpperCase()) { avisar('Tienes puesto Bloq Mayús. Púlsalo para quitarlo.'); c = e.shiftKey ? c.toUpperCase() : c.toLowerCase(); }
        if (marca && /[aeiou]/i.test(c)) c = (c + marca).normalize('NFC');
        marca = null; return { c };
      },
    };
    return T;
  };
}
