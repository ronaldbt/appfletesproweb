<template>
  <div>
    <header class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-teal-700 text-white">
      <div class="container mx-auto px-4 max-w-6xl py-12 md:py-16">
        <nav class="text-sm text-teal-100/80 mb-6" aria-label="Migas de pan">
          <NuxtLink to="/" class="hover:text-white">Inicio</NuxtLink>
          <span class="mx-2">/</span>
          <NuxtLink to="/fletes-a-regiones" class="hover:text-white">Fletes a regiones</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-white">Flete Santiago – Talca</span>
        </nav>
        <p class="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-teal-200 mb-4">
          Salidas fijas · Carga compartida · Ida y retorno · Puerta a puerta
        </p>
        <h1 class="text-4xl md:text-5xl font-black tracking-tight max-w-4xl leading-[1.08]">
          Flete Santiago – Talca: carga compartida el 2.º y 4.º martes de cada mes
        </h1>
        <p class="mt-4 text-base md:text-lg text-teal-50/95 max-w-3xl leading-relaxed font-medium">
          Llevamos tus muebles, cajas, electrodomésticos y bultos grandes de Santiago a Talca, y de Talca a Santiago, en camión compartido por la Ruta 5 Sur. Retiramos en tu casa, cargamos, recorremos los cerca de 255 km hasta la capital de la Región del Maule y entregamos en la puerta. Pagas solo los m³ que ocupas.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#reservar" class="inline-flex items-center rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-widest text-teal-800 hover:bg-teal-50">Reservar mi cupo</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Cotizar por WhatsApp</a>
        </div>
        <ul class="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
          <li v-for="chip in chips" :key="chip" class="rounded-full bg-white/15 px-3 py-1.5">{{ chip }}</li>
        </ul>
        <p class="mt-6 max-w-3xl rounded-xl border-l-4 border-teal-400 bg-white/10 px-4 py-3 text-sm font-semibold text-teal-50">
          Calendario fijo todos los meses, precio por m³ publicado ($75.000), ida y retorno, y reserva online.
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
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Flete Santiago a Talca en 30 segundos</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <article v-for="q in qa" :key="q.h3" class="rounded-2xl border border-slate-200 border-l-4 border-l-teal-600 bg-white p-5">
            <h3 class="font-black text-teal-800">{{ q.h3 }}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">{{ q.p }}</p>
          </article>
        </div>
      </div>
    </section>

    <ClientOnly>
      <TalcaSharedBooking />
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
          <p>Talca está a unos 255 km de Santiago, y un camión exclusivo para llevar una cama y un sofá sale caro: pagas todo el viaje. En el flete compartido juntamos las cargas de varios clientes en el mismo camión y cada uno paga los metros cúbicos que ocupa. Por eso las salidas son en fechas fijas: llenamos el camión y repartimos el costo, con carga de ida y de retorno.</p>
          <p>Es la opción para un mini flete o mudanza pequeña: muebles, electrodomésticos, colchones, cajas y bultos grandes. Ideal para estudiantes de la Universidad de Talca o la Universidad Católica del Maule, familias que se reubican y quienes compran en Santiago y necesitan el mueble en Talca.</p>
        </div>
      </div>
    </section>

    <section id="lideres" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Por qué elegirnos</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Tres razones para el flete compartido Santiago – Talca</h2>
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
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Retiro en Santiago, entrega en Talca y el Maule</h2>
        <div class="grid md:grid-cols-2 gap-5">
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Retiro en la Región Metropolitana</h3>
            <p class="text-sm text-slate-600 mb-4">Cubrimos las 52 comunas de la RM. Las más cómodas hacia el sur: San Bernardo, Buin y Paine.</p>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasRm" :key="c" class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{{ c }}</li>
            </ul>
          </div>
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Entrega en la Región del Maule</h3>
            <p class="text-sm text-slate-600 mb-4">Talca, San Clemente, Maule y comunas cercanas de la Provincia de Talca. Para otra comuna, consúltanos por WhatsApp.</p>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasMaule" :key="c" class="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-900">{{ c }}</li>
            </ul>
          </div>
        </div>
        <div class="mt-5 rounded-2xl border border-slate-200 p-6">
          <h3 class="text-lg font-black text-slate-900 mb-2">Y a todo Chile</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            Esta ruta es el final de nuestras salidas fijas por la Ruta 5 Sur. También tenemos
            <NuxtLink to="/flete-santiago-rancagua" class="font-bold text-teal-700 hover:underline">Rancagua</NuxtLink>,
            <NuxtLink to="/flete-santiago-curico" class="font-bold text-teal-700 hover:underline">Curicó</NuxtLink> y
            <NuxtLink to="/flete-santiago-vina-del-mar" class="font-bold text-teal-700 hover:underline">Viña del Mar</NuxtLink>.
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
          <strong>¿No es para ti?</strong> Si necesitas mudanza completa o camión exclusivo, mira
          <NuxtLink to="/fletes-santiago" class="font-bold text-teal-700 hover:underline">Fletes Santiago</NuxtLink>
          o
          <NuxtLink to="/fletes-a-regiones#reservar" class="font-bold text-teal-700 hover:underline">pide un flete exclusivo</NuxtLink>.
          Para fletes dentro de Talca:
          <NuxtLink to="/fletes-talca" class="font-bold text-teal-700 hover:underline">Fletes en Talca</NuxtLink>.
        </p>
      </div>
    </section>

    <section id="precio" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Precios</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Cuánto cuesta el flete Santiago – Talca</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Pagas por m³ ocupado. Tarifa base <strong>$75.000 por m³</strong>, con factor de manejo por tipo de bulto. Incluye retiro y entrega.</p>
        <div class="overflow-x-auto rounded-2xl border border-slate-200">
          <table class="min-w-full text-sm">
            <thead class="bg-slate-900 text-white">
              <tr>
                <th class="px-4 py-3 text-left font-bold">Qué llevas</th>
                <th class="px-4 py-3 text-left font-bold">Talca y comunas cercanas</th>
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

    <RegionesInterlinks current="talca" section-id="otras-rutas" />

    <section class="py-16 bg-slate-900 text-center text-white">
      <div class="container mx-auto px-4 max-w-3xl">
        <h2 class="text-3xl font-black mb-3">¿Listo para llevar tu carga a Talca?</h2>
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
import { TALCA_ITEMS, TALCA_WA, fmtClp } from '~/utils/talcaSharedFare.js'
import { FLETESPRO_CL_PHONE_DISPLAY, FLETESPRO_CL_URL } from '~/config/brandEntity.js'

