/**
 * Catch-all: /en/<cualquier-ruta> → 301 a la versión en español.
 * La home /en la atiende la página i18n (no pasa por este catch-all).
 */
export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug') || ''
  const parts = Array.isArray(slug) ? slug : String(slug).split('/').filter(Boolean)
  const target = parts.length ? `/${parts.join('/')}` : '/'
  return sendRedirect(event, target, 301)
})
