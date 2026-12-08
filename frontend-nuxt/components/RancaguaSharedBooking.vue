<template>
  <div>
    <section id="salidas" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">¿Cuándo salimos?</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Próximas salidas de flete Santiago ↔ Rancagua</h2>
        <p class="text-slate-600 max-w-3xl mb-8">
          Salimos el <strong>2.º y el 4.º martes</strong> de cada mes, en ambos sentidos.
          Puedes cargar y confirmar tu reserva hasta el día de la salida. Si el martes es feriado, la salida pasa al miércoles.
        </p>
        <div class="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Sentido del viaje">
          <button
            v-for="opt in sentidos"
            :key="opt"
            type="button"
            role="tab"
            class="rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors"
            :class="dir === opt ? 'border-teal-600 bg-teal-50 text-teal-800' : 'border-slate-200 bg-white text-slate-700 hover:border-teal-300'"
            :aria-selected="dir === opt"
            @click="dir = opt"
          >
            {{ opt }}
          </button>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="(x, i) in fechas"
            :key="i"
            class="rounded-2xl border-2 border-slate-200 bg-white p-5 text-center shadow-sm"
          >
            <span class="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-teal-800">Reservas abiertas</span>
            <p class="mt-3 text-4xl font-black text-teal-700 leading-none">{{ x.d.getDate() }}</p>
            <p class="mt-1 font-bold capitalize text-slate-800">{{ mesFmt.format(x.d) }}</p>
            <p class="mt-1 text-xs text-slate-500">
              {{ wkFmt.format(x.d) }} · {{ x.label }}<br>
              Confirmas hasta el día de salida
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
        <p v-if="!fechas.length" class="text-sm text-slate-500">No hay salidas próximas. Escríbenos por WhatsApp para un flete exclusivo.</p>
        <p class="mt-6 text-sm text-slate-500">
          ¿Necesitas otra fecha o un camión solo para ti?
          <button type="button" class="font-bold text-teal-700 underline" @click="elegirExclusivo">Pide un flete exclusivo a regiones</button>.
        </p>
      </div>
    </section>

    <section id="reservar" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Reserva online</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Reserva tu cupo en la próxima salida a Rancagua</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Elige el sentido, la fecha y qué envías. Calculamos un valor referencial y te abrimos WhatsApp con tu solicitud.</p>

        <div class="grid lg:grid-cols-[1.25fr_1fr] gap-6 items-start">
          <form class="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 md:p-6 space-y-4" @submit.prevent="enviar">
            <label class="block">
              <span class="text-xs font-black uppercase tracking-wide text-slate-500">Destino</span>
              <select class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" disabled>
                <option>Rancagua y comunas cercanas</option>
              </select>
            </label>
            <label class="block">
              <span class="text-xs font-black uppercase tracking-wide text-slate-500">Sentido del viaje</span>
              <select v-model="dir" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900">
                <option v-for="opt in sentidos" :key="opt" :value="opt">{{ opt }}</option>
              </select>
            </label>
            <label class="block">
              <span class="text-xs font-black uppercase tracking-wide text-slate-500">Fecha de salida</span>
              <select v-model="fechaSel" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900">
                <option v-for="(x, i) in fechas" :key="i" :value="fullFmt.format(x.d)">{{ fullFmt.format(x.d) }}</option>
                <option value="Flete exclusivo (otra fecha)">Flete exclusivo (otra fecha)</option>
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
                <input v-model="d1" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Ej: Rancagua, Machalí">
              </label>
              <label class="block">
                <span class="text-xs font-black uppercase tracking-wide text-slate-500">Dirección de entrega</span>
                <input v-model="d2" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Calle y número">
              </label>
            </div>

            <div>
              <p class="text-xs font-black uppercase tracking-wide text-slate-500 mb-2">¿Qué vas a enviar?</p>
              <div class="space-y-2">
                <div v-for="it in items" :key="it.id" class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2">
                  <span class="text-sm font-semibold text-slate-800">{{ it.name }} <span class="text-slate-400 font-medium">({{ fmtClp(it.price) }})</span></span>
                  <input v-model.number="qty[it.id]" type="number" min="0" max="50" class="w-20 rounded-lg border-2 border-slate-200 px-2 py-1.5 text-center text-sm font-bold text-slate-900">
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
              <textarea v-model="obs" rows="3" class="mt-1 w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900" placeholder="Ej: desarme de cama, acceso por calle angosta..." />
            </label>

            <p v-if="err" class="text-sm font-bold text-red-600">{{ err }}</p>
            <button type="submit" class="w-full rounded-xl bg-teal-600 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-700">
              Reservar mi cupo
            </button>
          </form>

          <aside class="lg:sticky lg:top-24 rounded-2xl bg-slate-900 text-white p-6 shadow-xl">
            <p class="text-xs font-bold uppercase tracking-wide text-teal-300">Valor referencial</p>
            <p class="mt-1 text-4xl font-black">{{ fmtClp(total.total) }}</p>
            <p class="mt-1 text-sm text-slate-300">
              {{ total.bultos > 0 ? `${total.bultos} bulto${total.bultos === 1 ? '' : 's'} · sujeto a confirmación` : 'Agrega tus bultos para calcular' }}
            </p>
            <ul class="mt-4 space-y-2 text-sm text-teal-100 list-disc pl-5">
              <li>Retiro a domicilio incluido</li>
              <li>Carga y descarga incluidas</li>
              <li>Entrega puerta a puerta</li>
              <li>$75.000 por m³ · mín. reserva $20.000</li>
            </ul>
            <p class="mt-4 text-xs text-slate-400">Valores referenciales en pesos chilenos. El precio final se confirma por WhatsApp según medidas, accesos y pisos.</p>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import {
  RANCAGUA_ITEMS,
  RANCAGUA_WA,
  fmtClp,
  proximasSalidasRancagua,
  totalReservaRancagua
} from '~/utils/rancaguaSharedFare.js'

