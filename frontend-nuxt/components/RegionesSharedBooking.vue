<template>
  <div>
    <section id="fechas" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">¿Cuándo salimos?</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Próximas salidas de fletes a regiones</h2>
        <p class="text-slate-600 max-w-3xl mb-6">
          Viña del Mar y Valparaíso: <strong>2.º y 4.º lunes</strong>.
          Ruta 5 Sur (Rancagua, Curicó y Talca): <strong>2.º y 4.º martes</strong>. Ambos sentidos. Cierre 48 h antes.
        </p>
        <div class="flex flex-wrap gap-2 mb-6" role="group" aria-label="Ruta">
          <button
            v-for="g in groups"
            :key="g.id"
            type="button"
            class="rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors"
            :class="currentGroup === g.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300'"
            :aria-pressed="currentGroup === g.id"
            @click="currentGroup = g.id"
          >
            {{ g.label }}
          </button>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" aria-live="polite">
          <div
            v-for="(x, i) in fechasActuales"
            :key="`${currentGroup}-${i}`"
            class="rounded-2xl border-2 border-slate-200 bg-slate-50 p-5 text-center shadow-sm"
          >
            <span class="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-teal-800">Reservas abiertas</span>
            <p class="mt-3 text-4xl font-black text-teal-700 leading-none">{{ x.d.getDate() }}</p>
            <p class="mt-1 font-bold capitalize text-slate-800">{{ mesFmt.format(x.d) }}</p>
            <p class="mt-1 text-xs text-slate-500">
              {{ wkFmt.format(x.d) }} · {{ x.label }}<br>
              Cierre: {{ shortFmt.format(cierre(x.d)) }}
            </p>
            <button
              type="button"
              class="mt-4 w-full rounded-xl border-2 border-teal-600 px-4 py-2.5 text-sm font-black text-teal-700 hover:bg-teal-50"
              @click="elegirFecha(i)"
            >
              Reservar esta fecha
            </button>
          </div>
        </div>
        <p v-if="!fechasActuales.length" class="text-sm text-slate-500">No hay salidas próximas con cupo abierto. Escríbenos por WhatsApp para un flete exclusivo.</p>
        <p class="mt-6 text-sm text-slate-500">
          ¿Necesitas otra fecha o un camión solo para ti?
          <button type="button" class="font-bold text-teal-700 underline" @click="elegirExclusivo">Pide un flete exclusivo a regiones</button>.
        </p>
      </div>
    </section>

    <section id="reservar" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Reserva online</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Reserva tu cupo en el próximo flete a regiones</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Elige ruta, fecha y qué envías. Calculamos un valor referencial y te abrimos WhatsApp con tu solicitud lista.</p>

        <div class="grid lg:grid-cols-[1.25fr_1fr] gap-6 items-start">
          <form class="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 space-y-4" @submit.prevent="enviar">
            <label class="block">
              <span class="text-xs font-black uppercase tracking-wide text-slate-500">Destino</span>
              <select v-model="ruta" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" @change="onRutaChange">
                <option value="vina">Viña del Mar y Valparaíso (Quinta Región)</option>
                <option value="rancagua">Rancagua</option>
                <option value="curico">Curicó</option>
                <option value="talca">Talca</option>
                <option value="otra">Otra ciudad (Chillán, Concepción, Temuco…)</option>
              </select>
            </label>
            <label class="block">
              <span class="text-xs font-black uppercase tracking-wide text-slate-500">Sentido del viaje</span>
              <select v-model="dir" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900">
                <option v-for="opt in dirOptions" :key="opt" :value="opt">{{ opt }}</option>
              </select>
            </label>
            <label class="block">
              <span class="text-xs font-black uppercase tracking-wide text-slate-500">Fecha de salida</span>
              <select v-model="fechaSel" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900">
                <option v-for="(x, i) in fechasFormulario" :key="i" :value="fullFmt.format(x.d)">{{ fullFmt.format(x.d) }}</option>
                <option :value="fechaExtra">{{ fechaExtra }}</option>
              </select>
            </label>
            <div class="grid sm:grid-cols-2 gap-3">
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Nombre</span>
                <input v-model="nom" autocomplete="name" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Tu nombre">
              </label>
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Teléfono / WhatsApp</span>
                <input v-model="tel" autocomplete="tel" inputmode="tel" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="+56 9 ...">
              </label>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Comuna de retiro</span>
                <input v-model="o1" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Ej: Providencia">
              </label>
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Dirección de retiro</span>
                <input v-model="o2" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Calle y número">
              </label>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Comuna o ciudad de entrega</span>
                <input v-model="d1" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Ej: Talca, Reñaca, Curicó">
              </label>
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Dirección de entrega</span>
                <input v-model="d2" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Calle y número">
              </label>
            </div>

            <div>
              <p class="text-xs font-black uppercase tracking-wide text-slate-500 mb-2">¿Qué vas a enviar?</p>
              <div class="space-y-2">
                <div v-for="it in itemsConPrecio" :key="it.id" class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <span class="text-sm font-semibold text-slate-800">{{ it.name }} <span class="text-slate-400 font-medium">({{ fmtClp(it.price) }})</span></span>
                  <input v-model.number="qty[it.id]" type="number" min="0" max="50" class="w-20 rounded-lg border-2 border-slate-200 px-2 py-1.5 text-center text-sm font-bold text-slate-900" :aria-label="`Cantidad: ${it.name}`">
                </div>
              </div>
            </div>

            <div class="grid sm:grid-cols-2 gap-3">
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Pisos sin ascensor en el retiro</span>
                <input v-model.number="pO" type="number" min="0" max="8" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900">
              </label>
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Pisos sin ascensor en la entrega</span>
                <input v-model.number="pD" type="number" min="0" max="8" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900">
              </label>
            </div>

            <label class="block">
              <span class="text-xs font-black uppercase tracking-wide text-slate-500">Otros bultos u observaciones</span>
              <textarea v-model="obs" rows="3" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Ej: medidas de un bulto especial, desarme de cama, acceso por calle angosta..." />
            </label>

            <p v-if="err" class="text-sm font-bold text-red-600">{{ err }}</p>
            <button type="submit" class="w-full rounded-xl bg-teal-600 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-700">
              Enviar reserva por WhatsApp
            </button>
          </form>

          <aside class="lg:sticky lg:top-24 rounded-2xl bg-slate-900 text-white p-6 shadow-xl" aria-live="polite">
            <p class="text-xs font-bold uppercase tracking-wide text-teal-300">Valor referencial</p>
            <p class="mt-1 text-4xl font-black">{{ fmtClp(total.total) }}</p>
            <p class="mt-1 text-sm text-slate-300">
              {{ total.bultos > 0 ? `${total.bultos} bulto${total.bultos === 1 ? '' : 's'} · sujeto a confirmación` : 'Agrega tus bultos para calcular' }}
            </p>
            <ul class="mt-4 space-y-2 text-sm text-teal-100 list-disc pl-5">
              <li>Retiro a domicilio incluido</li>
              <li>Carga y descarga incluidas</li>
              <li>Entrega a domicilio incluida</li>
              <li>Mínimo por reserva: $20.000</li>
            </ul>
            <p class="mt-4 text-xs text-slate-400">Valores referenciales en pesos chilenos. El precio final se confirma por WhatsApp según medidas, accesos y pisos.</p>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import {
  REGIONES_ITEMS,
  REGIONES_GROUPS,
  REGIONES_ROUTES,
  REGIONES_WA,
  REGIONES_CIERRE_H,
  fmtClp,
  departuresForGroup,
  precioBulto,
  totalReservaRegiones
} from '~/utils/regionesSharedFare.js'

