// Isi artikel dari CMS berupa HTML. Hanya tag tulisan yang diizinkan; skrip, gaya, dan atribut lain dibuang.
const BOLEH = new Set(['P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'UL', 'OL', 'LI', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'A', 'IMG', 'FIGURE', 'FIGCAPTION', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD'])
const BUANG = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'TEMPLATE', 'SVG', 'MATH', 'FORM', 'NOSCRIPT'])
const amanUrl = (u: string) => /^(https?:|mailto:|tel:|\/(?!\/))/i.test(u.trim())

export const bersihkanHtml = (mentah: string): string => {
  // Tulisan lama tanpa tag: baris kosong = paragraf baru
  if (!/<[a-z][\s\S]*>/i.test(mentah)) {
    const el = document.createElement('div')
    for (const par of mentah.split(/\n\s*\n/)) {
      if (!par.trim()) continue
      const p = document.createElement('p')
      p.textContent = par.trim()
      el.append(p)
    }
    return el.innerHTML
  }
  const dok = new DOMParser().parseFromString(mentah, 'text/html')
  const susuri = (induk: Element) => {
    for (const anak of [...induk.children]) {
      if (BUANG.has(anak.tagName.toUpperCase())) { anak.remove(); continue }
      susuri(anak)
      if (!BOLEH.has(anak.tagName)) { anak.replaceWith(...anak.childNodes); continue }
      for (const atr of [...anak.attributes]) {
        const url = atr.name === 'href' || atr.name === 'src'
        if (!(url && amanUrl(atr.value)) && atr.name !== 'alt') anak.removeAttribute(atr.name)
      }
      if (anak.tagName === 'A' && /^https?:/i.test(anak.getAttribute('href') || '')) {
        anak.setAttribute('target', '_blank'); anak.setAttribute('rel', 'noopener')
      }
    }
  }
  susuri(dok.body)
  return dok.body.innerHTML
}
