<template>
  <div>
    <header class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-teal-700 text-white">
      <div class="container mx-auto px-4 max-w-6xl py-12 md:py-16">
        <nav class="text-sm text-teal-100/80 mb-6" aria-label="Migas de pan">
          <NuxtLink to="/" class="hover:text-white">Inicio</NuxtLink>
          <span class="mx-2">/</span>
          <NuxtLink to="/fletes-a-regiones" class="hover:text-white">Fletes a regiones</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-white">Flete Santiago – Viña del Mar</span>
        </nav>
        <p class="text-xs font-black uppercase tracking-widest text-teal-200 mb-3">Salidas fijas · Carga compartida · Mismo día</p>
        <h1 class="text-4xl md:text-6xl font-black tracking-tight max-w-4xl leading-[1.05]">
          Flete Santiago – Viña del Mar: retiro y entrega a domicilio el mismo día
        </h1>
        <p class="mt-4 text-base md:text-lg text-white font-semibold max-w-3xl leading-relaxed">
          Flete compartido Santiago ↔ Viña del Mar y Valparaíso con salidas fijas dos veces al mes: retiramos en tu domicilio por la mañana, cargamos y descargamos nosotros, y entregamos en la puerta del destino por la tarde. Pagas por m³ (mínimo $20.000 por reserva), no por peso volumétrico de courier.
        </p>
        <p class="mt-3 text-sm text-teal-100/90">Actualizado: 2 de diciembre de 2026 · Parte de <NuxtLink to="/fletes-a-regiones" class="underline hover:text-white">fletes a regiones</NuxtLink></p>
        <p class="mt-5 text-lg text-teal-50/90 max-w-3xl leading-relaxed">
          Fletes, traslados y transporte de muebles entre Santiago, Viña del Mar, Valparaíso y toda la Quinta Región: colchones, camas, escritorios, sofás, electrodomésticos y cajas.
          <strong class="text-white"> Retiramos en tu casa, cargamos, descargamos y entregamos en la puerta del destino</strong>.
          Empresa de fletes y mudanzas en Santiago con más de 4.000 traslados completados; para bultos voluminosos conviene comparar con courier: aquí pagas por m³, sin sorpresas por peso volumétrico.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#reservar" class="inline-flex items-center rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-widest text-teal-800 hover:bg-teal-50">Reservar mi cupo</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Cotizar por WhatsApp</a>
        </div>
        <ul class="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
          <li class="rounded-full bg-white/15 px-3 py-1.5">Retiro a domicilio</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">Carga y descarga incluidas</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">Entrega a domicilio</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">Santiago ↔ Viña ↔ Valparaíso</li>
          <li class="rounded-full bg-white/15 px-3 py-1.5">2 salidas al mes</li>
        </ul>
      </div>
    </header>

    <div class="border-b border-slate-200 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <ul class="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
          <li><p class="text-2xl font-black text-teal-700">+4.000</p><p class="text-sm text-slate-500">mudanzas y fletes completados</p></li>
          <li><p class="text-2xl font-black text-teal-700">+10 años</p><p class="text-sm text-slate-500">moviendo cargas en Santiago</p></li>
          <li><p class="text-2xl font-black text-teal-700">Mismo día</p><p class="text-sm text-slate-500">retiramos y entregamos</p></li>
          <li><p class="text-2xl font-black text-teal-700">Puerta a puerta</p><p class="text-sm text-slate-500">carga y descarga por nuestro equipo</p></li>
        </ul>
      </div>
    </div>

    <ClientOnly>
      <VinaSharedBooking />
      <template #fallback>
        <section class="py-16 bg-slate-50">
          <div class="container mx-auto px-4 max-w-6xl text-center text-slate-500">Cargando fechas y cotizador…</div>
        </section>
      </template>
    </ClientOnly>

    <section id="propuesta" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Por qué elegirnos</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Por qué elegir FletesPro en la ruta Santiago – Viña del Mar</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Empresa de fletes y mudanzas en Santiago con más de 4.000 traslados completados y más de 10 años moviendo cargas en la Región Metropolitana. Tres diferencias claras en esta ruta a la Quinta Región.</p>
        <div class="grid md:grid-cols-3 gap-5">
          <article class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">1. Retiro y entrega el mismo día, con fechas fijas</h3>
            <p class="text-slate-600 text-sm leading-relaxed">Retiramos en tu domicilio por la mañana y entregamos en el destino por la tarde. Dos salidas al mes con calendario público, para que planifiques tu traslado y no esperes semanas por un cupo.</p>
          </article>
          <article class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">2. Pagas el espacio que usas, no un camión completo ni peso volumétrico</h3>
            <p class="text-slate-600 text-sm leading-relaxed">La carga compartida baja el costo del flete Santiago – Viña del Mar: pagas por bulto. Un colchón, un escritorio o un sofá liviano pero grande no se encarece por su volumen, como ocurre en el courier.</p>
          </article>
          <article class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">3. Carga, descarga y cuidado de tus muebles por nuestro equipo</h3>
            <p class="text-slate-600 text-sm leading-relaxed">No dejas tus muebles en una sucursal ni los bajas tú: nuestro equipo carga, protege, transporta y descarga hasta tu puerta, con seguro de carga y confirmación por WhatsApp en cada etapa.</p>
          </article>
        </div>
      </div>
    </section>

    <section id="tipos-de-flete" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Servicios</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Flete compartido, exclusivo, express y de retorno</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Fletes Viña del Mar y Valparaíso para cada necesidad: elige según cuánto transportas.</p>
        <div class="grid md:grid-cols-2 gap-5">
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
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Cuánto sale un flete de Santiago a Viña del Mar</h2>
        <p class="text-slate-600 max-w-3xl mb-8">El precio depende del volumen que ocupas, no de lo que pesa. Cotiza en minutos, sin costos ocultos.</p>
        <div class="grid md:grid-cols-2 gap-5">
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
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Cómo funciona el flete en un solo día</h2>
        <ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          <li v-for="(paso, i) in pasos" :key="paso.h3" class="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-black text-white">{{ i + 1 }}</span>
            <h3 class="mt-3 font-black text-slate-900">{{ paso.h3 }}</h3>
            <p class="mt-1 text-sm text-slate-600">{{ paso.p }}</p>
          </li>
        </ol>
        <h3 class="mt-10 text-xl font-black text-slate-900 mb-3">Qué incluye tu flete</h3>
        <ul class="flex flex-wrap gap-2">
          <li v-for="inc in incluye" :key="inc" class="rounded-full bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-900">{{ inc }}</li>
        </ul>
      </div>
    </section>

    <section id="que-por-que" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Todo lo que necesitas saber</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Qué es, por qué, cuándo, dónde, quién y para quiénes</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <article v-for="q in cinco" :key="q.h3" class="rounded-2xl border border-slate-200 border-l-4 border-l-teal-600 bg-white p-5">
            <h3 class="font-black text-teal-800">{{ q.h3 }}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">{{ q.p }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="cobertura" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Zonas de cobertura</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Comunas de Santiago, Viña del Mar y Quinta Región</h2>
        <div class="grid md:grid-cols-2 gap-5">
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-3">Santiago (Región Metropolitana)</h3>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasRm" :key="c" class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{{ c }}</li>
            </ul>
          </div>
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-3">Viña del Mar, Valparaíso y Región de Valparaíso</h3>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasV" :key="c" class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{{ c }}</li>
            </ul>
          </div>
        </div>
        <div class="mt-5 rounded-2xl border border-slate-200 p-6">
          <h3 class="text-lg font-black text-slate-900 mb-2">Ruta y fletes por comuna</h3>
          <p class="text-slate-600 text-sm leading-relaxed">Hacemos flete Valparaíso, Reñaca, Concón, Quilpué, Villa Alemana, Limache y Quillota. Viajamos por la Ruta 68 (~100 km, 1 h 30 a 2 h), con retiro y entrega a domicilio el mismo día. También cotizamos flete de retorno Viña → Santiago y Valparaíso → Santiago al mismo valor por m³.</p>
        </div>
        <div class="mt-5 rounded-2xl border border-slate-200 p-6">
          <h3 class="text-lg font-black text-slate-900 mb-3">Fletes a otras ciudades de Chile</h3>
          <ul class="flex flex-wrap gap-2 mb-4">
            <li v-for="c in otrasCiudades" :key="c" class="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-900">{{ c }}</li>
          </ul>
          <NuxtLink to="/#hero-calculator" class="inline-flex rounded-xl border-2 border-teal-600 px-5 py-2.5 text-sm font-black text-teal-700 hover:bg-teal-50">Cotizar flete a otra ciudad</NuxtLink>
        </div>
      </div>
    </section>

    <section id="comparativa" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Compara con datos reales</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Flete compartido vs courier Santiago – Viña del Mar</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Somos más económicos que Starken, Chilexpress y Blue Express para colchones, escritorios, sofás y electrodomésticos, porque ellos cobran por kilos facturables y nosotros por m³.</p>

        <div class="grid md:grid-cols-2 gap-5 mb-8">
          <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 class="font-black text-slate-900 mb-2">Fórmula del courier</h3>
            <p class="text-sm text-slate-600"><strong>Kg facturables</strong> = mayor valor entre peso real y <em>largo × ancho × alto (cm) ÷ 4.000</em></p>
            <p class="text-sm text-slate-600 mt-2"><strong>Costo estimado</strong> = $7.730 + (kg facturables − 5) × $457 por kg adicional</p>
            <p class="text-xs text-slate-500 mt-2">Estimación con la escala real de Starken a domicilio: 5 kg = $7.730 y 15 kg = $12.300.</p>
          </div>
          <div class="rounded-2xl border-2 border-teal-500 bg-white p-6">
            <h3 class="font-black text-teal-800 mb-2">Fórmula FletesPro</h3>
            <p class="text-sm text-slate-600"><strong>Volumen (m³)</strong> = largo × ancho × alto (en metros)</p>
            <p class="text-sm text-slate-600 mt-2"><strong>Precio por bulto</strong> = mayor valor entre $6.000 y m³ × $70.000 × factor de manejo</p>
            <p class="text-xs text-slate-500 mt-2">Factor: colchones ×1,2 · refrigeradores ×1,3 · lavadoras y cajas ×1,5 · resto ×1. Total = suma (mín. $20.000) + $5.000 por piso sin ascensor. Incluye retiro, carga, descarga y entrega.</p>
          </div>
        </div>

        <h3 class="text-xl font-black text-slate-900 mb-3">Calculadora: compara tu bulto</h3>
        <ClientOnly>
          <VinaCourierCompare />
        </ClientOnly>

        <h3 class="mt-10 text-xl font-black text-slate-900 mb-3">Comparativa por bulto</h3>
        <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table class="min-w-full text-sm">
            <thead class="bg-slate-900 text-white">
              <tr>
                <th class="px-3 py-3 text-left font-bold">Bulto</th>
                <th class="px-3 py-3 text-left font-bold">Volumen</th>
                <th class="px-3 py-3 text-left font-bold">Kg courier</th>
                <th class="px-3 py-3 text-left font-bold">Courier</th>
                <th class="px-3 py-3 text-left font-bold bg-teal-700">FletesPro</th>
                <th class="px-3 py-3 text-left font-bold bg-teal-700">Diferencia</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in tablaCompare" :key="row.bulto" class="border-t border-slate-100">
                <td class="px-3 py-3 text-slate-800">{{ row.bulto }}</td>
                <td class="px-3 py-3 text-slate-600">{{ row.vol }}</td>
                <td class="px-3 py-3 text-slate-600">{{ row.kg }}</td>
                <td class="px-3 py-3 text-slate-600">{{ row.courier }}</td>
                <td class="px-3 py-3 font-black text-teal-800 bg-teal-50/40">{{ row.fp }}</td>
                <td class="px-3 py-3 font-semibold text-teal-800 bg-teal-50/40">{{ row.diff }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-3 text-xs text-slate-500">La columna del courier es una proyección con datos del 29 oct–1 nov 2026, no una cotización oficial. Para paquetes pequeños de pocos kilos, el courier suele ser más barato.</p>
      </div>
    </section>

    <section id="valores" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Precios</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6">Valores referenciales por bulto</h2>
        <div class="overflow-x-auto rounded-2xl border border-slate-200">
          <table class="min-w-full text-sm">
            <thead class="bg-slate-900 text-white">
              <tr><th class="px-4 py-3 text-left">Bulto</th><th class="px-4 py-3 text-left">Valor referencial</th></tr>
            </thead>
            <tbody>
              <tr v-for="it in items" :key="it.id" class="border-t border-slate-100">
                <td class="px-4 py-3 text-slate-800">{{ it.name }}</td>
                <td class="px-4 py-3 font-bold text-slate-900">{{ fmtClp(it.price) }}</td>
              </tr>
              <tr class="border-t border-slate-100">
                <td class="px-4 py-3 text-slate-800">Pisos sin ascensor</td>
                <td class="px-4 py-3 font-bold text-slate-900">+$5.000 por piso, en retiro o entrega</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-3 text-xs text-slate-500">Fórmula: mayor valor entre $6.000 y m³ × $70.000 × factor. Mínimo por reserva $20.000. Valores en CLP, referenciales y sujetos a confirmación.</p>
      </div>
    </section>

    <section id="faq" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-4xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Preguntas frecuentes</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6">Preguntas frecuentes sobre fletes a Viña del Mar</h2>
        <div class="space-y-3">
          <details v-for="faq in faqs" :key="faq.q" class="rounded-2xl border border-slate-200 bg-white px-5 py-1">
            <summary class="cursor-pointer py-4 font-bold text-slate-900">{{ faq.q }}</summary>
            <p class="pb-4 text-sm text-slate-600 leading-relaxed">{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <RegionesInterlinks current="vina" section-id="relacionados" section-class="py-16 md:py-20 bg-white" />

    <section class="py-16 bg-slate-900 text-center text-white">
      <div class="container mx-auto px-4 max-w-3xl">
        <h2 class="text-3xl font-black mb-3">Reserva tu cupo en la próxima salida a Viña del Mar</h2>
        <p class="text-teal-100 mb-6">Retiramos, cargamos, transportamos, descargamos y entregamos en tu domicilio, el mismo día.</p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="#reservar" class="rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-widest text-teal-800 hover:bg-teal-50">Reservar ahora</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Hablar por WhatsApp</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { VINA_ITEMS, VINA_WA, fmtClp } from '~/utils/vinaSharedFare.js'
import { FLETESPRO_CL_EMAIL, FLETESPRO_CL_PHONE_DISPLAY, FLETESPRO_CL_URL } from '~/config/brandEntity.js'

const siteUrl = FLETESPRO_CL_URL
const currentUrl = `${siteUrl}/flete-santiago-vina-del-mar`
const items = VINA_ITEMS
const waHello = `https://wa.me/${VINA_WA}?text=${encodeURIComponent('Hola, quiero cotizar un flete Santiago – Viña del Mar.')}`

const title = 'Flete Santiago Viña del Mar | Retiro y Entrega Mismo Día | FletesPro'
const description = 'Flete Santiago ↔ Viña del Mar y Quinta Región: retiramos en tu domicilio, cargamos, descargamos y entregamos el mismo día. Salidas fijas dos veces al mes. Reserva tu cupo.'

useSeoMeta({
  title,
  description,
  ogTitle: 'Flete Santiago – Viña del Mar con retiro y entrega a domicilio | FletesPro',
  ogDescription: 'Retiro y entrega a domicilio el mismo día, carga y descarga incluidas. Reserva tu cupo en la próxima salida.',
  ogUrl: currentUrl,
  ogType: 'website',
  ogLocale: 'es_CL',
  twitterCard: 'summary_large_image',
  robots: 'index,follow,max-image-preview:large'
})

useHead({
  link: [{ rel: 'canonical', href: currentUrl }]
})

const faqs = [
  { q: '¿Cuánto cuesta un flete de Santiago a Viña del Mar?', a: 'Depende de lo que envíes. En carga compartida pagas por bulto: volumen en m³ × $70.000 (con factor de manejo), mínimo $6.000 por bulto y $20.000 por reserva. Un colchón de 2 plazas sale cerca de $65.000 y un escritorio armado cerca de $71.000. Usa el cotizador y confirma por WhatsApp.' },
  { q: '¿Es un flete más barato que Starken, Chilexpress o Blue Express?', a: 'Para muebles y bultos voluminosos, sí: los couriers cobran por peso volumétrico y FletesPro por m³ con retiro, carga, descarga y entrega. El ahorro estimado ronda cerca del 20%. Para paquetes pequeños de pocos kilos, el courier puede salir más económico.' },
  { q: '¿Cómo se calcula el peso volumétrico?', a: 'Largo × ancho × alto en cm ÷ 4.000. El courier cobra el mayor entre ese resultado y el peso real. Un colchón 190×140×25 cm de 25 kg reales se factura como unos 166 kg.' },
  { q: '¿Retiran y entregan en el mismo día?', a: 'Sí. Retiramos por la mañana y entregamos por la tarde del mismo día. Confirmamos la ventana horaria el día anterior por WhatsApp.' },
  { q: '¿Cuándo salen los viajes a Viña del Mar?', a: 'Dos salidas al mes: 2.º y 4.º lunes. Las reservas cierran 48 horas antes; conviene reservar con 5 a 7 días de anticipación.' },
  { q: '¿Quién carga y descarga los muebles?', a: 'Nuestro equipo de ayudantes. Cargamos en el origen y descargamos en el destino, hasta la puerta. Si hay pisos sin ascensor, lo sumamos a la cotización.' },
  { q: '¿Se puede enviar desde Viña del Mar hacia Santiago?', a: 'Sí. Cada salida funciona en ambos sentidos. Al reservar eliges el sentido y la fecha.' },
  { q: '¿A qué comunas y sectores llegan?', a: 'Toda la RM y en la Quinta Región: Viña del Mar (Reñaca, Jardín del Mar, Miraflores, Recreo, Agua Santa, Gómez Carreño, Montemar, Forestal y Santa Inés), Concón, Valparaíso, Quilpué, Villa Alemana, Limache, Olmué, Quillota y La Calera.' },
  { q: '¿Cuántos kilómetros hay de Santiago a Viña del Mar y cuánto demora el flete?', a: 'Cerca de 100 km por la Ruta 68 (1 h 30 a 2 h). En el flete compartido retiramos por la mañana y entregamos por la tarde.' },
  { q: '¿Hacen desarme y armado de camas, escritorios y muebles?', a: 'Sí. Indícalo al reservar para incluirlo en la cotización.' },
  { q: '¿Pueden transportar compras de IKEA, Sodimac, Falabella o Marketplace?', a: 'Sí. Retiramos en la tienda o domicilio del vendedor y entregamos en Santiago, Viña o la Quinta Región.' },
  { q: '¿Los muebles viajan asegurados?', a: 'Sí. Indícanos el valor declarado y te explicamos la cobertura del seguro de carga antes de confirmar.' },
  { q: '¿Emiten boleta o factura?', a: 'Sí, boleta o factura electrónica. Para factura envía RUT, razón social y giro al reservar.' },
  { q: '¿Qué diferencia hay entre flete compartido, flete exclusivo y mudanza?', a: 'Compartido: pagas por bulto con otros clientes. Exclusivo: camión solo para ti. Mudanza completa: todo un hogar u oficina (ver mudanzas Santiago).' },
  { q: '¿Hacen fletes a otras ciudades de Chile?', a: 'Sí, cotizamos a regiones como La Serena, Rancagua, Talca, Concepción, Temuco y Puerto Montt. Estamos abriendo nuevas rutas con fechas fijas.' },
  { q: '¿Cómo reservo mi cupo?', a: 'Elige la fecha en el calendario, completa el formulario y se abre WhatsApp con tu solicitud. Te confirmamos valor final.' }
]

const servicios = [
  { h3: 'Flete compartido (carga compartida)', p: 'Compartes el camión y pagas solo tu parte. Ideal para colchones, camas, escritorios, sofás y electrodomésticos, con salidas el 2.º y el 4.º lunes.' },
  { h3: 'Flete exclusivo en camioneta o camión', p: 'Un camión solo para ti, en la fecha que elijas. Ideal para mini mudanza de departamento, estudio o pieza.' },
  { h3: 'Flete express y mismo día', p: 'Retiro en la mañana y entrega en la tarde del mismo día, sin esperar las 3 a 7 jornadas de un courier.' },
  { h3: 'Flete de retorno Viña → Santiago', p: 'Aprovechamos el viaje de vuelta: Viña, Valparaíso o Quilpué hacia Santiago, con la misma carga y descarga a domicilio.' }
]

const transportamos = ['Colchones y bases', 'Camas y cómodas', 'Escritorios', 'Sofás', 'Comedores y estantes', 'Refrigeradores y lavadoras', 'Electrodomésticos', 'Bicicletas', 'Cajas de mudanza', 'IKEA, Sodimac y Falabella', 'Marketplace y Mercado Libre']

const bloquesPrecio = [
  { h3: 'De qué depende el precio', p: 'Se calcula por m³, con mínimo por bulto y por reserva. El cotizador te da el valor al instante para un colchón, escritorio o sofá.' },
  { h3: 'Cómo calcular el peso volumétrico', p: 'Largo × ancho × alto en cm ÷ 4.000. El courier cobra el mayor entre ese resultado y el peso real.' },
  { h3: 'Más barato que Starken para muebles', p: 'Para bultos voluminosos cobramos por m³, no por kilos facturables. Compara, agenda y reserva tu cupo o un flete exclusivo.' },
  { h3: 'Con carga, descarga y retiro a domicilio', p: 'Incluye ayudantes en origen y destino. Precio confirmado antes del viaje y cotización sin costo por WhatsApp.' }
]

const pasos = [
  { h3: 'Reservas', p: 'Eliges fecha y sentido, y nos cuentas qué envías. Confirmamos valor y ventana horaria.' },
  { h3: 'Retiramos', p: 'Por la mañana pasamos a buscar tus bultos y los cargamos nosotros.' },
  { h3: 'Viajamos', p: 'Transportamos tu carga protegida por la Ruta 68 hacia la Quinta Región.' },
  { h3: 'Entregamos', p: 'Por la tarde descargamos y dejamos todo donde indiques.' }
]

const incluye = ['Retiro a domicilio', 'Carga en origen', 'Descarga en destino', 'Entrega a domicilio', 'Ayudantes', 'Film, mantas y correas', 'Desarme y armado', 'Seguimiento WhatsApp', 'Seguro de carga', 'Boleta o factura', 'Precio confirmado', 'Cotización sin costo']

const cinco = [
  { h3: '¿Qué es?', p: 'Flete compartido entre Santiago y Viña: varios clientes en una salida; pagas tu parte. También hay flete exclusivo.' },
  { h3: '¿Por qué elegirlo?', p: 'Más económico que un camión completo, más seguro para muebles grandes que un courier, y con retiro y entrega el mismo día.' },
  { h3: '¿Cuándo sale?', p: '2.º y 4.º lunes. Reserva hasta 48 horas antes.' },
  { h3: '¿Dónde operamos?', p: 'Toda la RM y Quinta Región: Viña, Reñaca, Concón, Valparaíso, Quilpué, Villa Alemana, Limache y Quillota.' },
  { h3: '¿Quién lo hace?', p: 'FletesPro, con base en Santiago, más de 10 años, +4.000 traslados y equipo propio de carga y descarga.' },
  { h3: '¿Para quiénes es?', p: 'Quienes se mudan con pocos muebles, estudiantes, arrendatarios, Marketplace, pymes y oficinas pequeñas.' }
]

const comunasRm = ['Providencia', 'Las Condes', 'Vitacura', 'Lo Barnechea', 'Ñuñoa', 'La Reina', 'Santiago Centro', 'Estación Central', 'Maipú', 'Quilicura', 'Huechuraba', 'Colina', 'La Florida', 'Peñalolén', 'Puente Alto', 'San Bernardo', 'y toda la RM']
const comunasV = ['Viña del Mar Centro', 'Reñaca', 'Jardín del Mar', 'Miraflores', 'Recreo', 'Concón', 'Valparaíso', 'Quilpué', 'Villa Alemana', 'Limache', 'Olmué', 'Quillota', 'La Calera', 'Casablanca', 'San Antonio']
const otrasCiudades = ['La Serena', 'Rancagua', 'Talca', 'Concepción', 'Temuco', 'Valdivia', 'Puerto Montt', 'Antofagasta', 'Iquique']

const tablaCompare = [
  { bulto: 'Colchón 2 plazas 190×140×25', vol: '0,67 m³', kg: '166 kg', courier: '≈ $81.000', fp: '$65.000', diff: '≈ 20% menos' },
  { bulto: 'Colchón 1,5 plaza 190×105×22', vol: '0,44 m³', kg: '110 kg', courier: '≈ $56.000', fp: '$45.000', diff: '≈ 20% menos' },
  { bulto: 'Escritorio armado 140×70×75', vol: '0,73 m³', kg: '184 kg', courier: '≈ $89.000', fp: '$71.000', diff: '≈ 20% menos' },
  { bulto: 'Escritorio desarmado 140×70×15', vol: '0,15 m³', kg: '37 kg', courier: '≈ $22.000', fp: '$18.000', diff: '≈ 18% menos' },
  { bulto: 'Sofá 3 cuerpos 200×90×85', vol: '1,53 m³', kg: '382 kg', courier: '≈ $180.000', fp: '$144.000', diff: '≈ 20% menos' },
  { bulto: 'Refrigerador 60×65×170', vol: '0,66 m³', kg: '166 kg', courier: '≈ $81.000', fp: '$65.000', diff: '≈ 20% menos' },
  { bulto: 'Lavadora 60×60×90', vol: '0,32 m³', kg: '81 kg', courier: '≈ $42.000', fp: '$34.000', diff: '≈ 19% menos' },
  { bulto: 'Caja de mudanza 50×40×40', vol: '0,08 m³', kg: '20 kg', courier: '≈ $15.000', fp: '$12.000', diff: '≈ 20% menos' }
]

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Flete Santiago – Viña del Mar con retiro y entrega a domicilio',
  serviceType: 'Flete compartido y flete exclusivo Santiago Viña del Mar',
  description: 'Flete compartido entre Santiago y Viña del Mar y la Quinta Región, con retiro a domicilio, carga, descarga y entrega a domicilio el mismo día. Salidas fijas dos veces al mes.',
  url: currentUrl,
  provider: {
    '@type': 'LocalBusiness',
    name: 'FletesPro',
    url: siteUrl,
    telephone: FLETESPRO_CL_PHONE_DISPLAY,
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
    { '@type': 'City', name: 'Concón' },
    { '@type': 'City', name: 'Quilpué' },
    { '@type': 'City', name: 'Villa Alemana' },
    { '@type': 'City', name: 'Limache' },
    { '@type': 'City', name: 'Quillota' },
    { '@type': 'AdministrativeArea', name: 'Región Metropolitana de Santiago' },
    { '@type': 'AdministrativeArea', name: 'Región de Valparaíso' },
    { '@type': 'Country', name: 'Chile' }
  ],
  offers: {
    '@type': 'Offer',
    priceCurrency: 'CLP',
    priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'CLP', minPrice: 20000 },
    availability: 'https://schema.org/InStock',
    url: currentUrl
  }
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'Fletes a regiones', item: `${siteUrl}/fletes-a-regiones` },
    { '@type': 'ListItem', position: 3, name: 'Flete Santiago – Viña del Mar', item: currentUrl }
  ]
}

useHead({
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(serviceSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(faqSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumbSchema) }
  ]
})
</script>
