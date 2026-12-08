<template>
  <div>
    <header class="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-teal-700 text-white">
      <div class="container mx-auto px-4 max-w-6xl py-12 md:py-16">
        <nav class="text-sm text-teal-100/80 mb-6" aria-label="Migas de pan">
          <NuxtLink to="/" class="hover:text-white">Inicio</NuxtLink>
          <span class="mx-2">/</span>
          <NuxtLink to="/fletes-a-regiones" class="hover:text-white">Fletes a regiones</NuxtLink>
          <span class="mx-2">/</span>
          <span class="text-white">Flete Santiago – Curicó</span>
        </nav>
        <p class="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-teal-200 mb-4">
          Salidas fijas · Carga compartida · Ida y retorno · Puerta a puerta
        </p>
        <h1 class="text-4xl md:text-5xl font-black tracking-tight max-w-4xl leading-[1.08]">
          Flete Santiago – Curicó: carga compartida el 2.º y 4.º martes de cada mes
        </h1>
        <p class="mt-4 text-base md:text-lg text-teal-50/95 max-w-3xl leading-relaxed font-medium">
          Llevamos tus muebles, cajas, electrodomésticos y bultos grandes de Santiago a Curicó, y de Curicó a Santiago, en un camión compartido por la Ruta 5 Sur. Retiramos en tu casa, cargamos, viajamos hasta la Provincia de Curicó y entregamos en la puerta. Pagas solo los m³ que ocupas.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#reservar" class="inline-flex items-center rounded-xl bg-white px-6 py-3.5 text-sm font-black uppercase tracking-widest text-teal-800 hover:bg-teal-50">Reservar mi cupo</a>
          <a :href="waHello" target="_blank" rel="noopener noreferrer" class="inline-flex items-center rounded-xl bg-teal-500 px-6 py-3.5 text-sm font-black uppercase tracking-widest text-white hover:bg-teal-400">Cotizar por WhatsApp</a>
        </div>
        <ul class="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
          <li v-for="chip in chips" :key="chip" class="rounded-full bg-white/15 px-3 py-1.5">{{ chip }}</li>
        </ul>
        <p class="mt-6 max-w-3xl rounded-xl border-l-4 border-teal-400 bg-white/10 px-4 py-3 text-sm font-semibold text-teal-50">
          Mismas fechas que Rancagua y Talca: 2.º y 4.º martes. Precio por m³ publicado ($75.000), ida y retorno, y reserva online.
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
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Flete Santiago a Curicó en 30 segundos</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <article v-for="q in qa" :key="q.h3" class="rounded-2xl border border-slate-200 border-l-4 border-l-teal-600 bg-white p-5">
            <h3 class="font-black text-teal-800">{{ q.h3 }}</h3>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">{{ q.p }}</p>
          </article>
        </div>
      </div>
    </section>

    <ClientOnly>
      <CuricoSharedBooking />
      <template #fallback>
        <section class="py-16 bg-white">
          <div class="container mx-auto px-4 max-w-6xl text-center text-slate-500">Cargando fechas y cotizador…</div>
        </section>
      </template>
    </ClientOnly>

    <section id="por-que-compartido" class="py-16 md:py-20 bg-slate-50">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Carga compartida</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4">Por qué sale más barato que un camión solo para ti</h2>
        <div class="prose prose-slate max-w-3xl">
          <p>Contratar un camión completo para llevar una cama, un sofá y unas cajas a Curicó es pagar un viaje de casi 190 km por espacio que no usas. En el flete compartido el camión reúne las cargas de varios clientes y cada uno paga los metros cúbicos que ocupa. Por eso hay salidas en fechas fijas, las mismas que Rancagua y Talca.</p>
          <p>Está pensado para una mudanza pequeña o un mini flete: muebles, electrodomésticos, colchones, cajas y bultos grandes. La ruta sigue la Ruta 5 Sur y entra al Maule por la Provincia de Curicó.</p>
        </div>
      </div>
    </section>

    <section id="lideres" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Por qué elegirnos</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Tres razones para el flete compartido Santiago – Curicó</h2>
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
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-8">Retiro en Santiago, entrega en Curicó y su provincia</h2>
        <div class="grid md:grid-cols-2 gap-5">
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Retiro en la Región Metropolitana</h3>
            <p class="text-sm text-slate-600 mb-4">Cubrimos las 52 comunas de la RM. Las más pedidas hacia el sur: San Bernardo, Buin y Paine.</p>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasRm" :key="c" class="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">{{ c }}</li>
            </ul>
          </div>
          <div class="rounded-2xl border border-slate-200 p-6">
            <h3 class="text-lg font-black text-slate-900 mb-2">Entrega en la Provincia de Curicó</h3>
            <p class="text-sm text-slate-600 mb-4">Curicó, Teno, Romeral, Molina y comunas cercanas. Para otra comuna, consúltanos por WhatsApp.</p>
            <ul class="flex flex-wrap gap-2">
              <li v-for="c in comunasCurico" :key="c" class="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-900">{{ c }}</li>
            </ul>
          </div>
        </div>
        <div class="mt-5 rounded-2xl border border-slate-200 p-6">
          <h3 class="text-lg font-black text-slate-900 mb-2">Y a todo Chile</h3>
          <p class="text-sm text-slate-600 leading-relaxed">
            Si tu destino queda antes o después en la Ruta 5 Sur, mira
            <NuxtLink to="/flete-santiago-rancagua" class="font-bold text-teal-700 hover:underline">Rancagua</NuxtLink>
            o
            <NuxtLink to="/flete-santiago-talca" class="font-bold text-teal-700 hover:underline">Talca</NuxtLink>,
            y para la costa
            <NuxtLink to="/flete-santiago-vina-del-mar" class="font-bold text-teal-700 hover:underline">Viña del Mar</NuxtLink>.
            Todas las rutas en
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
        </p>
      </div>
    </section>

    <section id="precio" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-6xl">
        <p class="text-xs font-black uppercase tracking-widest text-teal-700 mb-2">Precios</p>
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3">Cuánto cuesta el flete Santiago – Curicó</h2>
        <p class="text-slate-600 max-w-3xl mb-8">Pagas por m³ ocupado. Tarifa base <strong>$75.000 por m³</strong>, con factor de manejo por tipo de bulto. Incluye retiro y entrega.</p>
        <div class="overflow-x-auto rounded-2xl border border-slate-200">
          <table class="min-w-full text-sm">
            <thead class="bg-slate-900 text-white">
              <tr>
                <th class="px-4 py-3 text-left font-bold">Qué llevas</th>
                <th class="px-4 py-3 text-left font-bold">Curicó y comunas cercanas</th>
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

    <RegionesInterlinks current="curico" section-id="otras-rutas" />

    <section class="py-16 bg-slate-900 text-center text-white">
      <div class="container mx-auto px-4 max-w-3xl">
        <h2 class="text-3xl font-black mb-3">¿Listo para llevar tu carga a Curicó?</h2>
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
import { CURICO_ITEMS, CURICO_WA, fmtClp } from '~/utils/curicoSharedFare.js'
import { FLETESPRO_CL_PHONE_DISPLAY, FLETESPRO_CL_URL } from '~/config/brandEntity.js'

