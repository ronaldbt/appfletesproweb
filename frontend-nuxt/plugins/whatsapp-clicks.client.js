import { origenWhatsapp, registrarClicWhatsapp } from '../composables/useWhatsappClick.js'

export default defineNuxtPlugin(() => {
  document.addEventListener('click', (event) => {
    const ancla = event.target?.closest?.('a')
    if (!ancla) return
    const href = ancla.getAttribute('href') || ''
    if (!/wa\.me|api\.whatsapp\.com|whatsapp\.com\/send/i.test(href)) return
    registrarClicWhatsapp({
      pagina: window.location.pathname,
      origen: origenWhatsapp(ancla),
      href
    })
  }, true)
})