const siteUrl = FLETESPRO_CL_URL
const currentUrl = `${siteUrl}/flete-santiago-talca`
const items = TALCA_ITEMS
const phoneDisplay = FLETESPRO_CL_PHONE_DISPLAY
const waHello = `https://wa.me/${TALCA_WA}?text=${encodeURIComponent('Hola, quiero cotizar un flete compartido Santiago - Talca.')}`

const chips = [
  'Retiro a domicilio',
  'Carga y descarga incluidas',
  'Entrega puerta a puerta',
  'Bultos grandes y pesados',
  'Ida y retorno a Santiago',
  'Confirmas hasta el día de salida'
]

const stats = [
  { k: '+4.000', v: 'mudanzas y fletes completados' },
  { k: 'Santiago ↔ Talca', v: 'ida y retorno' },
  { k: 'Hasta el último día', v: 'para cargar y confirmar' },
  { k: '≈ 255 km', v: 'Ruta 5 Sur de punta a punta' }
]

const qa = [
  { h3: '¿Qué es?', p: 'Un flete compartido: viajas en el mismo camión con otras cargas y pagas solo los m³ que ocupas, con retiro y entrega a domicilio entre Santiago y Talca.' },
  { h3: '¿Cuándo sale?', p: 'El 2.º y el 4.º martes de cada mes, con carga de ida y de retorno. Puedes confirmar hasta el día de la salida.' },
  { h3: '¿Dónde?', p: 'Retiro en las 52 comunas de la RM. Entrega en Talca, San Clemente, Maule y comunas cercanas del Maule (y el camino inverso).' },
  { h3: '¿Quién lo hace?', p: 'FletesPro, empresa chilena de fletes y mudanzas con +4.000 servicios completados.' },
  { h3: '¿Para quién?', p: 'Personas, familias, estudiantes y emprendedores con cargas pequeñas o medianas que no necesitan un camión completo.' },
  { h3: '¿Cuánto cuesta?', p: '$75.000 por m³ con factor de manejo por tipo de bulto. Usa el formulario para el valor referencial. Para camión solo para ti, está el flete exclusivo.' }
]

