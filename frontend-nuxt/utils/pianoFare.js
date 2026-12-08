/** Tarifa de flete de piano. Los km siguen el tramo público; la base depende del instrumento. */
export const PIANO_FARE = {
  minimo: 90000,
  tipos: {
    digital: { nombre: 'Digital / eléctrico', base: 80000, personas: 2, piso: 15000 },
    vertical: { nombre: 'Vertical / pared', base: 145000, personas: 3, piso: 30000 },
    cola: { nombre: 'Piano de cola', base: 300000, personas: 4, piso: 60000 }
  },
  kmIncluidos: 0,
  kmTramo1: 2000,
  kmLimite: 120,
  kmTramo2: 1400,
  escaleraAngosta: 40000,
  desmontajeCola: 90000,
  ayudanteExtra: 35000,
  pisosPorAyudanteExtra: 4,
  rango: { bajo: 0.95, alto: 1.15 }
}

const redondearMiles = (n) => Math.round(n / 1000) * 1000

export function calcPiano (c, i) {
  if (i.tipo === 'gran') {
    return { cotizar: true, motivo: 'Gran cola o piano de concierto: se cotiza a medida con visita o fotos.' }
  }
  const t = c.tipos[i.tipo]
  const lineas = []
  let total = t.base
  lineas.push([`Base ${t.nombre} (${t.personas} personas, carro, rampa, mantas y correas)`, t.base])

  const km = Math.max(0, +i.km || 0)
  if (km > c.kmIncluidos) {
    const t1 = Math.min(km, c.kmLimite) - c.kmIncluidos
    const t2 = Math.max(0, km - c.kmLimite)
    const d = t1 * c.kmTramo1 + t2 * c.kmTramo2
    const detalle = km > c.kmLimite
      ? ` (desde el km ${c.kmLimite + 1}: $${c.kmTramo2.toLocaleString('es-CL')}/km)`
      : ''
    total += d
    lineas.push([`Distancia: ${km} km × $${c.kmTramo1.toLocaleString('es-CL')}/km${detalle}`, d])
  }

  const pisos = Math.max(0, +i.po || 0) + Math.max(0, +i.pd || 0)
  if (pisos > 0) {
    const p = pisos * t.piso
    total += p
    lineas.push([`Escalera: ${pisos} piso(s) × $${t.piso.toLocaleString('es-CL')}`, p])
  }

  const extra = Math.floor(pisos / c.pisosPorAyudanteExtra)
  if (extra > 0) {
    const a = extra * c.ayudanteExtra
    total += a
    lineas.push([`Ayudante adicional × ${extra} (por carga en escalera)`, a])
  }

  if (i.angosta) {
    total += c.escaleraAngosta
    lineas.push(['Escalera angosta, giros o pasillo estrecho', c.escaleraAngosta])
  }

  if (i.tipo === 'cola' && i.desmontaje) {
    total += c.desmontajeCola
    lineas.push(['Desmontaje y montaje de patas y lira', c.desmontajeCola])
  }

  if (total < c.minimo) {
    lineas.push(['Ajuste a tarifa mínima', c.minimo - total])
    total = c.minimo
  }

  return {
    cotizar: false,
    lineas,
    total: redondearMiles(total),
    bajo: redondearMiles(total * c.rango.bajo),
    alto: redondearMiles(total * c.rango.alto),
    izaje: !!i.izaje
  }
}
