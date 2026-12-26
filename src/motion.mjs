export const cardTitle = (text) => text.replace(/[^ -]+$/, '<span class="card-end">$&</span>')

// Original pen strokes. Paths are normalised so the timing stays the same for any word.
export function ring(word) {
  const wide = word.length > 4 || /^[A-Z]/.test(word)
  return `<span class="ink-word${wide ? ' long' : ''}">${word}<svg aria-hidden="true" focusable="false" viewBox="0 0 126 100" preserveAspectRatio="none"><path pathLength="1" d="${wide ? 'M14 22 C34 8 92 1 111 14 C132 28 127 69 106 81 C84 94 27 99 10 82 C-6 66 2 34 21 22 C43 8 102 4 116 23 Q124 33 124 46' : 'M14 26 C47 4 96 0 113 17 C136 40 107 82 55 92 C13 101 -8 81 9 50 C25 21 78 4 106 15 Q123 21 124 44'}"/></svg></span>`
}

export const scrollCue = (name) => `<a class="scroll-cue" href="#services" aria-label="${name}">
<svg aria-hidden="true" focusable="false" viewBox="0 0 96 136">
 <path class="flourish" pathLength="1" d="M71 61 C50 67 16 58 9 38 C1 15 29 2 51 10 C91 23 102 82 76 128 M77 121 L75 129 82 125"/>
 <g class="hand">
 <path pathLength="1" d="M28 32 C26 25 11 33 22 36 C27 37 33 39 27 42 C24 43 21 42 21 41"/>
 <path pathLength="1" d="M37 35 C37 31 29 36 31 39 C32 41 37 39 40 37 M40 33 C40 36 40 38 41 40 Q39 33 46 33 M45 36 C47 30 54 31 52 36 C51 40 44 41 45 36 M56 32 L55 38 Q57 39 62 37 M65 32 Q63 38 65 38 L71 37"/>
 </g>
</svg></a>`

// Only wrap whole text tokens. Callers provide escaped text, never markup.
const important =
  /^(SEO|GEO|AI|B2B|AEO|local|web|site|sites|search|content|video|brand|click|sales|leads|brief|people|copy|bookings|email|booking|store|work|websites?|shopify|social|design|audit|React|Framer|Wix|speed|choice|voice|trust|you|cost|guide|page|pages|word|team|results|access|visits|UX|ads|test|forms?|data|price|buyers?|google|clients?|writing|business|traffic|reviews|links|service|blog|products?|coast|order|classes|briefs|demo|dental|sofas|HVAC|route|reports?|answers|rules|decision|partners|survey|enquiry|shortlist|engine|stores?|webflow|backend|YouTube|Next|Kunden|Suche|Marke|Inhalte|Kauf|contenu|marque|recherche|site|clients|contenuti|ricerca|clienti|klanten|inhoud|zoeken|поиск|сайт|контент|продажи|клиенты)$/i
export function headline(text, mark = true, editorial = true) {
  const words = text.split(' ')
  let divide = words.findIndex((w) => /[:.?!]$/.test(w))
  divide = divide >= 0 && divide < words.length - 2 ? divide + 1 : Math.floor(words.length * 0.55)
  const parts = words.map((w) => w.match(/^([“(‘]?)([\p{L}\d]{2,9})([’”:?!.,)]*)$/u))
  // A highlight must refer to the topic, even when the last words are short.
  const index = parts.findIndex((m) => m && (
    typeof mark === 'string' ? m[2].toLowerCase() === mark.toLowerCase() : important.test(m[2])
  ))
  if (mark && index >= 0) {
    const [, before, word, after] = parts[index]
    words[index] = before + ring(word) + after
  }
  if (!editorial || words.length < 2) return words.join(' ')
  return (
    words.slice(0, divide).join(' ') +
    ' <span class="serif">' +
    words.slice(divide).join(' ') +
    '</span>'
  )
}

const covers = {
  'generative-engine-optimisation': 'blue',
  'local-seo-for-small-businesses': 'building',
  'video-script-writing': 'photoshoot',
  'website-redesign-checklist': 'design',
  'measuring-seo-performance': 'office',
  'b2b-case-study-writing': 'book',
  seo: 'building',
  'seo/geo': 'blue',
  technical: 'computer',
  aeo: 'book',
  local: 'market',
  brand: 'fashion',
  'content-creation': 'editorial-still',
  'web-development': 'studio-still',
  'e-commerce': 'shelves',
  shopify: 'retail-still',
  wordpress: 'computer',
}
export function cover(slug) {
  const key = slug.split('/').at(-1)
  const series = slug.includes('/seo/')
    ? ['light', 'glass', 'building', 'office', 'market', 'blue', 'home', 'paper']
    : slug.includes('content-creation')
      ? ['craft', 'book', 'design', 'fashion', 'photoshoot', 'paper', 'chef']
      : ['studio', 'computer', 'design', 'office', 'shelves', 'atelier', 'studio-still']
  return (
    covers[slug.replace('services/', '')] ||
    covers[key] ||
    series[
      Array.from(key).reduce((sum, c) => ((sum * 31) % 991) + c.charCodeAt(0), 0) % series.length
    ]
  )
}

export function gallery(names, img) {
  return `<div class="spread" aria-hidden="true">${names.map((n, i) => `<div>${img(n, '', i < 2)}</div>`).join('')}</div>`
}
