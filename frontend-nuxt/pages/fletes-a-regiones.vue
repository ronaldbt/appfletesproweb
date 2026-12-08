<template>
  <div>
    <header class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-teal-700 text-white">
      <div class="container mx-auto px-4 max-w-6xl py-12 md:py-16">
        <nav class="text-sm text-teal-100/80 mb-6" aria-label="Migas de pan">
          <NuxtLink to="/" class="hover:text-white">Inicio</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-white">Fletes a regiones</span>
        </nav>
        <p class="text-xs font-black uppercase tracking-widest text-amber-200 mb-3">Salidas fijas · Carga compartida · Bultos grandes · Mismo día</p>
        <h1 class="text-4xl md:text-6xl font-black tracking-tight max-w-4xl leading-[1.05]">
          Fletes y mudanzas a regiones desde Santiago: retiro y entrega en la misma casa
        </h1>
        <p class="mt-5 text-lg text-teal-50/90 max-w-3xl leading-relaxed">
          Fletes interregionales, mudanzas compartidas y transporte de bultos grandes y pesados entre Santiago, Viña del Mar, Valparaíso, Rancagua, Curicó, Talca y las principales ciudades de Chile.
          <strong class="text-white"> Retiramos en tu casa, cargamos, descargamos y entregamos en la puerta del destino</strong>.
          Cubrimos el espacio que dejan los couriers: muebles y bultos que limitan o encarecen por peso volumétrico. Aquí pagas por m³, sin sorpresas.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#reservar" class="inline-flex items-center rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-widest text-teal-800 hover:bg-teal-50">Reservar mi cupo</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Cotizar por WhatsApp</a>
        </div>
        <ul class="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
          <li class="rounded-full bg-white/15 px-3 py-1.5">Retiro a domicilio</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">Carga y descarga incluidas</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">Entrega a domicilio</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">Bultos grandes y pesados</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">Fechas fijas, reserva online</li>
        </ul>
      </div>
    </header>

    <div class="border-b border-slate-200 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <ul class="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
          <li><p class="text-2xl font-black text-teal-700">+4.000</p><p class="text-sm text-slate-500">mudanzas y fletes completados</p></li>
          <li><p class="text-2xl font-black text-teal-700">+10 años</p><p class="text-sm text-slate-500">moviendo cargas desde Santiago</p></li>
          <li><p class="text-2xl font-black text-teal-700">Mismo día</p><p class="text-sm text-slate-500">retiramos y entregamos</p></li>
          <li><p class="text-2xl font-black text-teal-700">Puerta a puerta</p><p class="text-sm text-slate-500">carga y descarga por nuestro equipo</p></li>
        </ul>
      </div>
    </div>

    <section id="rutas" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">¿Dónde operamos?</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Rutas de fletes a regiones: elige tu destino</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Cada ruta tiene su página con precios, fechas y comunas. Todas comparten carga compartida, salidas fijas, retiro y entrega a domicilio, y precio por m³ visible antes de reservar.</p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <article v-for="r in rutasCards" :key="r.to" class="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
            <p class="text-lg font-black text-teal-700">{{ r.from }}</p>
            <p class="mt-1 text-xs text-slate-500">{{ r.km }}</p>
            <span class="mt-3 inline-flex self-start rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-emerald-800">{{ r.next }}</span>
            <p class="mt-3 text-sm text-slate-600 flex-1">{{ r.blurb }}</p>
            <NuxtLink :to="r.to" class="mt-4 text-sm font-black text-teal-700 hover:text-teal-900">{{ r.cta }} →</NuxtLink>
          </article>
        </div>
        <p class="mt-6 text-sm text-slate-600">
          <span class="inline-flex rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-amber-800 mr-2">Próximas rutas</span>
          Chillán, Los Ángeles, Concepción y Temuco.
          <NuxtLink to="/fletes-a-regiones?waitlist=1#reservar" class="font-bold text-teal-700 underline">Anótate en la lista de espera</NuxtLink>
          y te avisamos cuando abramos la salida a tu ciudad.
        </p>
      </div>
    </section>

    <ClientOnly>
      <RegionesSharedBooking />
      <template #fallback>
        <section class="py-16 bg-white">
          <div class="container mx-auto px-4 max-w-6xl text-center text-slate-500">Cargando fechas y cotizador…</div>
        </section>
      </template>
    </ClientOnly>

    <section id="propuesta" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Por qué elegirnos</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Por qué FletesPro es el líder en fletes y mudanzas a regiones desde Santiago</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Más de 4.000 mudanzas y fletes, más de 10 años de experiencia y cobertura en toda la Región Metropolitana. Tres diferencias claras.</p>
        <div class="grid md:grid-cols-3 gap-5">
          <article v-for="p in propuesta" :key="p.h3" class="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">{{ p.h3 }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{ p.p }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="bultos-grandes" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Línea de bultos grandes y pesados</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Paquetería de bultos grandes y pesados a regiones</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Para lo que ocupa espacio: muebles, electrodomésticos y encomiendas grandes. No es paquetería pequeña: ahí el courier suele ser mejor opción.</p>
        <div class="grid md:grid-cols-2 gap-5">
          <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-3">Qué es un bulto grande para nosotros</h3>
            <ul class="space-y-2 text-sm text-slate-600 list-disc pl-5">
              <li>Desde <strong>30 kg</strong> o desde <strong>0,25 m³</strong> por bulto.</li>
              <li>Colchones, camas, escritorios, sofás, refrigeradores, lavadoras y cajas pesadas.</li>
              <li>Mínimo por reserva: <strong>$20.000</strong>.</li>
            </ul>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-3">Para quiénes es</h3>
            <ul class="flex flex-wrap gap-2">
              <li v-for="t in paraQuienes" :key="t" class="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-900">{{ t }}</li>
            </ul>
          </div>
        </div>
        <div class="mt-6 rounded-2xl border-2 border-amber-400 bg-amber-50 p-6">
          <h3 class="text-lg font-black text-slate-900 mb-3">Ejemplo real: caja 80 × 80 × 120 cm y 50 kg, Providencia → Talca</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
              <thead><tr class="border-b border-amber-200"><th class="py-2 pr-4">Opción</th><th class="py-2 pr-4">Precio</th><th class="py-2">Cómo se calcula</th></tr></thead>
              <tbody>
                <tr class="border-b border-amber-100"><td class="py-3 pr-4">Chilexpress Estándar (cotizador web)</td><td class="py-3 pr-4 font-bold">$106.074</td><td class="py-3 text-slate-600">Cotización 2 dic 2026; valor declarado $100.000.</td></tr>
                <tr><td class="py-3 pr-4 font-black text-teal-800">FletesPro</td><td class="py-3 pr-4 font-black text-teal-800">$54.000</td><td class="py-3 text-slate-600">0,77 m³ × $70.000, con retiro y entrega a domicilio. ≈ 49% menos.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="mt-3 text-xs text-slate-500">Los precios de courier cambian: cotiza tu caso en cada empresa.</p>
        </div>
        <a href="#reservar" class="mt-8 inline-flex rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-700">Cotizar mi bulto grande</a>
      </div>
    </section>

    <section id="tipos-de-flete" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Servicios</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Flete compartido, exclusivo, de retorno y mudanza pequeña</h2>
        <div class="grid md:grid-cols-2 gap-5 mt-8">
          <article v-for="s in servicios" :key="s.h3" class="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">{{ s.h3 }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{ s.p }}</p>
          </article>
        </div>
        <h3 class="mt-10 text-xl font-black text-slate-900 mb-3">Qué transportamos</h3>
        <ul class="flex flex-wrap gap-2">
          <li v-for="t in transportamos" :key="t" class="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-900">{{ t }}</li>
        </ul>
      </div>
    </section>

    <section id="precio-guia" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">¿Cuánto cuesta?</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Cuánto cuesta una mudanza o flete a regiones</h2>
        <div class="grid md:grid-cols-2 gap-5 mt-8">
          <div v-for="b in bloquesPrecio" :key="b.h3" class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">{{ b.h3 }}</h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{ b.p }}</p>
          </div>
        </div>
        <a href="#reservar" class="mt-8 inline-flex rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-700">Cotizar y reservar</a>
      </div>
    </section>

    <section id="como-funciona" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Qué hacemos</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Cómo funciona un flete a regiones con FletesPro</h2>
        <ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          <li v-for="(paso, i) in pasos" :key="paso.h3" class="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-black text-white">{{ i + 1 }}</span>
            <h3 class="mt-3 font-black text-slate-900">{{ paso.h3 }}</h3>
            <p class="mt-1 text-sm text-slate-600">{{ paso.p }}</p>
          </li>
        </ol>
        <h3 class="mt-10 text-xl font-black text-slate-900 mb-3">Qué incluye tu flete</h3>
        <ul class="flex flex-wrap gap-2">
          <li v-for="t in incluye" :key="t" class="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-900">{{ t }}</li>
        </ul>
      </div>
    </section>

    <section id="comparativa" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Compara con datos reales</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Flete compartido vs courier: precio por m³ y peso volumétrico</h2>
        <div class="grid md:grid-cols-2 gap-5 mt-8">
          <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Fórmula del courier</h3>
            <p class="text-sm text-slate-600"><strong>Kg facturables</strong> = mayor valor entre peso real y largo × ancho × alto (cm) ÷ 4.000</p>
          </div>
          <div class="rounded-2xl border-2 border-teal-500 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Fórmula FletesPro</h3>
            <p class="text-sm text-slate-600"><strong>Precio por bulto</strong> = mayor valor entre $6.000 y m³ × $70.000 × factor de manejo</p>
            <p class="mt-2 text-xs text-slate-500">Factores: colchones ×1,5 · refrigeradores ×1,5 · lavadoras ×1,6 · cajas ×2,3. Mínimo reserva $20.000 + $5.000/piso sin ascensor.</p>
          </div>
        </div>

        <h3 class="mt-10 text-xl font-black text-slate-900 mb-4">Calculadora: peso volumétrico y precio de tu bulto</h3>
        <div class="rounded-2xl border border-slate-200 bg-white p-6">
          <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
            <label class="block"><span class="text-xs font-bold text-slate-500">Largo (cm)</span><input v-model.number="kL" type="number" min="1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold"></label>
            <label class="block"><span class="text-xs font-bold text-slate-500">Ancho (cm)</span><input v-model.number="kA" type="number" min="1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold"></label>
            <label class="block"><span class="text-xs font-bold text-slate-500">Alto (cm)</span><input v-model.number="kH" type="number" min="1" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold"></label>
            <label class="block"><span class="text-xs font-bold text-slate-500">Peso real (kg)</span><input v-model.number="kW" type="number" min="0" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold"></label>
            <label class="block"><span class="text-xs font-bold text-slate-500">Tipo</span>
              <select v-model.number="kT" class="mt-1 w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-semibold bg-white">
                <option :value="1">Bulto / mueble</option>
                <option :value="1.5">Colchón</option>
                <option :value="1.5">Refrigerador</option>
                <option :value="1.6">Lavadora</option>
                <option :value="2.3">Caja de mudanza</option>
              </select>
            </label>
          </div>
          <p v-if="kOut" class="mt-4 text-sm text-slate-700" aria-live="polite" v-html="kOut" />
        </div>
      </div>
    </section>

    <section id="valores" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Precios</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Valores referenciales de flete por bulto a regiones</h2>
        <p class="text-slate-600 mb-6">Mismo valor por m³ para Viña del Mar, Rancagua, Curicó y Talca.</p>
        <div class="overflow-x-auto rounded-2xl border border-slate-200">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-900 text-white"><tr><th class="px-4 py-3">Bulto</th><th class="px-4 py-3">Volumen</th><th class="px-4 py-3">Valor referencial</th></tr></thead>
            <tbody>
              <tr v-for="(row, i) in tablaPrecios" :key="row.b" :class="i % 2 ? 'bg-slate-50' : 'bg-white'">
                <td class="px-4 py-3">{{ row.b }}</td>
                <td class="px-4 py-3 text-slate-500">{{ row.v }}</td>
                <td class="px-4 py-3 font-black text-teal-800">{{ row.p }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-4 text-xs text-slate-500">Fórmula: mayor valor entre $6.000 y m³ × $70.000 × factor. Mínimo por reserva $20.000. Sujeto a confirmación.</p>
      </div>
    </section>

    <section id="faq" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Preguntas frecuentes</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Preguntas frecuentes sobre fletes y mudanzas a regiones</h2>
        <div class="space-y-3">
          <details v-for="f in faqs" :key="f.q" class="rounded-2xl border border-slate-200 bg-white px-5 py-1">
            <summary class="cursor-pointer py-4 font-bold text-slate-900">{{ f.q }}</summary>
            <p class="pb-4 text-sm text-slate-600 leading-relaxed">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <RegionesInterlinks current="hub" section-id="relacionados" section-class="py-16 md:py-20 bg-white" />

    <section class="bg-slate-900 text-white py-16 text-center">
      <div class="container mx-auto px-4 max-w-3xl">
        <h2 class="text-3xl font-black mb-3">Reserva tu cupo en la próxima salida a regiones</h2>
        <p class="text-slate-300 mb-8">Retiramos, cargamos, transportamos, descargamos y entregamos en tu domicilio, el mismo día.</p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="#reservar" class="inline-flex rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Reservar ahora</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="inline-flex rounded-xl border-2 border-white/30 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-white/10">Hablar por WhatsApp</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { FLETESPRO_CL_EMAIL, FLETESPRO_CL_WHATSAPP } from '~/config/brandEntity'
import {
  REGIONES_RUTAS_CARDS,
  REGIONES_WA,
  fmtClp,
  calcVolumetrico,
  precioBulto,
  REGIONES_ITEMS
} from '~/utils/regionesSharedFare.js'

const siteUrl = 'https://fletespro.cl'
const currentUrl = `${siteUrl}/fletes-a-regiones`

const waHello = `https://wa.me/${REGIONES_WA}?text=${encodeURIComponent('Hola, quiero cotizar un flete a regiones desde Santiago.')}`

const rutasCards = REGIONES_RUTAS_CARDS

const propuesta = [
  { h3: '1. Bultos grandes y pesados que el courier limita o encarece', p: 'Transportamos colchones, refrigeradores, escritorios, sofás y bultos de 30, 40 o 50 kg y más, con un precio por m³ que conoces antes de reservar.' },
  { h3: '2. Retiramos en tu casa y entregamos en la casa de destino', p: 'Nuestro equipo carga en el domicilio de origen, protege, transporta y descarga en el domicilio de destino, el mismo día, con confirmación por WhatsApp.' },
  { h3: '3. Fechas fijas y reserva online para cada ruta', p: 'Calendario público a Viña del Mar y por la Ruta 5 Sur, con cierre 48 horas antes y valor visible en esta página.' }
]

const paraQuienes = [
  'Vendedores Marketplace y Mercado Libre',
  'Tiendas online y pymes de muebles',
  'Talleres y ferreterías',
  'Estudiantes y arrendatarios',
  'Familias que se cambian de ciudad',
  'Compras IKEA, Sodimac y Falabella'
]

const servicios = [
  { h3: 'Flete compartido a regiones', p: 'Compartes el camión con otros clientes y pagas solo tu parte, por m³. La opción más económica para muebles y electrodomésticos con salidas fijas.' },
  { h3: 'Flete exclusivo en camioneta o camión', p: 'Un camión solo para ti, en la fecha que elijas: mini mudanza, cambio de departamento o traslado de oficina entre ciudades.' },
  { h3: 'Flete de retorno y Ruta 5 Sur con paradas', p: 'Retornos a Santiago a menor precio, y en la Ruta 5 Sur dejamos carga en Rancagua, Curicó y Talca en el mismo viaje.' },
  { h3: 'Envío de bultos, muebles y encomiendas grandes', p: 'Puerta a puerta para pymes, tiendas online y vendedores de Marketplace, con boleta o factura.' }
]

const transportamos = [
  'Colchones y bases de cama', 'Camas y cómodas', 'Escritorios', 'Sofás', 'Refrigeradores y lavadoras',
  'Bicicletas', 'Cajas de mudanza', 'Bultos de 30–50 kg', 'Compras IKEA / Sodimac / Falabella', 'Ventas Marketplace'
]

const bloquesPrecio = [
  { h3: 'Mudanzas a regiones por m³', p: 'Un colchón de 2 plazas sale cerca de $70.000 y un escritorio armado cerca de $51.000. Sumas tus bultos en el cotizador y ves el valor al instante.' },
  { h3: 'Cómo calcular el peso volumétrico', p: 'Multiplica largo × ancho × alto en cm y divide por 4.000. El courier cobra el mayor entre ese resultado y el peso real.' },
  { h3: 'Alternativa a Starken, Chilexpress y Blue Express', p: 'Para bultos grandes cobramos por m³, no por kilos facturables. Para paquetes pequeños de pocos kilos el courier puede salir más económico.' },
  { h3: 'Flete con carga, descarga y retiro a domicilio', p: 'Ayudantes (peonetas) en origen y destino, con precio confirmado antes del viaje.' }
]

const pasos = [
  { h3: 'Reservas', p: 'Eliges destino, fecha y sentido, y nos cuentas qué envías.' },
  { h3: 'Retiramos en tu domicilio', p: 'Por la mañana pasamos a buscar tus bultos y los cargamos nosotros.' },
  { h3: 'Viajamos por Ruta 68 o Ruta 5 Sur', p: 'Transportamos tu carga protegida y dejamos bultos en las paradas.' },
  { h3: 'Entregamos en destino', p: 'Por la tarde descargamos y dejamos todo en el lugar que indiques.' }
]

const incluye = [
  'Retiro a domicilio', 'Carga en origen', 'Descarga en destino', 'Entrega a domicilio', 'Ayudantes',
  'Embalaje con film y mantas', 'Desarme y armado', 'Seguimiento WhatsApp', 'Seguro de carga', 'Boleta o factura'
]

const tablaPrecios = REGIONES_ITEMS.map((it) => ({
  b: it.name,
  v: `${it.m3.toFixed(2).replace('.', ',')} m³`,
  p: fmtClp(precioBulto(it))
})).concat([{ b: 'Pisos sin ascensor', v: '—', p: '+$5.000 por piso' }])

const faqs = [
  { q: '¿Qué es un flete a regiones y cómo funciona con FletesPro?', a: 'Es el traslado de muebles, bultos o una mudanza pequeña desde Santiago a otra región (o de regreso). Juntamos bultos de varios clientes en salidas fijas, retiramos en tu domicilio, cargamos, viajamos, descargamos y entregamos. Pagas solo el espacio que ocupas, por m³.' },
  { q: '¿Cuánto cuesta una mudanza o un flete a regiones desde Santiago?', a: 'Pagas por bulto: volumen en m³ × $70.000 (con factor de manejo), mínimo $6.000 por bulto y $20.000 por reserva. Un colchón de 2 plazas sale cerca de $70.000; un bulto 80×80×120 cm cerca de $54.000.' },
  { q: '¿Qué ciudades y rutas cubren?', a: 'Con fecha fija: Viña del Mar y Valparaíso, y Rancagua, Curicó y Talca por la Ruta 5 Sur. Retiramos en toda la RM. Para Chillán, Concepción, Temuco y otras ciudades cotizamos a medida.' },
  { q: '¿Cuándo salen los viajes?', a: 'Viña del Mar: 2.º y 4.º lunes. Ruta 5 Sur: 2.º y 4.º martes. Reservas cierran 48 horas antes.' },
  { q: '¿Qué son los bultos grandes y pesados?', a: 'Muebles, electrodomésticos y cajas desde unos 30 kg o 0,25 m³ por bulto, con mínimo $20.000 por reserva. Sobres y cajas de pocos kilos solo junto a otros bultos.' },
  { q: '¿Por qué puede convenir frente a Starken, Chilexpress o Blue Express?', a: 'Los couriers cobran por kilos facturables y tienen límites de tamaño. El 2 dic 2026 Chilexpress cotizó $106.074 por una caja 80×80×120 cm de 50 kg a Talca; nuestra fórmula da $54.000 con retiro y entrega. Para paquetes pequeños el courier puede ser mejor.' },
  { q: '¿Cómo se calcula el peso volumétrico?', a: 'Largo × ancho × alto (cm) ÷ 4.000. El courier cobra el mayor entre ese resultado y el peso real. En esta página tienes una calculadora.' },
  { q: '¿Retiran y entregan el mismo día?', a: 'Sí. Retiro por la mañana y entrega por la tarde del mismo día, con ventana horaria confirmada el día anterior por WhatsApp.' },
  { q: '¿Quién carga y descarga?', a: 'Nuestro equipo de ayudantes (peonetas), hasta la puerta o el lugar del domicilio que indiques. Pisos sin ascensor se suman a la cotización.' },
  { q: '¿Se puede enviar desde regiones hacia Santiago?', a: 'Sí. Cada salida funciona en ambos sentidos. El retorno permite un flete de retorno a menor precio.' },
  { q: '¿Pueden dejar carga en Rancagua o Curicó antes de Talca?', a: 'Sí. La Ruta 5 Sur descarga en Rancagua, Curicó y Talca en la misma salida, con el mismo precio por m³.' },
  { q: '¿Hacen mudanzas al sur, a Concepción o Temuco?', a: 'Cotizamos a Chillán, Los Ángeles, Concepción, Temuco y otras ciudades, y abrimos salidas fijas según demanda. Usa la lista de espera del formulario.' },
  { q: '¿Hacen desarme y armado?', a: 'Sí. Indícalo al reservar para incluirlo en la cotización.' },
  { q: '¿Transportan compras de IKEA, Sodimac, Falabella o Marketplace?', a: 'Sí. Retiramos en tienda o domicilio del vendedor y llevamos a tu casa en la región de destino.' },
  { q: '¿Los muebles viajan asegurados?', a: 'Sí. Indica el valor declarado y te explicamos la cobertura del seguro de carga antes de confirmar.' },
  { q: '¿Emiten boleta o factura?', a: 'Sí, boleta o factura electrónica. Para factura envía RUT, razón social y giro al reservar.' },
  { q: '¿Cómo reservo mi cupo?', a: 'Elige ruta y fecha, completa el formulario y se abrirá WhatsApp con tu solicitud. Te confirmamos valor final.' }
]

const kL = ref(80)
const kA = ref(80)
const kH = ref(120)
const kW = ref(50)
const kT = ref(1)

const kOut = computed(() => {
  const r = calcVolumetrico(kL.value, kA.value, kH.value, kW.value, kT.value)
  if (!r) return 'Ingresa las medidas del bulto.'
  let msg = `Peso volumétrico: <strong>${r.volKg.toFixed(1).replace('.', ',')} kg</strong> (facturable courier: ${r.kgFacturable.toFixed(1).replace('.', ',')} kg). Volumen: ${r.m3.toFixed(2).replace('.', ',')} m³.<br>Precio FletesPro con retiro y entrega: <strong class="text-teal-700">${fmtClp(r.ours)}</strong>`
  if (r.overChilex) msg += '<br><span class="text-xs text-slate-500">Este bulto puede superar los límites del cotizador web de Chilexpress (80×80×120 cm y 50 kg).</span>'
  if (r.small) msg += '<br><span class="text-xs text-slate-500">Para bultos pequeños y livianos el courier puede salir más económico.</span>'
  return msg
})

useSeoMeta({
  title: 'Fletes y Mudanzas a Regiones desde Santiago | FletesPro',
  description: 'Fletes y mudanzas a regiones desde Santiago: Viña del Mar, Rancagua, Curicó, Talca y más. Retiro y entrega a domicilio, bultos grandes y pesados, salidas fijas. Reserva online.',
  ogTitle: 'Fletes y mudanzas a regiones desde Santiago | FletesPro',
  ogDescription: 'Salidas fijas a Viña del Mar, Rancagua, Curicó y Talca. Retiramos y entregamos en la misma casa, con carga y descarga. Bultos grandes y pesados por m³.',
  ogUrl: currentUrl,
  ogType: 'website',
  ogLocale: 'es_CL',
  ogImage: `${siteUrl}/og-image.jpg`,
  twitterCard: 'summary_large_image',
  robots: 'index,follow,max-image-preview:large'
})

useHead({
  link: [{ rel: 'canonical', href: currentUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Fletes y mudanzas a regiones desde Santiago con retiro y entrega a domicilio',
        serviceType: 'Flete compartido, flete exclusivo y transporte de bultos grandes a regiones',
        description: 'Fletes y mudanzas a regiones desde Santiago: Viña del Mar, Valparaíso, Rancagua, Curicó y Talca. Retiro y entrega a domicilio, carga y descarga, bultos grandes y pesados, salidas fijas y reserva online.',
        url: currentUrl,
        provider: {
          '@type': 'LocalBusiness',
          name: 'FletesPro',
          url: `${siteUrl}/`,
          telephone: `+${FLETESPRO_CL_WHATSAPP}`,
          email: FLETESPRO_CL_EMAIL,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Providencia',
            addressRegion: 'Región Metropolitana',
            addressCountry: 'CL'
          }
        },
        areaServed: [
          { '@type': 'City', name: 'Santiago' },
          { '@type': 'City', name: 'Viña del Mar' },
          { '@type': 'City', name: 'Valparaíso' },
          { '@type': 'City', name: 'Rancagua' },
          { '@type': 'City', name: 'Curicó' },
          { '@type': 'City', name: 'Talca' },
          { '@type': 'Country', name: 'Chile' }
        ],
        offers: {
          '@type': 'Offer',
          priceCurrency: 'CLP',
          priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'CLP', minPrice: 20000 },
          availability: 'https://schema.org/InStock',
          url: currentUrl
        }
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Fletes a regiones', item: currentUrl }
        ]
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Rutas de fletes a regiones desde Santiago',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Flete Santiago – Viña del Mar', url: `${siteUrl}/flete-santiago-vina-del-mar` },
          { '@type': 'ListItem', position: 2, name: 'Flete Santiago – Rancagua', url: `${siteUrl}/flete-santiago-rancagua` },
          { '@type': 'ListItem', position: 3, name: 'Flete Santiago – Curicó', url: `${siteUrl}/flete-santiago-curico` },
          { '@type': 'ListItem', position: 4, name: 'Flete Santiago – Talca', url: `${siteUrl}/flete-santiago-talca` }
        ]
      })
    }
  ]
})

</script>
