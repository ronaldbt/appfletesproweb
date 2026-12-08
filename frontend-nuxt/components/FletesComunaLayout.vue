<template>
  <div class="overflow-x-hidden" :class="selectionClass">
    <Breadcrumbs />

    <!-- Hero Vitacura: grid areas head / calc / extra -->
    <section
      v-if="heroLayout === 'vitacura'"
      id="hero-calculator"
      class="hero-vitacura"
      aria-labelledby="h1"
    >
      <div class="hero-vitacura__wrap hero-vitacura__grid">
        <div class="head">
          <h1 id="h1">{{ hero.title }}</h1>
          <p>{{ hero.intro }}</p>
        </div>

        <div class="calc" ref="vitacuraCalcRef">
          <ClientOnly>
            <PortesCalculator :is-hero="true" />
            <template #fallback>
              <div class="hero-vitacura__calc-fallback" aria-hidden="true" />
            </template>
          </ClientOnly>
        </div>

        <div class="extra">
          <ul class="hero-vitacura__ticks" v-if="hero.ticks?.length">
            <li v-for="(tick, i) in hero.ticks" :key="i">{{ tick }}</li>
          </ul>
          <div class="hero-vitacura__cta">
            <a class="hero-vitacura__btn hero-vitacura__btn--primary" href="#hero-calculator" @click.prevent="scrollToVitacuraCalc">
              Calcular mi precio
            </a>
            <a
              class="hero-vitacura__btn hero-vitacura__btn--wa"
              :href="hero.waHref || 'https://wa.me/56983420052'"
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir por WhatsApp
            </a>
          </div>
          <p v-if="hero.proof" class="hero-vitacura__proof">{{ hero.proof }}</p>
        </div>
      </div>
    </section>

    <!-- Hero + Calculadora: variante por defecto (teal) o las-condes (amber) -->
    <section
      v-else
      id="hero-calculator"
      class="relative pt-8 pb-24 md:pt-12 md:pb-32 overflow-hidden"
      :class="[heroSectionClass, compactHero ? 'hero-calculator--compact' : '']"
    >
      <!-- Decoración según variante -->
      <div v-if="variant === 'las-condes'" class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-200/20 blur-3xl" />
        <div class="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-200/50 to-transparent" />
      </div>
      <div v-else-if="variant === 'buin'" class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-64 bg-emerald-500/[0.04] rounded-b-[50%]" />
        <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400/40 via-emerald-500/60 to-emerald-400/40" />
      </div>
      <div v-else-if="variant === 'cerro-navia'" class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-violet-200/20 blur-3xl" />
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-400/30 via-violet-500/50 to-violet-400/30" />
      </div>
      <div v-else-if="variant === 'colina'" class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 rounded-full bg-sky-200/15 blur-3xl" />
        <div class="absolute bottom-0 right-0 left-0 h-px bg-gradient-to-r from-sky-300/40 via-sky-500/50 to-sky-300/40" />
      </div>
      <div v-else-if="variant === 'conchali'" class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-0 right-1/3 w-72 h-72 rounded-full bg-rose-200/20 blur-3xl" />
        <div class="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-rose-300/40 via-rose-500/50 to-rose-300/40" />
      </div>
      <div v-else-if="variant === 'chicureo'" class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-10 left-1/2 -translate-x-1/2 w-[110%] h-48 bg-cyan-500/[0.05] rounded-b-[40%]" />
        <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400/30 via-cyan-500/50 to-cyan-400/30" />
      </div>
      <div v-else class="absolute top-0 right-0 w-full h-full bg-teal-600/[0.02] -skew-y-3 origin-top-right -z-10" />

      <div class="container mx-auto px-4 relative z-10">
        <div
          class="mb-16 animate-fade-in"
          :class="[heroContentAlign, heroMaxWidthClass]"
        >
          <span
            v-if="hero.tagline"
            class="inline-block px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] mb-8 shadow-sm border"
            :class="heroTaglineClass"
          >
            {{ hero.tagline }}
          </span>
          <h1
            class="font-black text-slate-950 mb-6 md:mb-8"
            :class="[heroTitleClass, compactHero ? 'hero-title-compact' : 'leading-tight tracking-tight']"
          >
            {{ hero.title }}
          </h1>
          <p
            class="max-w-2xl mx-auto font-medium"
            :class="[heroIntroClass, compactHero ? 'hero-intro-compact' : 'text-lg']"
          >
            {{ hero.intro }}
          </p>
          <p
            v-if="hero.introExtra"
            class="mt-4 text-base text-slate-600 max-w-2xl mx-auto"
            :class="heroExtraAlign"
          >
            {{ hero.introExtra }}
          </p>
        </div>
        <div class="animate-slide-up">
          <ClientOnly>
            <PortesCalculator :is-hero="true" />
            <template #fallback>
              <div class="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 animate-pulse">
                <div class="h-10 bg-slate-200 rounded-xl w-2/3 mb-6" />
                <div class="grid grid-cols-2 gap-4 mb-6">
                  <div class="h-12 bg-slate-100 rounded-xl" />
                  <div class="h-12 bg-slate-100 rounded-xl" />
                </div>
                <div class="aspect-[3/2] bg-slate-100 rounded-2xl" />
              </div>
            </template>
          </ClientOnly>
        </div>
        <p
          v-if="hero.introBelowCalc"
          class="mt-10 md:mt-12 text-base md:text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto text-center"
        >
          {{ hero.introBelowCalc }}
        </p>
      </div>
    </section>

    <slot />

    <FletesBodegajeCta
      v-if="crossSellBodegaje"
      :comuna-label="crossSellBodegaje.label"
      :to="crossSellBodegaje.to"
    />

    <PortesStats />
    <FletesLocalAuthority
      v-if="showLocalAuthority"
      :title="localAuthority?.title"
      :eyebrow="localAuthority?.eyebrow"
      :manager-name="localAuthority?.managerName"
      :manager-role="localAuthority?.managerRole"
      :history="localAuthority?.history"
      :extra="localAuthority?.extra"
      :image-src="localAuthority?.imageSrc"
      :image-alt="localAuthority?.imageAlt"
    />
    <PortesTestimonials />
  </div>
