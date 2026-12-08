<template>
  <div class="mx-auto max-w-6xl">
    <div class="mb-6">
      <h1 class="text-2xl font-black tracking-tight text-slate-900">WhatsApp</h1>
      <p class="text-sm text-slate-500 mt-1">Clics en los botones del sitio y personas que escribieron a la sesión vinculada.</p>
    </div>

    <div v-if="error" class="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ error }}</div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      <div v-for="card in tarjetas" :key="card.label" class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p class="text-xs font-bold uppercase tracking-wide text-slate-500">{{ card.label }}</p>
        <p class="mt-1 text-2xl font-black text-slate-900">{{ card.valor }}</p>
        <p class="text-xs text-slate-500 mt-1">{{ card.detalle }}</p>
      </div>
    </div>

    <section class="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden mb-6">
      <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200">
        <div class="flex items-center gap-2">
          <button type="button" class="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" aria-label="Mes anterior" @click="cambiarMes(-1)">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button type="button" class="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" aria-label="Mes siguiente" @click="cambiarMes(1)">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </button>
          <h2 class="text-lg font-black text-slate-900 capitalize ml-1">{{ tituloMes }}</h2>
        </div>
        <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-bold text-slate-700 hover:bg-slate-50" @click="irHoy">Hoy</button>
      </div>
      <div class="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-500">
        <div v-for="d in diasSemana" :key="d" class="px-2 py-2 text-center">{{ d }}</div>
      </div>
      <div class="grid grid-cols-7">
        <button
          v-for="celda in celdas"
          :key="celda.key"
          type="button"
          class="min-h-[92px] sm:min-h-[112px] border-b border-r border-slate-100 p-1 text-left hover:bg-slate-50"
          :class="celda.inMonth ? 'bg-white' : 'bg-slate-50/60'"
          @click="elegirDia(celda.key)"
        >
          <span
            class="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold"
            :class="celda.isToday ? 'bg-teal-600 text-white' : (celda.key === diaSeleccionado ? 'bg-teal-100 text-teal-800' : (celda.inMonth ? 'text-slate-800' : 'text-slate-400'))"
          >{{ celda.day }}</span>
          <p v-if="celda.clics" class="mt-1 truncate px-1 text-[11px] font-black text-teal-700">{{ celda.clics }} clics</p>
          <p v-if="celda.mensajes" class="truncate px-1 text-[11px] font-bold text-slate-500">{{ celda.mensajes }} msg</p>
        </button>
      </div>
      <div class="border-t border-slate-200 bg-slate-50 px-4 py-4">
        <h3 class="text-sm font-black text-slate-900">{{ tituloDia }}</h3>
        <p v-if="!detalle.length" class="mt-2 text-sm text-slate-500">Este día no tiene clics ni mensajes.</p>
        <ul v-else class="mt-3 divide-y divide-slate-200">
          <li v-for="(item, i) in detalle" :key="i" class="py-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full px-2 py-0.5 text-[11px] font-bold" :class="item.tipo === 'mensaje' ? 'bg-teal-100 text-teal-800' : 'bg-slate-200 text-slate-700'">
                {{ item.tipo === 'mensaje' ? 'Mensaje' : 'Clic' }}
              </span>
              <span class="text-xs font-bold text-slate-500">{{ item.hora }}</span>
            </div>
            <p v-if="item.tipo === 'clic'" class="mt-1 text-sm text-slate-800">{{ etiquetaOrigen(item.origen) }} · {{ item.pagina || 'Sin página' }}</p>
            <p v-else class="mt-1 text-sm text-slate-800">{{ item.telefono }} · {{ item.preview || 'Mensaje sin texto' }}</p>
          </li>
        </ul>
      </div>
    </section>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-4">De dónde vienen, este mes</h2>
        <ul class="space-y-2">
          <li v-for="item in data.porOrigen" :key="item.nombre" class="flex items-center justify-between text-sm">
            <span class="text-slate-700">{{ etiquetaOrigen(item.nombre) }}</span>
            <span class="font-bold text-slate-900">{{ item.total }}</span>
          </li>
          <li v-if="!data.porOrigen.length" class="text-sm text-slate-500">Sin clics este mes.</li>
        </ul>
      </section>
      <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-4">Páginas con más clics</h2>
        <ul class="space-y-2">
          <li v-for="item in data.porPagina" :key="item.nombre" class="flex items-center justify-between gap-3 text-sm">
            <span class="truncate text-slate-700">{{ item.nombre }}</span>
            <span class="font-bold text-slate-900">{{ item.total }}</span>
          </li>
          <li v-if="!data.porPagina.length" class="text-sm text-slate-500">Sin clics este mes.</li>
        </ul>
      </section>
    </div>

    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-6">
      <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
        <div>
          <h2 class="text-lg font-black text-slate-900">Mensajes recibidos</h2>
          <p class="text-sm text-slate-500 mt-1">{{ data.business.nota }}</p>
        </div>
        <span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold" :class="sesionConectada ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-600'">
          Sesión {{ data.sesion }}
        </span>
      </div>
      <div class="grid grid-cols-2 gap-3 mb-4">
        <div class="rounded-xl bg-slate-50 p-4">
          <p class="text-xs font-bold uppercase text-slate-500">Mensajes este mes</p>
          <p class="text-2xl font-black text-slate-900">{{ data.mensajes.totalMes }}</p>
        </div>
        <div class="rounded-xl bg-slate-50 p-4">
          <p class="text-xs font-bold uppercase text-slate-500">Personas distintas</p>
          <p class="text-2xl font-black text-slate-900">{{ data.mensajes.personasMes }}</p>
        </div>
      </div>
      <ul class="divide-y divide-slate-100">
        <li v-for="(m, i) in data.mensajes.recientes" :key="i" class="py-3">
          <p class="text-sm font-bold text-slate-900">{{ m.telefono }}</p>
          <p class="text-sm text-slate-600">{{ m.preview || 'Mensaje sin texto' }}</p>
          <p class="text-xs text-slate-400">{{ m.cuando }}</p>
        </li>
        <li v-if="!data.mensajes.recientes.length" class="py-3 text-sm text-slate-500">Aún no hay mensajes guardados.</li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { API_BASE_URL } from '../../config/api.js'