const razones = [
  { h3: 'Fecha fija, sin sorpresas', p: 'Salida el 2.º y el 4.º martes de cada mes. Reservas online y confirmas hasta el día de la salida, con seguimiento por WhatsApp.' },
  { h3: 'Pagas solo los m³ que usas', p: 'Tarifa de $75.000 por m³ publicada y calculada en el formulario, con factor de manejo por tipo de bulto.' },
  { h3: 'Ruta 5 Sur de punta a punta', p: 'Retiramos, cargamos, recorremos los 255 km, descargamos y entregamos en la dirección que indiques. Ida y retorno.' }
]

const pasos = [
  { h3: 'Elige tu fecha', p: 'El 2.º o el 4.º martes del mes. Puedes confirmar hasta el día de la salida.' },
  { h3: 'Cuéntanos qué llevas', p: 'Marca tus bultos en el formulario y calculamos el valor referencial.' },
  { h3: 'Retiramos en tu casa', p: 'Pasamos por tu dirección, cargamos y protegemos tu carga.' },
  { h3: 'Entregamos en Talca', p: 'Viajamos por la Ruta 5 Sur y descargamos en la puerta. También de Talca a Santiago.' }
]

const comunasRm = ['Providencia', 'Las Condes', 'Ñuñoa', 'Santiago Centro', 'Maipú', 'La Florida', 'Puente Alto', 'San Bernardo', 'Buin', 'Paine', 'Estación Central', 'y toda la RM']
const comunasMaule = ['Talca', 'San Clemente', 'Maule', 'Pelarco', 'Pencahue', 'San Rafael']

const paraQuien = [
  { t: 'Estudiantes y jóvenes', d: 'que se mudan a Talca con pocas cosas (Universidad de Talca, Universidad Católica del Maule, primer arriendo).' },
  { t: 'Familias y personas', d: 'que compraron un mueble o electrodoméstico en Santiago y lo necesitan en Talca o San Clemente.' },
  { t: 'Trabajadores y profesionales', d: 'que se trasladan entre Santiago y el Maule sin contratar un camión completo.' },
  { t: 'Emprendedores y pymes', d: 'del Maule con mercadería voluminosa o bultos grandes.' },
  { t: 'Adultos mayores y familiares', d: 'que envían o reciben cosas sin cargar nada.' }
]

const comparativa = [
  { k: 'Cuándo', c: '2.º y 4.º martes', e: 'La fecha que elijas' },
  { k: 'Precio', c: 'Por m³', e: 'Por distancia y volumen' },
  { k: 'Ideal para', c: 'Cargas pequeñas o medianas', e: 'Mudanza completa o carga grande' },
  { k: 'Reserva', c: 'Cupo online, confirmas hasta el día', e: 'Cotización por WhatsApp o calculadora' }
]