const items = RANCAGUA_ITEMS
const sentidos = ['Santiago → Rancagua', 'Rancagua → Santiago']
const fechas = ref([])
const dir = ref(sentidos[0])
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
const qty = reactive(Object.fromEntries(RANCAGUA_ITEMS.map((it) => [it.id, 0])))

const wkFmt = new Intl.DateTimeFormat('es-CL', { weekday: 'long' })
const mesFmt = new Intl.DateTimeFormat('es-CL', { month: 'long' })
const fullFmt = new Intl.DateTimeFormat('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

const total = computed(() => totalReservaRancagua(qty, pO.value, pD.value))

function elegirFecha (i) {
  const x = fechas.value[i]
  if (!x) return
  fechaSel.value = fullFmt.format(x.d)
  document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
}

function elegirExclusivo () {
  fechaSel.value = 'Flete exclusivo (otra fecha)'
  document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
}

function mensaje () {
  const r = total.value
  const lines = [
    'Hola, quiero reservar un flete compartido (Flete Santiago – Rancagua).',
    '',
    `Sentido: ${dir.value}`,
    `Fecha: ${fechaSel.value}`,
    `Nombre: ${nom.value}`,
    `Teléfono: ${tel.value}`,
    `Retiro: ${o2.value}, ${o1.value} (pisos sin ascensor: ${pO.value})`,
    `Entrega: ${d2.value}, ${d1.value} (pisos sin ascensor: ${pD.value})`,
    '',
    'Bultos:'
  ]
  for (const it of RANCAGUA_ITEMS) {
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
  window.open(`https://wa.me/${RANCAGUA_WA}?text=${encodeURIComponent(mensaje())}`, '_blank', 'noopener')
}

onMounted(() => {
  fechas.value = proximasSalidasRancagua()
  if (fechas.value.length) fechaSel.value = fullFmt.format(fechas.value[0].d)
  else fechaSel.value = 'Flete exclusivo (otra fecha)'
})
</script>
