'use strict';
(function () {
  const M = Motor;
  const $ = (id) => document.getElementById(id);
  const P = $('pantalla'), menu = $('menu');
  const DEMO = new URLSearchParams(location.search).has('demo');

  // ---------- Dibujos ----------
  const D = {
    casa: 'M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4z', calendario: 'M4 6.5h16V20H4zM4 11h16M8.5 4v4M15.5 4v4',
    meta: 'M6 21V4M6 5h12l-3 4 3 4H6', atras: 'M19 12H5M11 6l-6 6 6 6', der: 'M9 5l7 7-7 7', izq: 'M15 5l-7 7 7 7',
    abajo: 'M6 9l6 6 6-6', arriba: 'M6 15l6-6 6 6', mas: 'M12 5v14M5 12h14', entra: 'M18 6 6 18M6 8v10h10',
    sale: 'M6 18 18 6M8 6h10v10', maletin: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', cesta: 'M3 10h18l-2 10H5zM8 10l3-6M16 10l-3-6',
    bus: 'M5 5h14v12H5zM5 11h14M8 17v3M16 17v3M8.5 14h.01M15.5 14h.01', recibo: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
    pesa: 'M7 7v10M17 7v10M4 9.5v5M20 9.5v5M7 12h10', repetir: 'M5 11a7 7 0 0 1 12-4l2 2M19 4v5h-5M19 13a7 7 0 0 1-12 4l-2-2M5 20v-5h5',
    feliz: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8.5 10h.01M15.5 10h.01M8 14q4 4 8 0', bolos: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M11 8h.01M14.5 9h.01M12 12h.01',
    ok: 'M5 12.500l4.500 4.500L19 7.500', grupo: 'M9 5a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M3 20q.5-6 6-6t6 6M16 5.500a3 3 0 0 1 0 6M17 14.500q3.500.8 4 5.500', enviar: 'M12 15V4M8 8l4-4 4 4M5 13v7h14v-7', persona: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 20q1-6 7-6t7 6', puntos: 'M6 12h.01M12 12h.01M18 12h.01',
    llave: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12l8-8M16 7l3 3', rayo: 'M13 3 5 14h6l-1 7 8-11h-6z', gota: 'M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12z',
    fuego: 'M12 3q6 5 6 11a6 6 0 0 1-12 0q0-3 2-5 1 3 3 3 2-4 1-9z', wifi: 'M4 10q8-7 16 0M7 13.5q5-4 10 0M10 17q2-1.500 4 0', tel: 'M8 3h8v18H8zM11 18h2',
    edificio: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3', calc: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
    carnet: 'M3 6h18v12H3zM7 10h3v3H7zM13 10h5M13 14h5', chat: 'M4 5h16v11H10l-5 4v-4H4z', nota: 'M9 18V5l10-2v13M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0M19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0',
    reloj: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4.500l3 2', avion: 'M21 4 3 11l6 3 3 6zM9 14l4-4',
    alerta: 'M12 4 2.500 20h19zM12 10v4.500M12 17.300v.01', ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4', devuelve: 'M9 7 4 12l5 5M4 12h11a5 5 0 0 0 5-5V5', ahorro: 'M4 8h16v12H4zM8 8V4h8v4M12 11v5M9.500 14l2.500 2.500 2.500-2.500',
  };
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (t, a, ...h) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); e.append(...h); return e; };
  const ico = (n, s = 22) => sv('svg', { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, sv('path', { d: D[n] || D.puntos }));
  const cuadro = (n) => { const s = el('span', 'ic'); s.append(ico(n)); return s; };
  function iconoGasto(n, grupo) {
    const r = [[/alquiler|renta/i, 'llave'], [/electric|luz/i, 'rayo'], [/agua/i, 'gota'], [/^gas$/i, 'fuego'], [/internet|wifi/i, 'wifi'], [/tel[eé]fono|m[oó]vil/i, 'tel'], [/despacho|oficina/i, 'edificio'], [/gestor|asesor/i, 'calc'], [/aut[oó]nomo/i, 'carnet'], [/gpt|claude/i, 'chat'], [/spotify|m[uú]sica/i, 'nota']].find((x) => x[0].test(n));
    const g = M.GRUPOS.find((x) => x.id === grupo);
    return r ? r[1] : g ? g.icono : 'puntos';
  }

  // ---------- Piezas. Todo texto entra como texto, nunca como HTML ----------
  function el(t, c, x) { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  const bot = (c, x, fn) => { const b = el('button', c, x); b.type = 'button'; b.onclick = fn; return b; };
  const fila = (a, b, c) => { const f = el('div', 'fila' + (c ? ' ' + c : '')); f.append(el('span', '', a), el('b', '', b)); return f; };
  const caja = (c, ...h) => { const d = el('div', 'caja ' + c); d.append(...h); return d; };
  const op = (n, i, fn) => { const b = bot('op', '', fn); b.append(cuadro(i), el('span', 't', n)); return b; };
  const dinero = (c, m) => (c / 100).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' }) + (m === 'USD' ? ' US$' : ' €');
  const corto = (c) => dinero(c).replace(',00 ', ' ');
  const editar = (c) => (c ? (c / 100).toFixed(2).replace('.', ',') : '');
  const fecha = (d) => d.split('-').reverse().join('/');
  const nomMes = (m, anio = true) => { const t = new Date(+m.slice(0, 4), +m.slice(5) - 1, 1).toLocaleDateString('es-ES', { month: 'long' }); return anio ? t[0].toUpperCase() + t.slice(1) + ' ' + m.slice(0, 4) : t; };
  const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
  function campo(t, v, ph, tipo) {
    const l = el('label', 'campo'), s = el('span', '', t), i = el('input');
    if (tipo === 'num') { i.className = 'num'; i.inputMode = 'decimal'; } else i.type = tipo || 'text';
    i.value = v || ''; i.placeholder = ph || ''; i.maxLength = 100; i.autocomplete = 'off'; l.append(s, i);
    return { l, i, s };
  }
  const elige = (t, ops, v) => { const l = el('label', 'campo', t), s = el('select'); ops.forEach(([k, n]) => { const o = el('option', '', n); o.value = k; s.append(o); }); s.value = v; l.append(s); return { l, i: s }; };
  const marca = (t, v) => { const l = el('label', 'check'), i = el('input'); i.type = 'checkbox'; i.checked = !!v; l.append(i, el('span', '', t)); return { l, i }; };
  const fallo = (...c) => { const e = el('p', 'error'); e.setAttribute('role', 'alert'); c.forEach((x) => x && x.i.addEventListener('input', () => (e.textContent = ''))); return e; };
  let reloj;
  function avisar(t, ms = 4200) { clearTimeout(reloj); $('aviso').textContent = t; reloj = setTimeout(() => ($('aviso').textContent = ''), ms); }

  // ---------- Datos: copia local, cola de envíos y hoja de Google ----------
  const VERSION = 20; // La misma que en sw.js
  const K = DEMO ? 'demo-' : '1ccb-';
  const guarda = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); return true; } catch { return false; } };
  const lee = (k) => { try { return JSON.parse(localStorage.getItem(K + k)); } catch { return null; } };
  const URL_OK = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/;
  let enlace = DEMO ? 'demo' : lee('enlace'), base = lee('base'), cola = lee('cola') || [], E = null, enviando = false;

  function aplicar() {
    if (!base) { E = null; return; }
    E = JSON.parse(JSON.stringify(base));
    cola.forEach((o) => {
      if (o.accion === 'mov' && !E.movs.some((m) => m.id === o.mov.id)) E.movs.push(o.mov);
      if (o.accion === 'anular') { const m = E.movs.find((x) => x.id === o.id); if (m) m.anulado = true; }
      if (o.accion === 'config') E.config = { ...o.config, version: E.config.version };
    });
  }
  async function pedir(q) {
    if (DEMO) return demo(q);
    const c = new AbortController(), t = setTimeout(() => c.abort(), 45000);
    try {
      const r = await fetch(enlace, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(q), signal: c.signal });
      return await r.json();
    } finally { clearTimeout(t); }
  }
  const recibir = (r) => { base = { config: r.config, movs: r.movs }; guarda('base', base); };
  function anotar(o) {
    cola.push(o);
    if (!guarda('cola', cola)) avisar('Este móvil no deja guardar datos. No cierres la app hasta que se envíe.');
    aplicar();
    sincronizar();
  }
  async function sincronizar() {
    if (enviando || !enlace) return;
    enviando = true;
    try {
      do {
        const o = cola[0];
        const q = !o ? { accion: 'leer' } : o.accion === 'config' ? { ...o, config: { ...o.config, version: base.config.version } } : o;
        const r = await pedir(q);
        if (r.config) recibir(r);
        if (r.error) {
          if (!o) throw Error(r.detalle || r.error);
          if (r.error === 'fallo' && /lock|bloqueo|tiempo|timeout|service|servicio/i.test(r.detalle || '')) throw Error(r.detalle);
          if (r.error !== 'version') {
            cola.shift(); guarda('cola', cola);
            avisar(r.error === 'repetido' ? 'Ese pago ya estaba registrado. No se ha duplicado.' : 'No se guardó: ' + (r.detalle || r.error), 8000);
          }
        } else if (o) { cola.shift(); guarda('cola', cola); }
      } while (cola.length);
      aplicar();
      if (!ocupada) pintar();
      cambioDelDia();
    } catch (e) {
      aplicar();
      if (!E) conectar('No pude leer tu hoja. Revisa el enlace y la conexión.');
      else if (cola.length) avisar('Sin conexión. Se guardará en tu hoja cuando vuelva.');
    } finally { enviando = false; }
  }
  // Cambio oficial del día. La consulta no envía ningún dato tuyo. Si falla, se mantiene el último.
  async function leerCambio() {
    const trae = async (u, leer) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); try { const r = await fetch(u, { credentials: 'omit', signal: c.signal }); if (!r.ok) throw Error(); const x = leer(await r.text()); if (!(x.v > 0.5 && x.v < 1.6) || !/^20\d\d-\d\d-\d\d$/.test(x.f)) throw Error(); return x; } finally { clearTimeout(t); } };
    try { return await trae('https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR', (t) => { const j = JSON.parse(t); return { v: j.rates.EUR, f: j.date }; }); }
    catch { return trae('https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?lastNObservations=1&format=csvdata&detail=dataonly', (t) => { const c = t.trim().split(/\r?\n/).pop().split(','); return { v: 1 / Number(c[c.length - 1]), f: c[c.length - 2] }; }); }
  }
  let mirando = false;
  async function cambioDelDia() {
    if (mirando || !E || E.config.cambioAuto === false || lee('cambioDia') === hoy()) return;
    mirando = true;
    try {
      const x = await leerCambio(), n = Math.round(x.v * 10000); guarda('cambioDia', hoy());
      if (E.config.cambioAuto !== false && (E.config.cambio !== n || E.config.cambioFecha !== x.f)) { cambiar((k) => { k.cambio = n; k.cambioFecha = x.f; }); const t = P.querySelector('h1'); if (!ocupada) pintar(); else if (t && t.textContent === 'Ajustes') { const y = scrollY; ajustes(); scrollTo(0, y); } }
    } catch { /* Se intentará al volver a abrir la app. */ } finally { mirando = false; }
  }
  const cambiar = (fn) => { const c = JSON.parse(JSON.stringify(E.config)); fn(c); anotar({ accion: 'config', config: c }); };
  function mover(m) {
    const f = m.fecha || hoy();
    anotar({ accion: 'mov', mov: { id: uid(), fecha: f, mes: m.mes || f.slice(0, 7), grupo: '', concepto: '', base: 0, iva: 0, irpf: 0, reserva: 0, ref: '', eur: M.aEur(E.config, m.importe, m.cuenta), anulado: false, ...m } });
  }
  const cuenta = (pais) => E.config.cuentas.find((c) => c.pais === pais) || E.config.cuentas[0];

  // ---------- Navegación ----------
  let ocupada = false, volver = null, abierto = null, tab = 0;
  function pantalla(n, t, atras, form) {
    tab = n; ocupada = !!form; volver = atras || null;
    P.replaceChildren(); menu.hidden = !E; menu.dataset.n = n;
    menu.querySelectorAll('button').forEach((b, i) => (i === n ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    if (!t) return;
    const c = el('div', 'cab'), h = el('h1', '', t); h.tabIndex = -1;
    if (atras) { const b = bot('redondo', '', atras); b.setAttribute('aria-label', 'Atrás'); b.append(ico('atras')); c.append(b); }
    c.append(h); P.append(c);
    if (form !== 'quieto') { scrollTo(0, 0); h.focus({ preventScroll: true }); }
    return c;
  }
  let actual = () => inicio();
  const pintar = () => { const y = scrollY; actual(); scrollTo(0, y); };
  const ir = (fn) => { actual = fn; fn(); scrollTo(0, 0); };
  ['casa|Inicio', 'calendario|Resumen', 'reloj|Próximos', 'grupo|Piso', 'meta|Goal', 'ajustes|Ajustes'].forEach((x, i) => {
    if (!i) { const s = el('span'); s.id = 'capsula'; menu.append(s); }
    const [d, n] = x.split('|'), b = bot('', '', () => ir([() => inicio(), resumen, proximos, piso, goal, ajustes][i]));
    b.append(ico(d, 24), n); menu.append(b);
  });

  // ---------- Conexión ----------
  function conectar(msg) {
    pantalla(0, '1CCB Finance', null, true);
    const c = campo('Enlace de Apps Script', '', 'https://script.google.com/…/exec'), e = fallo(c), b = bot('principal', 'Conectar', async () => {
      const u = c.i.value.trim();
      if (!URL_OK.test(u)) { e.textContent = 'El enlace empieza por https://script.google.com y termina en /exec.'; return; }
      b.disabled = true; b.textContent = 'Conectando…'; enlace = u;
      try {
        const r = await pedir({ accion: 'leer' });
        if (r.error) throw Error(r.detalle || r.error);
        recibir(r); guarda('enlace', u); aplicar(); ir(() => inicio());
      } catch { enlace = lee('enlace'); b.disabled = false; b.textContent = 'Conectar'; e.textContent = 'No pude leer tu hoja con ese enlace. Comprueba que lo copiaste entero y que tienes conexión.'; }
    });
    c.i.inputMode = 'url'; c.i.maxLength = 300; e.textContent = msg || '';
    P.append(el('p', '', 'Pega el enlace una sola vez en este iPhone. No lo compartas: quien lo tenga puede ver tus finanzas.'), c.l, e, b);
  }

  // ---------- Inicio ----------
  function montana(g) {
    const d = 'M20 156Q66 152 90 128T150 108T215 72T290 34', m = E.config.meta;
    const b = sv('path', { d, fill: 'none', stroke: '#3d7a69', 'stroke-width': 5, 'stroke-linecap': 'round' }), L = b.getTotalLength ? b.getTotalLength() : 320;
    const t = (n) => L * Math.max(0, Math.min(1, n / m)), a = b.getPointAtLength(t(g.total)), z = b.getPointAtLength(t(g.final));
    const cara = sv('g', { class: 'cara' }, sv('circle', { cy: -20, r: 19, fill: '#cefa87' }), sv('ellipse', { cx: -6, cy: -23, rx: 2.2, ry: 3.6, fill: '#113e34' }), sv('ellipse', { cx: 6, cy: -23, rx: 2.2, ry: 3.6, fill: '#113e34' }), sv('path', { d: 'M-8 -15Q0 -7 8 -15', fill: 'none', stroke: '#113e34', 'stroke-width': 2.5, 'stroke-linecap': 'round' }));
    const s = sv('svg', { viewBox: '0 0 320 172', 'aria-hidden': 'true' }, sv('path', { d: 'M0 172V158Q60 156 90 128T150 108T215 72T290 34L320 60V172Z', fill: '#1b5446' }), b);
    if (g.total > 0) s.append(sv('path', { d, fill: 'none', stroke: '#cefa87', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': t(g.total) + ' ' + L * 2 }));
    s.append(sv('path', { d: 'M290 34V6L312 14L290 22', fill: '#EF9F27', stroke: '#ebf6f1', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
    if (g.final > g.total) s.append(sv('circle', { cx: z.x, cy: z.y, r: 8, fill: '#113e34', stroke: '#8ce7bb', 'stroke-width': 3 }));
    s.append(sv('g', { transform: `translate(${a.x} ${a.y})` }, cara));
    return s;
  }
  const bola = (n, v, k, fn, color) => {
    const c = fn ? bot('bola ' + k, '', fn) : el('div', 'bola ' + k), o = el('span', 'aro'), t = el('strong', '', v), m = el('span', 'nom', n);
    t.style.setProperty('--n', Math.max(7, v.length)); o.append(t); c.append(o, m);
    if (fn) { const h = el('span', 'suave', ' ›'); h.setAttribute('aria-hidden', 'true'); m.append(h); c.setAttribute('aria-label', n + ', ' + v + '. Ver detalle'); }
    const q = (color || []).filter((y) => /^#[0-9a-f]{6}$/i.test(y)); if (q.length) { o.style.background = q.length > 1 ? `linear-gradient(${q[0]},${q[1]})` : q[0]; o.style.color = '#fff'; }
    return c;
  };
  // Lista de conjuntos que se abren al tocarlos. Se usa en Inicio y en el resumen de cada mes.
  function plegables(xs, otra) {
    const l = el('div', 'lista');
    xs.forEach((g) => {
      const o = abierto === g.id, k = bot('op', '', () => { abierto = o ? null : g.id; const y = scrollY; otra(); scrollTo(0, y); const z = [...P.querySelectorAll('[data-g]')].find((b) => b.dataset.g === g.id); if (z) z.focus({ preventScroll: true }); });
      k.dataset.g = g.id; k.setAttribute('aria-expanded', o); k.append(cuadro(g.icono), el('span', 't', g.nombre), el('b', '', dinero(g.total)), ico(o ? 'arriba' : 'abajo', 18)); l.append(k); if (!o) return;
      const x = el('div', 'dentro'); g.movs.forEach((m) => { const f = fila(m.concepto + ' · ' + fecha(m.fecha).slice(0, 5), dinero(m.eur)), cp = M.comp(E).pagos.find((r) => (r.m || []).includes(m.id)); f.append(cp ? bot('', 'Ver', () => ir(() => verComp(cp.id))) : quitar(m)); x.append(f); }); if (g.extra) x.append(el('p', 'suave', g.extra)); l.append(x);
    });
    return l;
  }
  function inicio(salta) {
    pantalla(0);
    M.avisos(E, hoy()).forEach((a) => {
      const b = bot('falta', '', () => pago3(M.GRUPOS.find((g) => g.id === a.x.grupo), a.x, aInicio)), t = el('span', 't'), ya = a.fecha < hoy();
      t.append(el('strong', '', a.nombre), el('span', '', 'Faltan ' + dinero(a.falta) + ' en ' + a.cuenta + '. ' + (ya ? 'Se cobraba' : 'Se cobra') + ' el ' + +a.fecha.slice(8) + ' de ' + nomMes(a.fecha.slice(0, 7), false) + '.' + (ya ? ' Si ya está pagado, toca aquí para registrarlo.' : '')));
      b.append(ico('alerta', 30), t); P.append(b);
    });
    P.append(el('h2', '', 'Mi ahorro:'));
    const g = M.meta(E, hoy()), mes = hoy().slice(0, 7), h = bot('heroe', '', () => ir(goal)), r = el('span', 'fila');
    r.append(el('small', '', 'Ya tienes ' + corto(g.total)), el('small', '', 'Meta: ' + corto(E.config.meta)));
    h.append(el('small', '', 'En ' + nomMes(E.config.metaMes, false) + ' de ' + E.config.metaMes.slice(0, 4) + ' tendrías'), el('span', 'cifra', dinero(g.final)), montana(g), r);
    const d = el('div', 'dos'), a = bot('gran lima', '', ingreso), b = bot('gran bosque', '', pago);
    a.append(ico('entra', 26), 'Ingreso'); b.append(ico('sale', 26), 'Pago'); d.append(a, b);
    P.append(h, d);
    M.cierres(E, hoy()).slice(0, 1).forEach(({ mes: m, sobra }) => P.append(caja('verde', el('span', '', `En ${nomMes(m, false)} te sobraron ${dinero(sobra)} de Para ti. Traspasa ese dinero a tu cuenta de ahorro.`), bot('principal', 'Ya lo he pasado a ahorro', () => {
      mover({ tipo: 'ahorro', concepto: 'Sobrante de Para ti', cuenta: cuenta('ES').id, importe: sobra, mes: m });
      cambiar((c) => { c.cierres[m] = 'ahorro'; }); inicio(true); avisar(dinero(sobra) + ' más en tu ahorro');
    }), bot('segundo', 'Esta vez no', () => { cambiar((c) => { c.cierres[m] = 'no'; }); inicio(); }))));
    {
      P.append(el('h2', '', 'Mis finanzas:')); const s = M.saldos(E), x = caja('netos'), g = el('div', 'dos'), p = el('div', 'dos chicos');
      g.append(bola('Total', dinero(M.suma(s.cuentas, (c) => c.eur)), 'clara'), bola('Mi neto', dinero(s.neto), s.neto < 0 ? 'roja' : 'llena'));
      s.cuentas.forEach((c) => p.append(bola(c.nombre, dinero(c.saldo, c.moneda), '', null, c.color)));
      p.append(bola('IVA retenido', dinero(s.iva), 'iva', () => deudasIva()), bola('Me deben', dinero(M.suma(M.deudores(E), (y) => y.queda)), 'clara', () => deben(aInicio)));
      x.append(g, p);
      P.append(x);
    }
    const v = M.resumen(E, mes), ent = M.vivos(E).filter((m) => m.tipo === 'ingreso' && m.mes === mes && !M.esComp(m)), t = el('div', 'fila'), y = caja('netos', el('div', 'dos'));
    t.append(el('h2', '', 'Resumen ' + nomMes(mes, false) + ':'), bot('pildora', 'Ver resumen', () => ir(() => delMes(mes)))); P.append(t);
    y.firstChild.append(bola('Ingresado', dinero(M.suma(ent, (m) => m.eur)), 'clara'), bola('Gastado', dinero(v.gastado), 'llena'));
    const cap = M.capacidad(E, mes), verCap = abierto === 'capacidad', bc = bola('Capacidad de ahorro', dinero(cap.total), cap.total < 0 ? 'roja' : 'buena', () => { abierto = verCap ? null : 'capacidad'; const z = scrollY; inicio(); scrollTo(0, z); P.querySelector('[data-cap]').focus({ preventScroll: true }); });
    bc.dataset.cap = 1; bc.setAttribute('aria-expanded', verCap); y.append(bc);
    if (verCap) {
      const q = el('div', 'cuentas'), r = (n, i, s) => { if (i) q.append(fila(n, s + dinero(i))); }, z = fila('Capacidad de ahorro', dinero(cap.total)); z.lastChild.className = cap.total < 0 ? 'mal' : 'bien';
      r('Ingresado', cap.ingresado, '+'); r('IVA que cobraste', cap.iva, '-'); r('Gastado', cap.gastado, '-'); r('IVA que deduces', cap.deducido, '+'); r('Pagado con el IVA retenido', cap.reserva, '+'); q.append(z); y.append(q);
    }
    P.append(y);
    const cli = [...new Set(ent.map((m) => m.concepto))].map((n) => { const ms = ent.filter((m) => m.concepto === n), k = E.config.clientes.find((c) => c.nombre === n); return { id: 'e-' + n, nombre: n, icono: k ? k.icono : ms[0].grupo === 'devolucion' ? 'devuelve' : 'entra', total: M.suma(ms, (m) => m.eur), movs: ms }; });
    P.append(el('h2', '', 'Ingresos'), cli.length ? plegables(cli, () => inicio()) : el('p', 'suave', 'Aún no hay ingresos.'));
    const con = v.grupos.filter((k) => k.movs.length); P.append(el('h2', '', 'Gastos'), con.length ? plegables(con, () => inicio()) : el('p', 'suave', 'Aún no hay pagos.'));
    if (salta === true) P.querySelector('.cara').classList.add('salta');
  }
  const aInicio = () => ir(() => inicio());
  const hecho = (t) => { actual = () => inicio(); inicio(true); scrollTo(0, 0); avisar(t); };

  // ---------- Ingreso ----------
  function ingreso() {
    pantalla(0, 'Ingreso', aInicio, true); const d = el('div', 'uno');
    E.config.clientes.forEach((k) => d.append(op(k.nombre, k.icono, () => ingreso2(k))));
    d.append(op('Me deben', 'devuelve', () => deben(ingreso)), op('Otros', 'puntos', () => ingreso2(null))); P.append(d);
  }
  let volverDeben = null;
  function deben(desde) {
    if (typeof desde === 'function') volverDeben = desde;
    pantalla(0, 'Me deben', volverDeben || ingreso, true); const l = M.deudores(E);
    if (!l.length) P.append(el('p', 'suave', 'Ahora mismo nadie te debe dinero.'));
    else P.append(caja('verde', el('div', 'fila'))), P.lastChild.firstChild.append(el('span', '', 'En total'), el('strong', '', dinero(M.suma(l, (x) => x.queda))));
    M.comp(E).personas.forEach((q) => { const n = M.suma(l.filter((x) => x.persona === q.id), (x) => x.queda); if (!n) return; const k = op(q.nombre, 'grupo', () => persona(q, () => deben())); k.querySelector('.t').append(el('small', 'suave', 'Gastos compartidos')); k.append(el('b', '', dinero(n)), ico('der', 18)); P.append(k); });
    l.filter((x) => !x.comp).forEach((x) => {
      const c = caja(''), f = el('div', 'fila'), t = el('span', '', x.nombre), tarde = x.vence && x.vence < hoy();
      if (x.nota) t.append(el('span', 'suave nota', x.nota));
      if (x.vence) t.append(el('span', 'suave nota' + (tarde ? ' mal' : ''), (tarde ? 'Desde el ' : 'Para el ') + fecha(x.vence)));
      f.append(t, el('strong', '', dinero(x.queda))); const d = el('div', 'dos'), a = bot('principal', 'Ya me pagó', () => mePago(x)), b = bot('segundo', 'Editar', () => deudor(x));
      a.setAttribute('aria-label', 'Ya me pagó ' + x.nombre); b.setAttribute('aria-label', 'Editar ' + x.nombre); d.append(a, b); c.append(f, d); P.append(c);
    });
    P.append(bot('segundo', 'Agregar persona', () => deudor(null)));
  }
  function mePago(x, atras) {
    pantalla(atras ? 2 : 0, x.nombre, atras || deben, true); const c = campo('Cantidad (€)', editar(x.queda), '00,00 €', 'num'), f = campo('Fecha', hoy(), '', 'date'), e = fallo(c, f); f.i.max = hoy();
    P.append(c.l, el('p', 'suave', 'Entra en ' + cuenta('ES').nombre + ' sin IVA ni IRPF. Si te pagó solo una parte, cambia la cantidad.'), f.l, e, bot('principal', 'Confirmar', () => {
      const i = M.leer(c.i.value); if (!i) { e.textContent = 'Escribe una cantidad.'; return; }
      if (i > x.queda) { e.textContent = 'Solo te debe ' + dinero(x.queda) + '.'; return; }
      if (!fechaOk(f.i.value, e)) return;
      mover({ tipo: 'ingreso', grupo: 'devolucion', concepto: x.nombre + ' · me devolvió', cuenta: cuenta('ES').id, importe: i, ref: x.id, fecha: f.i.value });
      hecho(i === x.queda ? x.nombre + ' ya no te debe nada' : x.nombre + ' aún te debe ' + dinero(x.queda - i));
    }));
  }
  function deudor(x) {
    pantalla(0, x ? x.nombre : 'Me deben', deben, true); const n = campo('Nombre', x && x.nombre, 'Nombre'), q = campo('¿De qué? (opcional)', x && x.nota, 'Cena'), c = campo(x ? 'Lo que te debe ahora (€)' : 'Cantidad (€)', x ? editar(x.queda) : '', '00,00 €', 'num'), v = campo('¿Para cuándo? (opcional)', x && x.vence, '', 'date'), e = fallo(n, c);
    P.append(n.l, q.l, c.l, v.l, e, bot('principal', 'Guardar', () => {
      const i = M.leer(c.i.value), nn = n.i.value.trim(); if (!nn || !i) { e.textContent = 'Completa el nombre y la cantidad.'; return; }
      cambiar((k) => { k.deben = k.deben || []; const y = x && k.deben.find((z) => z.id === x.id), d = { nombre: nn, nota: q.i.value.trim(), vence: v.i.value }; if (y) Object.assign(y, d, { importe: y.importe - x.queda + i }); else k.deben.push({ id: uid(), importe: i, ...d }); }); deben(); avisar('Guardado');
    }));
    if (x) P.append(bot('segundo mal', 'Quitar de la lista', () => { cambiar((k) => { k.deben.find((z) => z.id === x.id).baja = true; }); deben(); avisar(x.nombre + ' ya no está en la lista'); }));
  }
  // x es un cobro de Próximos que ya llegó: al confirmarlo sale solo de esa lista.
  function ingreso2(k, x0) {
    pantalla(x0 ? 2 : 0, k ? k.nombre : 'Otros', x0 ? () => ir(proximos) : ingreso, true);
    let pais = k ? k.pais : 'ES', z, nom, gu; const chips = [];
    if (!k) {
      const d = el('div', 'dos'); [['ES', 'España'], ['EC', 'Ecuador']].forEach(([p, n]) => { const b = bot('chip', n, () => { pais = p; calc(); }); chips.push([b, p]); d.append(b); });
      nom = campo('Cliente', '', 'Nombre del cliente'); gu = marca('Guardarlo en mi lista');
      P.append(el('p', 'suave', '¿De dónde viene?'), d, nom.l, gu.l);
    }
    const c = campo('', k ? editar(k.base) : '', '00,00', 'num'), f = campo('Fecha', hoy(), '', 'date'), n = el('p', 'neto'), t = caja(''), e = fallo(c, nom, f), x = el('div');
    f.i.max = hoy(); x.append(el('p', 'suave', 'Neto para usar'), n);
    function calc() {
      const q = cuenta(pais), m = q.moneda; z = M.factura(E.config, M.leer(c.i.value), pais);
      chips.forEach(([b, p]) => b.setAttribute('aria-pressed', p === pais));
      c.s.textContent = pais === 'EC' ? 'Cantidad (US$)' : 'Base imponible (€)'; n.textContent = dinero(z.neto, m);
      const pc = (v) => String(v / 100).replace('.', ',') + ' %';
      t.replaceChildren(fila(pais === 'EC' ? 'IVA · sin aplicar' : 'IVA ' + pc(E.config.iva) + ' · se retiene', dinero(z.iva, m)), fila(pais === 'EC' ? 'IRPF · sin retención' : 'IRPF ' + pc(E.config.irpf) + ' · ya retenido', dinero(z.irpf, m)), fila('Llega a ' + q.nombre, dinero(z.banco, m)));
    }
    c.i.addEventListener('input', calc); calc(); P.append(c.l, x, t, f.l);
    const ya = k && M.vivos(E).find((m) => m.tipo === 'ingreso' && m.concepto === k.nombre && m.mes === hoy().slice(0, 7));
    if (ya) P.append(el('p', 'suave', `Ya registraste ${dinero(ya.eur)} de ${k.nombre} este mes. Sigue solo si es otro distinto.`));
    P.append(e, bot('principal', 'Confirmar', () => {
      const nn = k ? k.nombre : nom.i.value.trim();
      if (!nn) { e.textContent = 'Escribe el nombre del cliente.'; return; }
      if (!z.base) { e.textContent = 'Escribe la cantidad, por ejemplo 250,00.'; return; }
      if (!fechaOk(f.i.value, e)) return;
      const q = cuenta(pais), netoEur = M.aEur(E.config, z.neto, q.id), rep = M.reparto(E, hoy(), netoEur);
      mover({ tipo: 'ingreso', concepto: nn, cuenta: q.id, importe: z.banco, base: z.base, iva: z.iva, irpf: z.irpf, fecha: f.i.value, ref: x0 ? x0.id : '' });
      if (!k && gu.i.checked) cambiar((g) => g.clientes.push({ id: uid(), nombre: nn, icono: 'persona', base: z.base, pais }));
      plan(nn, z, q, rep);
    }));
  }
  function plan(nom, z, q, rep) {
    pantalla(0, 'Ingreso registrado', null, true);
    const n = el('p', 'neto', dinero(z.neto, q.moneda)), t = caja('', el('span', 'suave', 'Úsalo así' + (q.moneda === 'USD' ? ', en euros' : '')));
    rep.lineas.forEach((l) => t.append(fila(l.nombre, dinero(l.importe)))); if (rep.ahorro) t.append(fila('Pásalo a ahorro', dinero(rep.ahorro), 'bien'));
    P.append(el('p', 'suave', nom + ' · neto'), n, t);
    if (rep.ahorro) P.append(bot('principal', 'Ya lo he pasado a ahorro', () => {
      const imp = q.moneda === 'USD' ? M.redondo(rep.ahorro * 10000, E.config.cambio) : rep.ahorro;
      mover({ tipo: 'ahorro', concepto: 'Ahorro', cuenta: q.id, importe: imp, eur: rep.ahorro }); hecho(dinero(rep.ahorro) + ' más en tu ahorro');
    }));
    P.append(bot(rep.ahorro ? 'segundo' : 'principal', rep.ahorro ? 'Ahora no' : 'Listo', () => hecho('Ingreso registrado')));
  }
  function deduceOk(d, total, e) {
    const t = d.i.value.trim(), n = M.leer(t);
    if ((!t || n || /^0+([.,]0{1,2})?$/.test(t)) && n < total) return true;
    e.textContent = 'El IVA que deduces tiene que ser menor que la cantidad. Déjalo vacío si no hay.'; return false;
  }
  function fechaOk(v, e) {
    if (/^20\d\d-\d\d-\d\d$/.test(v) && v <= hoy() && v.slice(0, 7) >= E.config.inicio) return true;
    e.textContent = 'Elige una fecha entre ' + nomMes(E.config.inicio) + ' y hoy.'; return false;
  }

  // ---------- Pago ----------
  function pago() {
    pantalla(0, 'Pago', aInicio, true); const d = el('div', 'dos');
    M.GRUPOS.forEach((g) => d.append(op(g.nombre, g.icono, () => (g.libre ? pago3(g, null, pago) : pago2(g))))); P.append(d);
  }
  function pago2(g) {
    pantalla(0, g.nombre, pago, true); const mes = hoy().slice(0, 7), d = el('div', 'dos');
    const l = [...M.pendientes(E, mes).filter((x) => x.grupo === g.id), ...(g.id === 'iva' ? M.cuotasFuturas(E, mes) : [])];
    if (!l.length) P.append(el('p', 'suave', 'Aquí ya está todo pagado este mes.'));
    l.forEach((x) => d.append(op(x.nombre, iconoGasto(x.nombre, g.id), () => pago3(g, x, () => pago2(g)))));
    d.append(g.id === 'iva' ? op('Agregar cuota', 'mas', cuota) : op('Otro gasto', 'mas', () => pago3(g, null, () => pago2(g)))); P.append(d);
  }
  // Se abre al tocar «IVA retenido»: todas las cuotas sin pagar, de la más próxima a la más lejana.
  function deudasIva() {
    pantalla(0, 'Deudas de IVA', aInicio, true); const g = M.GRUPOS.find((x) => x.id === 'iva'), l = M.abiertos(E, 'cuotas').sort((a, b) => a.vence.localeCompare(b.vence));
    if (!l.length) P.append(el('p', 'suave', 'No tienes cuotas de IVA pendientes.'));
    else { const f = el('div', 'fila'); f.append(el('span', '', 'Pendiente en total'), el('strong', '', dinero(M.suma(l, (x) => x.importe)))); P.append(caja('verde', f)); }
    l.forEach((x) => {
      const f = el('div', 'fila'), t = el('span', '', x.nombre), tarde = x.vence < hoy(), b = bot('principal', 'Pagar', () => pago3(g, x, deudasIva));
      t.append(el('span', 'suave nota' + (tarde ? ' mal' : ''), (tarde ? 'Venció el ' : 'Vence el ') + fecha(x.vence))); f.append(t, el('strong', '', dinero(x.importe)));
      b.setAttribute('aria-label', 'Pagar ' + x.nombre); P.append(caja('', f, b));
    });
    P.append(bot('segundo', 'Agregar cuota', () => cuota(deudasIva)));
  }
  function cuota(desde) {
    const g = M.GRUPOS.find((x) => x.id === 'iva'), atras = typeof desde === 'function' ? desde : () => pago2(g); pantalla(0, 'Nueva cuota de IVA', atras, true);
    const n = campo('Nombre', '', '4T · Primera cuota'), v = campo('Vencimiento', '', '', 'date'), c = campo('Cantidad', '', '00,00 €', 'num'), r = marca('Se paga con el IVA retenido', true), e = fallo(n, v, c);
    P.append(n.l, v.l, c.l, r.l, e, bot('principal', 'Confirmar', () => {
      const i = M.leer(c.i.value); if (!n.i.value.trim() || !v.i.value || !i) { e.textContent = 'Completa el nombre, el vencimiento y la cantidad.'; return; }
      cambiar((k) => k.cuotas.push({ id: uid(), nombre: n.i.value.trim(), vence: v.i.value, importe: i, reserva: r.i.checked })); atras(); avisar('Cuota agregada');
    }));
  }
  function pago3(g, x, atras, mesFijo) {
    const tc = x && M.comp(E).tipos.find((t) => t.gasto === x.id); if (tc) return compartir(tc, null, atras);
    pantalla(tab, x ? x.nombre : g.nombre, atras, true);
    const pide = !x && !['super', 'transporte'].includes(g.id); let nom;
    if (g.id === 'parati') { const q = M.quedaParaTi(E, hoy().slice(0, 7)); P.append(el('p', 'suave', q < 0 ? 'Te has pasado ' + dinero(-q) + ' este mes' : 'Te quedan ' + dinero(q) + ' este mes')); }
    if (pide) { nom = campo('¿En qué?', '', g.id === 'parati' ? 'Cena' : 'Nombre del gasto'); P.append(nom.l); }
    const c = campo('Cantidad', x && !x.variable ? editar(x.importe) : '', '00,00 €', 'num'), f = campo('Fecha', hoy(), '', 'date'); f.i.max = hoy();
    const cu = E.config.cuentas.length > 1 ? elige('Sale de', E.config.cuentas.map((k) => [k.id, k.nombre + (k.moneda === 'USD' ? ' (US$)' : '')]), cuenta('ES').id) : null, dd = g.id === 'trabajo' ? campo('IVA que deduzco (€)', x ? editar(x.deduce) : '', '00,00 €') : null, e = fallo(nom, c, f, dd);
    P.append(c.l); if (dd) { dd.i.inputMode = 'decimal'; P.append(dd.l); } P.append(f.l); if (cu) P.append(cu.l);
    P.append(e, bot('principal', 'Confirmar', () => {
      const i = M.leer(c.i.value), nn = x ? x.nombre : pide ? nom.i.value.trim() : g.nombre;
      if (!nn) { e.textContent = 'Escribe en qué fue.'; return; }
      if (!i) { e.textContent = 'Escribe una cantidad.'; return; }
      if (!fechaOk(f.i.value, e)) return;
      const ded = dd ? M.leer(dd.i.value) : 0; if (dd && !deduceOk(dd, i, e)) return;
      const id = cu ? cu.i.value : cuenta('ES').id, eur = M.aEur(E.config, i, id), mes = mesFijo || f.i.value.slice(0, 7);
      if (x && M.vivos(E).some((m) => m.ref === x.id && (x.vence || m.mes === mes))) { e.textContent = 'Ese pago ya está registrado en ' + nomMes(mes) + '.'; return; }
      mover({ tipo: 'pago', grupo: g.id, concepto: nn, cuenta: id, importe: i, eur, fecha: f.i.value, mes, iva: ded, ref: x ? x.id : '', reserva: x && x.reserva ? Math.min(eur, M.saldos(E).iva) : 0 });
      hecho(nn + ' · ' + dinero(eur));
    }));
  }

  // ---------- Resumen ----------
  function resumen() {
    pantalla(1, 'Resumen');
    M.meses(E, hoy()).reverse().forEach((m) => {
      const r = M.resumen(E, m), b = bot('op', '', () => ir(() => delMes(m))), t = el('span', 't', nomMes(m));
      t.append(el('small', 'suave', 'Gastado ' + dinero(r.gastado)), el('small', 'bien', 'Ahorrado ' + dinero(r.ahorrado))); b.append(cuadro('calendario'), t, ico('der')); P.append(b);
    });
  }
  function delMes(mes) {
    pantalla(1, nomMes(mes), () => ir(resumen), 'quieto'); ocupada = false;
    const r = M.resumen(E, mes), act = mes === hoy().slice(0, 7), d = el('div', 'dos'), a = caja('', el('span', '', 'Gastado'), el('strong', '', dinero(r.gastado))), b = caja('verde', el('span', '', 'Ahorrado'), el('strong', '', dinero(r.ahorrado)));
    d.append(a, b); P.append(d, el('p', 'suave', 'Ingresos netos: ' + dinero(r.ingresado) + (r.deducido ? ' · IVA deducido: ' + dinero(r.deducido) : '')));
    const ps = M.pendientes(E, mes).filter((x) => act || x.clase === 'fijo' || x.vence.slice(0, 7) === mes), h = el('div', 'fila'), t = el('h2', '', 'Pendiente');
    h.append(t, el('b', '', ps.length ? '≈ ' + dinero(M.suma(ps, (x) => x.importe)) : '')); P.append(h);
    if (!ps.length) P.append(el('p', 'suave', 'Todo pagado este mes.'));
    else {
      const g = el('div', 'dos');
      ps.forEach((x) => { const c = el('div', 'pend'), k = bot('paga', 'Pagar', () => { pago3(M.GRUPOS.find((y) => y.id === x.grupo), x, () => ir(() => delMes(mes)), x.clase === 'fijo' ? mes : null); }); k.setAttribute('aria-label', 'Pagar ' + x.nombre);
        c.append(cuadro(iconoGasto(x.nombre, x.grupo)), el('span', '', x.nombre), el('b', '', (x.variable ? '≈ ' : '') + dinero(x.importe)));
        if (x.vence) c.append(el('span', 'suave' + (x.vence < hoy() ? ' mal' : ''), (x.vence < hoy() ? 'Venció el ' : 'Vence el ') + fecha(x.vence))); c.append(k); g.append(c); }); P.append(g);
    }
    if (act) { const q = M.cuotasFuturas(E, mes); if (q.length) P.append(caja('', el('span', 'suave', 'Próximas cuotas de IVA'), ...q.map((x) => fila(x.nombre + ' · ' + fecha(x.vence), dinero(x.importe))))); }
    P.append(el('h2', '', 'Pagado')); const con = r.grupos.filter((g) => g.movs.length).map((g) => ({ ...g, extra: act && ['super', 'transporte'].includes(g.id) ? 'Previsión para ' + nomMes(M.sigMes(mes), false) + ': ' + dinero(M.prevision(E, hoy(), g.id)) : '' }));
    P.append(con.length ? plegables(con, () => delMes(mes)) : el('p', 'suave', 'Aún no hay pagos.'));
    const otros = M.vivos(E).filter((m) => m.mes === mes && ['ingreso', 'ahorro'].includes(m.tipo));
    if (otros.length) { const x = el('div', 'lista'), y = el('div', 'dentro'); otros.forEach((m) => { const f = fila((m.tipo === 'ahorro' ? 'A ahorro' : m.concepto) + ' · ' + fecha(m.fecha).slice(0, 5), dinero(m.eur)); f.append(quitar(m)); y.append(f); }); x.append(y); P.append(el('h2', '', 'Ingresos y ahorro'), x); }
    if (act) { const q = M.quedaParaTi(E, mes); P.append(caja('', fila(q < 0 ? 'Te has pasado en Para ti' : 'Te queda de Para ti', dinero(Math.abs(q))), el('p', 'suave', 'Lo que sobre al acabar el mes te lo propondré para ahorro.'))); }
  }
  // Dos toques para anular: el primero avisa. El registro queda en la hoja marcado como anulado.
  function quitar(m) { const b = bot('', 'Deshacer', () => { if (b.dataset.ok) { anotar({ accion: 'anular', id: m.id }); pintar(); avisar('Deshecho: ' + m.concepto); } else { b.dataset.ok = 1; b.textContent = '¿Seguro?'; setTimeout(() => { delete b.dataset.ok; b.textContent = 'Deshacer'; }, 4000); } }); b.setAttribute('aria-label', 'Deshacer ' + m.concepto); return b; }

  // ---------- Próximos ----------
  function proximos() {
    pantalla(2, 'Próximos'); const u = M.futuro(E, hoy()), d = el('div', 'dos'), a = bot('gran lima', '', cobro1), b = bot('gran bosque', '', () => plan2(null));
    a.append(ico('entra', 26), 'Me van a pagar'); b.append(ico('sale', 26), 'Voy a pagar'); d.append(a, b); P.append(d);
    if (u.falta) P.append(caja('alerta', el('strong', '', 'Te faltarían ' + dinero(u.falta.importe)), el('span', '', 'En ' + u.cuenta + ', ' + (u.falta.nombre ? 'al pagar ' + u.falta.nombre : 'para los gastos obligatorios') + ', en ' + nomMes(u.falta.mes, false) + '. Solo cuento los cobros que has agregado aquí.')));
    const sinDinero = () => el('span', 'sin', 'Falta dinero');
    const linea = (x) => {
      const k = bot('cita', '', () => abre(x)), h = el('span', 'dia' + (x.eur < 0 ? '' : ' entra') + (x.tarde ? ' tarde' : '')), t = el('span', 't', x.nombre);
      if (x.sinDinero) t.append(' ', sinDinero());
      h.append(el('b', '', String(+x.fecha.slice(8))), el('small', '', nomMes(x.fecha.slice(0, 7), false).slice(0, 3)));
      if (x.mia != null) t.append(el('small', 'suave', 'Tu parte: ' + dinero(x.mia)));
      if (x.nota || x.tarde) t.append(el('small', x.tarde ? 'mal' : 'suave', x.tarde ? (x.eur < 0 ? 'Ya venció' : 'Aún no ha llegado') : x.nota));
      k.append(h, t, el('b', x.sinDinero ? 'mal' : x.eur < 0 ? '' : 'bien', (x.eur < 0 ? '-' : '+') + dinero(Math.abs(x.eur)))); return k;
    };
    if (u.atrasados.length) { const c = el('div', 'lista'); u.atrasados.forEach((x) => c.append(linea(x))); P.append(el('h2', '', 'Atrasados'), c, el('p', 'suave', 'No los sumo hasta que lleguen o les pongas otra fecha.')); }
    if (M.comp(E).personas.length) P.append(el('p', 'suave', 'Lo que te deben de gastos compartidos, si no tiene fecha, lo cuento a fin de mes.'));
    P.append(el('p', 'suave', 'Solo resto lo obligatorio, las cuotas de IVA y lo que agregas aquí. Comida, transporte y lo demás no están contados.'));
    u.lista.forEach((m, i) => {
      if (i > 1 && m.eventos.every((x) => x.clase === 'fijo' || x.clase === 'partes' || (i > 3 && x.clase === 'recurrente'))) { const f = fila(nomMes(m.mes) + ' · solo lo fijo', dinero(m.saldo), m.saldo < 0 ? 'mal' : ''); P.append(caja('', f)); return; }
      const c = el('div', 'lista'), f = el('div', 'final'), z = el('div', 'fila');
      const ini = fila('Empiezas con', dinero(m.inicial), 'aprox'); if (m.inicial < 0) ini.lastChild.className = 'mal'; c.append(ini);
      m.fijos.forEach((x) => { const y = fila(x.nombre, '-' + dinero(x.importe), 'aprox'); if (x.sinDinero) { y.firstChild.append(' ', sinDinero()); y.lastChild.className = 'mal'; } c.append(y); }); m.eventos.forEach((x) => c.append(linea(x)));
      z.append(el('span', '', 'Al acabar tendrías'), el('strong', m.saldo < 0 ? 'mal' : '', dinero(m.saldo))); f.append(z); if (m.caja !== m.saldo) f.append(fila('De ahí, en ' + u.cuenta, dinero(m.caja), m.caja < 0 ? 'mal suave' : 'suave')); if (m.iva) f.append(fila(m.saldo >= m.iva ? 'De ahí, IVA retenido' : 'IVA que deberías tener retenido', dinero(m.iva), 'suave'));
      c.append(f); P.append(el('h2', '', nomMes(m.mes)), c);
    });
  }
  function abre(x) {
    if (x.clase === 'partes') return ir(piso);
    if (x.clase === 'deben' && x.x.comp) return persona(M.comp(E).personas.find((q) => q.id === x.x.persona), () => ir(proximos));
    if (x.clase === 'deben') return mePago(x.x, () => ir(proximos));
    if (x.clase === 'fijo') return pago3(M.GRUPOS.find((g) => g.id === x.x.grupo), x.x, () => ir(proximos), x.fecha.slice(0, 7));
    if (x.clase === 'cuota') return pago3(M.GRUPOS.find((g) => g.id === 'iva'), x.x, () => ir(proximos));
    pantalla(2, x.nombre, () => ir(proximos), true); const y = x.x, c = caja(''), rec = x.clase === 'recurrente';
    if (x.clase === 'cobro' || rec) {
      const q = cuenta(y.pais), b = rec ? x.base : y.base, z = M.factura(E.config, b, y.pais); c.append(rec ? fila('Te pagan', (y.de && y.de < y.dia ? 'Del ' + y.de + ' al ' : 'El ') + y.dia + ' de cada mes') : fila('Te pagan el', fecha(y.vence))); if (rec) c.append(fila('Este pago', nomMes(x.mes))); if (y.nota) c.append(fila('Trabajo', y.nota)); if (y.trabajo) c.append(fila('Hecho el', fecha(y.trabajo)));
      c.append(fila('Neto', dinero(z.neto, q.moneda))); if (z.iva) c.append(fila('IVA retenido', dinero(z.iva, q.moneda))); c.append(fila('Llega a ' + q.nombre, dinero(z.banco, q.moneda)));
      P.append(c, bot('principal', 'Ya me pagaron', () => ingreso2({ nombre: y.nombre, pais: y.pais, base: b }, rec ? { id: y.id + ':' + x.mes } : y)), ...(rec ? [bot('segundo', 'Cambiar solo ' + nomMes(x.mes, false), () => soloMes(x))] : []), bot('segundo', rec ? 'Editar todos los meses' : 'Editar', () => cobro2(null, y)));
    } else {
      c.append(fila('Fecha', fecha(y.vence)), fila('Cantidad', dinero(y.importe))); if (y.nota) c.append(fila('Nota', y.nota));
      P.append(c, bot('principal', 'Ya lo pagué', () => pago3(M.GRUPOS.find((g) => g.id === 'personal'), y, () => ir(proximos))), bot('segundo', 'Editar', () => plan2(y)));
    }
  }
  // Cambia un ingreso fijo en un solo mes. Los demás siguen con la cantidad habitual.
  function soloMes(x) {
    const y = x.x, u = cuenta(y.pais), nm = nomMes(x.mes, false); pantalla(2, y.nombre, () => abre(x), true);
    const c = campo((y.pais === 'EC' ? 'Cantidad' : 'Base imponible') + ' de ' + nm + (y.pais === 'EC' ? ' (US$)' : ' (€)'), editar(x.base), '00,00', 'num'), r = caja(''), e = fallo(c);
    const calc = () => { const z = M.factura(E.config, M.leer(c.i.value), y.pais); r.replaceChildren(fila('Neto', dinero(z.neto, u.moneda))); if (y.pais !== 'EC') r.append(fila('IVA retenido', dinero(z.iva))); r.append(fila('Llega a ' + u.nombre, dinero(z.banco, u.moneda))); };
    const pone = (b) => { const t = { ...(y.meses || {}) }; if (b && b !== y.base) t[x.mes] = b; else delete t[x.mes]; guardaEn('recurrentes', y, { meses: t }); };
    c.i.addEventListener('input', calc); calc();
    P.append(c.l, r, el('p', 'suave', 'Solo cambia ' + nm + '. Los demás meses siguen igual, con ' + dinero(y.base, u.moneda) + '.'), e, bot('principal', 'Guardar', () => { const b = M.leer(c.i.value); if (!b) { e.textContent = 'Escribe la cantidad.'; return; } pone(b); }));
    if (x.propia) P.append(bot('segundo', 'Volver a la cantidad de siempre', () => pone(0)));
  }
  function futura(v, e) {
    if (/^20\d\d-\d\d-\d\d$/.test(v) && v >= hoy() && v.slice(0, 7) <= M.sigMes(hoy().slice(0, 7), 24)) return true;
    e.textContent = 'Elige una fecha desde hoy y hasta dentro de dos años.'; return false;
  }
  const quitaDe = (k, x) => bot('segundo mal', 'Quitar de la lista', () => { cambiar((c) => { c[k].find((y) => y.id === x.id).baja = true; }); ir(proximos); avisar(x.nombre + ' ya no está en la lista'); });
  const guardaEn = (k, x, d) => { cambiar((c) => { c[k] = c[k] || []; const y = x && c[k].find((z) => z.id === x.id); if (y) Object.assign(y, d); else c[k].push({ id: uid(), ...d }); }); ir(proximos); avisar('Guardado'); };
  function cobro1() {
    pantalla(2, '¿Quién te va a pagar?', () => ir(proximos), true); const d = el('div', 'uno');
    E.config.clientes.forEach((k) => d.append(op(k.nombre, k.icono, () => cobro2(k)))); d.append(op('Otros', 'puntos', () => cobro2(null))); P.append(d);
  }
  function cobro2(k, y) {
    pantalla(2, y ? y.nombre : k ? k.nombre : 'Otros', y ? () => ir(proximos) : cobro1, true); let pais = (y || k || { pais: 'ES' }).pais, nom; const chips = [];
    if (!k) { const d = el('div', 'dos'); [['ES', 'España'], ['EC', 'Ecuador']].forEach(([p, n]) => { const b = bot('chip', n, () => { pais = p; calc(); }); chips.push([b, p]); d.append(b); }); nom = campo('Cliente', y && y.nombre, 'Nombre del cliente'); P.append(d, nom.l); }
    const c = campo('', editar((y || k || {}).base), '00,00', 'num'), v = campo('¿Qué día te pagan?', y && y.vence, '', 'date'), rep = marca('Se repite todos los meses', y && y.dia), d1 = campo('Suele llegar desde el día (opcional)', y && y.de ? String(y.de) : '', '20'), d2 = campo('Como muy tarde, el día', y && y.dia ? String(y.dia) : '', '25'), q = campo('¿Qué trabajo es? (opcional)', y && y.nota, 'Sesión de fotos'), t = campo('¿Cuándo lo hiciste? (opcional)', y && y.trabajo, '', 'date'), r = caja(''), e = fallo(nom, c, v, t, d1, d2);
    [d1, d2].forEach((x) => { x.i.inputMode = 'numeric'; }); rep.l.hidden = !!y;
    const ver = () => { const o = rep.i.checked; d1.l.hidden = d2.l.hidden = !o; v.l.hidden = q.l.hidden = t.l.hidden = o; }; rep.i.onchange = ver; ver();
    function calc() {
      const u = cuenta(pais), z = M.factura(E.config, M.leer(c.i.value), pais); chips.forEach(([b, p]) => b.setAttribute('aria-pressed', p === pais)); c.s.textContent = pais === 'EC' ? 'Cantidad (US$)' : 'Base imponible (€)';
      r.replaceChildren(fila('Neto', dinero(z.neto, u.moneda))); if (pais !== 'EC') r.append(fila('IVA retenido', dinero(z.iva))); r.append(fila('Llega a ' + u.nombre, dinero(z.banco, u.moneda)));
    }
    c.i.addEventListener('input', calc); calc();
    P.append(c.l, r, rep.l, v.l, d1.l, d2.l, q.l, t.l, e, bot('principal', 'Guardar', () => {
      const nn = nom ? nom.i.value.trim() : k.nombre, b = M.leer(c.i.value); if (!nn || !b) { e.textContent = 'Completa el cliente y la cantidad.'; return; }
      if (rep.i.checked) {
        const ok = (x) => /^([1-9]|[12]\d|3[01])$/.test(x), a = d1.i.value.trim(), z = d2.i.value.trim();
        if (!ok(z) || (a && (!ok(a) || +a > +z))) { e.textContent = 'Escribe días del 1 al 31, y el primero no puede ser mayor que el último.'; return; }
        const m = hoy().slice(0, 7); guardaEn('recurrentes', y, { nombre: nn, pais, base: b, de: +a || 0, dia: +z, ...(y ? {} : { desde: +z < +hoy().slice(8) ? M.sigMes(m) : m }) }); return;
      }
      if (!futura(v.i.value, e)) return;
      guardaEn('cobros', y, { nombre: nn, pais, base: b, vence: v.i.value, nota: q.i.value.trim(), trabajo: t.i.value });
    })); if (y) P.append(quitaDe(y.dia ? 'recurrentes' : 'cobros', y));
  }
  function plan2(y) {
    pantalla(2, y ? y.nombre : 'Voy a pagar', () => ir(proximos), true); const n = campo('¿En qué?', y && y.nombre, 'Viaje'), c = campo('Cantidad (€)', y ? editar(y.importe) : '', '00,00 €', 'num'), v = campo('¿Cuándo?', y && y.vence, '', 'date'), q = campo('Nota (opcional)', y && y.nota, 'Vuelos y hotel'), e = fallo(n, c, v);
    P.append(n.l, c.l, v.l, q.l, e, bot('principal', 'Guardar', () => { const nn = n.i.value.trim(), i = M.leer(c.i.value); if (!nn || !i) { e.textContent = 'Completa en qué es y la cantidad.'; return; } if (!futura(v.i.value, e)) return; guardaEn('planes', y, { nombre: nn, importe: i, vence: v.i.value, nota: q.i.value.trim() }); }));
    if (y) P.append(quitaDe('planes', y)); else P.append(el('p', 'suave', 'Los gastos obligatorios y las cuotas de IVA que ya tienes salen solos en Próximos.'));
  }

  // ---------- Gastos compartidos ----------
  const dia = (d) => +d.slice(8) + ' ' + nomMes(d.slice(0, 7), false).slice(0, 3), rango = (r) => (r.d && r.h ? dia(r.d) + ' – ' + dia(r.h) : '');
  const queda = (r, i) => Math.max(0, (r.p[i] || 0) - M.cobradoComp(E, r, i)), pagoDe = (id) => M.comp(E).pagos.find((r) => r.id === id);
  // Abre el menú de compartir del iPhone (WhatsApp, Copiar…). Si no existe, copia el texto.
  async function enviar(t) {
    if (navigator.share) { try { await navigator.share({ text: t }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(t); avisar('Copiado. Pégalo en WhatsApp.'); }
    catch { const a = el('textarea', 'copia'); a.value = t; a.readOnly = true; P.append(a); a.select(); avisar('Mantén pulsado el texto para copiarlo.'); }
  }
  const mensaje = (r) => {
    const l = ['*' + r.n + '*' + (rango(r) ? ' (' + rango(r) + ')' : ''), 'Total: ' + dinero(r.tot) + (r.e || r.sf || r.su ? '' : ' · pagado el ' + dia(r.f)), ''];
    M.comp(E).personas.forEach((q) => { const p = r.p[q.id] || 0, f = queda(r, q.id); if (p || !r.solo) l.push(q.nombre + ': ' + (!p ? 'no le toca' : !f ? dinero(p) + ' ✅ pagado' : f < p ? dinero(p) + ' · faltan ' + dinero(f) : dinero(p))); });
    return l.join('\n');
  };
  function mensajeMes(mes) {
    const rs = M.comp(E).pagos.filter((r) => mesDe(r) === mes && !r.solo && !r.e).sort((a, b) => a.f.localeCompare(b.f)), l = ['*Resumen de ' + nomMes(mes, false) + ' ' + mes.slice(0, 4) + '*'];
    M.comp(E).personas.forEach((q) => {
      const s = rs.filter((r) => r.p[q.id]); if (!s.length) return; const f = M.suma(s, (r) => queda(r, q.id));
      l.push('', '*' + q.nombre + '*: ' + (f ? 'faltan ' + dinero(f) : 'todo pagado ✅'), ...s.map((r) => { const z = queda(r, q.id); return '· ' + r.n + (rango(r) ? ' (' + rango(r) + ')' : '') + ': ' + dinero(r.p[q.id]) + (!z ? ' ✅' : z < r.p[q.id] ? ', faltan ' + dinero(z) : ''); }));
    });
    return l.join('\n');
  }
  const leDebo = (q) => M.suma(M.creditos(E, q.id), (x) => x.i), saldoDe = (q) => M.suma(M.deudasComp(E).filter((x) => x.persona === q.id), (x) => x.queda) - leDebo(q);
  const mensajeDe = (q) => { const l = M.deudasComp(E).filter((x) => x.persona === q.id), s = saldoDe(q); return ['*' + q.nombre + '*', ...l.map((x) => '· ' + x.nota + (rango(x.r) ? ' (' + rango(x.r) + ')' : '') + ': ' + dinero(x.queda)), ...M.creditos(E, q.id).map((x) => '· ' + x.n + ': -' + dinero(x.i)), '*' + (s < 0 ? 'Te debo: ' + dinero(-s) : 'Total: ' + dinero(s)) + '*'].join('\n'); };
  const botEnviar = (t, clase, fn) => { const b = bot(clase + ' con', '', () => enviar(fn())); b.append(ico('enviar', 20), t); return b; };
  // ---------- Un cuadro por pago, con un círculo por persona ----------
  let deshacer = '';
  function tocaCirculo(r, q) {
    const k = (r.id || r.d) + q.id;
    if (!queda(r, q.id)) {
      if (deshacer !== k) { deshacer = k; setTimeout(() => { deshacer = ''; }, 4000); avisar('Toca otra vez para quitar el pago de ' + q.nombre + '.', 4000); return; }
      deshacer = ''; M.vivos(E).filter((m) => m.ref === 'c:' + r.id + ':' + q.id).forEach((m) => anotar({ accion: 'anular', id: m.id }));
      if ((r.x || {})[q.id]) cambiar((w) => { delete w.comp.pagos.find((y) => y.id === r.id).x[q.id]; }); piso(); avisar(q.nombre + ' vuelve a estar pendiente'); return;
    }
    if (!r.id) { r = { ...r, id: uid() }; cambiar((w) => { (w.comp.pagos = w.comp.pagos || []).push(r); }); }
    const n = queda(r, q.id); cobra(r, q.id, n, hoy()); piso(); avisar(q.nombre + ' te pasó ' + dinero(n));
  }
  const rentaVacia = (t, mes) => ({ id: '', t: t.id, n: t.nombre, e: 1, f: mes + '-01', d: mes + '-01', h: mes + '-' + new Date(+mes.slice(0, 4), +mes.slice(5), 0).getDate(), tot: t.total, p: { ...t.partes }, x: {}, v: {} });
  // La renta va en su mes; lo demás, en el mes en que se pagó.
  const mesDe = (r) => (r.t === 'renta' && r.d ? r.d : r.f).slice(0, 7);
  const cuandoPago = (r) => (r.e ? 'Aún sin pagar' : r.su ? 'Algo suelto' : r.sf ? 'Pagado, sin fecha' : 'Pagado el ' + dia(r.f));
  function pagosDe(mes) {
    const c = M.comp(E), t = c.tipos.find((x) => x.id === 'renta'), l = c.pagos.filter((r) => mesDe(r) === mes);
    if (t && mes === hoy().slice(0, 7) && !l.some((r) => r.t === 'renta')) l.push(rentaVacia(t, mes));
    return [...l.filter((r) => r.t === 'renta'), ...l.filter((r) => r.t !== 'renta')];
  }
  function cuadroPago(r) {
    const c = M.comp(E), ps = c.personas.filter((q) => r.p[q.id]), x = caja('pago'), z = el('div', 'fila'), t = el('span', 'fuerte', r.n), g = el('div', 'rentas'), todo = M.suma(ps, (q) => r.p[q.id]), f = M.suma(ps, (q) => queda(r, q.id)), b = el('div', 'dos');
    t.append(' ', el('small', 'suave', cuandoPago(r))); if (r.t !== 'renta' && rango(r)) t.append(el('small', 'suave nota', 'Factura ' + rango(r))); z.append(t, el('strong', '', dinero(r.tot)));
    ps.forEach((q) => { const y = queda(r, q.id), o = bola(q.nombre, dinero(y || r.p[q.id]), y ? 'raya' : 'clara', () => tocaCirculo(r, q)); o.querySelector('.suave').remove(); if (!y) o.querySelector('.aro').append(ico('ok', 20)); o.setAttribute('aria-pressed', !y); o.setAttribute('aria-label', r.n + ', ' + q.nombre + ', ' + dinero(y || r.p[q.id]) + (y ? ', pendiente' : ', ya te lo pasó')); g.append(o); });
    x.append(z, g); if (ps.length > 1) x.append(fila('Te han pasado', dinero(todo - f) + ' de ' + dinero(todo), 'suave'));
    if (r.e) x.append(bot('principal', 'Ya pagué los ' + corto(r.tot), () => compartir(c.tipos.find((y) => y.id === r.t), r.id ? r : null, () => ir(piso), mesDe(r))));
    b.append(botEnviar('Enviar', 'segundo gris', () => mensaje(r))); if (r.id && !r.e) { const y = bot('segundo gris', 'Detalle', () => ir(() => verComp(r.id))); y.setAttribute('aria-label', 'Detalle de ' + r.n); b.append(y); } else b.classList.add('uno'); x.append(b); return x;
  }
  function piso() {
    pantalla(3, 'Gastos compartidos'); const c = M.comp(E), m0 = hoy().slice(0, 7), n = bot('gran lima', '', elegirComp); n.append(ico('mas', 26), 'Registrar un pago'); P.append(n);
    const pon = (mes) => { const rs = pagosDe(mes); rs.forEach((r) => P.append(cuadroPago(r))); if (!rs.length) P.append(el('p', 'suave', 'Aún no hay pagos este mes.')); if (rs.some((r) => !r.solo && !r.e)) P.append(botEnviar('Enviar resumen de ' + nomMes(mes, false), 'principal', () => mensajeMes(mes))); };
    P.append(el('h2', 'mes', nomMes(m0).replace(/ \d+$/, ''))); pon(m0);
    const l = el('div', 'lista'); c.personas.forEach((q) => { const f = saldoDe(q), k = op(q.nombre, 'persona', () => persona(q, () => ir(piso))); if (f < 0) k.querySelector('.t').append(el('small', 'suave', 'Le debes')); k.append(el('b', f > 0 ? '' : f ? 'mal' : 'bien', f ? dinero(Math.abs(f)) : 'Al día'), ico('der', 18)); l.append(k); }); P.append(el('h2', 'mes', 'Cuentas'), l);
    const ms = [...new Set(c.pagos.map(mesDe))].filter((m) => m !== m0).sort().reverse().slice(0, 13); if (ms.length) P.append(el('h2', 'mes', 'Otros meses'));
    ms.forEach((mes) => {
      const id = 'piso-' + mes, o = abierto === id, k = bot('op', '', () => { abierto = o ? null : id; const y = scrollY; piso(); scrollTo(0, y); }), f = M.suma(pagosDe(mes), (r) => M.suma(c.personas, (q) => queda(r, q.id)));
      k.setAttribute('aria-expanded', o); k.append(el('span', 't', nomMes(mes)), el('b', f ? 'mal' : 'bien', f ? 'Faltan ' + dinero(f) : 'Todo pagado'), ico(o ? 'arriba' : 'abajo', 18)); P.append(k); if (o) pon(mes);
    });
    P.append(bot('segundo', 'Cambiar divisiones', divisiones));
  }
  function elegirComp() {
    pantalla(3, '¿Qué pagaste?', () => ir(piso), true); const d = el('div', 'dos'); M.comp(E).tipos.forEach((t) => d.append(op(t.nombre, t.icono, () => compartir(t)))); d.append(op('Otro', 'puntos', () => compartir({ id: 'otro', nombre: '', icono: 'puntos', grupo: 'casa' }))); P.append(d);
  }
  // Guarda un pago nuevo o corregido. Al corregir, anula los movimientos anteriores y escribe otros.
  function guardaComp(r, antes) {
    const t = M.comp(E).tipos.find((x) => x.id === r.t) || { grupo: 'casa' }, yo = M.propia(r), otros = r.tot - yo, mes = r.f.slice(0, 7), ms = [];
    if (antes) (antes.m || []).forEach((id) => anotar({ accion: 'anular', id }));
    if (!r.s) {
      const libre = t.gasto && !M.vivos(E).some((m) => m.ref === t.gasto && m.mes === mes), base = { tipo: 'pago', cuenta: cuenta('ES').id, fecha: r.f, mes };
      if (yo > 0) { const id = uid(); ms.push(id); mover({ ...base, id, grupo: t.grupo, concepto: r.n, importe: yo, iva: Math.min(r.iva || 0, yo), ref: libre ? t.gasto : '' }); }
      if (otros > 0) { const id = uid(); ms.push(id); mover({ ...base, id, grupo: 'adelanto', concepto: r.n + ' · parte de los demás', importe: otros, ref: 'c:' + r.id }); }
    }
    cambiar((c) => {
      const viejo = M.sigMes(hoy().slice(0, 7), -12), k = (c.comp.pagos = c.comp.pagos || []), i = k.findIndex((x) => x.id === r.id); r.m = ms; if (i < 0) k.push(r); else k[i] = r;
      // Lo cobrado hace más de un año sale de la lista para no llenar la hoja. Sus movimientos se conservan.
      c.comp.pagos = k.filter((x) => x.f.slice(0, 7) >= viejo || Object.keys(x.p).some((q) => queda(x, q)));
    });
  }
  const cobra = (r, i, importe, f) => mover({ tipo: 'ingreso', grupo: 'devolucion', concepto: M.comp(E).personas.find((q) => q.id === i).nombre + ' · ' + r.n, cuenta: cuenta('ES').id, importe, ref: 'c:' + r.id + ':' + i, fecha: f });
  function compartir(t, r, atras, mesR) {
    if (!r && !mesR) r = M.comp(E).pagos.filter((y) => y.e && y.t === t.id).sort((a, b) => a.d.localeCompare(b.d))[0];
    const igual = !t.partes, ps = M.comp(E).personas, m0 = mesR || hoy().slice(0, 7), pm = igual ? M.sigMes(m0, -1) : m0, fin = (m) => m + '-' + String(new Date(+m.slice(0, 4), +m.slice(5), 0).getDate());
    pantalla(3, r ? r.n : t.nombre || 'Otro gasto', atras || (r && !r.e ? () => ir(() => verComp(r.id)) : elegirComp), true);
    const nom = t.id === 'otro' ? campo('¿Qué es?', r && r.n, 'Bombillas') : null, c = campo('Total que pagaste (€)', r ? editar(r.tot) : editar(t.total), '00,00 €', 'num'), f = campo('¿Qué día lo pagaste?', r && !r.e ? r.f : hoy(), '', 'date'), d = campo('Factura desde', r ? r.d : t.id === 'otro' ? '' : pm + '-01', '', 'date'), h = campo('hasta', r ? r.h : t.id === 'otro' ? '' : fin(pm), '', 'date');
    const iva = t.iva ? campo('IVA que deduzco (€)', editar(r ? r.iva : t.iva), '00,00 €') : null, s = marca('Ya está descontado de mi saldo', r && r.s), yo = marca('Yo también estuve', !r || M.propia(r) > 0), e = fallo(nom, c, f, d, h, iva), mia = el('b'), st = {}, val = {}, ds = el('div', 'dos'); f.i.max = hoy(); ds.append(d.l, h.l); if (iva) iva.i.inputMode = 'decimal';
    if (nom) P.append(nom.l); P.append(c.l, f.l, ds, el('h2', '', igual ? '¿Quién estuvo?' : '¿Quién paga?')); if (igual) P.append(yo.l);
    const cuentas = () => { const tot = M.leer(c.i.value); if (igual) { const x = M.reparte(tot, ps.filter((q) => st[q.id].v !== 'no').map((q) => q.id), yo.i.checked); ps.forEach((q) => { val[q.id] = x[q.id] || 0; st[q.id].b.textContent = dinero(val[q.id]); }); } else ps.forEach((q) => { val[q.id] = st[q.id].v === 'no' ? 0 : M.leer(st[q.id].i.value); }); const mi = tot - M.suma(ps, (q) => val[q.id]); mia.textContent = dinero(mi); mia.className = mi < 0 ? 'mal' : ''; return mi; };
    ps.forEach((q) => {
      const ya = r ? M.cobradoComp(E, r, q.id) : 0, o = (st[q.id] = { v: r ? (!r.p[q.id] ? 'no' : ya ? 'pago' : 'debe') : igual || t.partes[q.id] ? 'debe' : 'no', ya }), k = caja(''), z = el('div', 'fila'), g = el('div', 'tres'), bs = [];
      z.append(el('span', 'fuerte', q.nombre)); if (igual) z.append((o.b = el('b'))); else { const w = campo('', editar(r ? r.p[q.id] : t.partes[q.id]), '0,00'); o.i = w.i; w.i.inputMode = 'decimal'; w.i.setAttribute('aria-label', 'Parte de ' + q.nombre); w.i.addEventListener('input', () => { e.textContent = ''; cuentas(); }); z.append(w.l); w.l.classList.add('corto'); }
      const pinta = () => { bs.forEach(([b, v]) => b.setAttribute('aria-pressed', v === o.v)); if (o.i) o.i.disabled = o.v === 'no'; };
      [['debe', 'No ha pagado'], ['pago', 'Ya me pagó'], ['no', 'No le toca']].forEach(([v, n]) => { const b = bot('chip', n, () => { if (o.ya && v !== 'pago') { e.textContent = q.nombre + ' ya te pagó ' + dinero(o.ya) + '. Deshazlo antes desde el pago.'; return; } o.v = v; if (v !== 'no' && o.i && !M.leer(o.i.value)) o.i.value = editar((t.partes || {})[q.id]); pinta(); cuentas(); }); b.setAttribute('aria-label', q.nombre + ': ' + n); bs.push([b, v]); g.append(b); }); pinta(); k.append(z, g); P.append(k);
    });
    const mi = el('div', 'fila'); mi.append(el('span', '', 'Tu parte'), mia); P.append(caja('verde', mi)); if (iva) P.append(iva.l); P.append(s.l, el('p', 'suave', 'Márcalo solo si es un pago antiguo que tu saldo de ' + cuenta('ES').nombre + ' ya tiene restado.'));
    c.i.addEventListener('input', cuentas); yo.i.onchange = cuentas; cuentas();
    P.append(e, bot('principal', 'Guardar', () => {
      const tot = M.leer(c.i.value), nn = nom ? nom.i.value.trim() : r ? r.n : t.nombre, x = cuentas(); if (!nn) { e.textContent = 'Escribe qué es.'; return; } if (!tot) { e.textContent = 'Escribe cuánto pagaste.'; return; } if (!fechaOk(f.i.value, e)) return;
      if ((d.i.value || h.i.value) && !(d.i.value && h.i.value && d.i.value <= h.i.value)) { e.textContent = 'Revisa las fechas de la factura.'; return; } if (x < 0) { e.textContent = 'Las partes suman más que el total.'; return; } if (igual && !yo.i.checked && x) { e.textContent = 'Marca al menos a una persona.'; return; }
      const mal = ps.find((q) => val[q.id] < st[q.id].ya); if (mal) { e.textContent = mal.nombre + ' ya te pagó ' + dinero(st[mal.id].ya) + ', más de lo que le tocaría ahora.'; return; } if (iva && !deduceOk(iva, Math.max(1, x), e)) return;
      const n = { id: r ? r.id : uid(), t: t.id, n: nn, f: f.i.value, d: d.i.value, h: h.i.value, tot, p: Object.fromEntries(ps.filter((q) => val[q.id]).map((q) => [q.id, val[q.id]])), x: { ...((r && r.x) || {}) }, v: { ...((r && r.v) || {}) } }; if (iva) n.iva = M.leer(iva.i.value); if (t.solo || (r && r.solo)) n.solo = true; if (r && r.su) n.su = 1; if (r && r.sf && n.f === r.f) n.sf = 1; if (s.i.checked) n.s = 1;
      const nuevos = ps.filter((q) => st[q.id].v === 'pago' && !st[q.id].ya && val[q.id]); if (n.s) nuevos.forEach((q) => { n.x[q.id] = val[q.id]; });
      guardaComp(n, r); if (!n.s) nuevos.forEach((q) => cobra(n, q.id, val[q.id], hoy())); ir(() => verComp(n.id)); avisar('Guardado');
    }));
  }
  function verComp(id) {
    const r = pagoDe(id); if (!r) return piso(); pantalla(3, r.n, () => ir(piso)); const c = caja(''); c.append(fila('Total', dinero(r.tot)), fila('Pagado el', r.sf ? 'Sin fecha' : fecha(r.f))); if (rango(r)) c.append(fila('Factura', rango(r))); c.append(fila('Tu parte', dinero(M.propia(r)))); P.append(c, botEnviar('Enviar al grupo', 'principal', () => mensaje(pagoDe(id))));
    M.comp(E).personas.forEach((q) => {
      const p = r.p[q.id] || 0, f = queda(r, q.id), ya = p - f, k = caja(''), z = el('div', 'fila'), t = el('span', 'fuerte', q.nombre), g = el('div', 'tres'), v = !p ? 'no' : f ? 'debe' : 'pago';
      if (ya && f) t.append(el('small', 'suave nota', 'Te pagó ' + dinero(ya) + ', faltan ' + dinero(f))); const us = M.vivos(E).filter((m) => m.ref === 'c:' + r.id + ':' + q.id); if (us.length) t.append(el('small', 'suave nota', 'Te pagó el ' + us.map((m) => dia(m.fecha)).join(' y el '))); if (f && (r.v || {})[q.id]) t.append(el('small', 'suave nota', 'Para el ' + dia(r.v[q.id])));
      z.append(t, el('b', f ? 'mal' : p ? 'bien' : 'suave', p ? dinero(f || p) : '—'));
      const seguro = (b, n, fn) => { if (b.dataset.ok) return fn(); b.dataset.ok = 1; b.textContent = '¿Seguro?'; setTimeout(() => { delete b.dataset.ok; b.textContent = n; }, 4000); };
      const deshace = () => { us.forEach((m) => anotar({ accion: 'anular', id: m.id })); if ((r.x || {})[q.id]) cambiar((w) => { delete w.comp.pagos.find((y) => y.id === r.id).x[q.id]; }); verComp(id); avisar(q.nombre + ' vuelve a deberte'); };
      [['debe', 'No ha pagado'], ['pago', 'Ya me pagó'], ['no', 'No le toca']].forEach(([s, n]) => { const b = bot('chip', n, () => {
        if (s === v && !(s === 'debe' && ya)) return;
        if (s === 'pago') { if (p) cobroComp([{ r, i: q.id }], q, () => ir(() => verComp(id))); else compartir(M.comp(E).tipos.find((y) => y.id === r.t) || { id: 'otro', grupo: 'casa' }, r); return; }
        if (s === 'debe') { if (p) seguro(b, n, deshace); else compartir(M.comp(E).tipos.find((y) => y.id === r.t) || { id: 'otro', grupo: 'casa' }, r); return; }
        if (ya) { avisar(q.nombre + ' ya te pagó. Toca antes «No ha pagado» para deshacerlo.'); return; }
        seguro(b, n, () => { const w = JSON.parse(JSON.stringify(r)), ti = M.comp(E).tipos.find((y) => y.id === r.t), resto = Object.keys(w.p).filter((y) => y !== q.id); if (!ti || !ti.partes) { const yo = M.propia(r) > 0; if (!yo && !resto.length) { avisar('Tiene que quedar alguien.'); return; } w.p = M.reparte(w.tot, resto, yo); if (resto.some((y) => w.p[y] < M.cobradoComp(E, r, y))) return; } else delete w.p[q.id]; guardaComp(w, r); verComp(id); avisar('Repartido de nuevo'); });
      }); b.setAttribute('aria-label', q.nombre + ': ' + n); b.setAttribute('aria-pressed', s === v); g.append(b); }); k.append(z, g); P.append(k);
    });
    const x = bot('segundo mal', 'Borrar este pago', () => { if (!x.dataset.ok) { x.dataset.ok = 1; x.textContent = '¿Seguro? Se deshace todo'; setTimeout(() => { delete x.dataset.ok; x.textContent = 'Borrar este pago'; }, 4000); return; } M.vivos(E).filter((m) => (r.m || []).includes(m.id) || String(m.ref).startsWith('c:' + r.id)).forEach((m) => anotar({ accion: 'anular', id: m.id })); cambiar((w) => { w.comp.pagos = w.comp.pagos.filter((y) => y.id !== r.id); }); ir(piso); avisar('Pago borrado'); });
    P.append(bot('segundo', 'Corregir', () => compartir(M.comp(E).tipos.find((y) => y.id === r.t) || { id: 'otro', grupo: 'casa' }, r)), x);
  }
  // Registra lo que paga una persona. Si es por varias cosas, cubre primero lo más antiguo.
  function cobroComp(xs, q, atras, resta = 0) {
    const tot = M.suma(xs, (x) => queda(x.r, x.i)) - resta; pantalla(3, q.nombre + ' me pagó', atras, true); const c = campo('Cantidad (€)', editar(tot), '00,00 €', 'num'), f = campo('¿Qué día?', hoy(), '', 'date'), s = marca('Ya está sumado en mi saldo'), e = fallo(c, f); f.i.max = hoy();
    P.append(c.l, f.l, s.l, el('p', 'suave', 'Si no lo marcas, se suma a ' + cuenta('ES').nombre + '.' + (xs.length > 1 ? ' Si es una parte, cubre primero lo más antiguo.' : '')), e, bot('principal', 'Confirmar', () => {
      let i = M.leer(c.i.value); if (!i) { e.textContent = 'Escribe una cantidad.'; return; } if (i > tot) { e.textContent = 'Solo te debe ' + dinero(tot) + '.'; return; } if (!fechaOk(f.i.value, e)) return; const l = [];
      // Lo que le debías cubre primero lo más antiguo; el dinero, el resto.
      compensa(xs, q, resta); xs.forEach((x) => { const n = Math.min(i, queda(x.r, x.i)); i -= n; if (n) l.push([x, n]); });
      if (s.i.checked) cambiar((w) => l.forEach(([x, n]) => { const r = w.comp.pagos.find((y) => y.id === x.r.id); r.x = r.x || {}; r.x[x.i] = (r.x[x.i] || 0) + n; })); else l.forEach(([x, n]) => cobra(x.r, x.i, n, f.i.value)); atras(); avisar('Guardado');
    }));
  }
  // Usa lo que le debes a una persona para dar por pagada esa parte de lo suyo. No toca el saldo.
  function compensa(xs, q, resta) {
    let b = resta; const cub = xs.map((x) => { const n = Math.min(b, queda(x.r, x.i)); b -= n; return n; }); let gasto = resta - b;
    if (gasto) cambiar((w) => { xs.forEach((x, k) => { if (!cub[k]) return; const r = w.comp.pagos.find((y) => y.id === x.r.id); r.x = r.x || {}; r.x[x.i] = (r.x[x.i] || 0) + cub[k]; }); w.comp.creditos = w.comp.creditos.filter((y) => { if (y.q !== q.id || !gasto) return true; const n = Math.min(y.i, gasto); y.i -= n; gasto -= n; return y.i > 0; }); });
    xs.forEach((x) => { x.r = pagoDe(x.r.id); });
  }
  function suelto(q, atras) {
    pantalla(3, 'Algo suelto', atras, true); let v = 'le'; const d = el('div', 'dos'), bs = [['le', 'Yo le debo'], ['me', 'Me debe']].map(([k, n]) => { const b = bot('chip', n, () => { v = k; pinta(); }); d.append(b); return [b, k]; }), n = campo('¿De qué?', '', 'Taxi al aeropuerto'), c = campo('Cantidad (€)', '', '00,00 €', 'num'), g = elige('¿Contarlo como gasto mío?', [['', 'No'], ...M.GRUPOS.filter((x) => x.id !== 'iva').map((x) => [x.id, 'Sí, en ' + x.nombre])], ''), e = fallo(n, c);
    const pinta = () => { bs.forEach(([b, k]) => b.setAttribute('aria-pressed', k === v)); g.l.hidden = v !== 'le'; }; pinta();
    P.append(el('p', 'suave', 'Para cosas que no pasaron por tu cuenta. No cambia tu saldo.'), d, n.l, c.l, g.l, e, bot('principal', 'Guardar', () => {
      const i = M.leer(c.i.value), nn = n.i.value.trim(), id = uid(); if (!nn || !i) { e.textContent = 'Completa de qué es y la cantidad.'; return; }
      if (v === 'me') cambiar((w) => { (w.comp.pagos = w.comp.pagos || []).push({ id, t: 'otro', n: nn, f: hoy(), d: '', h: '', tot: i, p: { [q.id]: i }, x: {}, v: {}, s: 1, su: 1, solo: true, m: [] }); });
      else {
        const m = []; // Como gasto tuyo: sale y entra lo mismo, así cuenta en Gastado y el saldo queda igual.
        if (g.i.value) [{ tipo: 'pago', grupo: g.i.value, concepto: nn }, { tipo: 'ingreso', grupo: 'devolucion', concepto: nn + ' · lo pagó ' + q.nombre, ref: 'c:k:' + id }].forEach((x) => { const k = uid(); m.push(k); mover({ ...x, id: k, cuenta: cuenta('ES').id, importe: i }); });
        cambiar((w) => { (w.comp.creditos = w.comp.creditos || []).push({ id, q: q.id, n: nn, i, f: hoy(), m }); });
      }
      atras(); avisar('Guardado');
    }));
  }
  function persona(q, atras) {
    const yo = () => persona(q, atras), l = M.deudasComp(E).filter((x) => x.persona === q.id), xs = l.map((x) => ({ r: x.r, i: q.id })); pantalla(3, q.nombre, atras, true); const cr = M.creditos(E, q.id), sal = saldoDe(q), mas = bot('segundo', 'Agregar algo suelto', () => suelto(q, yo));
    if (!l.length && !cr.length) { P.append(el('p', 'suave', 'No te debe nada.'), mas); return; }
    const f = el('div', 'fila'); f.append(el('span', '', sal < 0 ? 'Le debes' : 'Te debe'), el('strong', '', dinero(Math.abs(sal)))); P.append(caja('verde', f)); if (sal > 0) P.append(bot('principal', 'Me pagó', () => cobroComp(xs, q, yo, leDebo(q)))); else if (l.length) P.append(bot('principal', 'Compensar lo que me debe', () => { compensa(xs, q, leDebo(q)); yo(); avisar('Compensado'); }));
    P.append(botEnviar('Enviar a ' + q.nombre, 'segundo', () => mensajeDe(q)));
    const s = el('div', 'lista'); l.forEach((x) => { const k = op(x.nota, 'recibo', () => ir(() => verComp(x.r.id))); k.querySelector('.t').append(el('small', 'suave', rango(x.r) || cuandoPago(x.r))); k.append(el('b', '', dinero(x.queda)), ico('der', 18)); s.append(k); }); cr.forEach((x) => { const k = op(x.n, 'devuelve', () => { if (!k.dataset.ok) { k.dataset.ok = 1; avisar('Toca otra vez para quitarlo.', 4000); setTimeout(() => { delete k.dataset.ok; }, 4000); return; } (x.m || []).forEach((id) => anotar({ accion: 'anular', id })); cambiar((w) => { w.comp.creditos = w.comp.creditos.filter((y) => y.id !== x.id); }); yo(); avisar('Quitado'); }); k.querySelector('.t').append(el('small', 'suave', 'Se lo debes tú')); k.append(el('b', 'mal', '-' + dinero(x.i))); s.append(k); }); P.append(el('h2', '', 'De qué'), s, mas); if (!l.length) return;
    const v = campo('¿Cuándo crees que te paga? (opcional)', l.map((x) => x.vence).filter(Boolean).sort()[0], '', 'date'); v.i.onchange = () => { if (v.i.value && v.i.value < hoy()) return; cambiar((w) => l.forEach((x) => { const r = w.comp.pagos.find((y) => y.id === x.r.id); r.v = r.v || {}; if (v.i.value) r.v[q.id] = v.i.value; else delete r.v[q.id]; })); avisar(v.i.value ? 'Guardado. Ya sale en Próximos.' : 'Sin fecha'); }; P.append(v.l);
  }
  function divisiones() {
    pantalla(3, 'Divisiones', () => ir(piso), true); const l = el('div', 'lista'); M.comp(E).tipos.forEach((t) => { const k = op(t.nombre, t.icono, () => division(t)); k.append(el('b', '', t.partes ? dinero(t.total) : 'A partes iguales'), ico('der', 18)); l.append(k); }); P.append(el('p', 'suave', 'Lo que cambies aquí vale para los pagos nuevos.'), l);
  }
  function division(t) {
    pantalla(3, t.nombre, divisiones, true); if (!t.partes) { P.append(el('p', '', 'Se divide a partes iguales entre los que marques en cada pago.')); return; }
    const ps = M.comp(E).personas, c = campo('Total (€)', editar(t.total), '00,00 €', 'num'), xs = ps.map((q) => campo('Parte de ' + q.nombre + ' (€)', editar(t.partes[q.id]), '0,00')), m = el('b'), e = fallo(c, ...xs), f = el('div', 'fila'), calc = () => { const n = M.leer(c.i.value) - M.suma(xs, (x) => M.leer(x.i.value)); m.textContent = dinero(n); return n; };
    f.append(el('span', '', 'Tu parte'), m); [c, ...xs].forEach((x) => { x.i.inputMode = 'decimal'; x.i.addEventListener('input', calc); }); calc();
    P.append(c.l, ...xs.map((x) => x.l), caja('verde', f), e, bot('principal', 'Guardar', () => { const n = calc(), tot = M.leer(c.i.value); if (!tot || n < 0) { e.textContent = 'Las partes suman más que el total.'; return; } cambiar((w) => { const y = w.comp.tipos.find((z) => z.id === t.id); y.total = tot; y.partes = Object.fromEntries(ps.map((q, i) => [q.id, M.leer(xs[i].i.value)]).filter((z) => z[1])); const g = w.gastos.find((z) => z.id === t.gasto); if (g) g.importe = n; }); divisiones(); avisar('Guardado'); }));
  }

  // ---------- Goal ----------
  function goal() {
    pantalla(4, 'Goal'); const g = M.meta(E, hoy()), fin = nomMes(E.config.metaMes, false) + ' de ' + E.config.metaMes.slice(0, 4), h = el('div', 'heroe');
    h.append(el('small', '', 'En ' + fin + ' tendrías'), el('span', 'cifra', dinero(g.final)), el('small', '', `Ya tienes ${corto(g.total)} apartados. ` + (g.media < 0 ? `Te faltarían de media ${dinero(-g.media)} al mes` : `Te sobrarían de media ${dinero(g.media)} al mes`))); P.append(h);
    if (g.quedan > 0) {
      let x = g.extra; const c = el('div', 'empuje'), t = el('p'), b = el('b'), d = el('div', 'dos'); t.setAttribute('aria-live', 'polite');
      const pon = () => { t.textContent = `Si ahorras ${corto(x)} más este mes, y sigues así cada mes, en ${fin} podrás tener`; b.textContent = dinero(g.con(x)); };
      d.append(bot('', '− 50 €', () => { x = Math.max(5000, x - 5000); pon(); }), bot('', '+ 50 €', () => { x += 5000; pon(); })); pon(); c.append(t, b, d); P.append(c);
    }
    P.append(bot('principal', 'Pasar dinero a ahorro', aAhorro), el('h2', '', 'Lo que te sobraría cada mes'));
    const s = el('div', 'lista'); let suma = g.total + M.saldos(E).neto; s.append(fila('Hoy, sin contar el IVA', dinero(suma), 'aprox')); if (suma < 0) s.lastChild.lastChild.className = 'mal';
    g.est.forEach((m, n) => {
      suma += m.sobra; const id = 's-' + m.mes, o = abierto === id, k = bot('op', '', () => { abierto = o ? null : id; const y = scrollY; goal(); scrollTo(0, y); const z = P.querySelector('[data-g="' + id + '"]'); if (z) z.focus({ preventScroll: true }); }), t = el('span', 't', nomMes(m.mes));
      t.append(el('small', 'suave', (n ? '' : 'Lo que queda · ') + 'Llevarías ' + dinero(suma))); k.dataset.g = id; k.setAttribute('aria-expanded', o); k.append(t, el('b', m.sobra < 0 ? 'mal' : 'bien', (m.sobra < 0 ? '' : '+') + dinero(m.sobra)), ico(o ? 'arriba' : 'abajo', 18)); s.append(k); if (!o) return;
      const d = el('div', 'dentro'), menos = (q, v) => { if (v) d.append(fila(q, (v < 0 ? '+' : '-') + dinero(Math.abs(v)))); };
      d.append(fila('Te pagan, sin el IVA', '+' + dinero(m.entra))); menos('Gastos fijos', m.fijos); menos('Comida, transporte y Para ti', m.vida); menos('Cuotas de IVA y otros pagos', m.otros); s.append(d);
    });
    P.append(s, el('p', 'suave', 'Es una estimación con tus ingresos fijos, los cobros con fecha y todos tus gastos. No incluye cobros atrasados ni trabajos que aún no agregas en Próximos.'), el('h2', '', 'Lo que has apartado')); const l = el('div', 'lista'), mx = Math.max(1, ...g.lista.map((m) => m.ahorrado));
    [...g.lista].reverse().forEach((m) => { const f = el('div', 'linea'), p = el('div', 'pista'), i = el('i'); i.style.width = (100 * m.ahorrado) / mx + '%'; p.append(i); f.append(fila(nomMes(m.mes) + (m.mes === hoy().slice(0, 7) ? ' · en curso' : ''), dinero(m.ahorrado)), p); l.append(f); });
    if (E.config.ahorroInicial) { const f = el('div', 'linea'); f.append(fila('Ahorrado antes de empezar', dinero(E.config.ahorroInicial))); l.append(f); }
    P.append(l, bot('segundo', 'Cambiar meta', cambiaMeta));
  }
  function aAhorro() {
    pantalla(4, 'Pasar a ahorro', () => ir(goal), true); const c = campo('Cantidad (€)', '', '00,00 €', 'num'), e = fallo(c);
    P.append(c.l, el('p', 'suave', 'Haz el traspaso en tu banco y apúntalo aquí. Se descuenta de ' + cuenta('ES').nombre + '.'), e, bot('principal', 'Confirmar', () => { const i = M.leer(c.i.value); if (!i) { e.textContent = 'Escribe una cantidad.'; return; } mover({ tipo: 'ahorro', concepto: 'Ahorro', cuenta: cuenta('ES').id, importe: i }); ir(goal); avisar(dinero(i) + ' más en tu ahorro'); }));
  }
  function cambiaMeta() {
    pantalla(4, 'Tu meta', () => ir(goal), true); const c = campo('Quiero llegar a (€)', editar(E.config.meta), '15000', 'num'), f = campo('En el mes', E.config.metaMes, '2027-12', 'month'), a = campo('Lo que ya tenía ahorrado antes de usar la app (€)', editar(E.config.ahorroInicial), '00,00 €', 'num'), e = fallo(c, f, a);
    P.append(c.l, f.l, a.l, e, bot('principal', 'Guardar', () => { const i = M.leer(c.i.value); if (!i) { e.textContent = 'Escribe tu meta.'; return; } if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(f.i.value) || f.i.value < hoy().slice(0, 7)) { e.textContent = 'Elige un mes que no haya pasado.'; return; } cambiar((k) => { k.meta = i; k.metaMes = f.i.value; k.ahorroInicial = M.leer(a.i.value); }); ir(goal); avisar('Meta guardada'); }));
  }

  // ---------- Ajustes ----------
  function ajustes() {
    pantalla(5, 'Ajustes'); const c = E.config, l = (t, xs, mas, fn) => { P.append(el('h2', '', t)); const d = el('div', 'lista'); xs.forEach((x) => d.append(x)); P.append(d); if (mas) P.append(bot('segundo', mas, fn)); };
    const it = (n, v, i, fn) => { const b = op(n, i, fn); b.append(el('b', '', v), ico('der', 18)); return b; };
    l('Presupuesto', [it('Para ti, al mes', dinero(c.paraTi), 'feliz', () => unNumero('Para ti, al mes', 'Cantidad (€)', c.paraTi, (k, v) => { k.paraTi = v; })), it('Euros por 1 US$', String(c.cambio / 10000).replace('.', ','), 'repetir', cambioUsd)]);
    if (c.cambioAuto !== false && c.cambioFecha) P.append(el('p', 'suave', 'Cambio del dólar del ' + fecha(c.cambioFecha) + ', Banco Central Europeo. Se actualiza solo.'));
    l('Cuentas', M.saldos(E).cuentas.map((k) => it(k.nombre, dinero(k.saldo, k.moneda), 'edificio', () => saldo(k))));
    l('Gastos fijos', c.gastos.filter((g) => !g.baja).map((g) => it(g.nombre, dinero(g.importe), iconoGasto(g.nombre, g.grupo), () => gasto(g))), 'Agregar gasto fijo', () => gasto(null));
    l('Clientes', c.clientes.map((k) => it(k.nombre, dinero(k.base, k.pais === 'EC' ? 'USD' : 'EUR'), k.icono, () => cliente(k))));
    P.append(el('p', 'suave centro', 'Versión ' + VERSION));
    if (!DEMO) P.append(bot('segundo', 'Cambiar el enlace de Apps Script', () => conectar()));
  }
  function unNumero(t, et, v, fn) { pantalla(5, t, ajustes, true); const c = campo(et, editar(v), '00,00 €', 'num'), e = fallo(c); P.append(c.l, e, bot('principal', 'Guardar', () => { const i = M.leer(c.i.value); if (!i) { e.textContent = 'Escribe una cantidad.'; return; } cambiar((k) => fn(k, i)); ajustes(); avisar('Guardado'); })); }
  function cambioUsd() {
    pantalla(5, 'Cambio del dólar', ajustes, true); const auto = E.config.cambioAuto !== false, a = marca('Actualizar solo cada día', auto), c = campo('Euros por 1 US$', String(E.config.cambio / 10000).replace('.', ','), '0,85', 'num'), e = fallo(c);
    const ver = () => { c.i.disabled = a.i.checked; }; a.i.onchange = ver; ver();
    P.append(a.l, c.l, el('p', 'suave', 'Usa el cambio del Banco Central Europeo. Tu banco puede aplicar otro distinto. Lo ya registrado no cambia.'), e, bot('principal', 'Guardar', () => {
      if (a.i.checked) { cambiar((k) => { k.cambioAuto = true; }); guarda('cambioDia', ''); ajustes(); avisar('El cambio se actualizará solo'); cambioDelDia(); return; }
      const n = Math.round(Number(c.i.value.trim().replace(',', '.')) * 10000); if (!(n >= 1000 && n <= 50000)) { e.textContent = 'Escribe un cambio válido, por ejemplo 0,85.'; return; }
      cambiar((k) => { k.cambio = n; k.cambioAuto = false; k.cambioFecha = ''; }); ajustes(); avisar('Guardado');
    }));
  }
  function saldo(k) {
    pantalla(5, k.nombre, ajustes, true); const c = campo('Saldo real en el banco' + (k.moneda === 'USD' ? ' (US$)' : ' (€)'), editar(k.saldo), '00,00', 'num'), e = fallo(c);
    P.append(c.l, el('p', 'suave', 'Úsalo solo si no coincide con tu banco. No cuenta como ingreso ni como gasto.'), e, bot('principal', 'Guardar', () => { const s = c.i.value.trim(), i = M.leer(s); if (!i && !/^0+([.,]0{1,2})?$/.test(s)) { e.textContent = 'Escribe el saldo, por ejemplo 1200,50.'; return; } const d = i - k.saldo; if (d) mover({ tipo: 'ajuste', concepto: 'Corrección de saldo', cuenta: k.id, importe: d }); ajustes(); avisar('Saldo corregido'); }));
  }
  function gasto(g) {
    pantalla(5, g ? g.nombre : 'Nuevo gasto fijo', ajustes, true); const n = campo('Nombre', g && g.nombre, 'Seguro'), q = elige('Conjunto', M.GRUPOS.filter((x) => x.fijo).map((x) => [x.id, x.nombre]), g ? g.grupo : 'casa'), c = campo('Cantidad al mes (€)', g ? editar(g.importe) : '', '00,00 €', 'num'), v = marca('Cambia cada mes', g && g.variable), ob = marca('Es obligatorio: cuenta en Próximos', g && g.obligatorio), di = campo('Día del mes en que se cobra (opcional)', g && g.dia ? String(g.dia) : '', '29'), dd = campo('IVA que deduzco (€), solo con factura a tu nombre', g ? editar(g.deduce) : '', '00,00 €'), e = fallo(n, c, dd, di);
    dd.i.inputMode = 'decimal'; di.i.inputMode = 'numeric'; const ver = () => { dd.l.hidden = q.i.value !== 'trabajo'; }; q.i.onchange = ver; ver();
    P.append(n.l, q.l, c.l, dd.l, di.l, el('p', 'suave', 'Si pones el día, desde cuatro días antes verás un aviso en Inicio cuando falte dinero para pagarlo.'), v.l, ob.l, e, bot('principal', 'Guardar', () => { const i = M.leer(c.i.value); if (!n.i.value.trim() || !i) { e.textContent = 'Completa el nombre y la cantidad.'; return; } const tr = q.i.value === 'trabajo'; if (tr && !deduceOk(dd, i, e)) return; const dt = di.i.value.trim(); if (dt && !/^([1-9]|[12]\d|3[01])$/.test(dt)) { e.textContent = 'El día va del 1 al 31. Déjalo vacío si no hay.'; return; } const d = { dia: +dt || 0, nombre: n.i.value.trim(), grupo: q.i.value, importe: i, variable: v.i.checked, obligatorio: ob.i.checked, deduce: tr ? M.leer(dd.i.value) : 0 }; cambiar((k) => { const x = g && k.gastos.find((y) => y.id === g.id); if (x) Object.assign(x, d); else k.gastos.push({ id: 'g_' + uid(), desde: hoy().slice(0, 7), ...d }); }); ajustes(); avisar('Guardado'); }));
    if (g) P.append(bot('segundo mal', 'Dejar de pagarlo', () => { cambiar((k) => { k.gastos.find((y) => y.id === g.id).baja = true; }); ajustes(); avisar(g.nombre + ' ya no saldrá en pendientes'); }));
  }
  function cliente(x) {
    pantalla(5, x.nombre, ajustes, true); const n = campo('Nombre', x.nombre, ''), c = campo((x.pais === 'EC' ? 'Cantidad' : 'Base imponible') + ' habitual', editar(x.base), '00,00', 'num'), e = fallo(n, c);
    P.append(n.l, c.l, e, bot('principal', 'Guardar', () => { if (!n.i.value.trim()) { e.textContent = 'Escribe el nombre.'; return; } cambiar((k) => Object.assign(k.clientes.find((y) => y.id === x.id), { nombre: n.i.value.trim(), base: M.leer(c.i.value) })); ajustes(); avisar('Guardado'); }), bot('segundo mal', 'Quitar de la lista', () => { cambiar((k) => { k.clientes = k.clientes.filter((y) => y.id !== x.id); }); ajustes(); }));
  }

  // ---------- Demostración con datos inventados (?demo) ----------
  function demo(q) {
    let d = lee('servidor');
    if (!d) {
      const m = hoy().slice(0, 7), a = M.sigMes(m, -2), b = M.sigMes(m, -1), p = (id, mes, grupo, concepto, importe, ref) => ({ id: 'demo_' + id, fecha: mes + '-01', mes, tipo: 'pago', grupo, concepto, cuenta: 'a', importe, eur: importe, base: 0, iva: 0, irpf: 0, reserva: 0, ref: ref || '', anulado: false });
      const g = (id, nombre, grupo, importe, variable) => ({ id: 'g_' + id, nombre, grupo, importe, variable: !!variable, desde: a });
      d = { config: { version: 1, inicio: a, cambio: 9000, iva: 2100, irpf: 700, meta: 1500000, metaMes: M.sigMes(m, 12), ahorroInicial: 0, paraTi: 25000, previsto: { super: 20000, transporte: 8000 }, cuentas: [{ id: 'a', nombre: 'Banco Uno', moneda: 'EUR', inicial: 420000, pais: 'ES', color: ['#d82e1f'] }, { id: 'b', nombre: 'Banco Dos', moneda: 'USD', inicial: 80000, pais: 'EC', color: ['#c62978', '#6e105a'] }], clientes: [{ id: 'c1', nombre: 'Cliente Norte', icono: 'feliz', base: 200000, pais: 'ES' }, { id: 'c2', nombre: 'Cliente Sur', icono: 'bolos', base: 30000, pais: 'EC' }], gastos: [{ ...g(1, 'Alquiler', 'casa', 60000), obligatorio: true, dia: 10 }, g(2, 'Electricidad', 'casa', 4000, 1), g(3, 'Agua', 'casa', 2500, 1), { ...g(4, 'Internet', 'casa', 3000), dia: +hoy().slice(8) }, { ...g(5, 'Gestoría', 'trabajo', 7260), deduce: 1260 }, g(6, 'Autónomo', 'trabajo', 9000), g(7, 'Gimnasio', 'personal', 4000), g(8, 'Spotify', 'suscripciones', 1200)], cuotas: [{ id: 'q1', nombre: '2T · Última cuota', vence: M.sigMes(m, 0) + '-01', importe: 20000, reserva: false }, { id: 'q2', nombre: '3T · Primera cuota', vence: M.sigMes(m) + '-05', importe: 21000, reserva: false }], cierres: {}, comp: { personas: [{ id: 'lu', nombre: 'Luis' }, { id: 'ma', nombre: 'Marta' }, { id: 'pa', nombre: 'Pablo' }], pagos: [], tipos: [{ id: 'renta', nombre: 'Renta', icono: 'llave', grupo: 'casa', gasto: 'g_1', total: 300000, partes: { lu: 95000, ma: 95000, pa: 50000 } }, { id: 'desp', nombre: 'Despacho', icono: 'edificio', grupo: 'trabajo', total: 60500, iva: 10500, solo: true, partes: { pa: 25000 } }, { id: 'luz', nombre: 'Luz', icono: 'rayo', grupo: 'casa' }, { id: 'limp', nombre: 'Limpieza', icono: 'gota', grupo: 'casa' }] }, cobros: [{ id: 'f1', nombre: 'Cliente Norte', pais: 'ES', base: 40000, vence: M.sigMes(m) + '-16', nota: 'Vídeo de Navidad', trabajo: m + '-02' }, { id: 'f2', nombre: 'Cliente Sur', pais: 'EC', base: 30000, vence: b + '-20', nota: '', trabajo: '' }], planes: [{ id: 'v1', nombre: 'Viaje', importe: 45000, vence: M.sigMes(m, 2) + '-10', nota: 'Vuelos y hotel' }], deben: [{ id: 'p1', nombre: 'Ana', nota: 'Cena', importe: 5000, vence: b + '-10' }] }, movs: [] };
      let n = 0; [a, b].forEach((x) => d.config.gastos.forEach((y) => d.movs.push(p(++n, x, y.grupo, y.nombre, y.importe, y.id))));
      d.movs.push(p(++n, a, 'super', 'Supermercado', 18640), p(++n, b, 'super', 'Supermercado', 21275), p(++n, b, 'parati', 'Cena', 15150), p(++n, m, 'casa', 'Alquiler', 60000, 'g_1'), { ...p(++n, a, '', 'Ahorro', 85000), tipo: 'ahorro' }, { ...p(++n, b, '', 'Ahorro', 95000), tipo: 'ahorro' }); d.config.cierres[a] = 'no';
    }
    if (q.accion === 'mov' && !d.movs.some((m) => m.id === q.mov.id)) d.movs.push(q.mov);
    if (q.accion === 'anular') d.movs.find((m) => m.id === q.id).anulado = true;
    if (q.accion === 'config') d.config = { ...q.config, version: d.config.version + 1 };
    guarda('servidor', d); return Promise.resolve(JSON.parse(JSON.stringify(d)));
  }

  // ---------- Arranque ----------
  // Al llegar una versión nueva la app se recarga sola, salvo que estés escribiendo: entonces espera a que vuelvas a abrirla.
  let nueva = false, registro = null;
  const renovar = () => { if (nueva && !ocupada) location.reload(); };
  aplicar();
  if (!enlace) conectar(); else if (E) inicio(); else pantalla(0, 'Leyendo tu hoja…');
  sincronizar();
  addEventListener('online', sincronizar);
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; renovar(); if (registro) registro.update().catch(() => {}); sincronizar(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    let habia = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (habia) { nueva = true; renovar(); } habia = true; });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => { registro = r; r.update().catch(() => {}); }).catch(() => {});
  }
})();
