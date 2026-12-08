// https://nuxt.com/docs/api/configuration/nuxt-config
import { comunasRM } from './config/comunasRM.js'
import { bodegajePrerenderSlugs } from './config/bodegajeComunas.js'
import { beasties } from 'vite-plugin-beasties'

const rutasFletesComunas = comunasRM.map(c => `/fletes-${c.slug}`)
const rutasBodegajeComunas = bodegajePrerenderSlugs.map(s => `/bodegaje/${s}`)

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },

  // SSR para mejor SEO
  ssr: true,
  
  // Critical CSS inlining: reduce render-blocking, mejora LCP
  vite: {
    plugins: [
      beasties({
        options: {
          preload: 'swap',
          pruneSource: true,
          inlineThreshold: 25000,
          minimumExternalSize: 1000
        }
      })
    ]
  },
  
  // Blog y páginas fletes por comuna: pre-renderizadas (estáticas)
  // Redirecciones 301: URLs antiguas de WordPress (fletespro.cl) → Nuxt (/blog/...)
  routeRules: {
    '/logo-portespro.png': { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
    '/blog': { prerender: true },
    '/blog/**': { prerender: true },
    '/cuanto-se-cobra-por-un-flete-en-chile': { redirect: { to: '/blog/cuanto-se-cobra-por-un-flete-en-chile', statusCode: 301 } },
    '/cuanto-se-cobra-por-un-flete-en-chile/': { redirect: { to: '/blog/cuanto-se-cobra-por-un-flete-en-chile', statusCode: 301 } },
    '/expertos-en-embalaje': { redirect: { to: '/blog/expertos-en-embalaje', statusCode: 301 } },
    '/expertos-en-embalaje/': { redirect: { to: '/blog/expertos-en-embalaje', statusCode: 301 } },
    '/fletes-baratos': { redirect: { to: '/blog/fletes-baratos', statusCode: 301 } },
    '/fletes-baratos/': { redirect: { to: '/blog/fletes-baratos', statusCode: 301 } },
    '/transporte-en-frio-con-amplia-experiencia': { redirect: { to: '/blog/transporte-en-frio-con-amplia-experiencia', statusCode: 301 } },
    '/transporte-en-frio-con-amplia-experiencia/': { redirect: { to: '/blog/transporte-en-frio-con-amplia-experiencia', statusCode: 301 } },
    '/transporte-en-frio': { redirect: { to: '/blog/transporte-en-frio-con-amplia-experiencia', statusCode: 301 } },
    '/transporte-en-frio/': { redirect: { to: '/blog/transporte-en-frio-con-amplia-experiencia', statusCode: 301 } },
    '/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2026': { redirect: { to: '/blog/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2026', statusCode: 301 } },
    '/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2026/': { redirect: { to: '/blog/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2026', statusCode: 301 } },
    '/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2024': { redirect: { to: '/blog/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2026', statusCode: 301 } },
    '/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2024/': { redirect: { to: '/blog/las-15-mejores-empresas-de-logistica-para-ecommerce-en-chile-en-2026', statusCode: 301 } },
    '/fletes-la-reina': { redirect: { to: '/fletes-en-la-reina', statusCode: 301 } },
    '/fletes-la-reina/': { redirect: { to: '/fletes-en-la-reina', statusCode: 301 } },
    '/fletes-chicureo': { redirect: { to: '/fletes-en-chicureo', statusCode: 301 } },
    '/fletes-chicureo/': { redirect: { to: '/fletes-en-chicureo', statusCode: 301 } },
    '/fletes-nunoa': { redirect: { to: '/fletes-en-nunoa', statusCode: 301 } },
    '/fletes-nunoa/': { redirect: { to: '/fletes-en-nunoa', statusCode: 301 } },
    '/guardamuebles': { redirect: { to: '/bodegaje', statusCode: 301 } },
    '/guardamuebles/': { redirect: { to: '/bodegaje', statusCode: 301 } },
    // Slugs SEO: mudanzas/* → /fletes-*
    '/mudanzas/piano': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/mudanzas/piano/': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/fletes-pianos': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/fletes-pianos/': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/fletes-de-pianos': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/fletes-de-pianos/': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/traslado-de-pianos': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/traslado-de-pianos/': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/transporte-de-pianos': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/transporte-de-pianos/': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/mudanza-de-piano': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/mudanza-de-piano/': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/mudanza-de-pianos': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/mudanza-de-pianos/': { redirect: { to: '/fletes-piano', statusCode: 301 } },
    '/mudanzas/antiguedades': { redirect: { to: '/fletes-antiguedades', statusCode: 301 } },
    '/mudanzas/antiguedades/': { redirect: { to: '/fletes-antiguedades', statusCode: 301 } },
    '/mudanzas/obras-arte': { redirect: { to: '/fletes-obras-de-arte', statusCode: 301 } },
    '/mudanzas/obras-arte/': { redirect: { to: '/fletes-obras-de-arte', statusCode: 301 } },
    '/mudanzas/oficinas': { redirect: { to: '/fletes-para-oficinas', statusCode: 301 } },
    '/mudanzas/oficinas/': { redirect: { to: '/fletes-para-oficinas', statusCode: 301 } },
    '/fletes-santiago-vina-del-mar': { redirect: { to: '/flete-santiago-vina-del-mar', statusCode: 301 } },
    '/fletes-santiago-vina-del-mar/': { redirect: { to: '/flete-santiago-vina-del-mar', statusCode: 301 } },
    '/fletes-santiago-rancagua': { redirect: { to: '/flete-santiago-rancagua', statusCode: 301 } },
    '/fletes-santiago-rancagua/': { redirect: { to: '/flete-santiago-rancagua', statusCode: 301 } },
    '/fletes-santiago-curico': { redirect: { to: '/flete-santiago-curico', statusCode: 301 } },
    '/fletes-santiago-curico/': { redirect: { to: '/flete-santiago-curico', statusCode: 301 } },
    '/fletes-santiago-talca': { redirect: { to: '/flete-santiago-talca', statusCode: 301 } },
    '/fletes-santiago-talca/': { redirect: { to: '/flete-santiago-talca', statusCode: 301 } },
    '/fletes-santiago-vina': { redirect: { to: '/flete-santiago-vina-del-mar', statusCode: 301 } },
    '/fletes-santiago-vina/': { redirect: { to: '/flete-santiago-vina-del-mar', statusCode: 301 } },
    '/fletes-vina-del-mar': { redirect: { to: '/flete-santiago-vina-del-mar', statusCode: 301 } },
    '/fletes-vina-del-mar/': { redirect: { to: '/flete-santiago-vina-del-mar', statusCode: 301 } },
    // Privadas / sin valor SEO
    '/dashboard-bodega': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/dashboard-bodega/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/reservar': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/gracias': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    ...Object.fromEntries(rutasFletesComunas.map(r => [r, { prerender: true }])),
    ...Object.fromEntries(rutasBodegajeComunas.map(r => [r, { prerender: true }]))
  },
  
  // Nitro: prerender índice blog + cada artículo + todas las URLs /fletes-{comuna}
  // No prerenderizar /en/* (excepto /en): deben ser 301 en runtime, no HTML estático.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/en', '/blog', ...rutasFletesComunas, ...rutasBodegajeComunas, '/fletes-talca', '/mudanzas-vitacura', '/bodegaje', '/fletes-piano', '/fletes-antiguedades', '/fletes-obras-de-arte', '/fletes-para-oficinas', '/empresa-fletes-santiago', '/fletes-santiago', '/flete-santiago-vina-del-mar', '/fletes-a-regiones'],
      ignore: ['/en/**'],
      failOnError: false
    }
  },

  hooks: {
    'prerender:routes' (ctx) {
      // Elimina del crawl cualquier /en/<página> descubierta por enlaces
      if (!ctx?.routes) return
      for (const route of [...ctx.routes]) {
        if (typeof route === 'string' && route.startsWith('/en/')) ctx.routes.delete(route)
      }
    }
  },
  
  // Nuxt Content: ids en headings (rehype-slug) + TOC automático
  // rehype-slug: añade id a h2, h3 para que los enlaces #section funcionen
  content: {
    build: {
      markdown: {
        toc: { depth: 3, searchDepth: 2 },
        rehypePlugins: {
          'rehype-slug': {}
        }
      }
    }
  },
  
  // Módulos
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    './modules/fix-tailwind-postcss-config.mjs',
    '@nuxtjs/i18n',
    '@nuxt/content',
    '@nuxtjs/sitemap',
    '@nuxt/image'
  ],
  
  // i18n: lazy en false — evita fallos de hidratación / mensajes no listos en SSR
  i18n: {
    baseUrl: 'https://fletespro.cl',
    seo: false,
    locales: [
      { code: 'es', iso: 'es-CL', language: 'es-CL', file: 'es.json', name: 'Español' },
      { code: 'en', iso: 'en', language: 'en', file: 'en.json', name: 'English' }
    ],
    lazy: false,
    langDir: 'locales',
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    compilation: {
      strictMessage: false,
      escapeHtml: false
    },
    // Desactivado: evita redirigir /transporte-frio → /en/transporte-frio (navegador en inglés / Googlebot)
    // y que el índice priorice inglés. El español es el idioma por defecto sin prefijo (/ruta).
    detectBrowserLanguage: false
  },
  
  // Runtime config para variables de entorno públicas
  runtimeConfig: {
    public: {
      googleMapsApiKey: process.env.NUXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'AIzaSyD6_IKXikaZ2YFx5R8yKVpFPUe_S6WOKJI',
      /** Origen absoluto para canonicals / OG (local: export NUXT_PUBLIC_SITE_URL=http://localhost:3000) */
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://fletespro.cl'
    }
  },
  
  // Configuración de SEO y performance
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      titleTemplate: '%s - FletesPro',
      // Critical CSS inline: LCP hero sin esperar entry.css
      style: [
        {
          textContent: '#hero-calculator:not(.hero-calculator--compact) h1{font-size:clamp(1.35rem,3vw,1.75rem)!important;font-weight:900;color:#020617;line-height:1.25;letter-spacing:-.02em;margin-bottom:1rem;max-width:64rem;margin-left:auto;margin-right:auto;width:100%}#hero-calculator.hero-calculator--compact h1{font-size:clamp(1.6rem,3.5vw,2.35rem)!important;font-weight:800;color:#020617;line-height:1.25;letter-spacing:-.02em;margin-bottom:1rem;max-width:56rem;margin-left:auto;margin-right:auto}#hero-calculator .container{width:100%;margin-left:auto;margin-right:auto;padding-left:1rem;padding-right:1rem}@media(min-width:768px){#hero-calculator .container{max-width:72rem;padding-left:1.5rem;padding-right:1.5rem}}'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png?v=2' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48.png?v=2' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=2' },
        { rel: 'shortcut icon', href: '/favicon.ico?v=2' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon-180.png?v=2' }
        // Preconnects removidos (maps deferred, fonts no usados) - Lighthouse: máx 4, solo orígenes críticos
      ],
      meta: [
        { name: 'description', content: 'Fletes Santiago económicos desde $28.000. Cotización online instantánea, calculadora de precios, mudanzas y transporte en RM. Servicio 24/7. WhatsApp +56 9 8342 0052.' },
        { name: 'robots', content: 'index, follow' },
        { name: 'author', content: 'FletesPro' },
        { name: 'publisher', content: 'FletesPro' },
        { name: 'language', content: 'Spanish' },
        { name: 'geo.region', content: 'CL-RM' },
        { name: 'geo.placename', content: 'Santiago' },
        { name: 'geo.position', content: '-33.4372;-70.6506' },
        { name: 'ICBM', content: '-33.4372, -70.6506' }
      ]
    }
  },
  
  // Configuración de Sitemap (solo ES + home /en; sin copias /en/*)
  sitemap: {
    hostname: 'https://fletespro.cl',
    gzip: true,
    autoLastmod: true,
    autoI18n: false,
    exclude: [
      '/dashboard-admin/**',
      '/dashboard-cliente/**',
      '/dashboard-conductor/**',
      '/dashboard-bodega/**',
      '/dashboard-bodega',
      '/login',
      '/register',
      '/reservar',
      '/gracias',
      '/cliente/**',
      '/conductor/**',
      '/test',
      '/no-disponible',
      '/api/**',
      '/en/**'
    ],
    routes: async () => {
      try {
        const fs = await import('fs').then(m => m.promises)
        const path = await import('path')
        const cwd = process.cwd()
        const blogDir = path.join(cwd, 'content', 'blog')
        const blogFiles = await fs.readdir(blogDir)
        const blogSlugs = blogFiles
          .filter(f => f.endsWith('.md'))
          .map(f => f.replace('.md', ''))
        const blogRoutes = blogSlugs.map(slug => `/blog/${slug}`)
        const { comunasRM } = await import('./config/comunasRM.js')
        const comunaRoutes = comunasRM.map(c => `/fletes-${c.slug}`)
        return [
          ...blogRoutes,
          ...comunaRoutes,
          '/empresa-fletes-santiago',
          '/fletes-santiago',
          '/fletes-a-regiones',
          '/flete-santiago-vina-del-mar',
          '/flete-santiago-rancagua',
          '/flete-santiago-curico',
          '/flete-santiago-talca',
          '/en'
        ]
      } catch {
        return ['/en']
      }
    },
    defaults: {
      changefreq: 'weekly',
      priority: 0.8
    }
  }
})
