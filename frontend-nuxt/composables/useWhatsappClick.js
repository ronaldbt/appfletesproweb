import { API_BASE_URL } from '../config/api.js'

function sesion() {
  const clave = 'fp_wa_sid'
  let id = localStorage.getItem(clave)
  if (!id) {
    id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(clave, id)
  }
  return id
}

export function origenWhatsapp(ancla) {
  if (!ancla) return 'enlace'
  if (ancla.className && String(ancla.className).includes('fixed')) return 'flotante'
  if (ancla.closest('header, nav')) return 'menu'
  if (ancla.closest('[class*="topbar"], [class*="marquee"]')) return 'topbar'
  if (ancla.closest('#hero-calculator, form')) return 'calculadora'
  return 'pagina'
}

export function registrarClicWhatsapp({ pagina, origen, href }) {
  if (!import.meta.client) return
  const body = JSON.stringify({
    pagina: pagina || window.location.pathname,
    origen: origen || 'enlace',
    sesion: sesion(),
    href: href || ''
  })
  fetch(`${API_BASE_URL}/api/whatsapp/clic`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true
  }).catch(() => {})
}