const siteUrl = FLETESPRO_CL_URL
const currentUrl = `${siteUrl}/flete-santiago-curico`
const items = CURICO_ITEMS
const phoneDisplay = FLETESPRO_CL_PHONE_DISPLAY
const waHello = `https://wa.me/${CURICO_WA}?text=${encodeURIComponent('Hola, quiero cotizar un flete compartido Santiago - Curicó.')}`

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
  { k: 'Santiago ↔ Curicó', v: 'ida y retorno' },
  { k: 'Hasta el último día', v: 'para cargar y confirmar' },
  { k: '≈ 190 km', v: 'por la Ruta 5 Sur' }
]

const qa = [
  { h3: '¿Qué es?', p: 'Un flete compartido: tu carga viaja en el mismo camión que la de otros clientes y pagas solo los m³ que ocupas, con retiro y entrega a domicilio entre Santiago y Curicó.' },
  { h3: '¿Cuándo sale?', p: 'El 2.º y el 4.º martes de cada mes (mismas fechas que Rancagua y Talca), con carga de ida y de retorno. Puedes confirmar hasta el día de la salida.' },
  { h3: '¿Dónde?', p: 'Retiro en las 52 comunas de la RM. Entrega en Curicó, Teno, Romeral, Molina y comunas de la Provincia de Curicó (y el camino inverso).' },
  { h3: '¿Quién lo hace?', p: 'FletesPro, empresa chilena de fletes y mudanzas con +4.000 servicios completados.' },
  { h3: '¿Para quién?', p: 'Familias, estudiantes, emprendedores y pymes con carga pequeña o mediana que no justifica un camión entero.' },
  { h3: '¿Cuánto cuesta?', p: '$75.000 por m³ con factor de manejo por tipo de bulto. Usa el formulario para el valor referencial. Para camión solo para ti, está el flete exclusivo.' }
]

