<template>
  <div class="mx-auto max-w-6xl">
    <div class="mb-6">
      <h1 class="text-2xl font-black tracking-tight text-slate-900">Estadísticas</h1>
      <p class="text-sm text-slate-500 mt-1">Lo que ya se hizo este mes, el reparto y la relación con los clics de WhatsApp.</p>
    </div>

    <div v-if="error" class="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ error }}</div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      <div v-for="card in tarjetas" :key="card.label" class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p class="text-xs font-bold uppercase tracking-wide text-slate-500">{{ card.label }}</p>
        <p class="mt-1 text-2xl font-black" :class="card.color || 'text-slate-900'">{{ card.valor }}</p>
        <p class="text-xs text-slate-500 mt-1">{{ card.detalle }}</p>
      </div>
    </div>

    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-6">
      <h2 class="text-lg font-black text-slate-900 mb-1">Reparto del mes</h2>
      <p class="text-sm text-slate-500 mb-4">Sobre la venta neta de los fletes ya hechos: plataforma 20%, chofer 20% y ayudante 10% cuando el flete lleva ayudante.</p>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div v-for="parte in reparto" :key="parte.label" class="rounded-xl bg-slate-50 p-4">
          <p class="text-xs font-bold uppercase text-slate-500">{{ parte.label }}</p>
          <p class="text-xl font-black text-slate-900">{{ parte.valor }}</p>
        </div>
      </div>
    </section>

    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 class="text-lg font-black text-slate-900 mb-4">Fletes hechos por día</h2>
      <div class="space-y-2">
        <div v-for="d in data.porDia" :key="d.dia" class="grid grid-cols-[88px_1fr_120px] items-center gap-2 text-sm">
          <span class="text-slate-500">{{ formatDia(d.dia) }}</span>
          <div class="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div class="h-full rounded-full bg-teal-500" :style="{ width: ancho(d.ventas) }"></div>
          </div>
          <span class="text-right font-bold text-slate-800">{{ clp(d.ventas) }}</span>
        </div>
        <p v-if="!data.porDia.length" class="text-sm text-slate-500">Este mes todavía no hay fletes con fecha ya cumplida.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { API_BASE_URL } from '../../config/api.js'

definePageMeta({ layout: 'admin' })

const error = ref('')
const data = ref({
  fletesHechos: 0,
  fletesPorHacer: 0,
  ventas: 0,
  plataforma: 0,
  chofer: 0,
  ayudante: 0,
  empresa: 0,
  clicsWhatsapp: 0,
  personasWhatsapp: 0,
  conversion: 0,
  porDia: []
})

function clp(n) {
  return `$${Number(n || 0).toLocaleString('es-CL')}`
}

const tarjetas = computed(() => [
  { label: 'Fletes hechos', valor: data.value.fletesHechos, detalle: `${data.value.fletesPorHacer} todavía por hacer` },
  { label: 'Ventas netas', valor: clp(data.value.ventas), detalle: 'Sin IVA' },
  { label: 'Clics de WhatsApp', valor: data.value.clicsWhatsapp, detalle: `${data.value.personasWhatsapp} personas` },
  { label: 'Conversión estimada', valor: data.value.personasWhatsapp ? `${data.value.conversion}%` : '—', detalle: 'Fletes hechos por cada 100 personas que hicieron clic. Puede pasar de 100% si hubo fletes sin clic.', color: 'text-teal-800' }
])

const reparto = computed(() => [
  { label: 'Plataforma 20%', valor: clp(data.value.plataforma) },
  { label: 'Choferes 20%', valor: clp(data.value.chofer) },
  { label: 'Ayudantes 10%', valor: clp(data.value.ayudante) },
  { label: 'Empresa', valor: clp(data.value.empresa) }
])

const maxVentas = computed(() => Math.max(1, ...data.value.porDia.map((d) => d.ventas)))

function ancho(n) {
  return `${Math.max(4, Math.round((n / maxVentas.value) * 100))}%`
}

function formatDia(clave) {
  const partes = String(clave).split('-')
  if (partes.length < 3) return clave
  return `${partes[2]}/${partes[1]}`
}

onMounted(async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/admin/estadisticas`)
    if (!res.ok) throw new Error('respuesta')
    data.value = await res.json()
  } catch (err) {
    error.value = 'No se pudieron cargar las estadísticas.'
  }
})
</script>