definePageMeta({ layout: 'admin' })

const error = ref('')
const data = ref({
  hoy: { clics: 0, personas: 0 },
  semana: { clics: 0, personas: 0 },
  mes: { clics: 0, personas: 0 },
  porOrigen: [],
  porPagina: [],
  porDia: [],
  eventos: [],
  mensajes: { totalMes: 0, personasMes: 0, recientes: [] },
  sesion: 'desconectada',
  business: { nota: '' }
})

const tarjetas = computed(() => [
  { label: 'Clics hoy', valor: data.value.hoy.clics, detalle: `${data.value.hoy.personas} personas` },
  { label: 'Clics 7 días', valor: data.value.semana.clics, detalle: `${data.value.semana.personas} personas` },
  { label: 'Clics del mes', valor: data.value.mes.clics, detalle: `${data.value.mes.personas} personas` },
  { label: 'Escribieron este mes', valor: data.value.mensajes.personasMes, detalle: `${data.value.mensajes.totalMes} mensajes` }
])

const sesionConectada = computed(() => String(data.value.sesion).toUpperCase() === 'CONNECTED')
const diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const mesCursor = ref(inicioMes(hoyChile()))
const diaSeleccionado = ref(hoyChile())

const conteo = computed(() => {
  const map = {}
  for (const item of data.value.eventos || []) {
    if (!map[item.dia]) map[item.dia] = { clics: 0, mensajes: 0 }
    if (item.tipo === 'mensaje') map[item.dia].mensajes += 1
    else map[item.dia].clics += 1
  }
  return map
})

const celdas = computed(() => {
  const inicio = mesCursor.value
  const year = inicio.getFullYear()
  const month = inicio.getMonth()
  const primero = new Date(year, month, 1)
  const offset = (primero.getDay() + 6) % 7
  const diasMes = new Date(year, month + 1, 0).getDate()
  const hoy = hoyChile()
  const celdasMes = []
  for (let i = 0; i < 42; i += 1) {
    const fecha = new Date(year, month, 1 - offset + i)
    const key = clave(fecha)
    const info = conteo.value[key] || { clics: 0, mensajes: 0 }
    celdasMes.push({
      key,
      day: fecha.getDate(),
      inMonth: fecha.getMonth() === month,
      isToday: key === hoy,
      clics: info.clics,
      mensajes: info.mensajes
    })
  }
  return celdasMes.slice(0, offset + diasMes > 35 ? 42 : 35)
})

const tituloMes = computed(() => mesCursor.value.toLocaleDateString('es-CL', { month: 'long', year: 'numeric' }))

const tituloDia = computed(() => {
  const [y, m, d] = diaSeleccionado.value.split('-').map(Number)
  if (!d) return 'Día'
  return new Date(y, m - 1, d).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
})

const detalle = computed(() => {
  return (data.value.eventos || [])
    .filter((item) => item.dia === diaSeleccionado.value)
    .sort((a, b) => String(a.hora).localeCompare(String(b.hora)))
})

function hoyChile() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}

function clave(fecha) {
  const y = fecha.getFullYear()
  const m = String(fecha.getMonth() + 1).padStart(2, '0')
  const d = String(fecha.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function inicioMes(claveDia) {
  const [y, m] = claveDia.split('-').map(Number)
  return new Date(y, m - 1, 1)
}

function cambiarMes(delta) {
  const actual = mesCursor.value
  mesCursor.value = new Date(actual.getFullYear(), actual.getMonth() + delta, 1)
}

function irHoy() {
  const hoy = hoyChile()
  diaSeleccionado.value = hoy
  mesCursor.value = inicioMes(hoy)
}

function elegirDia(key) {
  diaSeleccionado.value = key
  mesCursor.value = inicioMes(key)
}

function etiquetaOrigen(nombre) {
  const map = {
    flotante: 'Botón flotante',
    topbar: 'Barra superior',
    menu: 'Menú',
    calculadora: 'Calculadora',
    formulario: 'Formulario de contacto',
    pagina: 'Botón de la página',
    enlace: 'Enlace'
  }
  return map[nombre] || nombre
}

onMounted(async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/admin/whatsapp`)
    if (!res.ok) throw new Error('respuesta')
    data.value = await res.json()
  } catch (err) {
    error.value = 'No se pudieron cargar los datos de WhatsApp.'
  }
})
</script>
