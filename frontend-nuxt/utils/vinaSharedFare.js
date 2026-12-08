/** Tarifas referenciales flete compartido Santiago ↔ Viña / Quinta Región. */
export const VINA_WA = '56983420052'
export const VINA_MIN_RESERVA = 20000
export const VINA_MIN_BULTO = 6000
export const VINA_PM3 = 70000
export const VINA_PISO = 5000
export const VINA_CIERRE_H = 48
export const VINA_MOSTRAR_FECHAS = 6

/** Precio por bulto ya redondeado (tabla pública). */
export const VINA_ITEMS = [
  { id: 'c2', name: 'Colchón 2 plazas', price: 65000, factor: 1.2 },
  { id: 'c1', name: 'Colchón 1,5 plaza', price: 45000, factor: 1.2 },
  { id: 'es', name: 'Escritorio armado', price: 71000, factor: 1 },
  { id: 'ed', name: 'Escritorio desarmado en caja', price: 18000, factor: 1 },
  { id: 'so', name: 'Sofá 3 cuerpos', price: 144000, factor: 1 },
  { id: 're', name: 'Refrigerador', price: 65000, factor: 1.3 },
  { id: 'la', name: 'Lavadora', price: 34000, factor: 1.5 },
  { id: 'ca', name: 'Caja de mudanza', price: 12000, factor: 1.5 }
]

export function fmtClp (n) {
  return `$${Math.round(Number(n) || 0).toLocaleString('es-CL')}`
}

/** n-ésimo día de la semana del mes (dow: 0=dom … 1=lun … 3=mié). */
export function nthWeekday (year, monthIndex, dow, n) {
  const d = new Date(year, monthIndex, 1)
  const off = (dow - d.getDay() + 7) % 7
  return new Date(year, monthIndex, 1 + off + 7 * (n - 1), 8, 0, 0)
}

/**
 * Próximas salidas: 2.º y 4.º lunes, con cierre 48 h antes.
 * Usar solo en cliente (zona horaria del navegador / Chile).
 */
export function proximasSalidasVina (now = new Date(), mostrar = VINA_MOSTRAR_FECHAS) {
  const salidas = [
    { dow: 1, n: 2, label: '2.º lunes' },
    { dow: 1, n: 4, label: '4.º lunes' }
  ]
  const list = []
  for (let k = 0; k < 8; k++) {
    for (const s of salidas) {
      const d = nthWeekday(now.getFullYear(), now.getMonth() + k, s.dow, s.n)
      if (d.getTime() - now.getTime() > VINA_CIERRE_H * 3600e3) {
        list.push({ d, label: s.label })
      }
    }
  }
  list.sort((a, b) => a.d - b.d)
  return list.slice(0, mostrar)
}

export function precioBultoPorMedidas (largoCm, anchoCm, altoCm, factor = 1) {
  const m3 = (largoCm * anchoCm * altoCm) / 1e6
  const raw = m3 * VINA_PM3 * factor
  return Math.max(VINA_MIN_BULTO, Math.round(raw / 1000) * 1000)
}

export function estimacionCourier (largoCm, anchoCm, altoCm, pesoKg) {
  const volKg = (largoCm * anchoCm * altoCm) / 4000
  const kg = Math.max(Number(pesoKg) || 0, volKg)
  const C5 = 7730
  const SL = 457
  const courier = kg > 5 ? C5 + (kg - 5) * SL : C5
  return { volKg, kgFacturable: kg, courier, m3: (largoCm * anchoCm * altoCm) / 1e6 }
}

export function totalReserva (cantidades, pisosOrigen = 0, pisosDestino = 0) {
  let sub = 0
  let n = 0
  for (const it of VINA_ITEMS) {
    const q = Math.max(0, Number(cantidades[it.id]) || 0)
    sub += q * it.price
    n += q
  }
  const pisos = Math.max(0, Number(pisosOrigen) || 0) + Math.max(0, Number(pisosDestino) || 0)
  if (n === 0) return { total: 0, bultos: 0, pisos }
  return {
    total: Math.max(VINA_MIN_RESERVA, sub) + pisos * VINA_PISO,
    bultos: n,
    pisos
  }
}
