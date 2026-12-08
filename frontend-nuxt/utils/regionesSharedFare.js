/** Tarifas y calendario fletes a regiones (hub). */
export const REGIONES_WA = '56983420052'
export const REGIONES_MIN_RESERVA = 20000
export const REGIONES_MIN_BULTO = 6000
export const REGIONES_PM3 = 70000
export const REGIONES_PISO = 5000
export const REGIONES_CIERRE_H = 48
export const REGIONES_MOSTRAR = 6

/** Feriados fijos MM-DD (índice mes 0-based en cálculo). */
const FERIADOS = ['0-1', '4-1', '4-21', '7-15', '8-18', '8-19', '10-1', '11-8', '11-25']

export const REGIONES_ITEMS = [
  { id: 'c2', name: 'Colchón 2 plazas', m3: 0.665, f: 1.5 },
  { id: 'c1', name: 'Colchón 1,5 plaza', m3: 0.4389, f: 1.5 },
  { id: 'es', name: 'Escritorio armado', m3: 0.735, f: 1.0 },
  { id: 'ed', name: 'Escritorio desarmado en caja', m3: 0.147, f: 1.0 },
  { id: 'so', name: 'Sofá 3 cuerpos', m3: 1.53, f: 1.0 },
  { id: 're', name: 'Refrigerador', m3: 0.663, f: 1.5 },
  { id: 'la', name: 'Lavadora', m3: 0.324, f: 1.6 },
  { id: 'ca', name: 'Caja de mudanza', m3: 0.08, f: 2.3 },
  { id: 'bp', name: 'Bulto pesado 60×60×60 cm (30–40 kg)', m3: 0.216, f: 1.0 },
  { id: 'bg', name: 'Bulto grande 80×80×120 cm (hasta 50 kg)', m3: 0.768, f: 1.0 }
]

export const REGIONES_ROUTES = {
  vina: { label: 'Viña del Mar y Valparaíso', price: REGIONES_PM3, group: 'vina' },
  rancagua: { label: 'Rancagua', price: 75000, group: 'sur' },
  curico: { label: 'Curicó', price: 75000, group: 'sur' },
  talca: { label: 'Talca', price: 75000, group: 'sur' },
  otra: { label: 'otra ciudad', price: REGIONES_PM3, group: null }
}

export const REGIONES_GROUPS = [
  {
    id: 'vina',
    label: 'Viña del Mar y Valparaíso',
    defaultRoute: 'vina',
    salidas: [
      { dow: 1, n: 2, label: '2.º lunes' },
      { dow: 1, n: 4, label: '4.º lunes' }
    ]
  },
  {
    id: 'sur',
    label: 'Ruta 5 Sur: Rancagua, Curicó y Talca',
    defaultRoute: 'talca',
    salidas: [
      { dow: 2, n: 2, label: '2.º martes' },
      { dow: 2, n: 4, label: '4.º martes' }
    ]
  }
]

export const REGIONES_RUTAS_CARDS = [
  {
    from: 'Santiago ↔ Viña del Mar',
    km: 'Ruta 68 · cerca de 100 km · Valparaíso, Concón, Quilpué, Villa Alemana, Quillota',
    next: '2.º y 4.º lunes',
    blurb: 'Flete compartido y mudanzas pequeñas a la Quinta Región.',
    to: '/flete-santiago-vina-del-mar',
    cta: 'Flete Santiago – Viña del Mar'
  },
  {
    from: 'Santiago ↔ Rancagua',
    km: "Ruta 5 Sur · cerca de 85 km · Región de O'Higgins",
    next: '2.º y 4.º martes',
    blurb: 'Descarga en la primera parada de la Ruta 5 Sur. $75.000/m³.',
    to: '/flete-santiago-rancagua',
    cta: 'Flete Santiago – Rancagua'
  },
  {
    from: 'Santiago ↔ Curicó',
    km: 'Ruta 5 Sur · cerca de 190 km · Región del Maule',
    next: '2.º y 4.º martes',
    blurb: 'Parada intermedia entre Rancagua y Talca. $75.000/m³.',
    to: '/flete-santiago-curico',
    cta: 'Flete Santiago – Curicó'
  },
  {
    from: 'Santiago ↔ Talca',
    km: 'Ruta 5 Sur · cerca de 255 km · capital del Maule',
    next: '2.º y 4.º martes',
    blurb: 'Fin de la ruta: carga de ida y de retorno. $75.000/m³.',
    to: '/flete-santiago-talca',
    cta: 'Flete Santiago – Talca'
  }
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

export function departuresForGroup (group, now = new Date(), mostrar = REGIONES_MOSTRAR) {
  const list = []
  for (let k = 0; k < 8; k++) {
    for (const s of group.salidas) {
      const d = nthWeekday(now.getFullYear(), now.getMonth() + k, s.dow, s.n)
      if (d.getTime() - now.getTime() > REGIONES_CIERRE_H * 3600e3 && !esFeriado(d)) {
        list.push({ d, label: s.label })
      }
    }
  }
  list.sort((a, b) => a.d - b.d)
  return list.slice(0, mostrar)
}

export function precioBulto (item, routeKey = 'talca') {
  const R = REGIONES_ROUTES[routeKey] || REGIONES_ROUTES.talca
  const raw = item.m3 * R.price * item.f
  return Math.max(REGIONES_MIN_BULTO, Math.round(raw / 1000) * 1000)
}

export function totalReservaRegiones (cantidades, routeKey, pisosOrigen = 0, pisosDestino = 0) {
  let sub = 0
  let n = 0
  for (const it of REGIONES_ITEMS) {
    const q = Math.max(0, Number(cantidades[it.id]) || 0)
    sub += q * precioBulto(it, routeKey)
    n += q
  }
  const pisos = Math.max(0, Number(pisosOrigen) || 0) + Math.max(0, Number(pisosDestino) || 0)
  if (n === 0) return { total: 0, bultos: 0, pisos }
  return {
    total: Math.max(REGIONES_MIN_RESERVA, sub) + pisos * REGIONES_PISO,
    bultos: n,
    pisos
  }
}

export function calcVolumetrico (largoCm, anchoCm, altoCm, pesoKg, factor = 1) {
  const L = Number(largoCm) || 0
  const A = Number(anchoCm) || 0
  const H = Number(altoCm) || 0
  const W = Number(pesoKg) || 0
  if (!(L > 0 && A > 0 && H > 0)) return null
  const cm3 = L * A * H
  const volKg = cm3 / 4000
  const kgFacturable = Math.max(W, volKg)
  const m3 = cm3 / 1e6
  const ours = Math.max(REGIONES_MIN_BULTO, Math.round((m3 * REGIONES_PM3 * factor) / 1000) * 1000)
  const sorted = [L, A, H].sort((a, b) => b - a)
  const overChilex = sorted[0] > 120 || sorted[1] > 80 || sorted[2] > 80 || W > 50
  const small = m3 < 0.25 && W < 30
  return { volKg, kgFacturable, m3, ours, overChilex, small }
}