const faqs = [
  { q: '¿Qué días salen los fletes de Santiago a Talca?', a: 'El 2.º y el 4.º martes de cada mes, con carga de ida y de retorno. Las próximas salidas están en el calendario de esta página.' },
  { q: '¿Cuánto sale de Santiago a Talca?', a: 'En el flete compartido pagas por metro cúbico: $75.000 por m³, con factor de manejo. Por ejemplo, un colchón de 2 plazas $75.500, un refrigerador $74.500, un escritorio armado $57.000 y una caja de mudanza $22.000. Usa el formulario para tu valor referencial.' },
  { q: '¿Cuántos kilómetros hay de Santiago a Talca y cuánto demora?', a: 'Son unos 255 km por la Ruta 5 Sur. Calcula unas 3 a 4 horas de ruta, sin contar el retiro y la entrega.' },
  { q: '¿Cómo funciona el flete compartido?', a: 'Juntamos las cargas de varios clientes en un mismo camión que sale en fecha fija. Cada cliente paga solo los m³ que ocupa y recibe retiro y entrega a domicilio.' },
  { q: '¿Hasta cuándo puedo reservar?', a: 'Puedes cargar tus bultos y confirmar tu reserva hasta el día de la salida. Si la carga ya salió, reservas para la siguiente fecha.' },
  { q: '¿Hacen el viaje de Talca a Santiago?', a: 'Sí. Es una ruta de ida y retorno en las mismas fechas, y el precio por m³ es el mismo en los dos sentidos.' },
  { q: '¿Entregan en San Clemente, Maule u otras comunas cercanas?', a: 'Sí, en San Clemente y Maule, y en comunas cercanas de la Provincia de Talca. Si tu comuna no figura, consúltanos por WhatsApp.' },
  { q: '¿Puedo llevar un refrigerador, una lavadora o un colchón?', a: 'Sí, bultos grandes y pesados incluidos. Márcalos en el formulario para calcular el volumen.' },
  { q: '¿Sirve para una mudanza completa?', a: 'Para cargas pequeñas o medianas, sí. Si es una casa o departamento grande, conviene un camión exclusivo.' },
  { q: '¿Y si necesito otra fecha?', a: 'Pide un flete exclusivo a regiones y coordinamos el día.' },
  { q: '¿Hacen flete Talca dentro de la ciudad o un flete urgente?', a: 'Esta página es la ruta Santiago ↔ Talca con salidas fijas. Para servicios locales mira Fletes en Talca.' },
  { q: '¿Quién carga y descarga mis cosas?', a: 'Nuestro equipo en el retiro y en la entrega. Te confirmamos el detalle del ayudante al reservar.' },
  { q: '¿Cómo protegen mi carga?', a: 'Protegemos con film, mantas y correas. Sobre el seguro de carga te explicamos la cobertura al confirmar. Si necesitas cajas, mira Embalajes.' },
  { q: '¿Cuál es la diferencia entre flete y mudanza?', a: 'El flete traslada objetos de un punto a otro; la mudanza suele incluir embalaje, desarme y armado. Esta ruta es un flete compartido con carga y descarga incluidas.' }
]

useSeoMeta({
  title: 'Flete Santiago Talca: salidas 2.º y 4.º martes | FletesPro',
  description: 'Flete compartido Santiago–Talca por la Ruta 5 Sur: salidas el 2.º y 4.º martes, pagas por m³, con retiro y entrega a domicilio. Reserva online.',
  ogTitle: 'Flete Santiago – Talca: carga compartida el 2.º y 4.º martes',
  ogDescription: 'Flete compartido a Talca con fecha fija, precio por m³, ida y retorno, y entrega puerta a puerta.',
  ogUrl: currentUrl,
  ogType: 'website',
  ogLocale: 'es_CL',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large'
})

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${currentUrl}#service`,
  name: 'Flete compartido Santiago – Talca',
  alternateName: [
    'Flete Santiago Talca',
    'Flete Talca Santiago',
    'Flete de Santiago a Talca',
    'Mudanza compartida Santiago Talca'
  ],
  serviceType: 'Flete compartido interregional con retiro y entrega a domicilio',
  description: 'Flete compartido entre Santiago y Talca con salidas fijas el 2.º y el 4.º martes de cada mes, ida y retorno. Precio por m³, carga y descarga incluidas, retiro y entrega puerta a puerta por la Ruta 5 Sur.',
  url: currentUrl,
  provider: {
    '@type': 'Organization',
    name: 'FletesPro',
    url: siteUrl,
    telephone: '+56983420052'
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Región Metropolitana de Santiago' },
    { '@type': 'AdministrativeArea', name: 'Región del Maule' },
    { '@type': 'City', name: 'Talca' },
    { '@type': 'City', name: 'San Clemente' },
    { '@type': 'City', name: 'Maule' }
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
    { '@type': 'ListItem', position: 3, name: 'Flete Santiago – Talca', item: currentUrl }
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