const razones = [
  { h3: 'Fecha fija, sin sorpresas', p: 'Salida el 2.º y el 4.º martes de cada mes, igual que Rancagua y Talca. Reservas online y confirmas hasta el día de la salida.' },
  { h3: 'Pagas solo los m³ que usas', p: 'Tarifa de $75.000 por m³ publicada y calculada en el formulario, con factor de manejo por tipo de bulto.' },
  { h3: 'Ida y retorno, puerta a puerta', p: 'Retiramos, cargamos, viajamos por la Ruta 5 Sur y entregamos en la dirección que indiques. También de Curicó a Santiago.' }
]

const pasos = [
  { h3: 'Elige tu fecha', p: 'El 2.º o el 4.º martes del mes. Puedes confirmar hasta el día de la salida.' },
  { h3: 'Cuéntanos qué llevas', p: 'Marca tus bultos en el formulario y calculamos el valor referencial.' },
  { h3: 'Retiramos en tu casa', p: 'Pasamos por tu dirección, cargamos y protegemos tu carga.' },
  { h3: 'Entregamos en Curicó', p: 'Viajamos por la Ruta 5 Sur (~190 km) y descargamos en la puerta. También de Curicó a Santiago.' }
]

const comunasRm = ['Providencia', 'Las Condes', 'Ñuñoa', 'Santiago Centro', 'Maipú', 'La Florida', 'Puente Alto', 'San Bernardo', 'Buin', 'Paine', 'Estación Central', 'y toda la RM']
const comunasCurico = ['Curicó', 'Teno', 'Romeral', 'Molina', 'Sagrada Familia', 'Rauco', 'Hualañé', 'Licantén', 'Vichuquén']

const paraQuien = [
  { t: 'Familias y personas', d: 'que compraron un mueble o electrodoméstico en Santiago y lo necesitan en Curicó, Teno o Molina.' },
  { t: 'Estudiantes y jóvenes', d: 'que se mudan a Curicó con pocas cosas, por la universidad o el primer arriendo.' },
  { t: 'Trabajadores y profesionales', d: 'que se trasladan entre Santiago y el valle de Curicó sin un camión completo.' },
  { t: 'Emprendedores y pymes', d: 'de la zona, con mercadería voluminosa que no llena un camión propio.' },
  { t: 'Adultos mayores y familias', d: 'que envían o reciben cosas sin cargar nada.' }
]

const comparativa = [
  { k: 'Cuándo', c: '2.º y 4.º martes', e: 'La fecha que elijas' },
  { k: 'Precio', c: 'Por m³', e: 'Por distancia y volumen' },
  { k: 'Ideal para', c: 'Cargas pequeñas o medianas', e: 'Mudanza completa o carga grande' },
  { k: 'Reserva', c: 'Cupo online, confirmas hasta el día', e: 'Cotización por WhatsApp o calculadora' }
]

