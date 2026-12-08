<template>
  <div class="mx-auto max-w-7xl">
    <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-2xl font-black tracking-tight text-slate-900">Carga consolidada</h1>
        <p class="mt-1 text-sm text-slate-500">
          Viajes compartidos por ruta. Cada viaje junta clientes con su carga, m³ y cobro, hasta llenar el camión.
        </p>
      </div>
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
        @click="cargarTodo"
      >
        Actualizar
      </button>
    </div>

    <p v-if="error" class="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{{ error }}</p>
    <p v-if="aviso" class="mb-4 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-800">{{ aviso }}</p>

    <div class="grid gap-6 lg:grid-cols-[20rem_1fr]">
      <!-- Rutas -->
      <section class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div class="mb-3 flex items-center justify-between gap-2">
          <h2 class="text-sm font-black uppercase tracking-wide text-slate-500">Rutas</h2>
          <button type="button" class="text-xs font-bold text-teal-700 hover:underline" @click="abrirModalRuta()">Nueva ruta</button>
        </div>
        <div v-if="cargandoRutas" class="py-8 text-center text-sm text-slate-400">Cargando…</div>
        <ul v-else class="space-y-2">
          <li v-for="ruta in rutas" :key="ruta.id">
            <button
              type="button"
              class="w-full rounded-xl border px-3 py-3 text-left transition"
              :class="rutaId === ruta.id ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:bg-slate-50'"
              @click="seleccionarRuta(ruta.id)"
            >
              <p class="text-sm font-black text-slate-900">{{ ruta.nombre }}</p>
              <p class="mt-0.5 text-xs text-slate-500">{{ ruta.origen }} → {{ ruta.destino }}</p>
              <p class="mt-1 text-xs font-bold text-slate-600">{{ Number(ruta.capacidad_m3) }} m³ · {{ ruta.viajes_activos || 0 }} activos</p>
            </button>
          </li>
          <li v-if="!rutas.length" class="py-6 text-center text-sm text-slate-400">Aún no hay rutas.</li>
        </ul>
      </section>

      <!-- Viajes + detalle -->
      <div class="space-y-6">
        <section class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="text-lg font-black text-slate-900">{{ rutaActual ? rutaActual.nombre : 'Elige una ruta' }}</h2>
              <p v-if="rutaActual" class="text-sm text-slate-500">{{ rutaActual.origen }} → {{ rutaActual.destino }}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                v-if="rutaActual"
                type="button"
                class="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
                @click="abrirModalRuta(rutaActual)"
              >
                Editar ruta
              </button>
              <button
                v-if="rutaActual"
                type="button"
                class="rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700"
                @click="abrirModalViaje()"
              >
                Nuevo viaje
              </button>
            </div>
          </div>

          <div v-if="!rutaId" class="py-10 text-center text-sm text-slate-400">Selecciona una ruta para ver y crear viajes.</div>
          <div v-else-if="cargandoViajes" class="py-10 text-center text-sm text-slate-400">Cargando viajes…</div>
          <div v-else-if="!viajes.length" class="py-10 text-center text-sm text-slate-400">
            No hay viajes en esta ruta. Crea el primero con una fecha de salida.
          </div>
          <div v-else class="space-y-3">
            <button
              v-for="viaje in viajes"
              :key="viaje.id"
              type="button"
              class="w-full rounded-xl border p-4 text-left transition"
              :class="viajeId === viaje.id ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:bg-slate-50'"
              @click="seleccionarViaje(viaje.id)"
            >
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p class="text-sm font-black text-slate-900">{{ formatFecha(viaje.fecha_salida) }}<span v-if="viaje.hora_salida"> · {{ viaje.hora_salida }}</span></p>
                  <p class="mt-1 text-xs text-slate-500">{{ viaje.clientes || 0 }} cliente{{ (viaje.clientes || 0) === 1 ? '' : 's' }} · {{ clp(viaje.total_cobrado) }}</p>
                </div>
                <span class="rounded-full px-2.5 py-1 text-[11px] font-black uppercase tracking-wide" :class="claseEstado(viaje.estado)">{{ textoEstado(viaje.estado) }}</span>
              </div>
              <div class="mt-3">
                <div class="mb-1 flex justify-between text-[11px] font-bold text-slate-500">
                  <span>{{ viaje.total_m3 }} / {{ viaje.capacidad_m3 }} m³</span>
                  <span>{{ pct(viaje.total_m3, viaje.capacidad_m3) }}%</span>
                </div>
                <div class="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div class="h-full rounded-full bg-teal-600 transition-all" :style="{ width: pct(viaje.total_m3, viaje.capacidad_m3) + '%' }" />
                </div>
              </div>
            </button>
          </div>
        </section>

        <section v-if="viajeDetalle" class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 class="text-lg font-black text-slate-900">Detalle del viaje</h2>
              <p class="text-sm text-slate-500">
                {{ formatFecha(viajeDetalle.fecha_salida) }}
                <span v-if="viajeDetalle.hora_salida"> · {{ viajeDetalle.hora_salida }}</span>
                · {{ viajeDetalle.ruta_origen }} → {{ viajeDetalle.ruta_destino }}
              </p>
            </div>
            <div class="flex flex-wrap gap-2">
              <select
                :value="viajeDetalle.estado"
                class="rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800"
                @change="cambiarEstadoViaje($event.target.value)"
              >
                <option value="abierto">Abierto</option>
                <option value="lleno">Lleno</option>
                <option value="en_camino">En camino</option>
                <option value="completado">Completado</option>
                <option value="cancelado">Cancelado</option>
              </select>
              <button type="button" class="rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50" @click="abrirModalViaje(viajeDetalle)">
                Editar fecha
              </button>
              <button type="button" class="rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700" @click="abrirModalCarga()">
                Agregar cliente
              </button>
              <button type="button" class="rounded-xl border border-red-200 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-50" @click="eliminarViaje">
                Eliminar viaje
              </button>
            </div>
          </div>

          <div class="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            <div class="rounded-xl border border-slate-200 p-3">
              <p class="text-[11px] font-bold uppercase text-slate-500">Clientes</p>
              <p class="text-xl font-black text-slate-900">{{ viajeDetalle.clientes }}</p>
            </div>
            <div class="rounded-xl border border-slate-200 p-3">
              <p class="text-[11px] font-bold uppercase text-slate-500">Ocupado</p>
              <p class="text-xl font-black text-slate-900">{{ viajeDetalle.total_m3 }} m³</p>
            </div>
            <div class="rounded-xl border border-slate-200 p-3">
              <p class="text-[11px] font-bold uppercase text-slate-500">Libre</p>
              <p class="text-xl font-black text-teal-800">{{ viajeDetalle.libre_m3 }} m³</p>
            </div>
            <div class="rounded-xl border border-slate-200 p-3">
              <p class="text-[11px] font-bold uppercase text-slate-500">Cobrado</p>
              <p class="text-xl font-black text-slate-900">{{ clp(viajeDetalle.total_cobrado) }}</p>
            </div>
          </div>

          <div v-if="!viajeDetalle.cargas?.length" class="py-8 text-center text-sm text-slate-400">
            Todavía no hay clientes en este viaje.
          </div>
          <div v-else class="overflow-x-auto">
            <table class="min-w-full text-left text-sm">
              <thead>
                <tr class="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  <th class="px-2 py-2">Cliente</th>
                  <th class="px-2 py-2">Carga</th>
                  <th class="px-2 py-2">m³</th>
                  <th class="px-2 py-2">Cobrado</th>
                  <th class="px-2 py-2">Pago</th>
                  <th class="px-2 py-2"></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="carga in viajeDetalle.cargas" :key="carga.id" class="border-b border-slate-100 align-top">
                  <td class="px-2 py-3">
                    <p class="font-bold text-slate-900">{{ carga.cliente_nombre }}</p>
                    <p v-if="carga.cliente_telefono" class="text-xs text-slate-500">{{ carga.cliente_telefono }}</p>
                    <p v-if="carga.origen_detalle || carga.destino_detalle" class="mt-1 text-xs text-slate-500">
                      {{ carga.origen_detalle || '—' }} → {{ carga.destino_detalle || '—' }}
                    </p>
                  </td>
                  <td class="px-2 py-3 text-slate-700">{{ carga.descripcion_carga || '—' }}</td>
                  <td class="px-2 py-3 font-bold text-slate-900">{{ Number(carga.metros_cubicos) }}</td>
                  <td class="px-2 py-3 font-bold text-slate-900">{{ clp(carga.precio) }}</td>
                  <td class="px-2 py-3">
                    <span class="rounded-full px-2 py-0.5 text-[11px] font-bold uppercase" :class="clasePago(carga.estado_pago)">{{ textoPago(carga.estado_pago) }}</span>
                  </td>
                  <td class="px-2 py-3 whitespace-nowrap text-right">
                    <button type="button" class="mr-2 text-xs font-bold text-teal-700 hover:underline" @click="abrirModalCarga(carga)">Editar</button>
                    <button type="button" class="text-xs font-bold text-red-600 hover:underline" @click="eliminarCarga(carga)">Quitar</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>

    <!-- Modal ruta -->
    <div v-if="modalRuta" class="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/50 p-4" @click.self="modalRuta = false">
      <div class="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl">
        <h3 class="text-lg font-black text-slate-900">{{ formRuta.id ? 'Editar ruta' : 'Nueva ruta' }}</h3>
        <div class="mt-4 space-y-3">
          <label class="block text-xs font-bold uppercase text-slate-500">Nombre
            <input v-model="formRuta.nombre" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" placeholder="Santiago – Región Valparaíso" />
          </label>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label class="block text-xs font-bold uppercase text-slate-500">Origen
              <input v-model="formRuta.origen" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
            </label>
            <label class="block text-xs font-bold uppercase text-slate-500">Destino
              <input v-model="formRuta.destino" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
            </label>
          </div>
          <label class="block text-xs font-bold uppercase text-slate-500">Capacidad del camión (m³)
            <input v-model.number="formRuta.capacidad_m3" type="number" min="0.1" step="0.1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
          <label class="block text-xs font-bold uppercase text-slate-500">Notas
            <textarea v-model="formRuta.notas" rows="2" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
          <label v-if="formRuta.id" class="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <input v-model="formRuta.activa" type="checkbox" class="rounded text-teal-600" />
            Ruta activa
          </label>
        </div>
        <div class="mt-5 flex justify-end gap-2">
          <button type="button" class="rounded-xl px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100" @click="modalRuta = false">Cancelar</button>
          <button type="button" class="rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700" :disabled="guardando" @click="guardarRuta">Guardar</button>
        </div>
      </div>
    </div>

    <!-- Modal viaje -->
    <div v-if="modalViaje" class="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/50 p-4" @click.self="modalViaje = false">
      <div class="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
        <h3 class="text-lg font-black text-slate-900">{{ formViaje.id ? 'Editar viaje' : 'Nuevo viaje' }}</h3>
        <p class="mt-1 text-sm text-slate-500">{{ rutaActual?.nombre }}</p>
        <div class="mt-4 space-y-3">
          <label class="block text-xs font-bold uppercase text-slate-500">Fecha de salida
            <input v-model="formViaje.fecha_salida" type="date" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
          <label class="block text-xs font-bold uppercase text-slate-500">Hora (opcional)
            <input v-model="formViaje.hora_salida" type="time" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
          <label class="block text-xs font-bold uppercase text-slate-500">Capacidad de este viaje (m³)
            <input v-model.number="formViaje.capacidad_m3" type="number" min="0.1" step="0.1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
          <label class="block text-xs font-bold uppercase text-slate-500">Notas
            <textarea v-model="formViaje.notas" rows="2" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
        </div>
        <div class="mt-5 flex justify-end gap-2">
          <button type="button" class="rounded-xl px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100" @click="modalViaje = false">Cancelar</button>
          <button type="button" class="rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700" :disabled="guardando" @click="guardarViaje">
            {{ formViaje.id ? 'Guardar cambios' : 'Crear viaje' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal carga -->
    <div v-if="modalCarga" class="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/50 p-4" @click.self="modalCarga = false">
      <div class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
        <h3 class="text-lg font-black text-slate-900">{{ formCarga.id ? 'Editar cliente / carga' : 'Agregar cliente al viaje' }}</h3>
        <p class="mt-1 text-sm text-slate-500">Quedan {{ viajeDetalle?.libre_m3 ?? '—' }} m³ libres</p>
        <div class="mt-4 space-y-3">
          <label class="block text-xs font-bold uppercase text-slate-500">Cliente
            <input v-model="formCarga.cliente_nombre" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label class="block text-xs font-bold uppercase text-slate-500">Teléfono
              <input v-model="formCarga.cliente_telefono" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
            </label>
            <label class="block text-xs font-bold uppercase text-slate-500">Email
              <input v-model="formCarga.cliente_email" type="email" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
            </label>
          </div>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label class="block text-xs font-bold uppercase text-slate-500">Retiro / origen
              <input v-model="formCarga.origen_detalle" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" placeholder="Comuna / dirección" />
            </label>
            <label class="block text-xs font-bold uppercase text-slate-500">Entrega / destino
              <input v-model="formCarga.destino_detalle" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" placeholder="Comuna / dirección" />
            </label>
          </div>
          <label class="block text-xs font-bold uppercase text-slate-500">Descripción de la carga
            <textarea v-model="formCarga.descripcion_carga" rows="2" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" placeholder="Ej: 3 cajas + bicicleta" />
          </label>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label class="block text-xs font-bold uppercase text-slate-500">m³
              <input v-model.number="formCarga.metros_cubicos" type="number" min="0.1" step="0.1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
            </label>
            <label class="block text-xs font-bold uppercase text-slate-500">Cobrado ($)
              <input v-model.number="formCarga.precio" type="number" min="0" step="1000" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
            </label>
            <label class="block text-xs font-bold uppercase text-slate-500">Pago
              <select v-model="formCarga.estado_pago" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900">
                <option value="pendiente">Pendiente</option>
                <option value="parcial">Parcial</option>
                <option value="pagado">Pagado</option>
              </select>
            </label>
          </div>
          <label class="block text-xs font-bold uppercase text-slate-500">Notas
            <textarea v-model="formCarga.notas" rows="2" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-medium text-slate-900" />
          </label>
        </div>
        <div class="mt-5 flex justify-end gap-2">
          <button type="button" class="rounded-xl px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100" @click="modalCarga = false">Cancelar</button>
          <button type="button" class="rounded-xl bg-teal-600 px-4 py-2 text-sm font-bold text-white hover:bg-teal-700" :disabled="guardando" @click="guardarCarga">Guardar</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { API_BASE_URL } from '../../config/api.js'

definePageMeta({ layout: 'admin' })

const rutas = ref([])
const viajes = ref([])
const viajeDetalle = ref(null)
const rutaId = ref(null)
const viajeId = ref(null)
const cargandoRutas = ref(false)
const cargandoViajes = ref(false)
const guardando = ref(false)
const error = ref('')
const aviso = ref('')

const modalRuta = ref(false)
const modalViaje = ref(false)
const modalCarga = ref(false)

const formRuta = ref({ id: null, nombre: '', origen: '', destino: '', capacidad_m3: 12, notas: '', activa: true })
const formViaje = ref({ id: null, fecha_salida: '', hora_salida: '', capacidad_m3: 12, notas: '' })
const formCarga = ref({
  id: null,
  cliente_nombre: '',
  cliente_telefono: '',
  cliente_email: '',
  origen_detalle: '',
  destino_detalle: '',
  descripcion_carga: '',
  metros_cubicos: 1,
  precio: 0,
  estado_pago: 'pendiente',
  notas: ''
})

const rutaActual = computed(() => rutas.value.find((r) => r.id === rutaId.value) || null)

function clp (n) {
  return `$${Number(n || 0).toLocaleString('es-CL')}`
}

function pct (usado, total) {
  const t = Number(total) || 0
  if (t <= 0) return 0
  return Math.min(100, Math.round((Number(usado || 0) / t) * 100))
}

function formatFecha (iso) {
  if (!iso) return '—'
  const d = new Date(`${String(iso).slice(0, 10)}T12:00:00`)
  if (Number.isNaN(d.getTime())) return String(iso)
  return d.toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

function textoEstado (e) {
  return ({ abierto: 'Abierto', lleno: 'Lleno', en_camino: 'En camino', completado: 'Completado', cancelado: 'Cancelado' })[e] || e
}

function claseEstado (e) {
  return ({
    abierto: 'bg-teal-100 text-teal-800',
    lleno: 'bg-amber-100 text-amber-800',
    en_camino: 'bg-sky-100 text-sky-800',
    completado: 'bg-slate-200 text-slate-700',
    cancelado: 'bg-red-100 text-red-700'
  })[e] || 'bg-slate-100 text-slate-700'
}

function textoPago (e) {
  return ({ pendiente: 'Pendiente', parcial: 'Parcial', pagado: 'Pagado' })[e] || e
}

function clasePago (e) {
  return ({
    pendiente: 'bg-amber-100 text-amber-800',
    parcial: 'bg-sky-100 text-sky-800',
    pagado: 'bg-emerald-100 text-emerald-800'
  })[e] || 'bg-slate-100 text-slate-700'
}

function hoyChile () {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}

async function api (path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Error de servidor')
  return data
}

async function cargarRutas () {
  cargandoRutas.value = true
  error.value = ''
  try {
    const data = await api('/api/admin/consolidada/rutas')
    rutas.value = data.rutas || []
    if (!rutaId.value && rutas.value.length) {
      rutaId.value = rutas.value[0].id
    }
  } catch (e) {
    error.value = e.message
  } finally {
    cargandoRutas.value = false
  }
}

async function cargarViajes () {
  if (!rutaId.value) {
    viajes.value = []
    return
  }
  cargandoViajes.value = true
  try {
    const data = await api(`/api/admin/consolidada/viajes?ruta_id=${rutaId.value}`)
    viajes.value = data.viajes || []
    if (viajeId.value && !viajes.value.some((v) => v.id === viajeId.value)) {
      viajeId.value = null
      viajeDetalle.value = null
    }
  } catch (e) {
    error.value = e.message
  } finally {
    cargandoViajes.value = false
  }
}

async function cargarDetalleViaje () {
  if (!viajeId.value) {
    viajeDetalle.value = null
    return
  }
  try {
    const data = await api(`/api/admin/consolidada/viajes/${viajeId.value}`)
    viajeDetalle.value = data.viaje
  } catch (e) {
    error.value = e.message
  }
}

async function cargarTodo () {
  await cargarRutas()
  await cargarViajes()
  await cargarDetalleViaje()
}

function seleccionarRuta (id) {
  rutaId.value = id
  viajeId.value = null
  viajeDetalle.value = null
}

function seleccionarViaje (id) {
  viajeId.value = id
}

function abrirModalRuta (ruta = null) {
  formRuta.value = ruta
    ? {
        id: ruta.id,
        nombre: ruta.nombre || '',
        origen: ruta.origen || '',
        destino: ruta.destino || '',
        capacidad_m3: Number(ruta.capacidad_m3) || 12,
        notas: ruta.notas || '',
        activa: ruta.activa !== false
      }
    : { id: null, nombre: '', origen: '', destino: '', capacidad_m3: 12, notas: '', activa: true }
  modalRuta.value = true
}

function abrirModalViaje (viaje = null) {
  formViaje.value = viaje
    ? {
        id: viaje.id,
        fecha_salida: String(viaje.fecha_salida || '').slice(0, 10),
        hora_salida: viaje.hora_salida || '',
        capacidad_m3: Number(viaje.capacidad_m3) || Number(rutaActual.value?.capacidad_m3) || 12,
        notas: viaje.notas || ''
      }
    : {
        id: null,
        fecha_salida: hoyChile(),
        hora_salida: '',
        capacidad_m3: Number(rutaActual.value?.capacidad_m3) || 12,
        notas: ''
      }
  modalViaje.value = true
}

function abrirModalCarga (carga = null) {
  formCarga.value = carga
    ? {
        id: carga.id,
        cliente_nombre: carga.cliente_nombre || '',
        cliente_telefono: carga.cliente_telefono || '',
        cliente_email: carga.cliente_email || '',
        origen_detalle: carga.origen_detalle || '',
        destino_detalle: carga.destino_detalle || '',
        descripcion_carga: carga.descripcion_carga || '',
        metros_cubicos: Number(carga.metros_cubicos) || 1,
        precio: Number(carga.precio) || 0,
        estado_pago: carga.estado_pago || 'pendiente',
        notas: carga.notas || ''
      }
    : {
        id: null,
        cliente_nombre: '',
        cliente_telefono: '',
        cliente_email: '',
        origen_detalle: '',
        destino_detalle: '',
        descripcion_carga: '',
        metros_cubicos: 1,
        precio: 0,
        estado_pago: 'pendiente',
        notas: ''
      }
  modalCarga.value = true
}

async function guardarRuta () {
  guardando.value = true
  error.value = ''
  aviso.value = ''
  try {
    const body = { ...formRuta.value }
    const data = formRuta.value.id
      ? await api(`/api/admin/consolidada/rutas/${formRuta.value.id}`, { method: 'PUT', body: JSON.stringify(body) })
      : await api('/api/admin/consolidada/rutas', { method: 'POST', body: JSON.stringify(body) })
    modalRuta.value = false
    aviso.value = formRuta.value.id ? 'Ruta actualizada' : 'Ruta creada'
    await cargarRutas()
    if (data.ruta?.id) rutaId.value = data.ruta.id
  } catch (e) {
    error.value = e.message
  } finally {
    guardando.value = false
  }
}

async function guardarViaje () {
  if (!rutaId.value && !formViaje.value.id) return
  if (!formViaje.value.fecha_salida) {
    error.value = 'La fecha de salida es obligatoria'
    return
  }
  guardando.value = true
  error.value = ''
  aviso.value = ''
  try {
    const body = {
      fecha_salida: formViaje.value.fecha_salida,
      hora_salida: formViaje.value.hora_salida || null,
      capacidad_m3: formViaje.value.capacidad_m3,
      notas: formViaje.value.notas || null
    }
    let data
    if (formViaje.value.id) {
      data = await api(`/api/admin/consolidada/viajes/${formViaje.value.id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
      })
      aviso.value = 'Viaje actualizado'
      viajeId.value = formViaje.value.id
    } else {
      data = await api('/api/admin/consolidada/viajes', {
        method: 'POST',
        body: JSON.stringify({
          ruta_id: rutaId.value,
          ...body
        })
      })
      aviso.value = 'Viaje creado'
      if (data.viaje?.id) viajeId.value = data.viaje.id
    }
    modalViaje.value = false
    await cargarViajes()
    await cargarDetalleViaje()
  } catch (e) {
    error.value = e.message
  } finally {
    guardando.value = false
  }
}

async function cambiarEstadoViaje (estado) {
  if (!viajeId.value) return
  try {
    await api(`/api/admin/consolidada/viajes/${viajeId.value}`, {
      method: 'PUT',
      body: JSON.stringify({ estado })
    })
    await Promise.all([cargarViajes(), cargarDetalleViaje()])
  } catch (e) {
    error.value = e.message
  }
}

async function eliminarViaje () {
  if (!viajeId.value) return
  if (!confirm('¿Eliminar este viaje y todas sus cargas?')) return
  try {
    await api(`/api/admin/consolidada/viajes/${viajeId.value}`, { method: 'DELETE' })
    viajeId.value = null
    viajeDetalle.value = null
    aviso.value = 'Viaje eliminado'
    await cargarViajes()
  } catch (e) {
    error.value = e.message
  }
}

async function guardarCarga () {
  if (!viajeId.value) return
  guardando.value = true
  error.value = ''
  aviso.value = ''
  try {
    const body = { ...formCarga.value }
    if (formCarga.value.id) {
      await api(`/api/admin/consolidada/cargas/${formCarga.value.id}`, { method: 'PUT', body: JSON.stringify(body) })
      aviso.value = 'Carga actualizada'
    } else {
      await api(`/api/admin/consolidada/viajes/${viajeId.value}/cargas`, { method: 'POST', body: JSON.stringify(body) })
      aviso.value = 'Cliente agregado al viaje'
    }
    modalCarga.value = false
    await Promise.all([cargarViajes(), cargarDetalleViaje()])
  } catch (e) {
    error.value = e.message
  } finally {
    guardando.value = false
  }
}

async function eliminarCarga (carga) {
  if (!confirm(`¿Quitar a ${carga.cliente_nombre} de este viaje?`)) return
  try {
    await api(`/api/admin/consolidada/cargas/${carga.id}`, { method: 'DELETE' })
    aviso.value = 'Carga eliminada'
    await Promise.all([cargarViajes(), cargarDetalleViaje()])
  } catch (e) {
    error.value = e.message
  }
}

watch(rutaId, () => {
  cargarViajes()
})

watch(viajeId, () => {
  cargarDetalleViaje()
})

onMounted(cargarTodo)
</script>
