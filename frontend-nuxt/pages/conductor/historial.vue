<template>
  <div class="mx-auto max-w-6xl">
        <h1 class="text-2xl font-black tracking-tight text-slate-900 mb-1">Mi historial</h1>
        <p class="text-sm text-slate-500 mb-6">Fletes cuya fecha ya pasó. El de hoy sigue en reservas asignadas hasta que termine el día.</p>
        
        <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm mb-6 flex flex-col sm:flex-row sm:items-end gap-3">
          <div class="flex-1">
            <label class="block text-xs font-bold uppercase text-slate-500 mb-2">Período</label>
            <select v-model="filtro.periodo" @change="loadHistorial" 
                    class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-teal-500">
              <option value="mes">Este mes</option>
              <option value="3meses">Últimos 3 meses</option>
              <option value="año">Este año</option>
              <option value="todos">Todos</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <p class="text-xs font-bold uppercase text-slate-500">Fletes ya hechos</p>
            <p class="text-2xl font-black text-slate-900">{{ stats.completados }}</p>
          </div>
          <div v-if="mostrarGanancias" class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <p class="text-xs font-bold uppercase text-slate-500">Tu ganancia</p>
            <p class="text-2xl font-black text-teal-800">${{ stats.gananciaTotal.toLocaleString('es-CL') }}</p>
          </div>
        </div>

        <!-- Lista de fletes -->
        <div class="bg-white border border-gray-200 rounded-xl shadow-sm">
          <div class="p-6 border-b border-gray-200">
            <h2 class="text-lg font-black text-slate-900">Historial de fletes</h2>
          </div>
          
          <div class="p-6">
            <div v-if="loading" class="text-center py-8">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
              <p class="mt-2 text-gray-500">Cargando historial...</p>
            </div>
            
            <div v-else-if="historial.length === 0" class="text-center py-12">
              <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <h3 class="mt-2 text-sm font-medium text-gray-900">No hay fletes en este período</h3>
              <p class="mt-1 text-sm text-gray-500">Cuando pase el día de un flete, queda registrado aquí.</p>
            </div>
            
            <div v-else class="space-y-4">
              <div v-for="flete in historial" :key="flete.id" 
                   class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <div class="flex items-center mb-2">
                      <h3 class="text-lg font-semibold text-gray-900">{{ flete.nombre_cliente || 'Cliente' }}</h3>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p class="text-sm text-gray-500">Ruta</p>
                        <p class="text-gray-900">{{ flete.origen }} → {{ flete.destino }}</p>
                      </div>
                      <div v-if="mostrarGanancias">
                        <p class="text-sm text-gray-500">Ganancia</p>
                        <p class="text-teal-800 font-semibold">${{ Math.round(flete.precio * 0.2).toLocaleString('es-CL') }}</p>
                      </div>
                      <div>
                        <p class="text-sm text-gray-500">Fecha</p>
                        <p class="text-gray-900">{{ formatDate(flete.fecha) }}</p>
                      </div>
                    </div>
                    
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{{ flete.nombre_cliente || 'Cliente' }}</span>
                      <span>{{ flete.telefono_cliente || 'Sin teléfono' }}</span>
                      <span v-if="flete.carga">Carga: {{ flete.carga }}</span>
                      <span>Ayudante: {{ flete.ayudante ? 'Sí' : 'No' }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { API_BASE_URL } from '../../config/api.js'
import { MOSTRAR_GANANCIAS_CONDUCTOR } from '../../config/conductorUi.js'

definePageMeta({ layout: 'admin' })

const mostrarGanancias = MOSTRAR_GANANCIAS_CONDUCTOR
const historial = ref([])
const loading = ref(false)
const filtro = ref({
  periodo: 'mes',
  estado: 'todos'
})
const stats = ref({
  completados: 0,
  gananciaTotal: 0,
  ratingPromedio: 4.5,
  tiempoPromedio: 2.5
})

const loadHistorial = async () => {
  try {
    console.log('📊 [ConductorHistorial] Iniciando carga de historial...')
    loading.value = true
    
    const usuario = JSON.parse(localStorage.getItem('usuario'))
    console.log('👤 [ConductorHistorial] Usuario:', usuario)
    
    if (!usuario) {
      console.log('❌ [ConductorHistorial] No hay usuario en localStorage')
      return
    }

    const params = new URLSearchParams(filtro.value)
    const url = `${API_BASE_URL}/api/conductor/historial/${usuario.id}?${params}`
    console.log('🌐 [ConductorHistorial] URL:', url)
    
    const response = await fetch(url)
    console.log('📡 [ConductorHistorial] Response status:', response.status)
    
    const data = await response.json()
    console.log('📦 [ConductorHistorial] Datos recibidos:', data)
    
    historial.value = data.historial || []
    console.log(`📋 [ConductorHistorial] Historial cargado: ${historial.value.length} elementos`)
    
    if (data.stats) {
      stats.value = data.stats
      console.log('📊 [ConductorHistorial] Estadísticas:', data.stats)
    }
  } catch (error) {
    console.error('❌ [ConductorHistorial] Error al cargar historial:', error)
    historial.value = []
  } finally {
    loading.value = false
    console.log('🏁 [ConductorHistorial] Carga de historial completada')
  }
}

const getEstadoClass = (estado) => {
  const classes = {
    completado: 'bg-green-100 text-green-800',
    cancelado: 'bg-red-100 text-red-800'
  }
  return classes[estado] || 'bg-gray-100 text-gray-800'
}

const getEstadoText = (estado) => {
  const texts = {
    completado: 'Completado',
    cancelado: 'Cancelado'
  }
  return texts[estado] || estado
}

const formatDate = (dateString) => {
  if (!dateString) return 'Sin fecha'
  return new Date(dateString).toLocaleString('es-CL', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Santiago'
  })
}

onMounted(() => {
  loadHistorial()
})
</script>
