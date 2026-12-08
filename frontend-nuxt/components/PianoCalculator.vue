<template>
  <div class="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
    <div class="bg-gradient-to-r from-teal-600 to-slate-900 p-5 md:p-6 text-white">
      <h2 class="text-xl md:text-2xl font-black tracking-tighter">Calculadora de flete de piano</h2>
      <p class="text-sm text-teal-100 mt-1">Precio referencial. Se confirma con fotos del piano, la escalera y el pasillo.</p>
    </div>

    <div class="grid lg:grid-cols-2 gap-6 p-4 md:p-6">
      <form class="space-y-4" @submit.prevent>
        <label class="block">
          <span class="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Tipo de piano</span>
          <select v-model="tipo" class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold focus:ring-2 focus:ring-teal-600 focus:border-teal-600">
            <option value="digital">Digital, eléctrico o teclado grande</option>
            <option value="vertical">Vertical o de pared</option>
            <option value="cola">Piano de cola (cuarto o media cola)</option>
            <option value="gran">Gran cola o concierto</option>
          </select>
        </label>

        <label class="block">
          <span class="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Distancia total del traslado (km)</span>
          <input v-model.number="km" type="number" min="0" step="1" class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold focus:ring-2 focus:ring-teal-600 focus:border-teal-600">
        </label>

        <div class="grid grid-cols-2 gap-3">
          <label class="block">
            <span class="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Pisos por escalera en origen</span>
            <input v-model.number="po" type="number" min="0" max="10" class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold focus:ring-2 focus:ring-teal-600 focus:border-teal-600">
          </label>
          <label class="block">
            <span class="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Pisos por escalera en destino</span>
            <input v-model.number="pd" type="number" min="0" max="10" class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-bold focus:ring-2 focus:ring-teal-600 focus:border-teal-600">
          </label>
        </div>
        <p class="text-xs text-slate-500 font-medium">Pon 0 si está en primer piso o si el ascensor deja pasar el piano.</p>

        <div class="space-y-2">
          <label class="flex gap-3 items-start bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 cursor-pointer">
            <input v-model="angosta" type="checkbox" class="mt-1 w-4 h-4 text-teal-600 rounded focus:ring-teal-600">
            <span class="text-sm font-bold text-slate-800">Escalera angosta, giros cerrados o pasillo estrecho</span>
          </label>
          <label v-if="tipo === 'cola'" class="flex gap-3 items-start bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 cursor-pointer">
            <input v-model="desmontaje" type="checkbox" class="mt-1 w-4 h-4 text-teal-600 rounded focus:ring-teal-600">
            <span class="text-sm font-bold text-slate-800">Desmontaje y montaje de patas y lira</span>
          </label>
          <label class="flex gap-3 items-start bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 cursor-pointer">
            <input v-model="izaje" type="checkbox" class="mt-1 w-4 h-4 text-teal-600 rounded focus:ring-teal-600">
            <span class="text-sm font-bold text-slate-800">Hay que subir o bajar por balcón o ventana (izaje)</span>
          </label>
        </div>
      </form>

      <div class="bg-slate-900 rounded-2xl p-5 md:p-6 text-white h-fit lg:sticky lg:top-6">
        <p class="text-xs font-black uppercase tracking-widest text-teal-300 mb-2">Precio estimado</p>
        <template v-if="resultado.cotizar">
          <p class="text-3xl font-black tracking-tighter mb-3">Cotización a medida</p>
          <p class="text-slate-300 font-medium mb-6">{{ resultado.motivo }}</p>
        </template>
        <template v-else>
          <p class="text-3xl md:text-4xl font-black tracking-tighter text-teal-300 mb-2">{{ fmt(resultado.bajo) }} – {{ fmt(resultado.alto) }}</p>
          <p class="text-sm text-slate-300 mb-5">Valor central: {{ fmt(resultado.total) }}. El precio final se cierra con fotos.</p>
          <table class="w-full text-sm">
            <tbody>
              <tr v-for="(linea, idx) in resultado.lineas" :key="idx" class="border-b border-slate-700">
                <td class="py-2 pr-3 text-slate-300">{{ linea[0] }}</td>
                <td class="py-2 text-right font-bold whitespace-nowrap">{{ fmt(linea[1]) }}</td>
              </tr>
            </tbody>
          </table>
          <p v-if="resultado.izaje" class="text-sm text-amber-200 mt-4">El izaje por balcón o ventana no está incluido: se cotiza aparte con fotos.</p>
        </template>
        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-6 inline-flex items-center justify-center w-full bg-teal-500 hover:bg-teal-400 text-white px-5 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-colors"
        >
          Confirmar por WhatsApp con fotos
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { PIANO_FARE, calcPiano } from '~/utils/pianoFare.js'

const tipo = ref('vertical')
const km = ref(8)
const po = ref(0)
const pd = ref(0)
const angosta = ref(false)
const desmontaje = ref(true)
const izaje = ref(false)

watch(tipo, (valor) => {
  if (valor === 'cola') desmontaje.value = true
})

const resultado = computed(() => calcPiano(PIANO_FARE, {
  tipo: tipo.value,
  km: km.value,
  po: po.value,
  pd: pd.value,
  angosta: angosta.value,
  desmontaje: desmontaje.value,
  izaje: izaje.value
}))

const fmt = (n) => '$' + Number(n).toLocaleString('es-CL')

const tipoTexto = computed(() => ({
  digital: 'digital o eléctrico',
  vertical: 'vertical o de pared',
  cola: 'de cola',
  gran: 'gran cola o concierto'
}[tipo.value] || 'piano'))

const whatsappUrl = computed(() => {
  const msg = `Hola, quiero cotizar traslado de piano ${tipoTexto.value}. Distancia ${Number(km.value) || 0} km, pisos origen ${Number(po.value) || 0}, pisos destino ${Number(pd.value) || 0}.`
  return `https://wa.me/56983420052?text=${encodeURIComponent(msg)}`
})
</script>
