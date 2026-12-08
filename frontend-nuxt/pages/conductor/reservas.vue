<template>
  <div class="mx-auto max-w-6xl">
        <h1 class="text-2xl font-black tracking-tight text-slate-900 mb-1">Reservas asignadas</h1>
        <p class="text-sm text-slate-500 mb-6">Fletes de hoy y de los días que vienen. Los que ya pasaron están en el historial.</p>
        
        <div class="bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div class="p-6 border-b border-slate-200">
            <h2 class="text-lg font-black text-slate-900">Por hacer</h2>
          </div>
          
          <div class="p-6">
            <div v-if="loading" class="text-center py-8">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
              <p class="mt-2 text-gray-500">Cargando reservas...</p>
            </div>
            
            <div v-else-if="reservas.length === 0" class="text-center py-12">
              <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
              </svg>
              <h3 class="mt-2 text-sm font-medium text-gray-900">No tienes fletes por hacer</h3>
              <p class="mt-1 text-sm text-gray-500">Cuando te asignen un flete de hoy o de más adelante, aparece aquí.</p>
            </div>
            
            <div v-else class="space-y-4">
              <div v-for="reserva in reservas" :key="reserva.id" 
                   class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <div class="flex items-center mb-2">
                      <h3 class="text-lg font-semibold text-gray-900">{{ reserva.nombre_cliente || 'Cliente' }}</h3>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p class="text-sm text-gray-500">Cuándo</p>
                        <p class="text-gray-900">{{ formatCuando(reserva.programado_para || reserva.fecha) }}</p>
                      </div>
                      <div>
                        <p class="text-sm text-gray-500">Ruta</p>
                        <p class="text-gray-900">{{ reserva.origen || 'Sin origen' }} → {{ reserva.destino || 'Sin destino' }}</p>
                      </div>
                      <div v-if="mostrarGanancias">
                        <p class="text-sm text-gray-500">Tu ganancia</p>
                        <p class="text-teal-800 font-semibold">${{ Math.round(reserva.precio * 0.2).toLocaleString('es-CL') }}</p>
                      </div>
                    </div>
                    
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{{ reserva.nombre_cliente || 'Cliente' }}</span>
                      <span>{{ reserva.telefono_cliente || 'Sin teléfono' }}</span>
                      <span v-if="reserva.carga">Carga: {{ reserva.carga }}</span>
                      <span>Ayudante: {{ reserva.ayudante ? 'Sí' : 'No' }}</span>
                    </div>
                  </div>
                  
                  <div class="flex flex-col space-y-2 ml-4">
                    <button @click="completarReserva(reserva)" 
                            v-if="reserva.estado === 'asignado'"
                            class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Completado
                    </button>
                    <button @click="rechazarReserva(reserva)" 
                            v-if="reserva.estado === 'asignado'"
                            class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Rechazar
                    </button>
                    <button @click="verDetalles(reserva)" 
                            class="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Detalles
                    </button>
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
import { useSidebar } from '../../composables/useSidebar.js'

definePageMeta({ layout: 'admin' })

const mostrarGanancias = MOSTRAR_GANANCIAS_CONDUCTOR
const { updateReservasCount } = useSidebar()

const reservas = ref([])
const loading = ref(false)