</template>

<script setup>
import { getBodegajeSlugForFletePath, getBodegajeComunaBySlug, normalizeRoutePathForLocale } from '~/config/bodegajeComunas.js'

const route = useRoute()
const localePath = useLocalePath()

const crossSellBodegaje = computed(() => {
  const slug = getBodegajeSlugForFletePath(normalizeRoutePathForLocale(route.path))
  if (!slug) {
    return null
  }
  const row = getBodegajeComunaBySlug(slug)
  if (!row) {
    return null
  }
  return {
    label: row.comunaLabel,
    to: localePath(`/bodegaje/${slug}`)
  }
})

const props = defineProps({
  hero: {
    type: Object,
    required: true,
    default: () => ({ tagline: '', title: '', intro: '', introExtra: '' })
  },
  variant: {
    type: String,
    default: ''
  },
  /** Layout especial del hero (p. ej. vitacura con grid areas). */
  heroLayout: {
    type: String,
    default: ''
  },
  showLocalAuthority: {
    type: Boolean,
    default: true
  },
  localAuthority: {
    type: Object,
    default: null
  },
  /** Clases Tailwind opcionales para el H1 (p. ej. título más compacto). */
  heroTitleClassOverride: {
    type: String,
    default: ''
  },
  /** Clases Tailwind opcionales para el párrafo bajo el H1. */
  heroIntroClassOverride: {
    type: String,
    default: ''
  },
  /** Ancho máximo del bloque del hero (título + intro). */
  heroContentMaxWidthClass: {
    type: String,
    default: ''
  }
})

const vitacuraCalcRef = ref(null)

