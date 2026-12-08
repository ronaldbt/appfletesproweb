/** Tarifas y calendario flete compartido Santiago ↔ Rancagua. */
export const RANCAGUA_WA = '56983420052'
export const RANCAGUA_MIN_RESERVA = 20000
export const RANCAGUA_MIN_BULTO = 6000
export const RANCAGUA_PM3 = 75000
export const RANCAGUA_PISO = 5000
export const RANCAGUA_MOSTRAR = 6

/** Feriados fijos MM-DD (mes 0-based). Si cae en martes de salida → miércoles. */
const FERIADOS = ['0-1', '4-1', '4-21', '7-15', '8-18', '8-19', '10-1', '11-8', '11-25']

/** Precios publicados (alineados a Talca / Ruta 5 Sur · $75.000/m³ + ajustes de bulto). */
export const RANCAGUA_ITEMS = [
  { id: 'c2', name: 'Colchón 2 plazas', m3: 0.67, f: 1.5, price: 75500 },
  { id: 'c1', name: 'Colchón 1,5 plaza', m3: 0.44, f: 1.5, price: 49500 },
  { id: 'es', name: 'Escritorio armado', m3: 0.73, f: 1.0, price: 57000 },
  { id: 'ed', name: 'Escritorio desarmado en caja', m3: 0.15, f: 1.0, price: 11500 },
  { id: 'so', name: 'Sofá 3 cuerpos', m3: 1.53, f: 1.0, price: 115000 },
  { id: 're', name: 'Refrigerador', m3: 0.66, f: 1.5, price: 74500 },
  { id: 'la', name: 'Lavadora', m3: 0.32, f: 1.6, price: 42000 },
  { id: 'ca', name: 'Caja de mudanza', m3: 0.08, f: 2.3, price: 22000 },
  { id: 'bp', name: 'Bulto pesado 60×60×60 cm (30–40 kg)', m3: 0.22, f: 1.0, price: 32000 },
  { id: 'bg', name: 'Bulto grande 80×80×120 cm (hasta 50 kg)', m3: 0.77, f: 1.0, price: 58000 }
]

export function fmtClp (n) {
  return `$${Math.round(Number(n) || 0).toLocaleString('es-CL')}`
}

export function nthWeekday (year, monthIndex, dow, n) {
  const d = new Date(year, monthIndex, 1)
  const off = (dow - d.getDay() + 7) % 7
  return new Date(year, monthIndex, 1 + off + 7 * (n - 1), 8, 0, 0)
}

function esFeriado (d) {
  return FERIADOS.includes(`${d.getMonth()}-${d.getDate()}`)
}

/** Si el martes es feriado, la salida pasa al miércoles. */
function ajustarFeriado (d) {
  if (!esFeriado(d)) return d
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 8, 0, 0)
}

/**
 * Próximas salidas: 2.º y 4.º martes (o miércoles si feriado).
 * Puedes confirmar hasta el día de la salida.
 */
export function proximasSalidasRancagua (now = new Date(), mostrar = RANCAGUA_MOSTRAR) {
  const salidas = [
    { n: 2, labelBase: '2.º martes' },
    { n: 4, labelBase: '4.º martes' }
  ]
  const list = []
  for (let k = 0; k < 8; k++) {
    const y = now.getFullYear()
    const m = now.getMonth() + k
    for (const s of salidas) {
      const raw = nthWeekday(y, m, 2, s.n)
      const d = ajustarFeriado(raw)
      if (d.getTime() > now.getTime()) {
        list.push({
          d,
          label: d.getDay() === 2 ? s.labelBase : `${s.labelBase} → miércoles`
        })
      }
    }
  }
  list.sort((a, b) => a.d - b.d)
  const seen = new Set()
  const unique = []
  for (const x of list) {
    const key = x.d.toISOString().slice(0, 10)
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(x)
  }
  return unique.slice(0, mostrar)
}

export function totalReservaRancagua (cantidades, pisosOrigen = 0, pisosDestino = 0) {
  let sub = 0
  let n = 0
  for (const it of RANCAGUA_ITEMS) {
    const q = Math.max(0, Number(cantidades[it.id]) || 0)
    sub += q * it.price
    n += q
  }
  const pisos = Math.max(0, Number(pisosOrigen) || 0) + Math.max(0, Number(pisosDestino) || 0)
  if (n === 0) return { total: 0, bultos: 0, pisos }
  return {
    total: Math.max(RANCAGUA_MIN_RESERVA, sub) + pisos * RANCAGUA_PISO,
    bultos: n,
    pisos
  }
}
