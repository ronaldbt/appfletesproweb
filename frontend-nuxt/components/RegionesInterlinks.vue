<template>
  <section :id="sectionId" :class="sectionClass">
    <div class="container mx-auto px-4" :class="maxW">
      <p v-if="showEyebrow" class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Enlaces relacionados</p>
      <h2 class="text-2xl md:text-3xl font-black text-slate-900 mb-3">{{ title }}</h2>
      <p class="text-slate-600 text-sm md:text-base leading-relaxed mb-6 max-w-3xl">{{ intro }}</p>

      <div v-if="rutas.length" class="mb-8">
        <h3 class="text-sm font-black uppercase tracking-wide text-slate-500 mb-3">Fletes a regiones (rutas fijas)</h3>
        <ul class="grid sm:grid-cols-2 gap-3">
          <li v-for="r in rutas" :key="r.to">
            <NuxtLink
              :to="r.to"
              class="block rounded-2xl border border-slate-200 bg-white px-4 py-3 hover:border-teal-500 hover:bg-teal-50/40 transition-colors"
            >
              <span class="block text-sm font-black text-teal-800">{{ r.label }}</span>
              <span class="mt-0.5 block text-xs text-slate-500">{{ r.sub }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="text-sm font-black uppercase tracking-wide text-slate-500 mb-3">Servicios en Santiago</h3>
        <ul class="flex flex-wrap gap-2">
          <li v-for="s in servicios" :key="s.to">
            <NuxtLink
              :to="s.to"
              class="inline-flex rounded-full bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-100"
            >
              {{ s.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /** vina | rancagua | curico | talca | hub | fletes | mudanzas */
  current: { type: String, required: true },
  sectionId: { type: String, default: 'enlaces-relacionados' },
  sectionClass: { type: String, default: 'py-16 md:py-20 bg-slate-50' },
  maxW: { type: String, default: 'max-w-6xl' },
  showEyebrow: { type: Boolean, default: true }
})

const ALL_RUTAS = [
  {
    key: 'vina',
    to: '/flete-santiago-vina-del-mar',
    label: 'Flete Santiago – Viña del Mar',
    sub: 'Quinta Región · 2.º y 4.º lunes · mismo día'
  },
  {
    key: 'rancagua',
    to: '/flete-santiago-rancagua',
    label: 'Flete Santiago – Rancagua',
    sub: "O'Higgins · 2.º y 4.º martes · $75.000/m³"
  },
  {
    key: 'curico',
    to: '/flete-santiago-curico',
    label: 'Flete Santiago – Curicó',
    sub: 'Maule · 2.º y 4.º martes · $75.000/m³'
  },
  {
    key: 'talca',
    to: '/flete-santiago-talca',
    label: 'Flete Santiago – Talca',
    sub: 'Maule · 2.º y 4.º martes · $75.000/m³'
  }
]

const copy = {
  vina: {
    title: 'Otras rutas a regiones y servicios en Santiago',
    intro: 'Esta página es solo la ruta Santiago ↔ Viña del Mar y Valparaíso. Si tu destino es la Ruta 5 Sur, elige Rancagua, Curicó o Talca. Para fletes o mudanzas dentro de la RM, usa las páginas de Santiago.'
  },
  rancagua: {
    title: 'Otras rutas a regiones y servicios en Santiago',
    intro: 'Esta página es el flete compartido Santiago ↔ Rancagua. Para Curicó o Talca (misma salida del martes) o para Viña del Mar (lunes), entra a la ruta correcta. Fletes y mudanzas locales están en Santiago.'
  },
  curico: {
    title: 'Otras rutas a regiones y servicios en Santiago',
    intro: 'Esta página es el flete compartido Santiago ↔ Curicó. Rancagua y Talca salen el mismo martes; Viña del Mar tiene calendario propio. Para moverte dentro de Santiago, usa fletes o mudanzas RM.'
  },
  talca: {
    title: 'Otras rutas a regiones y servicios en Santiago',
    intro: 'Esta página es el flete compartido Santiago ↔ Talca. Si tu destino es Rancagua o Curicó (misma salida) o Viña del Mar, ve a esa ruta. Para servicios locales en la capital, mira Fletes o Mudanzas Santiago.'
  },
  hub: {
    title: 'Rutas hijas y servicios locales en Santiago',
    intro: 'El hub resume todas las salidas. Cada ciudad tiene su página con precios y fechas. Si no vas a regiones sino dentro de la RM, cotiza en Fletes Santiago o Mudanzas Santiago.'
  },
  fletes: {
    title: '¿Vas a regiones? Elige la ruta correcta',
    intro: 'Fletes Santiago cubre la Región Metropolitana. Si tu carga va a Viña, Rancagua, Curicó o Talca, usa la página de esa ruta (flete compartido con fecha fija). Para mudanza completa en la RM, ve a Mudanzas Santiago.'
  },
  mudanzas: {
    title: 'Mudanza en Santiago o flete a regiones',
    intro: 'Mudanzas Santiago es para mudanzas completas en la RM. Si solo envías bultos o una mudanza pequeña a otra ciudad, usa el flete compartido a regiones según destino.'
  }
}

const title = computed(() => copy[props.current]?.title || copy.hub.title)
const intro = computed(() => copy[props.current]?.intro || copy.hub.intro)

const rutas = computed(() => {
  if (props.current === 'hub' || props.current === 'fletes' || props.current === 'mudanzas') {
    return ALL_RUTAS
  }
  return ALL_RUTAS.filter((r) => r.key !== props.current)
})

const servicios = computed(() => {
  const hub = { to: '/fletes-a-regiones', label: 'Hub: Fletes a regiones' }
  const fletes = { to: '/fletes-santiago', label: 'Fletes en Santiago (RM)' }
  const mudanzas = { to: '/mudanzas-santiago', label: 'Mudanzas Santiago' }
  const embalajes = { to: '/embalajes', label: 'Embalajes' }

  if (props.current === 'fletes') {
    return [hub, mudanzas, embalajes]
  }
  if (props.current === 'mudanzas') {
    return [hub, fletes, embalajes]
  }
  if (props.current === 'hub') {
    return [fletes, mudanzas, embalajes]
  }
  const base = [hub, fletes, mudanzas, embalajes]
  if (props.current === 'talca') {
    base.splice(1, 0, { to: '/fletes-talca', label: 'Fletes locales en Talca' })
  }
  return base
})
</script>