function scrollToVitacuraCalc () {
  if (!import.meta.client) return
  vitacuraCalcRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const variantStyles = {
  'las-condes': { selection: 'selection:bg-amber-100 selection:text-slate-900', heroBg: 'bg-gradient-to-br from-slate-50 via-white to-amber-50/30', align: 'text-center mx-auto', tagline: 'bg-white/90 text-amber-800 border-amber-200/60', title: 'text-4xl md:text-6xl lg:text-7xl', intro: 'md:text-xl text-slate-600 mx-auto', extraAlign: '' },
  'buin': { selection: 'selection:bg-emerald-100 selection:text-slate-900', heroBg: 'bg-gradient-to-b from-slate-50 to-emerald-50/20', align: 'text-center mx-auto', tagline: 'bg-white/95 text-emerald-800 border-emerald-200/60', title: 'text-4xl md:text-6xl lg:text-7xl', intro: 'md:text-xl text-slate-600 mx-auto', extraAlign: 'md:mr-0' },
  'cerro-navia': { selection: 'selection:bg-violet-100 selection:text-slate-900', heroBg: 'bg-gradient-to-b from-slate-50 to-violet-50/20', align: 'text-center mx-auto', tagline: 'bg-white/95 text-violet-800 border-violet-200/60', title: 'text-4xl md:text-6xl lg:text-7xl', intro: 'md:text-xl text-slate-600 mx-auto', extraAlign: '' },
  'colina': { selection: 'selection:bg-sky-100 selection:text-slate-900', heroBg: 'bg-gradient-to-b from-slate-50 to-sky-50/25', align: 'text-center mx-auto', tagline: 'bg-white/95 text-sky-800 border-sky-200/60', title: 'text-4xl md:text-6xl lg:text-7xl', intro: 'md:text-xl text-slate-600 mx-auto', extraAlign: '' },
  'conchali': { selection: 'selection:bg-rose-100 selection:text-slate-900', heroBg: 'bg-gradient-to-b from-slate-50 to-rose-50/20', align: 'text-center mx-auto', tagline: 'bg-white/95 text-rose-800 border-rose-200/60', title: 'text-4xl md:text-6xl lg:text-7xl', intro: 'md:text-xl text-slate-600 mx-auto', extraAlign: '' },
  'chicureo': { selection: 'selection:bg-cyan-100 selection:text-slate-900', heroBg: 'bg-gradient-to-b from-slate-50 to-cyan-50/20', align: 'text-center mx-auto', tagline: 'bg-white/95 text-cyan-800 border-cyan-200/60', title: 'text-4xl md:text-6xl lg:text-7xl', intro: 'md:text-xl text-slate-600 mx-auto', extraAlign: '' }
}

const v = computed(() => variantStyles[props.variant] || {})

const selectionClass = computed(() => v.value.selection || 'selection:bg-teal-100 selection:text-teal-900')
const heroSectionClass = computed(() => v.value.heroBg || 'bg-slate-50')
const heroContentAlign = computed(() => v.value.align || 'text-center mx-auto')
const heroTaglineClass = computed(() => v.value.tagline || 'bg-white text-teal-700 border-slate-200')
const heroTitleClass = computed(() =>
  props.heroTitleClassOverride || v.value.title || 'text-5xl md:text-8xl leading-[0.9] tracking-tighter'
)
const heroIntroClass = computed(() =>
  props.heroIntroClassOverride || v.value.intro || 'md:text-2xl text-slate-500 max-w-3xl mx-auto'
)
const heroExtraAlign = computed(() => v.value.extraAlign || '')
const heroMaxWidthClass = computed(() => props.heroContentMaxWidthClass || 'max-w-4xl')
const compactHero = computed(() => !!props.heroTitleClassOverride)
</script>

<style scoped>
/* Gana al CSS crítico global de #hero-calculator h1 (clamp hasta 6rem) */
.hero-calculator--compact :deep(h1.hero-title-compact),
:deep(.hero-calculator--compact h1.hero-title-compact) {
  font-size: clamp(1.6rem, 3.5vw, 2.35rem) !important;
  line-height: 1.25 !important;
  letter-spacing: -0.02em !important;
  font-weight: 800 !important;
  margin-bottom: 1rem !important;
  max-width: 56rem;
  margin-left: auto;
  margin-right: auto;
}

.hero-calculator--compact :deep(p.hero-intro-compact),
:deep(.hero-calculator--compact p.hero-intro-compact) {
  font-size: clamp(0.875rem, 1.6vw, 1rem) !important;
  line-height: 1.55 !important;
  font-weight: 500 !important;
  color: #64748b !important;
  max-width: 40rem;
}

.hero-vitacura {
  --ink: #10263a;
  --nieve: #f4f7fa;
  --amarillo: #f5c518;
  --ok: #17794f;
  background: var(--nieve);
  color: var(--ink);
  padding: 1.25rem 0 3rem;
  overflow-x: clip;
}

.hero-vitacura__wrap {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.25rem;
  width: 100%;
  box-sizing: border-box;
}

.hero-vitacura__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    "head"
    "calc"
    "extra";
  gap: 1.5rem;
  align-items: start;
}

