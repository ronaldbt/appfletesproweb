<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
    <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
      <label class="block text-xs font-bold text-slate-500">Largo (cm)
        <input v-model.number="L" type="number" min="1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900">
      </label>
      <label class="block text-xs font-bold text-slate-500">Ancho (cm)
        <input v-model.number="A" type="number" min="1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900">
      </label>
      <label class="block text-xs font-bold text-slate-500">Alto (cm)
        <input v-model.number="H" type="number" min="1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900">
      </label>
      <label class="block text-xs font-bold text-slate-500">Peso real (kg)
        <input v-model.number="W" type="number" min="0" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900">
      </label>
      <label class="block text-xs font-bold text-slate-500">Tipo de bulto
        <select v-model.number="factor" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900 bg-white">
          <option :value="1.2">Colchón</option>
          <option :value="1.3">Refrigerador</option>
          <option :value="1.5">Lavadora o caja</option>
          <option :value="1">Otro mueble</option>
        </select>
      </label>
    </div>
    <p class="mt-4 text-sm text-slate-700 leading-relaxed" v-html="outHtml" />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { estimacionCourier, fmtClp, precioBultoPorMedidas } from '~/utils/vinaSharedFare.js'

const L = ref(190)
const A = ref(140)
const H = ref(25)
const W = ref(25)
const factor = ref(1.2)

const outHtml = computed(() => {
  if (!(L.value > 0 && A.value > 0 && H.value > 0)) return 'Ingresa las medidas del bulto.'
  const e = estimacionCourier(L.value, A.value, H.value, W.value)
  const ours = precioBultoPorMedidas(L.value, A.value, H.value, factor.value)
  const courier = Math.round(e.courier / 1000) * 1000
  let msg = `Peso volumétrico: <strong>${e.volKg.toFixed(1).replace('.', ',')} kg</strong> (peso facturable: ${e.kgFacturable.toFixed(1).replace('.', ',')} kg). Volumen: ${e.m3.toFixed(2).replace('.', ',')} m³.<br>Courier (estimación): <strong>${fmtClp(courier)}</strong> · FletesPro: <strong class="text-teal-700">${fmtClp(ours)}</strong>`
  if (courier > ours) msg += ` · Ahorras ≈ <strong>${Math.round((1 - ours / courier) * 100)}%</strong>`
  else msg += '<br><span class="text-slate-500">Para bultos pequeños y livianos el courier puede salir más económico.</span>'
  return msg
})
</script>
