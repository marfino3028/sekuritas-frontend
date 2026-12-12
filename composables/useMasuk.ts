// Menandai elemen [data-masuk] saat masuk layar. Tanpa IntersectionObserver, semua langsung terlihat.
export const useMasuk = (akar: Ref<HTMLElement | null>) => {
  let io: IntersectionObserver | undefined
  let mo: MutationObserver | undefined
  onMounted(() => {
    const el = akar.value
    if (!el || !('IntersectionObserver' in window)) return
    io = new IntersectionObserver((daftar) => {
      for (const d of daftar) if (d.isIntersecting) { d.target.classList.add('terlihat'); io?.unobserve(d.target) }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    const amati = () => el.querySelectorAll('[data-masuk]:not(.terlihat)').forEach((n) => io!.observe(n))
    el.classList.add('siap')
    amati()
    mo = new MutationObserver(amati)
    mo.observe(el, { childList: true, subtree: true })
  })
  onBeforeUnmount(() => { io?.disconnect(); mo?.disconnect() })
}