const loadReservas = async () => {
  try {
    console.log('🚀 [ConductorReservas] Iniciando carga de reservas...')
    loading.value = true
    
    const usuario = JSON.parse(localStorage.getItem('usuario'))
    console.log('👤 [ConductorReservas] Usuario desde localStorage:', usuario)
    
    if (!usuario) {
      console.log('❌ [ConductorReservas] No hay usuario en localStorage')
      return
    }

    const url = `${API_BASE_URL}/api/conductor/reservas/${usuario.id}`
    console.log('🌐 [ConductorReservas] URL de la API:', url)
    
    const response = await fetch(url)
    console.log('📡 [ConductorReservas] Response status:', response.status)
    console.log('📡 [ConductorReservas] Response ok:', response.ok)
    
    const data = await response.json()
    console.log('📦 [ConductorReservas] Datos recibidos:', data)
    console.log('📦 [ConductorReservas] Tipo de datos:', typeof data)
    console.log('📦 [ConductorReservas] Es array?', Array.isArray(data))
    
    const lista = Array.isArray(data) ? data : (data.reservas || [])
    const hoy = hoyChile()
    reservas.value = lista
      .filter((r) => claveChile(r.programado_para || r.fecha) >= hoy)
      .sort((a, b) => new Date(a.programado_para || a.fecha) - new Date(b.programado_para || b.fecha))
    
    console.log('📋 [ConductorReservas] Estado final de reservas:', reservas.value)
    
    // Actualizar el sidebar con el nuevo número de reservas
    await updateReservasCount()
  } catch (error) {
    console.error('❌ [ConductorReservas] Error al cargar reservas:', error)
    console.error('❌ [ConductorReservas] Error details:', error.message)
    reservas.value = []
  } finally {
    loading.value = false
    console.log('🏁 [ConductorReservas] Carga de reservas completada')
  }
}

const getEstadoClass = (estado) => {
  const classes = {
    asignado: 'bg-blue-100 text-blue-800',
    confirmado: 'bg-green-100 text-green-800',
    rechazado: 'bg-red-100 text-red-800'
  }
  return classes[estado] || 'bg-gray-100 text-gray-800'
}

const getEstadoText = (estado) => {
  const texts = {
    asignado: 'Asignado',
    confirmado: 'Confirmado',
    rechazado: 'Rechazado'
  }
  return texts[estado] || estado
}

function claveChile (iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}

function hoyChile () {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}

const formatCuando = (dateString) => {
  if (!dateString) return 'Sin fecha'
  return new Date(dateString).toLocaleString('es-CL', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Santiago'
  })
}

const completarReserva = async (reserva) => {
  if (confirm(`¿Marcar como completada la reserva a ${reserva.destino}?`)) {
    try {
      console.log('✅ [ConductorReservas] Marcando reserva como completada:', reserva.id)
      
      // Determinar la URL correcta según el tipo de flete
      let url = ''
      let method = 'PUT'
      
      if (reserva.tipo_flete === 'admin') {
        url = `${API_BASE_URL}/api/admin/fletes/${reserva.id}/estado`
        method = 'POST' // Admin fletes usa POST
      } else {
        url = `${API_BASE_URL}/api/reservas/${reserva.id}/estado`
        method = 'PUT' // Reservas normales usa PUT
      }
      
      console.log(`🌐 [ConductorReservas] URL: ${url}, Method: ${method}`)
      
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'completado' })
      })
      
      const data = await response.json()
      console.log('📡 [ConductorReservas] Respuesta del servidor:', data)
      
      if (data.success || response.ok) {
        console.log('✅ [ConductorReservas] Reserva marcada como completada exitosamente')
        await loadReservas()
      } else {
        console.error('❌ [ConductorReservas] Error del servidor:', data)
      }
    } catch (error) {
      console.error('❌ [ConductorReservas] Error al completar reserva:', error)
    }
  }
}

const rechazarReserva = async (reserva) => {
  if (confirm(`¿Rechazar la reserva a ${reserva.destino}?`)) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/reservas/${reserva.id}/estado`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'rechazado' })
      })
      
      const data = await response.json()
      if (data.success) {
        await loadReservas()
      }
    } catch (error) {
      console.error('❌ Error al rechazar reserva:', error)
    }
  }
}

const verDetalles = (reserva) => {
  // TODO: Implementar modal de detalles
  console.log('Ver detalles de reserva:', reserva)
}

onMounted(() => {
  console.log('🎯 [ConductorReservas] Componente montado, iniciando carga de reservas...')
  loadReservas()
})
</script>
