// Cálculos puros en céntimos. Sin interfaz ni red, para poder probarlos aparte.
(function (raiz) {
  'use strict';
  const GRUPOS = [
    { id: 'casa', nombre: 'Casa', icono: 'casa', fijo: true },
    { id: 'trabajo', nombre: 'Trabajo', icono: 'maletin', fijo: true },
    { id: 'super', nombre: 'Supermercado', icono: 'cesta', libre: true },
    { id: 'transporte', nombre: 'Transporte', icono: 'bus', libre: true },
    { id: 'iva', nombre: 'Deudas (IVA)', icono: 'recibo' },
    { id: 'personal', nombre: 'Personal', icono: 'pesa', fijo: true },
    { id: 'suscripciones', nombre: 'Suscripciones', icono: 'repetir', fijo: true },
    { id: 'parati', nombre: 'Para ti', icono: 'feliz', libre: true },
  ];
  const suma = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const redondo = (n, d) => { const a = Math.abs(n); return Math.sign(n) * Math.floor((a * 2 + d) / (2 * d)); };
  const sigMes = (m, n = 1) => {
    const t = +m.slice(0, 4) * 12 + (+m.slice(5) - 1) + n;
    return Math.floor(t / 12) + '-' + String((t % 12) + 1).padStart(2, '0');
  };
  const distancia = (a, b) => (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + (+b.slice(5) - +a.slice(5));
  function leer(t) {
    t = String(t || '').replace(/[\s€$]/g, '');
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    return /^\d{1,8}(\.\d{1,2})?$/.test(t) ? Math.round(Number(t) * 100) : 0;
  }
  const aEur = (c, importe, cuenta) => {
    const k = c.cuentas.find((x) => x.id === cuenta);
    return k && k.moneda === 'USD' ? redondo(importe * c.cambio, 10000) : importe;
  };
  function factura(c, base, pais) {
    const iva = pais === 'EC' ? 0 : redondo(base * c.iva, 10000),
      irpf = pais === 'EC' ? 0 : redondo(base * c.irpf, 10000);
    return { base, iva, irpf, neto: base - irpf, banco: base - irpf + iva };
  }
  const vivos = (e) => e.movs.filter((m) => !m.anulado);
  function saldos(e) {
    const c = e.config, v = vivos(e);
    const cuentas = c.cuentas.map((k) => {
      const saldo = k.inicial + suma(v.filter((m) => m.cuenta === k.id), (m) => (m.tipo === 'ingreso' || m.tipo === 'ajuste' ? m.importe : -m.importe));
      return { ...k, saldo, eur: aEur(c, saldo, k.id) };
    });
    const iva = Math.max(0, suma(v, (m) => (m.tipo === 'ingreso' ? m.iva : m.tipo === 'pago' ? -m.iva : 0) - m.reserva));
    return { cuentas, iva, neto: suma(cuentas, (k) => k.eur) - iva };
  }
  // Lo que queda por pagar en un mes: gastos fijos sin pago ese mes y cuotas vencidas o de ese mes.
  function pendientes(e, mes) {
    const v = vivos(e);
    const fijos = e.config.gastos
      .filter((g) => !g.baja && g.desde <= mes && !v.some((m) => m.ref === g.id && m.mes === mes))
      .map((g) => ({ ...g, clase: 'fijo' }));
    const cuotas = e.config.cuotas
      .filter((q) => q.vence.slice(0, 7) <= mes && !v.some((m) => m.ref === q.id))
      .map((q) => ({ ...q, grupo: 'iva', clase: 'cuota' }));
    return [...cuotas.sort((a, b) => a.vence.localeCompare(b.vence)), ...fijos];
  }
  // ---------- Gastos compartidos ----------
  // Un pago compartido guarda en config.comp.pagos: total (tot), lo que toca a cada persona (p), lo cobrado sin tocar el saldo (x) y fecha esperada (v).
  // En los movimientos, la parte propia es un gasto normal y la de los demás va en el grupo «adelanto», que no cuenta como gasto.
  const comp = (e) => ({ personas: [], tipos: [], pagos: [], creditos: [], ...(e.config.comp || {}) });
  const esComp = (m) => m.grupo === 'adelanto' || String(m.ref || '').startsWith('c:');
  // Partes iguales. Los céntimos que sobran los pones tú; si no estuviste, van a los primeros.
  function reparte(tot, ids, yo) {
    const n = ids.length + (yo ? 1 : 0), r = {}; if (!n) return r;
    const b = Math.floor(tot / n); let resto = yo ? 0 : tot - b * n;
    ids.forEach((i) => { r[i] = b + (resto > 0 ? 1 : 0); resto--; });
    return r;
  }
  const propia = (r) => r.tot - suma(Object.values(r.p), (x) => x);
  const cobradoComp = (e, r, i) => ((r.x || {})[i] || 0) + suma(vivos(e).filter((m) => m.ref === 'c:' + r.id + ':' + i), (m) => m.eur);
  function deudasComp(e) {
    const c = comp(e), l = [];
    // Los marcados con «e» están a la espera: la renta que aún no has pagado tú. Todavía no es una deuda.
    c.pagos.filter((r) => !r.e).sort((a, b) => a.f.localeCompare(b.f)).forEach((r) => c.personas.forEach((q) => {
      const importe = r.p[q.id] || 0, queda = importe - cobradoComp(e, r, q.id);
      if (queda > 0) l.push({ id: 'c:' + r.id + ':' + q.id, nombre: q.nombre, nota: r.n, importe, queda, vence: (r.v || {})[q.id] || '', comp: true, r, persona: q.id });
    }));
    return l;
  }
  // Lo que tú le debes a cada persona se resta de lo suyo, empezando por lo más antiguo.
  const creditos = (e, i) => comp(e).creditos.filter((x) => x.q === i);
  function netas(e) {
    const bolsa = {}; comp(e).personas.forEach((q) => { bolsa[q.id] = suma(creditos(e, q.id), (x) => x.i); });
    return deudasComp(e).map((x) => { const n = Math.min(bolsa[x.persona], x.queda); bolsa[x.persona] -= n; return { ...x, queda: x.queda - n }; }).filter((x) => x.queda > 0);
  }
  // La cuenta compartida de un tipo en un mes: la ya pagada o la que está a la espera.
  const delMesComp = (e, t, mes) => comp(e).pagos.find((r) => r.t === t.id && (r.d || r.f).slice(0, 7) === mes);
  // Un gasto fijo que se paga entero y luego se reparte: total, tu parte y lo que falta por recibir ese mes.
  function entero(e, g, mes) {
    const t = g.dia && comp(e).tipos.find((x) => x.gasto === g.id && x.partes); if (!t) return null;
    const r = delMesComp(e, t, mes), p = r ? r.p : t.partes, total = r ? r.tot : t.total;
    return { t, total, mia: total - suma(Object.values(p), (x) => x), falta: suma(Object.keys(p), (i) => Math.max(0, p[i] - (r ? cobradoComp(e, r, i) : 0))) };
  }
  // Dinero que otras personas devuelven. No es un ingreso profesional: no lleva IVA ni IRPF.
  const deudores = (e) =>
    [...(e.config.deben || []).map((d) => ({ ...d, queda: d.importe - suma(vivos(e).filter((m) => m.ref === d.id), (m) => m.eur) })).filter((d) => !d.baja && d.queda > 0), ...netas(e)];
  const cuotasFuturas = (e, mes) =>
    e.config.cuotas
      .filter((q) => q.vence.slice(0, 7) > mes && !vivos(e).some((m) => m.ref === q.id))
      .sort((a, b) => a.vence.localeCompare(b.vence));
  function resumen(e, mes) {
    const p = vivos(e).filter((m) => m.tipo === 'pago' && m.mes === mes && !esComp(m));
    const conocidos = GRUPOS.map((g) => g.id);
    const grupos = GRUPOS.map((g) => {
      const movs = p.filter((m) => m.grupo === g.id || (g.id === 'personal' && !conocidos.includes(m.grupo)));
      return { ...g, movs, total: suma(movs, (m) => m.eur) };
    });
    return {
      gastado: suma(p, (m) => m.eur),
      ahorrado: suma(vivos(e).filter((m) => m.tipo === 'ahorro' && m.mes === mes), (m) => m.eur),
      ingresado: suma(vivos(e).filter((m) => m.tipo === 'ingreso' && m.grupo !== 'devolucion' && m.mes === mes), (m) => m.eur - m.iva),
      deducido: suma(p, (m) => m.iva),
      grupos,
    };
  }
  // Lo que de verdad se pudo ahorrar en un mes: lo ingresado menos lo gastado, sin el IVA que es de Hacienda.
  function capacidad(e, mes) {
    const v = vivos(e).filter((m) => m.mes === mes && !esComp(m)), i = v.filter((m) => m.tipo === 'ingreso'), p = v.filter((m) => m.tipo === 'pago');
    const r = { ingresado: suma(i, (m) => m.eur), iva: suma(i, (m) => m.iva), gastado: suma(p, (m) => m.eur), deducido: suma(p, (m) => m.iva), reserva: suma(p, (m) => m.reserva) };
    return { ...r, total: r.ingresado - r.iva - r.gastado + r.deducido + r.reserva };
  }
  const meses = (e, hoy) => {
    const a = [];
    for (let m = e.config.inicio; m <= hoy.slice(0, 7); m = sigMes(m)) a.push(m);
    return a;
  };
  const quedaParaTi = (e, mes) => e.config.paraTi - resumen(e, mes).grupos.find((g) => g.id === 'parati').total;
  function prevision(e, hoy, grupo) {
    const mes = hoy.slice(0, 7);
    const t = meses(e, hoy).filter((m) => m < mes).slice(-3).map((m) => resumen(e, m).grupos.find((g) => g.id === grupo).total).filter((n) => n > 0);
    return t.length ? redondo(suma(t, (n) => n), t.length) : e.config.previsto[grupo] || 0;
  }
  // Meses del pasado en los que sobró dinero de Para ti y aún no se decidió qué hacer.
  const cierres = (e, hoy) =>
    meses(e, hoy).filter((m) => m < hoy.slice(0, 7) && !e.config.cierres[m]).map((mes) => ({ mes, sobra: quedaParaTi(e, mes) })).filter((x) => x.sobra > 0);
  function meta(e, hoy) {
    const c = e.config, mes = hoy.slice(0, 7), l = meses(e, hoy).map((m) => ({ mes: m, ahorrado: resumen(e, m).ahorrado }));
    const total = c.ahorroInicial + suma(l, (x) => x.ahorrado);
    const quedan = Math.max(0, distancia(mes, c.metaMes));
    // Lo ya apartado, más lo que hay hoy sin el IVA, más lo que sobraría cada mes.
    const est = estimado(e, hoy), final = total + est[est.length - 1].neto, llenos = est.slice(1);
    const media = llenos.length ? redondo(suma(llenos, (x) => x.sobra), llenos.length) : est[0].sobra, con = (x) => final + x * (quedan + 1);
    let extra = 5000;
    while (con(extra) <= c.meta * 1.03 && extra < 100000000) extra += 5000;
    return { lista: l, est, total, media, final, quedan, con, extra };
  }
  // Qué hacer con un ingreso: primero cubre huecos y lo que falta por pagar; el resto, a ahorro.
  function reparto(e, hoy, netoEur) {
    const mes = hoy.slice(0, 7), antes = saldos(e).neto;
    let libre = Math.max(0, antes), resta = netoEur;
    const lineas = [], pon = (nombre, hace) => {
      const cubierto = Math.min(libre, hace); libre -= cubierto;
      const n = Math.min(resta, hace - cubierto); resta -= n;
      if (n > 0) lineas.push({ nombre, importe: n });
    };
    if (antes < 0) { const n = Math.min(resta, -antes); resta -= n; lineas.push({ nombre: 'Reponer el IVA que falta', importe: n }); }
    const r = resumen(e, mes);
    // El IVA que se deduce y las cuotas que salen del IVA guardado no gastan dinero propio.
    let guardado = saldos(e).iva;
    pon('Pagos pendientes', suma(pendientes(e, mes), (x) => {
      const c = x.reserva ? Math.min(guardado, x.importe) : Math.min(x.deduce || 0, x.importe);
      if (x.reserva) guardado -= c;
      return x.importe - c;
    }));
    pon('Supermercado y transporte', suma(['super', 'transporte'], (g) => Math.max(0, prevision(e, hoy, g) - r.grupos.find((x) => x.id === g).total)));
    pon('Para ti', Math.max(0, quedaParaTi(e, mes)));
    return { lineas, ahorro: resta };
  }
  // Cobros que se esperan y gastos futuros que aún no se han registrado.
  const abiertos = (e, k) => (e.config[k] || []).filter((x) => !x.baja && !vivos(e).some((m) => m.ref === x.id));
  // Dinero previsto en el banco, mes a mes. Los cobros atrasados no cuentan hasta que se les ponga otra fecha.
  // Solo cuentan los gastos fijos marcados como obligatorios. Si no tienen día de cobro se restan al empezar el mes, que es el caso más prudente.
  const diaDe = (mes, dia) => mes + '-' + String(Math.min(dia, new Date(+mes.slice(0, 4), +mes.slice(5), 0).getDate())).padStart(2, '0');
  // Ingresos que se repiten cada mes. El de un mes está cobrado si se registró desde Próximos (ref «id:mes») o con un ingreso normal del mismo cliente ese mes.
  const cobrado = (e, x, m) => vivos(e).some((v) => v.tipo === 'ingreso' && (v.ref === x.id + ':' + m || (!v.ref && v.mes === m && v.concepto === x.nombre)));
  const fijosDe = (e, m) => (e.config.recurrentes || []).filter((x) => !x.baja && x.desde <= m && !cobrado(e, x, m));
  // Desde cuatro días antes del cobro: gastos con día fijo, sin registrar este mes, que no caben en la cuenta en euros.
  function avisos(e, hoy) {
    const mes = hoy.slice(0, 7), k = saldos(e).cuentas.find((c) => c.pais === 'ES') || saldos(e).cuentas[0];
    return pendientes(e, mes)
      .map((g) => { const x = g.clase === 'fijo' && entero(e, g, mes); return x ? { ...g, importe: x.total } : g; })
      .filter((g) => g.clase === 'fijo' && g.dia && +hoy.slice(8) >= g.dia - 4 && k.saldo < g.importe)
      .map((g) => ({ x: g, nombre: g.nombre, fecha: diaDe(mes, g.dia), falta: g.importe - Math.max(0, k.saldo), cuenta: k.nombre }));
  }
  // op.todo cuenta también lo no obligatorio, la comida, el transporte y Para ti; op.hasta fija el último mes. Se usan para estimar el ahorro.
  function futuro(e, hoy, op = {}) {
    const c = e.config, s = saldos(e), mes = hoy.slice(0, 7), pais = (p) => (c.cuentas.find((k) => k.pais === p) || c.cuentas[0]).id;
    const entradas = [
      ...abiertos(e, 'cobros').map((x) => { const z = factura(c, x.base, x.pais); return { clase: 'cobro', x, fecha: x.vence, nombre: x.nombre, nota: x.nota, eur: aEur(c, z.banco, pais(x.pais)), iva: z.iva }; }),
      // Lo adelantado a otros sin fecha se supone devuelto al acabar el mes.
      ...deudores(e).map((x) => (x.comp && (!x.vence || (op.todo && x.vence < diaDe(mes, 31))) ? { ...x, vence: diaDe(mes, 31) } : x)).filter((x) => x.vence).map((x) => ({ clase: 'deben', x, fecha: x.vence, nombre: x.nombre, nota: x.nota || 'Te devuelve', eur: x.queda, iva: 0 })),
    ];
    // Se cuenta con el último día en que suele llegar, que es el caso más prudente.
    const repite = (m) => fijosDe(e, m).map((x) => { const f = diaDe(m, x.dia), propia = (x.meses || {})[m], base = propia || x.base, z = factura(c, base, x.pais); return { clase: 'recurrente', x, base, propia: !!propia, mes: m, fecha: f, dia: f, nombre: x.nombre, nota: propia ? 'Cantidad solo de este mes' : 'Todos los meses', eur: aEur(c, z.banco, pais(x.pais)), iva: z.iva }; });
    const salidas = [
      ...abiertos(e, 'cuotas').map((x) => ({ clase: 'cuota', x, fecha: x.vence, nombre: x.nombre, nota: 'IVA', eur: -x.importe, iva: 0 })),
      ...abiertos(e, 'planes').map((x) => ({ clase: 'plan', x, fecha: x.vence, nombre: x.nombre, nota: x.nota, eur: -x.importe, iva: 0 })),
    ].map((x) => ({ ...x, tarde: x.fecha < hoy, dia: x.fecha < hoy ? hoy : x.fecha }));
    const orden = (a, b) => a.dia.localeCompare(b.dia) || b.eur - a.eur;
    const atrasados = [...entradas, ...repite(sigMes(mes, -1)), ...repite(mes)].filter((x) => x.fecha < hoy).map((x) => ({ ...x, tarde: true, dia: x.fecha })).sort(orden);
    const l = [...entradas.filter((x) => x.fecha >= hoy).map((x) => ({ ...x, dia: x.fecha })), ...salidas].filter((x) => x.dia.slice(0, 7) <= (op.hasta > sigMes(mes, 24) ? op.hasta : sigMes(mes, 24))).sort(orden);
    const vida = (m) => {
      if (!op.todo) return 0;
      const r = resumen(e, m);
      return suma(['super', 'transporte'], (g) => Math.max(0, prevision(e, hoy, g) - r.grupos.find((x) => x.id === g).total)) + Math.max(0, quedaParaTi(e, m));
    };
    const fin = op.hasta || l.reduce((m, x) => (x.dia.slice(0, 7) > m ? x.dia.slice(0, 7) : m), sigMes(mes, (c.recurrentes || []).some((x) => !x.baja) ? 3 : 1));
    let saldo = suma(s.cuentas, (k) => k.eur), iva = s.iva, falta = null;
    // Todo se paga desde la cuenta de España: lo que hay en otros bancos no sirve para saber si alcanza.
    const esp = s.cuentas.find((k) => k.id === pais('ES')); let caja = esp.eur;
    const lista = [], mira = (nombre, m) => { if (caja < 0 && !falta) falta = { mes: m, nombre, importe: -caja }; };
    for (let m = mes; m <= fin; m = sigMes(m)) {
      const inicial = saldo, todos = pendientes(e, m).filter((x) => x.clase === 'fijo' && (x.obligatorio || op.todo)), fijos = todos.filter((x) => !x.dia).map((x) => { saldo -= x.importe; caja -= x.importe; iva = Math.max(0, iva - (x.deduce || 0)); return { ...x, sinDinero: caja < 0 }; });
      const gasto = vida(m); saldo -= gasto; caja -= gasto; mira('', m);
      // La renta y el despacho salen enteros de la cuenta; la parte de los demás se espera para fin de mes.
      const partes = [], conDia = todos.filter((x) => x.dia).map((x) => {
        const f = diaDe(m, x.dia), n = entero(e, x, m), base = { clase: 'fijo', x, fecha: f, nombre: x.nombre, nota: '', iva: -(x.deduce || 0), tarde: f < hoy, dia: f < hoy ? hoy : f };
        if (!n) return { ...base, eur: -x.importe };
        if (n.falta) partes.push({ clase: 'partes', x: {}, fecha: diaDe(m, 31), dia: diaDe(m, 31), nombre: 'Te pasan su parte', nota: n.t.nombre, eur: n.falta, iva: 0 });
        return { ...base, eur: -n.total, mia: n.mia };
      });
      const eventos = [...l.filter((x) => x.dia.slice(0, 7) === m), ...conDia, ...partes, ...repite(m).filter((x) => x.fecha >= hoy)].sort(orden);
      // sinDinero: al llegar ese día, lo que queda en esa cuenta no alcanza para pagarlo.
      eventos.forEach((x) => { saldo += x.eur; if (x.eur < 0 || !x.x.pais || pais(x.x.pais) === esp.id) caja += x.eur; x.sinDinero = x.eur < 0 && caja < 0; iva = Math.max(0, iva + (x.x.reserva ? x.eur : x.iva)); mira(x.nombre, m); });
      lista.push({ mes: m, inicial, fijos, eventos, saldo, iva, caja, vida: gasto });
    }
    return { atrasados, lista, falta, cuenta: esp.nombre };
  }
  // Lo que sobraría cada mes hasta el mes de la meta: lo que entra sin IVA menos todo lo que se gasta.
  function estimado(e, hoy) {
    const mes = hoy.slice(0, 7); let antes = saldos(e).neto;
    return futuro(e, hoy, { todo: true, hasta: e.config.metaMes > mes ? e.config.metaMes : mes }).lista.map((m) => {
      const neto = m.saldo - m.iva, sobra = neto - antes; antes = neto;
      const entra = suma(m.eventos.filter((x) => x.eur > 0 && x.clase !== 'partes'), (x) => x.eur - x.iva);
      const fijos = suma(m.fijos, (x) => x.importe - (x.deduce || 0)) + suma(m.eventos.filter((x) => x.clase === 'fijo'), (x) => (x.mia == null ? -x.eur : x.mia) + x.iva);
      return { mes: m.mes, entra, fijos, vida: m.vida, otros: entra - fijos - m.vida - sobra, sobra, neto };
    });
  }
  const api = { GRUPOS, suma, redondo, sigMes, distancia, leer, aEur, factura, vivos, saldos, pendientes, deudores, cuotasFuturas, resumen, meses, quedaParaTi, prevision, cierres, meta, reparto, abiertos, avisos, futuro, estimado, capacidad, comp, esComp, reparte, propia, cobradoComp, deudasComp, creditos, delMesComp };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Motor = api;
})(this);