const route = useRoute()

const groups = REGIONES_GROUPS
const currentGroup = ref('vina')
const cache = ref({})
const ruta = ref('vina')
const dir = ref('')
const fechaSel = ref('')
const nom = ref('')
const tel = ref('')
const o1 = ref('')
const o2 = ref('')
const d1 = ref('')
const d2 = ref('')
const pO = ref(0)
const pD = ref(0)
const obs = ref('')
const err = ref('')
const qty = reactive(Object.fromEntries(REGIONES_ITEMS.map((it) => [it.id, 0])))

const wkFmt = new Intl.DateTimeFormat('es-CL', { weekday: 'long' })
const mesFmt = new Intl.DateTimeFormat('es-CL', { month: 'long' })
const fullFmt = new Intl.DateTimeFormat('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const shortFmt = new Intl.DateTimeFormat('es-CL', { weekday: 'short', day: 'numeric', month: 'short' })

const fechasActuales = computed(() => cache.value[currentGroup.value] || [])
const fechasFormulario = computed(() => {
  const g = REGIONES_ROUTES[ruta.value]?.group
  return g ? (cache.value[g] || []) : []
})
const fechaExtra = computed(() => {
  const g = REGIONES_ROUTES[ruta.value]?.group
  return g ? 'Flete exclusivo (otra fecha)' : 'Lista de espera / flete exclusivo'
})
const dirOptions = computed(() => {
  const label = REGIONES_ROUTES[ruta.value]?.label || 'destino'
  return [`Santiago → ${label}`, `${label} → Santiago`]
})
const itemsConPrecio = computed(() =>
  REGIONES_ITEMS.map((it) => ({ ...it, price: precioBulto(it, ruta.value) }))
)
const total = computed(() => totalReservaRegiones(qty, ruta.value, pO.value, pD.value))

function cierre (d) {
  return new Date(d.getTime() - REGIONES_CIERRE_H * 3600e3)
}

function syncFechaDefault () {
  const list = fechasFormulario.value
  if (list.length) fechaSel.value = fullFmt.format(list[0].d)
  else fechaSel.value = fechaExtra.value
}

function onRutaChange () {
  dir.value = dirOptions.value[0]
  const g = REGIONES_ROUTES[ruta.value]?.group
  if (g) currentGroup.value = g
  syncFechaDefault()
}

function elegirFecha (i) {
  const g = groups.find((x) => x.id === currentGroup.value)
  if (!g) return
  ruta.value = g.defaultRoute
  onRutaChange()
  const x = fechasActuales.value[i]
  if (x) fechaSel.value = fullFmt.format(x.d)
  document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
}

function elegirExclusivo () {
  fechaSel.value = fechaExtra.value
  document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
}

function mensaje () {
  const r = total.value
  const lines = [
    'Hola FletesPro, quiero reservar un flete a regiones.',
    '',
    `Destino: ${REGIONES_ROUTES[ruta.value]?.label || ruta.value}`,
    `Sentido: ${dir.value}`,
    `Fecha: ${fechaSel.value}`,
    `Nombre: ${nom.value}`,
    `Teléfono: ${tel.value}`,
    `Retiro: ${o2.value}, ${o1.value} (pisos sin ascensor: ${pO.value})`,
    `Entrega: ${d2.value}, ${d1.value} (pisos sin ascensor: ${pD.value})`,
    '',
    'Bultos:'
  ]
  for (const it of REGIONES_ITEMS) {
    const q = Number(qty[it.id]) || 0
    if (q) lines.push(`- ${q} x ${it.name}`)
  }
  if (obs.value) lines.push(`Observaciones: ${obs.value}`)
  lines.push('', `Valor referencial: ${fmtClp(r.total)}`)
  return lines.join('\n')
}

function enviar () {
  err.value = ''
  const r = total.value
  if (!nom.value || !tel.value || !o1.value || !d1.value || r.bultos === 0) {
    err.value = 'Completa nombre, teléfono, comunas de retiro y entrega, y al menos un bulto.'
    return
  }
  window.open(`https://wa.me/${REGIONES_WA}?text=${encodeURIComponent(mensaje())}`, '_blank', 'noopener')
}

watch(fechaExtra, (v) => {
  if (!fechasFormulario.value.length) fechaSel.value = v
})

onMounted(() => {
  const now = new Date()
  const next = {}
  for (const g of REGIONES_GROUPS) next[g.id] = departuresForGroup(g, now)
  cache.value = next
  if (route.query.waitlist === '1' || route.query.destino === 'otra') {
    ruta.value = 'otra'
  }
  onRutaChange()
})
</script>
