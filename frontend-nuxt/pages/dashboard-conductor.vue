<template>
  <div class="mx-auto max-w-6xl">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h1 class="text-2xl font-black tracking-tight text-slate-900">Centro de control</h1>
        <p class="text-sm text-slate-500 mt-1 capitalize">{{ fechaActual }}</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors"
          :class="disponible ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-500/30' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'"
          @click="toggleDisponibilidad"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
          {{ disponible ? 'Disponible' : 'No disponible' }}
        </button>
        <button type="button" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50" @click="loadAllData">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          Actualizar
        </button>
      </div>
    </div>

    <div v-if="proximoFlete" class="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <div class="min-w-0 flex-1">
          <h2 class="text-lg font-black text-slate-900">Próximo flete</h2>
          <p class="mt-1 font-semibold text-slate-800">{{ proximoFlete.origen || 'Origen' }} → {{ proximoFlete.destino || 'Destino' }}</p>
          <p class="mt-1 text-sm text-slate-600">{{ formatearFechaHora(proximoFlete.programado_para) }}</p>
          <p class="text-sm text-slate-600">{{ proximoFlete.nombre_cliente || 'Sin cliente' }} · {{ proximoFlete.telefono_cliente || 'Sin teléfono' }}</p>
          <p v-if="mostrarGanancias" class="mt-2 text-lg font-black text-teal-800">Tu ganancia {{ clp(ganancia(proximoFlete.precio)) }}</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      <div v-for="card in tarjetas" :key="card.label" class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p class="text-xs font-bold uppercase tracking-wide text-slate-500">{{ card.label }}</p>
        <p class="mt-1 text-2xl font-black text-slate-900">{{ card.valor }}</p>
      </div>
    </div>

    <ReservasCalendario
      :events="eventosCalendario"
      :conductores="conductores"
      :show-price="mostrarGanancias"
      :editable="false"
      class="mb-6"
    />
    <p v-if="mostrarGanancias" class="mb-6 text-xs text-slate-500">Los montos del calendario son tu 20%.</p>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { API_BASE_URL } from '../config/api.js'
import { MOSTRAR_GANANCIAS_CONDUCTOR } from '../config/conductorUi.js'

definePageMeta({ layout: 'admin' })

const mostrarGanancias = MOSTRAR_GANANCIAS_CONDUCTOR

const fletes = ref([])
const loading = ref(false)
const disponible = ref(true)
const fechaActual = ref('')
const proximoFlete = ref(null)
const fletesHoy = ref([])
const usuario = ref(null)

const stats = ref({
  fletesActivos: 0,
  gananciaMes: 0,
  fletesCompletados: 0,
  gananciaSemana: 0,
  ratingPromedio: 4.5
})

const conductores = computed(() => {
  if (!usuario.value?.id) return []
  return [{ id: usuario.value.id, nombre: usuario.value.nombre || 'Mis fletes' }]
})

const tarjetas = computed(() => {
  const base = [
    { label: 'Fletes de hoy', valor: String(fletesHoy.value.length) },
    { label: 'Por hacer', valor: String(stats.value.fletesActivos) }
  ]
  if (!mostrarGanancias) return base
  return [
    ...base,
    { label: 'Ganancia de la semana', valor: clp(stats.value.gananciaSemana) },
    { label: 'Ganancia del mes', valor: clp(stats.value.gananciaMes) }
  ]
})

const eventosCalendario = computed(() => {
  return fletes.value.map((f) => {
    const cuando = f.programado_para || f.fecha
    const fecha = claveChile(cuando)
    if (!fecha) return null
    return {
      id: `flete-${f.id}`,
      rawId: f.id,
      fecha,
      hora: horaChile(cuando),
      titulo: f.nombre_cliente || 'Flete',
      origen: f.origen || '',
      destino: f.destino || '',
      carga: f.carga || '',
      precio: ganancia(f.precio),
      estado: f.estado || 'pendiente',
      source: 'flete',
      conductorId: usuario.value?.id || null,
      conductorNombre: usuario.value?.nombre || '',
      comentario: f.nota || '',
      telefono: f.telefono_cliente || '',
      ayudante: !!f.ayudante
    }
  }).filter(Boolean)
})

function ganancia (precio) {
  return Math.round(Number(precio || 0) * 0.2)
}

function clp (n) {
  return `$${Number(n || 0).toLocaleString('es-CL')}`
}

function claveChile (iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}

function horaChile (iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('es-CL', { timeZone: 'America/Santiago', hour: '2-digit', minute: '2-digit', hour12: false }).format(d)
}

const loadConductorInfo = async () => {
  try {
    if (!usuario.value) return
    await fetch(`${API_BASE_URL}/api/conductor/info/${usuario.value.id}`)
  } catch (error) {
    console.error('Error al cargar info del conductor:', error)
  }
}

const loadFletes = async () => {
  try {
    loading.value = true
    if (!usuario.value) return
    const response = await fetch(`${API_BASE_URL}/api/conductor/reservas/${usuario.value.id}`)
    const data = await response.json()
    fletes.value = Array.isArray(data) ? data : []
    const hoy = claveChile(new Date().toISOString())
    fletesHoy.value = fletes.value.filter((f) => claveChile(f.programado_para || f.fecha) === hoy)
    const ahora = Date.now()
    const futuros = [...fletes.value]
      .filter((f) => new Date(f.programado_para || f.fecha).getTime() >= ahora)
      .sort((a, b) => new Date(a.programado_para || a.fecha) - new Date(b.programado_para || b.fecha))
    proximoFlete.value = futuros[0] || null
  } catch (error) {
    console.error('Error al cargar fletes:', error)
    fletes.value = []
    fletesHoy.value = []
  } finally {
    loading.value = false
  }
}

const loadStats = async () => {
  try {
    if (!usuario.value) return
    const response = await fetch(`${API_BASE_URL}/api/conductor/stats/${usuario.value.id}`)
    const data = await response.json()
    const api = data.stats || data
    stats.value = {
      fletesActivos: Number(api.fletesActivos ?? api.fletes_activos ?? 0),
      fletesCompletados: Number(api.fletesCompletados ?? api.fletes_completados ?? 0),
      gananciaMes: Number(api.gananciaMes ?? api.ganancia_mes ?? 0),
      gananciaSemana: Number(api.gananciaSemana ?? 0),
      ratingPromedio: api.ratingPromedio ?? api.rating_promedio ?? 4.5
    }
  } catch (error) {
    console.error('Error al cargar estadísticas:', error)
  }
}

const actualizarFechaActual = () => {
  fechaActual.value = new Date().toLocaleDateString('es-CL', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/Santiago'
  })
}

const toggleDisponibilidad = () => {
  disponible.value = !disponible.value
}

const loadAllData = async () => {
  actualizarFechaActual()
  await Promise.all([loadConductorInfo(), loadFletes(), loadStats()])
}

const formatearFechaHora = (fechaStr) => {
  if (!fechaStr) return 'Sin programar'
  return new Date(fechaStr).toLocaleString('es-CL', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Santiago'
  })
}

onMounted(async () => {
  try {
    usuario.value = JSON.parse(localStorage.getItem('usuario') || 'null')
  } catch (_) {
    usuario.value = null
  }
  actualizarFechaActual()
  await loadAllData()
})
</script>