const faqs = [
  { q: '¿Qué días salen los fletes de Santiago a Curicó?', a: 'El 2.º y el 4.º martes de cada mes, mismas fechas que Rancagua y Talca, con carga de ida y de retorno. Si es feriado, la salida pasa al miércoles.' },
  { q: '¿Cuánto cuesta un flete de Santiago a Curicó?', a: 'En el flete compartido pagas por metro cúbico: $75.000 por m³, con factor de manejo. Por ejemplo, un colchón de 2 plazas $75.500, un refrigerador $74.500, un escritorio armado $57.000 y una caja de mudanza $22.000. Usa el formulario para tu valor referencial.' },
  { q: '¿Cuántos kilómetros hay de Santiago a Curicó y cuánto demora?', a: 'Son cerca de 190 km por la Ruta 5 Sur. Calcula unas 2 h 30 min a 3 h de ruta, sin contar el retiro y la entrega.' },
  { q: '¿Cómo funciona el flete compartido?', a: 'Un mismo camión, una fecha fija y varios clientes: cada uno paga únicamente el espacio que ocupa, con retiro y entrega en su puerta.' },
  { q: '¿Hasta cuándo puedo reservar?', a: 'Puedes cargar tus bultos y confirmar hasta el día de la salida. Si el camión ya partió, tu cupo pasa a la fecha siguiente.' },
  { q: '¿Hacen el viaje de Curicó a Santiago?', a: 'Sí, el camión vuelve con carga en las mismas fechas, y el m³ cuesta lo mismo de ida que de vuelta.' },
  { q: '¿Entregan en Teno, Romeral, Molina u otras comunas cercanas?', a: 'Sí, en Teno, Romeral y Molina, y en comunas cercanas de la Provincia de Curicó. Si no ves tu comuna, escríbenos por WhatsApp.' },
  { q: '¿Puedo llevar un refrigerador, una lavadora o un colchón?', a: 'Sí, bultos grandes y pesados incluidos. Márcalos en el formulario para calcular el volumen.' },
  { q: '¿Sirve para una mudanza completa?', a: 'Para carga pequeña o mediana, sí. Una casa o departamento grande se mueve mejor en camión exclusivo.' },
  { q: '¿Y si necesito otra fecha?', a: 'Cotiza un flete exclusivo a regiones y acordamos el día contigo.' },
  { q: '¿Hacen flete Curicó dentro de la ciudad o un flete urgente?', a: 'Esta página es la ruta Santiago ↔ Curicó con salidas fijas. Si necesitas otra fecha o un camión solo para ti, pide un flete exclusivo a regiones.' },
  { q: '¿Quién carga y descarga mis cosas?', a: 'Nuestro equipo en el retiro y en la entrega. Te confirmamos el detalle del ayudante al reservar.' },
  { q: '¿Cómo protegen mi carga?', a: 'Protegemos con film, mantas y correas. Sobre el seguro de carga te explicamos la cobertura al confirmar. Si necesitas cajas, mira Embalajes.' },
  { q: '¿Cuál es la diferencia entre flete y mudanza?', a: 'El flete traslada objetos de un punto a otro; la mudanza suele incluir embalaje, desarme y armado. Esta ruta es un flete compartido con carga y descarga incluidas.' }
]

useSeoMeta({
  title: 'Flete Santiago Curicó: salidas 2.º y 4.º martes | FletesPro',
  description: 'Flete compartido Santiago–Curicó por la Ruta 5 Sur: salidas el 2.º y 4.º martes (igual que Rancagua y Talca), pagas por m³, retiro y entrega a domicilio. Reserva online.',
  ogTitle: 'Flete Santiago – Curicó: carga compartida el 2.º y 4.º martes',
  ogDescription: 'Flete compartido a Curicó con fecha fija, precio por m³, ida y retorno, y entrega puerta a puerta.',
  ogUrl: currentUrl,
  ogType: 'website',
  ogLocale: 'es_CL',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large'
})

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${currentUrl}#service`,
  name: 'Flete compartido Santiago – Curicó',
  alternateName: [
    'Flete Santiago Curicó',
    'Flete Curicó Santiago',
    'Flete de Santiago a Curicó',
    'Mudanza compartida Santiago Curicó'
  ],
  serviceType: 'Flete compartido interregional con retiro y entrega a domicilio',
  description: 'Flete compartido entre Santiago y Curicó con salidas fijas el 2.º y el 4.º martes de cada mes, ida y retorno. Precio por m³, carga y descarga incluidas, retiro y entrega puerta a puerta por la Ruta 5 Sur.',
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
    { '@type': 'City', name: 'Curicó' },
    { '@type': 'City', name: 'Teno' },
    { '@type': 'City', name: 'Molina' }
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
    { '@type': 'ListItem', position: 3, name: 'Flete Santiago – Curicó', item: currentUrl }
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
