// Directive v-tumbuh="jeda": elemen naik pelan saat masuk layar, sekali saja.
export default defineNuxtPlugin((nuxt) => {
  const tenang = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((daftar) => {
        for (const e of daftar) {
          if (!e.isIntersecting) continue
          e.target.classList.add('tumbuh-jadi')
          e.target.classList.remove('tumbuh-awal')
          io!.unobserve(e.target)
        }
      }, { rootMargin: '0px 0px -8% 0px' })
    : null
  nuxt.vueApp.directive('tumbuh', {
    mounted(el: HTMLElement, { value }) {
      if (tenang || !io) return
      if (value) el.style.setProperty('--d', `${value}ms`)
      el.classList.add('tumbuh-awal')
      io.observe(el)
    },
    unmounted(el: HTMLElement) { io?.unobserve(el) },
  })
})