.hero-vitacura .head { grid-area: head; text-align: left; max-width: 56ch; }
.hero-vitacura .calc { grid-area: calc; min-height: 520px; min-width: 0; width: 100%; }
.hero-vitacura .extra { grid-area: extra; text-align: left; max-width: 56ch; }

.hero-vitacura .head h1 {
  margin: 0 0 0.85rem;
  font-size: clamp(1.9rem, 3.45vw, 2.85rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.012em;
  color: var(--ink);
  text-wrap: balance;
}

.hero-vitacura .head p {
  margin: 0;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: #2c4258;
  max-width: 52ch;
}

.hero-vitacura__ticks {
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
  display: grid;
  gap: 0.9rem;
}

.hero-vitacura__ticks li {
  position: relative;
  padding-left: 2rem;
  color: var(--ink);
  font-size: 1rem;
  line-height: 1.6;
  max-width: 52ch;
}

.hero-vitacura__ticks li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.38em;
  width: 1.15rem;
  height: 0.65rem;
  border-left: 3px solid var(--ok);
  border-bottom: 3px solid var(--ok);
  transform: rotate(-48deg) scale(0.9);
}

.hero-vitacura__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
}

.hero-vitacura__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0.85rem 1.35rem;
  border-radius: 4px;
  border: 2px solid var(--ink);
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none;
  color: var(--ink);
  background: #fff;
  cursor: pointer;
}

.hero-vitacura__btn:focus-visible {
  outline: 3px solid #e0b000;
  outline-offset: 2px;
}

.hero-vitacura__btn--primary {
  background: var(--amarillo);
}

.hero-vitacura__btn--primary:hover {
  background: var(--ink);
  color: var(--amarillo);
}

.hero-vitacura__btn--wa {
  background: var(--ink);
  color: #fff;
}

.hero-vitacura__btn--wa:hover {
  background: #2c4258;
}

.hero-vitacura__proof {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.65;
  color: #2c4258;
  border-left: 4px solid var(--amarillo);
  padding-left: 1rem;
  max-width: 52ch;
}

.hero-vitacura__calc-fallback {
  min-height: 520px;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 4px;
}

@media (min-width: 1024px) {
  .hero-vitacura {
    padding: 1.5rem 0 4rem;
  }

  .hero-vitacura__grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-areas:
      "head calc"
      "extra calc";
    gap: 2rem 3rem;
    row-gap: 1.75rem;
  }

  .hero-vitacura .calc {
    min-height: 560px;
    position: sticky;
    top: 1rem;
  }

  .hero-vitacura__calc-fallback {
    min-height: 560px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-vitacura * {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
</style>
