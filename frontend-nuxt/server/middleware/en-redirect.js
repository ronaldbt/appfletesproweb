/**
 * 301: /en/<cualquier-ruta> → /<ruta> en español.
 * Solo /en (home en inglés) se mantiene.
 */
export default defineEventHandler((event) => {
  const path = getRequestURL(event).pathname
  if (path === '/en' || path === '/en/') return

  if (path.startsWith('/en/')) {
    let target = path.slice(3) || '/'
    // Colapsa /en/en/... residual
    while (target.startsWith('/en/') || target === '/en') {
      target = target === '/en' ? '/' : target.slice(3) || '/'
    }
    if (!target.startsWith('/')) target = `/${target}`
    return sendRedirect(event, target, 301)
  }
})
