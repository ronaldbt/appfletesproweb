<template>
  <FletesComunaLayout :hero="content.hero" hero-layout="vitacura">
    <!-- Precios -->
    <section id="precio" class="py-16 md:py-20 bg-white border-t border-slate-100">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.precios.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-4">{{ content.precios.intro }}</p>
        <p class="text-slate-600 leading-relaxed mb-6">{{ content.precios.p1 }}</p>

        <div class="mb-6 rounded-2xl border-2 border-slate-900 bg-slate-50 px-5 py-4 font-bold text-slate-900 text-sm md:text-base">
          {{ content.precios.formula }}
        </div>
        <p class="text-slate-600 leading-relaxed mb-8">{{ content.precios.formulaNote }}</p>

        <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm mb-8">
          <table class="w-full text-sm md:text-base min-w-[480px]">
            <caption class="sr-only">Qué mueve el precio de tu flete</caption>
            <thead>
              <tr class="bg-teal-600 text-white text-left">
                <th class="px-4 py-3.5 font-bold">Dato</th>
                <th class="px-4 py-3.5 font-bold">Cómo influye</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(row, i) in content.precios.factores"
                :key="i"
                class="border-t border-slate-100"
                :class="i % 2 === 1 ? 'bg-slate-50/80' : 'bg-white'"
              >
                <th scope="row" class="px-4 py-3.5 text-slate-800 font-bold text-left align-top">{{ row.dato }}</th>
                <td class="px-4 py-3.5 text-slate-600">{{ row.como }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="text-xl font-bold text-slate-800 mt-2 mb-2">{{ content.precios.h3Baratos }}</h3>
        <p class="text-slate-600 leading-relaxed mb-6">{{ content.precios.pBaratos }}</p>
        <h3 class="text-xl font-bold text-slate-800 mt-8 mb-2">{{ content.precios.h3Valores }}</h3>
        <p class="text-slate-600 leading-relaxed">{{ content.precios.p2 }}</p>
        <p class="mt-6 text-slate-600 text-sm">
          ¿Quieres el valor exacto? Usa la
          <button type="button" class="text-teal-700 font-bold underline underline-offset-2" @click="scrollToCalc">calculadora</button>
          o pide un presupuesto gratis por
          <a href="https://wa.me/56983420052?text=Hola%2C%20quiero%20cotizar%20un%20flete%20en%20Vitacura." target="_blank" rel="noopener noreferrer" class="text-teal-700 font-bold underline underline-offset-2">WhatsApp</a>.
        </p>
      </div>
    </section>

    <!-- 3 pasos -->
    <section id="como" class="py-16 md:py-20 bg-teal-50/30">
      <div class="container mx-auto px-4 max-w-5xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.pasos.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-10 max-w-2xl">{{ content.pasos.lead }}</p>
        <ol class="grid md:grid-cols-3 gap-8 list-none pl-0 m-0">
          <li
            v-for="(paso, i) in content.pasos.items"
            :key="i"
            class="border-t-4 border-slate-900 pt-5"
          >
            <span class="inline-flex w-10 h-10 items-center justify-center rounded-full bg-teal-500 text-white font-black mb-3">{{ i + 1 }}</span>
            <h3 class="text-xl font-black text-slate-900 mb-2">{{ paso.h3 }}</h3>
            <p class="text-slate-600 leading-relaxed m-0">{{ paso.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Qué movemos -->
    <section id="que-movemos" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.queMovemos.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-4">{{ content.queMovemos.intro }}</p>
        <p class="text-slate-600 leading-relaxed mb-4">{{ content.queMovemos.p2 }}</p>
        <p class="text-slate-600 leading-relaxed mb-8">
          ¿Tienes obra? Consulta por el retiro de escombros y materiales en
          <NuxtLink to="/fletes-construccion" class="text-teal-700 font-bold underline underline-offset-2">fletes de construcción</NuxtLink>.
        </p>
        <h3 class="text-xl font-bold text-slate-800 mb-4">Lo que más nos piden mover</h3>
        <ul class="flex flex-wrap gap-2 list-none pl-0 m-0 mb-6">
          <li
            v-for="(tag, i) in content.queMovemos.tags"
            :key="i"
            class="border border-slate-800 border-l-4 border-l-amber-700/70 rounded px-3 py-1.5 text-sm font-semibold bg-white text-slate-800"
          >
            {{ tag }}
          </li>
        </ul>
        <p class="text-sm text-slate-500">{{ content.queMovemos.nota }}</p>
      </div>
    </section>

    <!-- Vehículos -->
    <section id="vehiculos" class="py-16 md:py-20 bg-teal-50/30">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.vehiculos.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-8 max-w-3xl">{{ content.vehiculos.lead }}</p>
        <div class="grid md:grid-cols-2 gap-0 rounded-2xl border-2 border-slate-900 overflow-hidden">
          <div class="p-6 md:p-8 bg-white">
            <h3 class="text-xl font-black text-slate-900 mb-2">{{ content.vehiculos.camioneta.h3 }}</h3>
            <p class="text-slate-600 leading-relaxed mb-4">{{ content.vehiculos.camioneta.p }}</p>
            <ul class="space-y-2 text-slate-700 list-disc pl-5">
              <li v-for="(b, i) in content.vehiculos.camioneta.bullets" :key="i">{{ b }}</li>
            </ul>
          </div>
          <div class="p-6 md:p-8 bg-slate-50 border-t-2 md:border-t-0 md:border-l-2 border-slate-900">
            <h3 class="text-xl font-black text-slate-900 mb-2">{{ content.vehiculos.camion.h3 }}</h3>
            <p class="text-slate-600 leading-relaxed mb-4">{{ content.vehiculos.camion.p }}</p>
            <ul class="space-y-2 text-slate-700 list-disc pl-5">
              <li v-for="(b, i) in content.vehiculos.camion.bullets" :key="i">{{ b }}</li>
            </ul>
          </div>
        </div>
        <p class="mt-4 text-sm text-slate-500">{{ content.vehiculos.nota }}</p>
      </div>
    </section>

    <!-- Flete o mudanza -->
    <section id="flete-o-mudanza" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.fleteOMudanza.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-8">{{ content.fleteOMudanza.intro }}</p>
        <dl class="space-y-6 m-0">
          <div v-for="(item, i) in content.fleteOMudanza.items" :key="i">
            <dt class="font-black text-slate-900 text-lg">{{ item.dt }}</dt>
            <dd class="m-0 mt-1 text-slate-600 leading-relaxed">
              {{ item.dd }}
              <template v-if="i === 2">
                Revisa los pasos en
                <NuxtLink to="/mudanzas-vitacura" class="text-teal-700 font-bold underline underline-offset-2">mudanzas en Vitacura</NuxtLink>.
              </template>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Condominios -->
    <section id="condominios" class="py-16 md:py-20 bg-teal-50/30">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.condominios.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-4">{{ content.condominios.intro }}</p>
        <p class="text-slate-600 leading-relaxed mb-4">{{ content.condominios.p1 }}</p>
        <p class="text-slate-600 leading-relaxed mb-8">{{ content.condominios.p2 }}</p>
        <dl class="space-y-5 m-0">
          <div v-for="(item, i) in content.condominios.items" :key="i" class="bg-white rounded-r-2xl border-l-4 border-teal-500 p-5">
            <dt class="font-black text-slate-900">{{ item.dt }}</dt>
            <dd class="m-0 mt-1 text-slate-600 leading-relaxed">{{ item.dd }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Sectores -->
    <section id="sectores" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-3 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.sectores.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-6 max-w-2xl">{{ content.sectores.lead }}</p>
        <ul class="flex flex-wrap gap-2 list-none pl-0 m-0 mb-6">
          <li
            v-for="(chip, i) in content.sectores.chips"
            :key="i"
            class="bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-sm text-slate-800"
          >
            {{ chip }}
          </li>
        </ul>
        <p class="text-slate-600 leading-relaxed">{{ content.sectores.p }}</p>
      </div>
    </section>

    <!-- Urgente -->
    <section id="hoy" class="py-16 md:py-20 bg-teal-600 text-white">
      <div class="container mx-auto px-4 max-w-5xl">
        <h2 class="text-3xl md:text-4xl font-black mb-8 pb-3 border-b-4 border-white/40 w-fit">
          {{ content.urgente.h2 }}
        </h2>
        <div class="grid md:grid-cols-3 gap-8 mb-10">
          <div v-for="(item, i) in content.urgente.items" :key="i">
            <h3 class="text-xl font-black mb-2">{{ item.h3 }}</h3>
            <p class="text-teal-50 leading-relaxed m-0">{{ item.text }}</p>
          </div>
        </div>
        <h3 class="text-xl font-black mb-2">{{ content.urgente.h3Cerca }}</h3>
        <p class="text-teal-50 leading-relaxed max-w-3xl mb-8">{{ content.urgente.pCerca }}</p>
        <div class="flex flex-wrap gap-4">
          <button
            type="button"
            class="inline-flex items-center gap-2 bg-white text-teal-800 px-6 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-teal-50 transition-colors"
            @click="scrollToCalc"
          >
            Calcular mi precio
          </button>
          <a
            href="https://wa.me/56983420052?text=Hola%2C%20quiero%20cotizar%20un%20flete%20en%20Vitacura."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-white hover:text-teal-800 transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>

    <!-- Rutas / comunas -->
    <section id="comunas" class="py-16 md:py-20 bg-white">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-4 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.rutas.h2 }}
        </h2>
        <p class="text-slate-600 leading-relaxed mb-8">{{ content.rutas.intro }}</p>
        <ul class="grid md:grid-cols-2 gap-x-10 gap-y-0 list-none pl-0 m-0">
          <li
            v-for="(item, i) in content.rutas.items"
            :key="i"
            class="py-4 border-t border-slate-200"
          >
            <h3 class="text-lg font-black text-slate-900 mb-1">
              <NuxtLink :to="item.to" class="text-teal-800 hover:text-teal-600 hover:underline underline-offset-2">
                {{ item.label }}
              </NuxtLink>
            </h3>
            <p class="text-slate-600 text-sm leading-relaxed m-0">{{ item.text }}</p>
          </li>
        </ul>
        <p class="mt-6 text-slate-600 leading-relaxed">
          También vamos a
          <NuxtLink to="/fletes-colina" class="text-teal-700 font-bold underline underline-offset-2">Colina</NuxtLink>,
          <NuxtLink to="/fletes-lampa" class="text-teal-700 font-bold underline underline-offset-2">Lampa</NuxtLink>,
          <NuxtLink to="/fletes-padre-hurtado" class="text-teal-700 font-bold underline underline-offset-2">Padre Hurtado</NuxtLink>
          y
          <NuxtLink to="/fletes-talagante" class="text-teal-700 font-bold underline underline-offset-2">Talagante</NuxtLink>.
        </p>
      </div>
    </section>

    <!-- Ventajas -->
    <section id="por-que" class="py-16 md:py-20 bg-teal-50/30">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6 pb-3 border-b-4 border-teal-500 w-fit">
          {{ content.h2Ventajas }}
        </h2>
        <ol class="space-y-4 list-none pl-0">
          <li v-for="(v, i) in content.ventajas" :key="i" class="flex gap-4 text-slate-600 leading-relaxed">
            <span class="flex-shrink-0 w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center font-black text-lg">{{ i + 1 }}</span>
            <span>{{ v }}</span>
          </li>
        </ol>
        <p class="mt-10 text-slate-600 leading-relaxed font-medium">{{ content.cierre }}</p>
        <div class="mt-10 flex flex-wrap gap-4">
          <a
            href="https://wa.me/56983420052?text=Hola%2C%20quiero%20cotizar%20un%20flete%20en%20Vitacura."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-teal-600 text-white px-6 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-teal-700 transition-colors"
          >
            Contactar por WhatsApp
          </a>
          <button
            type="button"
            class="inline-flex items-center gap-2 border-2 border-teal-600 text-teal-700 px-6 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-teal-50 transition-colors"
            @click="scrollToCalc"
          >
            Cotizar con la calculadora
          </button>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-16 md:py-20 bg-white border-t border-slate-100" id="faqs">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6 pb-3 border-b-4 border-teal-500 w-fit">
          Preguntas frecuentes sobre fletes en Vitacura
        </h2>
        <ul class="space-y-4">
          <li v-for="(faq, i) in content.faqs" :key="i" class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 class="text-lg font-bold text-slate-900 mb-2">{{ faq.question }}</h3>
            <p class="text-slate-600 leading-relaxed m-0">{{ faq.answer }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- CTA final -->
    <section id="cta-final" class="py-16 md:py-20 bg-slate-900 text-white">
      <div class="container mx-auto px-4 max-w-4xl">
        <h2 class="text-3xl md:text-4xl font-black mb-3 max-w-xl">{{ content.ctaFinal.h2 }}</h2>
        <p class="text-slate-300 leading-relaxed mb-8 max-w-xl">{{ content.ctaFinal.p }}</p>
        <div class="flex flex-wrap gap-4">
          <button
            type="button"
            class="inline-flex items-center gap-2 bg-teal-500 text-white px-6 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-teal-400 transition-colors"
            @click="scrollToCalc"
          >
            Calcular mi precio
          </button>
          <a
            href="https://wa.me/56983420052?text=Hola%2C%20quiero%20cotizar%20un%20flete%20en%20Vitacura."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-colors"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  </FletesComunaLayout>
</template>

<script setup>
import content from '~/data/comunas/vitacura.js'

const siteUrl = 'https://fletespro.cl'
const currentUrl = `${siteUrl}/fletes-vitacura`

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Fletes Vitacura', item: currentUrl }
  ]
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['MovingCompany', 'LocalBusiness'],
  '@id': `${siteUrl}/#empresa`,
  name: 'FletesPro',
  url: siteUrl,
  telephone: '+56983420052',
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Vitacura' },
    { '@type': 'AdministrativeArea', name: 'Las Condes' },
    { '@type': 'AdministrativeArea', name: 'Providencia' },
    { '@type': 'AdministrativeArea', name: 'Lo Barnechea' },
    { '@type': 'AdministrativeArea', name: 'Región Metropolitana de Santiago' }
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Santiago',
    addressCountry: 'CL'
  }
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Fletes en Vitacura',
  serviceType: 'Flete y transporte de carga',
  description: content.meta.description,
  provider: { '@id': `${siteUrl}/#empresa` },
  areaServed: { '@type': 'AdministrativeArea', name: 'Vitacura' },
  url: currentUrl
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: content.faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer }
  }))
}

useHead({
  title: content.meta.title,
  meta: [
    { name: 'description', content: content.meta.description },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: currentUrl },
    { property: 'og:title', content: content.meta.title },
    { property: 'og:description', content: content.meta.description },
    { property: 'og:image', content: `${siteUrl}/og-image.jpg` },
    { property: 'og:site_name', content: 'FletesPro' },
    { property: 'og:locale', content: 'es_CL' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: content.meta.title },
    { name: 'twitter:description', content: content.meta.description },
    { name: 'theme-color', content: '#0f766e' }
  ],
  link: [{ rel: 'canonical', href: currentUrl }],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(localBusinessSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(serviceSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumbSchema) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(faqSchema) }
  ]
})

const scrollToCalc = () => {
  if (import.meta.client) {
    document.getElementById('hero-calculator')?.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>
