/**
 * Hreflang solo entre la home ES (/) y la home EN (/en).
 * El resto de páginas no deben declarar alternativa en inglés
 * (esas URLs redirigen 301 a español).
 */
export const useHreflang = () => {
  const route = useRoute()
  const siteUrl = 'https://fletespro.cl'

  const getAlternateLinks = () => {
    const path = route.path.replace(/\/$/, '') || '/'
    const isHomeEs = path === '/'
    const isHomeEn = path === '/en'

    if (isHomeEs || isHomeEn) {
      return [
        { rel: 'alternate', hreflang: 'es-CL', href: `${siteUrl}/`, key: 'hreflang-es-CL' },
        { rel: 'alternate', hreflang: 'en', href: `${siteUrl}/en`, key: 'hreflang-en' },
        { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}/`, key: 'hreflang-x-default' }
      ]
    }

    const spanishUrl = `${siteUrl}${path}`
    return [
      { rel: 'alternate', hreflang: 'es-CL', href: spanishUrl, key: 'hreflang-es-CL' },
      { rel: 'alternate', hreflang: 'x-default', href: spanishUrl, key: 'hreflang-x-default' }
    ]
  }

  return { getAlternateLinks }
}
