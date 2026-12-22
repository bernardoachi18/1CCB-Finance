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
  // Dinero que otras personas devuelven. No es un ingreso profesional: no lleva IVA ni IRPF.
  const deudores = (e) =>
    (e.config.deben || []).map((d) => ({ ...d, queda: d.importe - suma(vivos(e).filter((m) => m.ref === d.id), (m) => m.eur) })).filter((d) => !d.baja && d.queda > 0);
  const cuotasFuturas = (e, mes) =>
    e.config.cuotas
      .filter((q) => q.vence.slice(0, 7) > mes && !vivos(e).some((m) => m.ref === q.id))
      .sort((a, b) => a.vence.localeCompare(b.vence));
  function resumen(e, mes) {
    const p = vivos(e).filter((m) => m.tipo === 'pago' && m.mes === mes);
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
    const cerrados = l.filter((x) => x.mes < mes), actual = l.find((x) => x.mes === mes) || { ahorrado: 0 };
    const total = c.ahorroInicial + suma(l, (x) => x.ahorrado);
    const media = cerrados.length ? redondo(suma(cerrados, (x) => x.ahorrado), cerrados.length) : actual.ahorrado;
    const quedan = Math.max(0, distancia(mes, c.metaMes));
    // Si ya hay media, se supone que este mes también llegará al menos a ella.
    const base = total + Math.max(0, cerrados.length ? media - actual.ahorrado : 0);
    const final = base + media * quedan, con = (x) => final + x * (quedan + 1);
    let extra = 5000;
    while (con(extra) <= c.meta * 1.03 && extra < 100000000) extra += 5000;
    return { lista: l, total, media, final, quedan, con, extra };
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
  const api = { GRUPOS, suma, redondo, sigMes, distancia, leer, aEur, factura, vivos, saldos, pendientes, deudores, cuotasFuturas, resumen, meses, quedaParaTi, prevision, cierres, meta, reparto };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Motor = api;
})(this);
