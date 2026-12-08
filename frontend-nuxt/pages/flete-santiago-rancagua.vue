<template>
  <div>
    <header class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-teal-700 text-white">
      <div class="container mx-auto px-4 max-w-6xl py-12 md:py-16">
        <nav class="text-sm text-teal-100/80 mb-6" aria-label="Migas de pan">
          <NuxtLink to="/" class="hover:text-white">Inicio</NuxtLink>
          <span class="mx-2">/</span>
          <NuxtLink to="/fletes-a-regiones" class="hover:text-white">Fletes a regiones</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-white">Flete Santiago – Rancagua</span>
        </nav>
        <p class="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-teal-200 mb-4">
          Salidas fijas · Carga compartida · Ambos sentidos · Puerta a puerta
        </p>
        <h1 class="text-4xl md:text-5xl font-black tracking-tight max-w-4xl leading-[1.08]">
          Flete Santiago – Rancagua: carga compartida el 2.º y 4.º martes de cada mes
        </h1>
        <p class="mt-4 text-base md:text-lg text-teal-50/95 max-w-3xl leading-relaxed font-medium">
          Llevamos tus muebles, cajas, electrodomésticos y bultos grandes de Santiago a Rancagua, y de Rancagua a Santiago, en camión compartido. Retiramos en tu casa, cargamos, viajamos por la Ruta 5 Sur y entregamos en la puerta del destino. Pagas solo los m³ que ocupas.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#reservar" class="inline-flex items-center rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-widest text-teal-800 hover:bg-teal-50">Reservar mi cupo</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Cotizar por WhatsApp</a>
        </div>
        <ul class="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
          <li v-for="chip in chips" :key="chip" class="rounded-full bg-white/15 px-3 py-1.5">{{ chip }}</li>
        </ul>
        <p class="mt-6 max-w-3xl rounded-xl border-l-4 border-teal-400 bg-white/10 px-4 py-3 text-sm font-semibold text-teal-50">
          Calendario fijo todos los meses, precio por m³ publicado ($75.000) y reserva online en ambos sentidos.
        </p>
      </div>
    </header>

    <div class="border-b border-slate-200 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <ul class="grid grid-cols-2 md:grid-cols-4 gap-4 py-6">
          <li v-for="s in stats" :key="s.k">
            <p class="text-2xl font-black text-teal-700">{{ s.k }}</p>
            <p class="text-sm text-slate-500">{{ s.v }}</p>
          </li>
        </ul>
      </div>
    </div>

    <section id="respuesta-rapida" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Resumen</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Flete Santiago a Rancagua en 30 segundos</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <article v-for="q in qa" :key="q.h3" class="rounded-2xl border border-slate-200 border-l-4 border-l-teal-600 bg-white p-5">
            <h3 class="font-black text-teal-800">{{ q.h3 }}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">{{ q.p }}</p>
          </article>
        </div>
      </div>
    </section>

    <ClientOnly>
      <RancaguaSharedBooking />
      <template #fallback>
        <section class="py-16 bg-white">
          <div class="container mx-auto px-4 max-w-6xl text-center text-slate-500">Cargando fechas y cotizador…</div>
        </section>
      </template>
    </ClientOnly>

    <section id="por-que-compartido" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Carga compartida</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4">Por qué cuesta menos que un camión completo</h2>
        <div class="prose prose-slate max-w-3xl">
          <p>Un camión que viaja a Rancagua con una sola cama y un sofá sale caro: pagas el viaje entero. En el flete compartido juntamos las cargas de varios clientes en el mismo camión y cada uno paga los metros cúbicos que ocupa. Por eso las salidas son en fechas fijas.</p>
          <p>Es la opción para muebles, electrodomésticos, colchones, cajas o bultos grandes, para un mini flete o una mudanza pequeña, sin pagar por espacio que no usas. Distancia de unos 85 km por la Ruta 5 Sur, entre la Región Metropolitana y la Región de O'Higgins.</p>
        </div>
      </div>
    </section>

    <section id="lideres" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Por qué elegirnos</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Tres razones para el flete compartido Santiago – Rancagua</h2>
        <div class="grid md:grid-cols-3 gap-5">
          <article v-for="(c, i) in razones" :key="c.h3" class="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-black text-white">{{ i + 1 }}</span>
            <h3 class="mt-3 text-lg font-black text-slate-900">{{ c.h3 }}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">{{ c.p }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="como-funciona" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Paso a paso</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Cómo funciona en 4 pasos</h2>
        <ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          <li v-for="(paso, i) in pasos" :key="paso.h3" class="rounded-2xl border border-slate-200 bg-white p-5">
            <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-black text-white">{{ i + 1 }}</span>
            <h3 class="mt-3 font-black text-slate-900">{{ paso.h3 }}</h3>
            <p class="mt-1 text-sm text-slate-600">{{ paso.p }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="donde-operamos" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Cobertura</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Retiro en Santiago, entrega en Rancagua y O'Higgins</h2>
        <div class="grid md:grid-cols-2 gap-5">
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Retiro en la Región Metropolitana</h3>
            <p class="text-sm text-slate-600 mb-4">Cubrimos las 52 comunas de la RM. Las más pedidas hacia el sur: San Bernardo, Buin y Paine.</p>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasRm" :key="c" class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{{ c }}</li>
            </ul>
          </div>
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Entrega en la Región de O'Higgins</h3>
            <p class="text-sm text-slate-600 mb-4">Rancagua, Machalí, Graneros y comunas cercanas del valle de Cachapoal. Para otra comuna, consúltanos por WhatsApp.</p>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasOh" :key="c" class="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-900">{{ c }}</li>
            </ul>
          </div>
        </div>
        <div class="mt-5 rounded-2xl border border-slate-200 p-6">
          <h3 class="text-lg font-black text-slate-900 mb-2">Y a todo Chile</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            También tenemos
            <NuxtLink to="/flete-santiago-vina-del-mar" class="font-bold text-teal-700 hover:underline">Flete Santiago – Viña del Mar</NuxtLink>,
            <NuxtLink to="/flete-santiago-curico" class="font-bold text-teal-700 hover:underline">Curicó</NuxtLink> y
            <NuxtLink to="/flete-santiago-talca" class="font-bold text-teal-700 hover:underline">Talca</NuxtLink>.
            Mira todas las rutas en
            <NuxtLink to="/fletes-a-regiones" class="font-bold text-teal-700 hover:underline">Fletes a regiones</NuxtLink>.
          </p>
        </div>
      </div>
    </section>

    <section id="para-quien" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">¿Es para ti?</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6">Para quién es este flete compartido</h2>
        <ul class="space-y-3 max-w-3xl">
          <li v-for="p in paraQuien" :key="p.t" class="flex gap-3 text-slate-700">
            <span class="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700 text-xs font-black">✓</span>
            <span class="text-sm md:text-base leading-relaxed"><strong>{{ p.t }}</strong> {{ p.d }}</span>
          </li>
        </ul>
        <p class="mt-6 text-sm text-slate-600 max-w-3xl">
          <strong>¿No es para ti?</strong> Si necesitas mudanza completa o camión exclusivo en otra fecha, mira
          <NuxtLink to="/fletes-santiago" class="font-bold text-teal-700 hover:underline">Fletes Santiago</NuxtLink>
          o
          <NuxtLink to="/fletes-a-regiones#reservar" class="font-bold text-teal-700 hover:underline">pide un flete exclusivo</NuxtLink>.
        </p>
      </div>
    </section>

    <section id="precio" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Precios</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Cuánto cuesta el flete Santiago – Rancagua</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Pagas por m³ ocupado. Tarifa base <strong>$75.000 por m³</strong>, con factor de manejo por tipo de bulto. Incluye retiro y entrega.</p>
        <div class="overflow-x-auto rounded-2xl border border-slate-200">
          <table class="min-w-full text-sm">
            <thead class="bg-slate-900 text-white">
              <tr>
                <th class="px-4 py-3 text-left font-bold">Qué llevas</th>
                <th class="px-4 py-3 text-left font-bold">Rancagua y comunas cercanas</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-t border-slate-100 bg-teal-50/40">
                <td class="px-4 py-3 font-black text-slate-900">Tarifa base por m³</td>
                <td class="px-4 py-3 font-black text-teal-800">$75.000</td>
              </tr>
              <tr v-for="it in items" :key="it.id" class="border-t border-slate-100">
                <td class="px-4 py-3 text-slate-800">{{ it.name }}</td>
                <td class="px-4 py-3 font-bold text-slate-900">{{ fmtClp(it.price) }}</td>
              </tr>
              <tr class="border-t border-slate-100">
                <td class="px-4 py-3 text-slate-800">Pisos sin ascensor</td>
                <td class="px-4 py-3 font-bold text-slate-900">+$5.000 por piso</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mt-3 text-xs text-slate-500">Valor por bulto = m³ × $75.000 × factor (colchones y refrigeradores ×1,5; lavadoras ×1,6; cajas ×2,3; resto ×1), mínimo $6.000 por bulto y $20.000 por reserva. Valores referenciales sujetos a confirmación. Para cajas y protección, mira <NuxtLink to="/embalajes" class="font-semibold text-teal-700 hover:underline">Embalajes</NuxtLink>.</p>
      </div>
    </section>

    <section id="compartido-o-exclusivo" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Compara</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6">Flete compartido o camión exclusivo</h2>
        <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table class="min-w-full text-sm">
            <thead class="bg-slate-900 text-white">
              <tr>
                <th class="px-4 py-3 text-left" />
                <th class="px-4 py-3 text-left font-bold bg-teal-700">Flete compartido</th>
                <th class="px-4 py-3 text-left font-bold">Camión exclusivo</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in comparativa" :key="row.k" class="border-t border-slate-100">
                <td class="px-4 py-3 font-bold text-slate-800">{{ row.k }}</td>
                <td class="px-4 py-3 text-slate-700 bg-teal-50/30">{{ row.c }}</td>
                <td class="px-4 py-3 text-slate-700">{{ row.e }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="preguntas-frecuentes" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-4xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">FAQ</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6">Preguntas frecuentes</h2>
        <div class="space-y-3">
          <details v-for="faq in faqs" :key="faq.q" class="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-1">
            <summary class="cursor-pointer py-4 font-bold text-slate-900">{{ faq.q }}</summary>
            <p class="pb-4 text-sm text-slate-600 leading-relaxed">{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <RegionesInterlinks current="rancagua" section-id="otras-rutas" />

    <section class="py-16 bg-slate-900 text-center text-white">
      <div class="container mx-auto px-4 max-w-3xl">
        <h2 class="text-3xl font-black mb-3">¿Listo para llevar tu carga a Rancagua?</h2>
        <p class="text-teal-100 mb-6">Reserva tu cupo en la próxima salida o escríbenos al {{ phoneDisplay }}.</p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="#reservar" class="rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-widest text-teal-800 hover:bg-teal-50">Reservar mi cupo</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Hablar por WhatsApp</a>
        </div>
        <p class="mt-6 text-xs text-slate-400">Actualizado: diciembre 2026 · FletesPro · Santiago y todo Chile</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RANCAGUA_ITEMS, RANCAGUA_WA, fmtClp } from '~/utils/rancaguaSharedFare.js'
import { FLETESPRO_CL_PHONE_DISPLAY, FLETESPRO_CL_URL } from '~/config/brandEntity.js'

const siteUrl = FLETESPRO_CL_URL
const currentUrl = `${siteUrl}/flete-santiago-rancagua`
const items = RANCAGUA_ITEMS
const phoneDisplay = FLETESPRO_CL_PHONE_DISPLAY
const waHello = `https://wa.me/${RANCAGUA_WA}?text=${encodeURIComponent('Hola, quiero cotizar un flete compartido Santiago - Rancagua.')}`

const chips = [
  'Retiro a domicilio',
  'Carga y descarga incluidas',
  'Entrega puerta a puerta',
  'Bultos grandes y pesados',
  'Confirmas hasta el día de salida'
]

const stats = [
  { k: '+4.000', v: 'mudanzas y fletes completados' },
  { k: 'Santiago ↔ Rancagua', v: 'ambos sentidos' },
  { k: 'Hasta el último día', v: 'para cargar y confirmar' },
  { k: 'Puerta a puerta', v: 'carga y descarga por nuestro equipo' }
]

const qa = [
  { h3: '¿Qué es?', p: 'Un flete compartido: viajas en el mismo camión con otras cargas y pagas solo los m³ que ocupas, con retiro y entrega a domicilio entre Santiago y Rancagua.' },
  { h3: '¿Cuándo sale?', p: 'El 2.º y el 4.º martes de cada mes, en ambos sentidos. Puedes cargar y confirmar tu reserva hasta el día de la salida.' },
  { h3: '¿Dónde?', p: "Retiro en las 52 comunas de la RM. Entrega en Rancagua, Machalí, Graneros y comunas cercanas de O'Higgins (y el camino inverso)." },
  { h3: '¿Quién lo hace?', p: 'FletesPro, empresa chilena de fletes y mudanzas con +4.000 servicios completados.' },
  { h3: '¿Para quién?', p: 'Personas, familias, estudiantes y emprendedores con cargas pequeñas o medianas que no necesitan un camión completo.' },
  { h3: '¿Cuánto cuesta?', p: '$75.000 por m³ con factor de manejo por tipo de bulto. Usa el formulario para el valor referencial. Para camión solo para ti, está el flete exclusivo.' }
]

const razones = [
  { h3: 'Fecha fija, sin sorpresas', p: 'Salida el 2.º y el 4.º martes de cada mes. Reservas online y confirmas hasta el día de la salida, con seguimiento por WhatsApp.' },
  { h3: 'Pagas solo los m³ que usas', p: 'Tarifa de $75.000 por m³ publicada y calculada en el formulario, con factor de manejo por tipo de bulto.' },
  { h3: 'Puerta a puerta con equipo propio', p: 'Retiramos, cargamos, viajamos por la Ruta 5 Sur, descargamos y entregamos en la dirección que indiques.' }
]

const pasos = [
  { h3: 'Elige tu fecha', p: 'El 2.º o el 4.º martes del mes. Puedes confirmar hasta el día de la salida.' },
  { h3: 'Cuéntanos qué llevas', p: 'Marca tus bultos en el formulario y calculamos el valor referencial.' },
  { h3: 'Retiramos en tu casa', p: 'Pasamos por tu dirección, cargamos y protegemos tu carga.' },
  { h3: 'Entregamos en destino', p: 'Viajamos por la Ruta 5 Sur (~85 km) y descargamos en la puerta.' }
]

const comunasRm = ['Providencia', 'Las Condes', 'Ñuñoa', 'Santiago Centro', 'Maipú', 'La Florida', 'Puente Alto', 'San Bernardo', 'Buin', 'Paine', 'Estación Central', 'y toda la RM']
const comunasOh = ['Rancagua', 'Machalí', 'Graneros', 'Codegua', 'Mostazal', 'Olivar', 'Requínoa', 'Doñihue', 'Coltauco', 'Coínco', 'Rengo', 'Malloa']

const paraQuien = [
  { t: 'Familias y personas', d: 'que compraron un mueble o electrodoméstico en Santiago y lo necesitan en Rancagua o Machalí.' },
  { t: 'Estudiantes y jóvenes', d: 'que se mudan con pocas cosas (Universidad de O\'Higgins, primer arriendo).' },
  { t: 'Trabajadores', d: 'que se trasladan entre Santiago y O\'Higgins, por ejemplo equipos de la zona de Rancagua y Machalí.' },
  { t: 'Emprendedores y pymes', d: 'con mercadería voluminosa que no justifica un camión completo.' },
  { t: 'Adultos mayores y familiares', d: 'que envían o reciben cosas sin cargar nada.' }
]

const comparativa = [
  { k: 'Cuándo', c: '2.º y 4.º martes', e: 'La fecha que elijas' },
  { k: 'Precio', c: 'Por m³', e: 'Por distancia y volumen' },
  { k: 'Ideal para', c: 'Cargas pequeñas o medianas', e: 'Mudanza completa o carga grande' },
  { k: 'Reserva', c: 'Cupo online, confirmas hasta el día', e: 'Cotización por WhatsApp o calculadora' }
]

const faqs = [
  { q: '¿Qué días salen los fletes de Santiago a Rancagua?', a: 'El 2.º y el 4.º martes de cada mes, en ambos sentidos. Si es feriado, la salida pasa al miércoles. Las próximas salidas están en el calendario de esta página.' },
  { q: '¿Cuánto cuesta un flete de Santiago a Rancagua?', a: 'En el flete compartido pagas por metro cúbico: $75.000 por m³, con factor de manejo. Por ejemplo, un colchón de 2 plazas $75.500, un refrigerador $74.500, un escritorio armado $57.000 y una caja de mudanza $22.000. Usa el formulario para tu valor referencial.' },
  { q: '¿Cuántos kilómetros hay de Santiago a Rancagua y cuánto demora?', a: 'Son unos 85 km por la Ruta 5 Sur. Calcula alrededor de 1 h 30 min de ruta, sin contar el retiro y la entrega.' },
  { q: '¿Cómo funciona el flete compartido?', a: 'Juntamos las cargas de varios clientes en un mismo camión que sale en fecha fija. Cada cliente paga solo los m³ que ocupa y recibe retiro y entrega a domicilio.' },
  { q: '¿Hasta cuándo puedo reservar?', a: 'Puedes cargar tus bultos y confirmar tu reserva hasta el día de la salida. Si la carga ya salió, reservas para la siguiente fecha.' },
  { q: '¿Hacen retiro y entrega a domicilio?', a: 'Sí. Retiramos en tu dirección en la RM y entregamos en Rancagua, Machalí, Graneros y comunas cercanas. También en el sentido inverso.' },
  { q: '¿Puedo llevar un refrigerador, una lavadora o un colchón?', a: 'Sí, bultos grandes y pesados incluidos. Márcalos en el formulario para calcular el volumen.' },
  { q: '¿Sirve para una mudanza completa?', a: 'Para cargas pequeñas o medianas, sí. Si es una casa o departamento grande, conviene un camión exclusivo.' },
  { q: '¿Hacen el viaje de Rancagua a Santiago?', a: 'Sí, la ruta es en ambos sentidos en las mismas fechas.' },
  { q: '¿Y si necesito otra fecha?', a: 'Pide un flete exclusivo a regiones y coordinamos el día.' },
  { q: '¿Hacen flete en Rancagua 24 horas o dentro de la ciudad?', a: 'Esta página es la ruta Santiago ↔ Rancagua con salidas fijas. Si necesitas otra fecha o un camión solo para ti, pide un flete exclusivo a regiones.' },
  { q: '¿Quién carga y descarga mis cosas?', a: 'Nuestro equipo en el retiro y en la entrega. Te confirmamos el detalle del ayudante al reservar.' },
  { q: '¿Cómo protegen mi carga?', a: 'Protegemos con film, mantas y correas. Sobre el seguro de carga te explicamos la cobertura al confirmar. Si necesitas cajas, mira Embalajes.' },
  { q: '¿Cuál es la diferencia entre flete y mudanza?', a: 'El flete traslada objetos de un punto a otro; la mudanza suele incluir embalaje, desarme y armado. Esta ruta es un flete compartido con carga y descarga incluidas.' }
]

useSeoMeta({
  title: 'Flete Santiago Rancagua: 2.º y 4.º martes | FletesPro',
  description: 'Flete compartido Santiago–Rancagua: salidas el 2.º y 4.º martes de cada mes. Pagas solo tus m³, con retiro y entrega puerta a puerta. Reserva online.',
  ogTitle: 'Flete Santiago – Rancagua: carga compartida el 2.º y 4.º martes',
  ogDescription: 'Flete compartido a Rancagua con fecha fija, precio por m³ y entrega puerta a puerta. Ambos sentidos.',
  ogUrl: currentUrl,
  ogType: 'website',
  ogLocale: 'es_CL',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large'
})

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${currentUrl}#service`,
  name: 'Flete compartido Santiago – Rancagua',
  alternateName: [
    'Flete Santiago Rancagua',
    'Flete Rancagua Santiago',
    'Flete de Santiago a Rancagua',
    'Mudanza compartida Santiago Rancagua'
  ],
  serviceType: 'Flete compartido interregional con retiro y entrega a domicilio',
  description: 'Flete compartido entre Santiago y Rancagua con salidas fijas el 2.º y el 4.º martes de cada mes, en ambos sentidos. Precio por m³, carga y descarga incluidas, retiro y entrega puerta a puerta por la Ruta 5 Sur.',
  url: currentUrl,
  provider: {
    '@type': 'Organization',
    name: 'FletesPro',
    url: siteUrl,
    telephone: '+56983420052'
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Región Metropolitana de Santiago' },
    { '@type': 'AdministrativeArea', name: "Región del Libertador General Bernardo O'Higgins" },
    { '@type': 'City', name: 'Rancagua' },
    { '@type': 'City', name: 'Machalí' },
    { '@type': 'City', name: 'Graneros' }
  ],
  offers: {
    '@type': 'Offer',
    priceCurrency: 'CLP',
    availability: 'https://schema.org/InStock',
    url: `${currentUrl}#reservar`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      priceCurrency: 'CLP',
      unitText: 'm³',
      price: '75000'
    }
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
    { '@type': 'ListItem', position: 3, name: 'Flete Santiago – Rancagua', item: currentUrl }
  ]
}

useHead({
  link: [{ rel: 'canonical', href: currentUrl }],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(serviceSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(faqSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumbSchema) }
  ]
})
</script>
