import { cardTitle, scrollCue, ring, headline, cover, gallery } from './motion.mjs'
import { campaigns, studio, results, serviceFilms } from './stories.mjs'
import { readFileSync } from 'node:fs'
import { languages, labels, services, workArt, faq } from './copy.mjs'

export const origin = 'https://aureliumstudio.com'
const calendar = 'https://cal.com/aureliumstudio/30min'
export const pages = Object.assign(
  {},
  ...Object.keys(languages).map((l) =>
    JSON.parse(readFileSync(new URL('../content/' + l + '.json', import.meta.url))),
  ),
)
Object.assign(pages['/'], {
  title: 'SEO, GEO, Content and Web Development | Aurelium Studio',
  desc: 'Visitors leaving without getting in touch? Aurelium Studio helps customers find you on Google and in AI search, understand your offer and make an enquiry.',
})
pages['/services/seo/geo'].title = 'GEO Services for AI Search'
pages['/services/seo/geo'].desc = 'See what AI assistants say when buyers ask about your business. Trace the sources, fix inaccurate details and measure changes over time.'
pages['/sitemap'] = {
  title: 'Site map',
  desc: 'Browse all services, articles and projects from Aurelium Studio.',
  lang: 'en',
  slug: 'sitemap',
}
const esc = (x) =>
  String(x ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const tag = (url, title, cl = '') => `<a href="${esc(url)}" class="${cl}">${esc(title)}</a>`
const flat = (items, fn) => items.map(fn).join('')
const img = (name, alt = '', instant = false) =>
  `<img src="/assets/${name}.webp" alt="${esc(alt)}" decoding="async" ${instant ? 'fetchpriority="high"' : 'loading="lazy"'}>`
function linkFor(lang, slug) {
  const p = '/' + [lang === 'en' ? '' : lang, slug].filter(Boolean).join('/')
  return pages[p] ? p : '/' + slug
}
const projects = [
  ...Object.keys(results),
  'aurelium-studio',
  ...Object.keys(workArt).filter((k) => !results[k] && k !== 'aurelium-studio'),
]
const longReads = Object.entries(pages).filter(([, d]) => d.kind === 'guide')
const details = Object.entries(pages).filter(([, d]) => d.kind === 'detail')
const concept = (k) => !pages['/work/' + k].brief && k !== 'aurelium-studio'
const chapters = ['seo', 'content-creation', 'web-development']
const category = (d) =>
  chapters.find((x) => d.slug.includes('/' + x + '/')) ||
  {
    'insights/small-business-seo-foundations': 'seo',
    'insights/website-motion-without-friction': 'web-development',
  }[d.slug] ||
  'content-creation'
const shorten = (s) => s.replace(/ services$/i, '')
const prose = (body) => `<div class="prose">${body}</div>`
const questions = (items) =>
  `<div class="questions">${flat(items, ([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)}</div>`
const heading = (title, copy = '', link = '', type = 'h1') =>
  `<div class="heading wrap"><${type}>${title}</${type}>${copy || link ? `<div class="intro"><p>${esc(copy)}</p>${link}</div>` : ''}</div>`
const rows = (items) =>
  `<div class="rows">${flat(items, ([title, copy]) => `<div class="row" data-reveal><h3>${esc(title)}</h3><p>${esc(copy)}</p></div>`)}</div>`
const section = (name, body, cl = '') =>
  `<section class="wrap columns block ${cl}"><h2 data-reveal>${name}</h2><div>${body}</div></section>`

export function render(route) {
  const page = pages[route] || {
    lang: 'en',
    slug: 'missing',
    title: 'Page not found',
    desc: 'Explore Aurelium Studio.',
  }
  const { lang, slug } = page,
    L = labels[lang],
    en = lang === 'en',
    href = (s) => linkFor(lang, s),
    home = href('')
  const go = (s, t, cl = 'button button-outline') => tag(href(s), t, cl)
  const contact = (t = L.start, cl = 'button', s = '') => tag(href('contact') + s, t, cl)
  const book = (cl = 'button') => tag(calendar, L.book, cl)
  const logo = `<a class="logo" aria-label="Aurelium Studio" href="${home}">aurelium</a>`
  const nav = flat(
    ['services', 'work', 'about', 'insights'],
    (k) =>
      `<a href="${href(k)}"${slug.split('/')[0] === k ? ' aria-current="page"' : ''}>${en ? { services: 'What we do', work: 'Work', about: 'About us', insights: 'Insights' }[k] : L[k]}</a>`,
  )
  const sName = (i) =>
    en
      ? services[i].name
      : [
          'SEO',
          'GEO',
          pages[href('services/' + services[2].slug)].name,
          pages[href('services/' + services[3].slug)].name,
        ][i]
  function guideRow([url, d], reveal = false) {
    const read = { en: 'Read now', fr: 'Lire', it: 'Leggi', de: 'Lesen', nl: 'Lees', ru: 'Читать' }[
      lang
    ]
    return `<a class="guide-link journal-row" href="${url}" data-topic="${category(d)}" ${reveal ? 'data-reveal' : ''}>
       <span class="post-kind">${en ? 'Blog Post' : L.insights}</span><h3>${headline(esc(d.name), false)}</h3><small data-kind="${en ? 'Blog Post' : L.insights}">${esc(d.minutes)}</small>
       <span class="button">${read}</span><div aria-hidden="true" class="hover-shot">${img(cover(d.slug))}</div></a>`
  }
  const experience = studio({
    panel,
    guideRow,
    lang,
    en,
    L,
    href,
    go,
    tag,
    esc,
    flat,
    img,
    pages,
    sName,
    book,
    contact,
    logo,
    projects,
    concept,
    origin,
  })
  const login = tag('https://auth.aureliumstudio.com/internal/login', 'Login', 'login-link')
  const header = `<header class="mast wide">${logo}<nav id="navigation" data-title="${L.menu}">${experience.nav()}${tag(slug ? href('contact') : '#contact', en ? 'Connect' : L.contact, 'mobile-contact')}${login}</nav><div class="actions">${tag(slug ? href('contact') : '#contact', en ? 'Connect' : L.contact, 'connect')}<button class="menu" type="button" aria-expanded="false" aria-controls="navigation" data-close="${L.close}">${L.menu}</button></div></header>`
  const otherRoutes = Object.entries(languages).filter(([l]) => pages[linkFor(l, slug)]?.lang === l)
  const languagePrompt = {
    en: 'Choose your language', fr: 'Choisir la langue', de: 'Sprache wählen',
    nl: 'Kies je taal', it: 'Scegli la lingua', ru: 'Выбрать язык',
  }[lang]
  const footer = `<footer class="site-end"><div class="wide">
 <div class="foot-map"><p>${en ? 'Keep Exploring…' : L.what}</p><nav>${nav}${go('contact', en ? 'Connect' : L.contact, '')}${login}</nav>
 <div class="foot-legal">${flat(services, (service, i) => go('services/' + service.slug, en && i === 3 ? 'Web development' : sName(i), ''))}${go('privacy', en ? 'Privacy policy' : L.privacy, '')}${en ? tag('/editorial-policy', 'Editorial policy') + tag('/sitemap', 'Sitemap') : ''}</div>
 <details class="languages"><summary><span>${languagePrompt}</span></summary><div class="locales">${flat(Object.entries(languages), ([l, title]) => `<a lang="${l}" hreflang="${l}" href="${pages[linkFor(l, slug)]?.lang === l ? linkFor(l, slug) : linkFor(l, '')}" ${l === lang ? 'aria-current="true"' : ''}>${title}</a>`)}</div></details></div>
 <div class="foot-base"><button type="button" data-top>${{ en: 'Back to top', de: 'Nach oben', it: 'Torna su', nl: 'Naar boven', fr: 'Haut de page', ru: 'Наверх' }[lang]}</button><span>© ${new Date().getFullYear()}</span>${logo}</div></div></footer>`
  const [hello, back, next, review, sourceLabel] = {
    en: ['Hi! Tell us a little about your project so we can get back to you.', 'Back', 'Next', 'Review your answers', 'How did you hear about us?'],
    fr: ['Bonjour ! Parlez-nous de votre projet pour que nous puissions vous répondre.', 'Retour', 'Suivant', 'Vérifiez vos réponses', 'Comment nous avez-vous connus ?'],
    de: ['Hallo! Erzählen Sie uns von Ihrem Projekt, damit wir uns bei Ihnen melden können.', 'Zurück', 'Weiter', 'Antworten prüfen', 'Wie haben Sie uns gefunden?'],
    nl: ['Hallo! Vertel ons over je project, dan nemen we contact op.', 'Terug', 'Volgende', 'Controleer je antwoorden', 'Hoe heb je ons gevonden?'],
    it: ['Ciao! Raccontaci il tuo progetto per permetterci di ricontattarti.', 'Indietro', 'Avanti', 'Controlla le risposte', 'Come ci hai trovato?'],
    ru: ['Здравствуйте! Расскажите о проекте, и мы свяжемся с вами.', 'Назад', 'Далее', 'Проверьте ответы', 'Как вы нас нашли?'],
  }[lang]
  function briefForm(stepped) {
    return `   <form id="project" action="/api/contact" method="post" data-error="${L.error}">
   <label>${en && stepped ? 'First name' : L.name}<input autocomplete="name" required name="name" maxlength="100" pattern=".*\\S.*"></label>
   <label>${L.email}<input autocomplete="email" type="email" name="email" maxlength="240" required></label>
   <label>${en ? 'Website or company' : L.company} <small>${L.optional}</small><input autocomplete="organization" name="company" maxlength="200"></label>
   <fieldset><legend>${L.type} <small>${L.optional}</small></legend><div class="options">${flat(['seo', 'GEO', 'content-creation', 'web-development', 'other'], (v, i) => `<label><input type="checkbox" name="service" value="${v}"><span>${i === 4 ? L.other : i === 3 && en ? 'Website' : sName(i)}</span></label>`)}</div></fieldset>
   <label>${en ? 'What would you like to change?' : L.message}<textarea rows="3" required name="project" maxlength="4000"></textarea></label>
   <label>${sourceLabel} <small>${L.optional}</small><input name="referral" maxlength="150"></label>
   <input class="honey" tabindex="-1" aria-hidden="true" autocomplete="off" name="website">
   <div class="send-brief"><p class="fineprint">${L.use} ${go('privacy', L.privacy)}</p>
   <button type="submit" class="button">${L.submit}</button></div><p role="alert"></p></form>
   <div id="sent" tabindex="-1" hidden><h2>${L.success}</h2><p>${L.thanks}</p>${go('work', L.allWork)}</div>`
  }
  function exploreServices() {
    const heading = {
      en: 'Explore our services', de: 'Unsere Leistungen', it: 'Scopri i nostri servizi',
      fr: 'Découvrez nos services', nl: 'Ontdek onze diensten', ru: 'Наши услуги',
    }[lang]
    const links = services.map((s, i) => [href('services/' + s.slug), sName(i), serviceFilms[i]])
      .filter(([url]) => url !== route)
    return `<section class="explore-services" id="explore-services">
      <figure class="service-backdrop" aria-hidden="true">${img('opening')}${flat(links, ([,,film]) => img(film + '-still'))}</figure>
      <div class="wide">
      <h2 class="extended">${heading}</h2>
      <nav aria-label="${heading}">${flat(links, ([url, label]) =>
        `<a href="${url}"><span>${esc(label)}</span></a>`)}</nav>
    </div></section>`
  }

  const cta = () => {
    const focus = slug.startsWith('services/seo/geo') ? 'GEO' : slug.split('/')[1]
    const prompt = { seo: 'Which searches should lead to your website?', GEO: 'What should AI know about your business?', 'content-creation': 'What do buyers ask before they call?', 'web-development': 'What should visitors be able to do on your site?' }
    return `${slug ? exploreServices() : ''}<section class="wide conversation" id="contact">
      <h2 class="extended" data-words>${en ? prompt[focus] || (!slug ? 'What can we build together?' : 'What would you like to fix first?') : L.start}</h2>
      <div class="contact-choices" data-focus="${esc(focus || '')}" data-reveal>
        <div class="speech"><span class="studio-badge" aria-hidden="true">aurelium</span>${hello}</div>
        ${briefForm(true)}
        <div class="step-controls" hidden><div class="progress-dots" role="progressbar" aria-label="${L.start}"></div>
          <button type="button" class="back-step">${back}</button>
          <button type="button" class="next-step" aria-label="${next}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8" fill="none" stroke="currentColor"/></svg></button></div>
        <div class="review-brief" hidden tabindex="-1"><h3>${review}</h3><dl></dl></div>
      </div>${!slug ? `<div class="other-contact">${book('button button-outline')}${tag(href('contact') + '#contact', en ? 'Send a message' : L.contact, 'button button-outline')}</div>` : ''}</section>`
  }
  const share = () =>
    `<div class="share"><button type="button" data-share>${{ en: 'Share', fr: 'Partager', it: 'Condividi', de: 'Teilen', nl: 'Delen', ru: 'Поделиться' }[lang]}</button><button type="button" data-copy data-url="${origin + route}" data-done="${{ en: 'Copied', fr: 'Copié', it: 'Copiato', de: 'Kopiert', nl: 'Gekopieerd', ru: 'Скопировано' }[lang]}">${{ en: 'Copy URL', fr: 'Copier le lien', it: 'Copia URL', de: 'URL kopieren', nl: 'Kopieer URL', ru: 'Копировать' }[lang]}</button></div>`
  const cue = (id) => scrollCue(L.what).replace('#services', '#' + id)
  function panel(label, inner, action) {
    return `<button class="open-filters" type="button" aria-haspopup="dialog">${label} <span data-filter-count>0</span></button><dialog class="sorting" aria-label="${label}"><header><strong>${logo}</strong><button type="button" class="dismiss" aria-label="${L.close}">×</button></header><p>${label}</p><div class="sort-body"><h2>${action}</h2><div>${inner}</div></div><div class="sort-actions"><button class="button button-outline reset-filter">${L.all}</button><button class="button apply-filter">${action} <span data-matches></span></button></div></dialog>`
  }
  function directory() {
    return `<section class="wrap block offerings" id="services"><div class="section-title"><h2 data-reveal>${en ? `What we ${ring('do')}.` : L.what}</h2>${slug !== 'services' ? go('services', L.allServices) : ''}</div>
  <div class="offer-content"><div class="offer-art" data-reveal>${flat(services, (s) => img(s.image))}</div>
   <div class="offer-list">${flat(services, (s, i) => `<a data-image="${i}" href="${href('services/' + s.slug)}"><h3>${esc(sName(i))}</h3><p>${esc(en ? ['People search for our services but can’t find us on Google.', 'AI assistants leave us out or get our details wrong.', 'Visitors read the page but still have questions.', 'Our site is slow or hard to use on a phone.'][i] : pages[href('services/' + s.slug)].lead)}</p></a>`)}</div>
  </div></section>`
  }
  function workTile(k, large = false) {
    const d = pages['/work/' + k],
      [art, service, line] = workArt[k]
    return `<a class="tile ${large ? 'feature' : ''}" href="/work/${k}" data-reveal lang="en" data-type="${concept(k) ? 'concept' : 'case'}">
   <div class="picture">${campaigns[k] ? experience.loop(campaigns[k]) : img(art)}</div><div class="tile-note"><h3>${cardTitle(esc(k === 'aurelium-studio' ? 'Aurelium Studio' : d.label))}</h3><span>${esc(concept(k) ? 'Studio concept' : service)}</span></div>
   ${large ? `<p>${esc(line || d.lead)}</p>` : ''}</a>`
  }
  const selected = () =>
    `<section class="wrap block"><div class="section-title"><h2 data-reveal>${en ? `Selected ${ring('work')}.` : L.selected}</h2>${go('work', L.allWork)}</div><div class="work-grid">${projects
      .slice(0, 2)
      .map((k) => workTile(k, true))
      .join('')}</div></section>`
  function storyCards(arr) {
    return `<div class="story-grid">${flat(arr, ([url, d]) => `<a href="${url}" data-reveal><div class="story-photo">${img(cover(d.slug))}</div><p class="category">${en ? 'Blog Post' : L.insights}</p><h3>${headline(esc(d.name), false)}</h3><small>Aurelium Studio &nbsp; ${esc(d.minutes)}</small></a>`)}</div>`
  }
  const related = (arr) =>
    arr.length
      ? section(
          L.insights,
          (page.kind === 'guide'
            ? storyCards(arr.slice(0, 3))
            : arr.map((v) => guideRow(v)).join('')) +
            go('insights', L.guides, 'button button-outline more'),
          'related',
        )
      : ''
  const faqSection = (q = faq) =>
    section('Common <span class="accent">questions.</span>', questions(q), 'faqs')
  function serviceExample(index) {
    const { story: d, example } = services[index]
    const video = d.video === 'stay'
      ? `<video class="loop" muted playsinline loop aria-hidden="true" preload="none" poster="/assets/seaside.webp" data-src="/assets/stay.mp4"></video>`
      : experience.loop(d.video)
    return `<section class="wide showcase">
      <div><h2 class="extended" data-words>${esc(en ? d.title : L.selected)}</h2>
      <div class="story-media" data-reveal>${video}<button class="button pause-scene" data-play="${L.play}" data-pause="${L.pause}">${L.pause}</button></div></div>
      <div class="showcase-details"><div class="showcase-detail story-media" data-reveal>${experience.loop(campaigns[example])}</div>
      <div class="showcase-copy"><p class="category">${en ? (index === 3 ? 'In-house project' : 'Project example') : sName(index)}</p>
      <h3>${esc(d.name)}${en ? ` <span aria-hidden="true">•</span> <span class="serif">${esc(d.copy)}</span>` : ''}</h3>
      ${tag('/work/' + example, en ? d.link : L.work, 'button')}</div></div>
      <div class="showcase-tail" aria-hidden="true">${img(d.inset)}</div>
    </section>`
  }
  function serviceStory(s, index) {
    const d = s.story
    return serviceExample(index) +
      `<section class="process"><div class="wide"><h2 class="extended" data-words>${esc(d.process)}</h2>
      <div class="process-steps">${flat(d.phases, ([title, text], i) =>
        `<div data-reveal><span>0${i + 1}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`)}</div></div></section>` +
      `<section class="wide scope"><div class="story-media" data-reveal>${img(d.art)}</div><div>
       <h2 class="extended" data-words>What’s included?</h2>${rows(s.steps)}</div></section>` +
      `<section class="statement terms"><h2 class="extended" data-words>${esc(d.question)}</h2><p data-reveal>${esc(d.answer)}</p>
      <h2 class="extended" data-words>What affects the price?</h2><p data-reveal>${esc(d.cost)}</p></section>`
  }
  // From the visitor’s first question to the finished design.
  function projectSequence(index) {
    const { story: d, example } = services[index]
    const steps = [
      [
        ['seaside', 'Where can we stay on the coast?'],
        ['coast', 'Can we bring our dog?'],
        ['inn', 'Which nights are available?'],
      ],
      [
        ['market', 'What can we learn from our stores?'],
        ['research', 'Where does the data come from?'],
        ['field', 'How do we compare sales by region?'],
      ],
      [
        ['yoga', 'Can a beginner join?'],
        ['stillness', 'What happens in the first class?'],
        ['calm', 'Which class fits my week?'],
      ],
      [
        ['atelier', 'Who will work on my website?'],
        ['coding', 'How will it work on a phone?'],
        ['folio', 'How do I start a project?'],
      ],
    ][index]
    return `<section class="project-sequence chapter-${index}">
      <div class="project-stage"><div class="wide chapter-heading">
        <h2 class="extended" data-words>${esc(d.name)}</h2>
        ${tag('/work/' + example, d.link, 'button button-outline')}
      </div>
      <div class="project-strip"><div class="project-track">
        ${flat(steps, ([file, text], i) => `<figure>
          <div>${i > 0 && file !== 'coast' ? experience.loop(file) : img(file)}</div>
          <figcaption><span>0${i + 1}</span>${esc(text)}</figcaption>
        </figure>`)}
      </div></div>
      <div class="chapter-meter wide" aria-hidden="true"></div>
      </div>
    </section>`
  }
  function servicePage() {
    const index = services.findIndex((s) => 'services/' + s.slug === slug),
      s = services[index]
    const art = cover(slug)
    const group = slug.split('/')[1]
    const more = details.filter(
      ([, d]) => d.lang === lang && d.slug.startsWith('services/' + group + '/') && d.slug !== slug,
    )
    const text = en && s ? s.intro : page.lead
    const control = contact(
      en ? ['Discuss your SEO', 'Check your AI visibility', 'Plan your content', 'Get a project estimate'][index] || 'Discuss your project' : L.start,
      'button',
      '?service=' + encodeURIComponent(index === 1 ? 'GEO' : group),
    )
    const title =
      en && s
        ? [
            `Turn Google ${ring('searches')} <span class="serif">into enquiries.</span>`,
            `Help AI assistants <span class="serif">describe your ${ring('business')} accurately.</span>`,
            `Write for the ${ring('people')} <span class="serif">who buy from you.</span>`,
            `A ${ring('website')} <span class="serif">that makes it easy to get in touch.</span>`,
          ][index]
        : headline(esc(page.name))
    const focus = group === 'seo' ? (/aeo|technical/.test(slug) ? 1 : 0) : group === 'content-creation' ? 2 : 3
    const shots = [
      ['seaside', 'home', 'coast'],
      ['blue', 'office', 'glass'],
      ['paper', 'book', 'editorial-still'],
      ['computer', 'studio', 'design'],
    ]
    const intro = `<div class="intro"><p>${esc(text)}</p>${control}</div>`
    const main = s
      ? `<header class="solution-film"${index < 2 ? ' data-graphic="' + serviceFilms[index] + '"' : ''}>${experience.loop(serviceFilms[index])}<div class="service-head"><p class="topic">${esc(sName(index))}</p><h1>${title}</h1>${control}</div>${cue('overview')}<button class="button pause-scene" data-play="${L.play}" data-pause="${L.pause}">${L.pause}</button></header>
    <section class="statement" id="overview"><h2 class="extended" data-words>${esc(en ? s.headline : page.name)}</h2><p data-reveal>${esc(text)}</p></section>`
      : `<header class="service-head floated"><div class="context-links">${go('services', L.services, '')}${go('services/' + group, sName(group === 'seo' ? 0 : group === 'content-creation' ? 2 : 3), '')}</div><div><h1>${title}</h1>${intro}</div>${cue('overview')}${gallery([art, campaigns[services[focus].example], shots[focus].find((n) => n !== art)], (n, alt, high) => Object.values(campaigns).includes(n) ? experience.loop(n) : img(n, alt, high))}</header><div id="overview"></div>`
    return (
      main +
      (en && s ? serviceStory(s, index) :
        `<div class="wrap reading service-copy"><aside>${go('services', L.allServices)}</aside>${prose(page.body)}</div>` +
        (page.deliverables?.length ? section(en ? 'What you get.' : L.services, rows(page.deliverables)) : '') +
        (s ? serviceExample(index) : en ? projectSequence(focus) : '')) +
      experience.invitation() +
      (more.length
        ? section(
            L.services,
            `<div class="deck-controls"><svg aria-hidden="true" viewBox="0 0 50 41"><path pathLength="1" d="M3 2Q31 6 44 35M31 26 44 35 43 18"/></svg><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button></div><div class="directory-links">${flat(more, ([url, d]) => `<a href="${url}"><span>${esc(shorten(d.name))}</span>${img(cover(d.slug))}</a>`)}</div>`,
            'service-deck',
          )
        : '') +
      (page.faqs?.length ? faqSection(page.faqs) : '') +
      (!en
        ? section(L.readEn, tag('/' + slug, pages['/' + slug].name, 'button button-outline'))
        : '') +
      related(longReads.filter(([, d]) => d.lang === lang && category(d) === group).slice(0, 2))
    )
  }
  function casePage() {
    const k = slug.split('/')[1],
      [art, service, line] = workArt[k]
    const matching = services.filter((s) => s.example === k)
    const note = concept(k)
      ? 'Studio concept. The brief and any figures are illustrative.'
      : page.brief
        ? results[k]
          ? 'Reported figures and quotations have not been independently verified. Visuals are illustrative.'
          : 'Illustrative case study. The figures are examples, not verified results.'
        : 'In-house project.'
    const clip =
      results[k]?.clip || { 'fashion-collection-launch': 'editorial', 'aurelium-studio': 'studio' }[k]
    const photo = clip
      ? experience.loop(clip) +
        `<button class="button pause-scene" data-play="Play" data-pause="Pause">Pause</button>`
      : img(art, '', true)
    const study = {
      'patel-sons-heating': ['home', 'Boiler repairs', 'Request a visit', 'rust'],
      'fashion-collection-launch': ['editorial', 'The collection', 'Find your fit', 'rose'],
      'lumen-creative': ['design', 'Studio notes', 'Meet the team', 'lime'],
      'ember-oak': ['service', 'This evening', 'Book a table', 'rust'],
      'greenleaf-supplies': ['shelves', 'The catalogue', 'Find supplies', 'lime'],
      'harlow-pike-legal': ['office', 'The practice', 'Meet a partner', 'ink'],
      'meridian-health-tech': ['computer', 'Patient care', 'Read the report', 'sky'],
      'castellan-software': ['coding', 'The platform', 'See a demo', 'ink'],
      'content-workspace': ['book', 'Field notes', 'Read the issue', 'rose'],
      'retail-discovery': ['retail', 'In store', 'Browse the range', 'rust'],
      'local-appointments': ['office', 'Your first visit', 'Find a time', 'sky'],
      'saas-answers': ['data', 'Product guide', 'View features', 'lime'],
      'dentist-treatment-enquiries': ['building', 'Your first visit', 'Meet the team', 'sky'],
      'estate-agent-valuation': ['office', 'Your home', 'Book a valuation', 'ink'],
      'furniture-modular-sofas': ['home', 'Make it fit', 'Plan your sofa', 'rose'],
      'furniture-trade-showroom': ['sofa', 'For designers', 'Order samples', 'rust'],
      'hvac-local-dispatch': ['radiator', 'Home repairs', 'Check coverage', 'sky'],
      'landscaping-design-build': ['plants', 'Outdoor spaces', 'Book a survey', 'lime'],
      'landscaping-seasonal-routes': ['home', 'Garden care', 'Plan a visit', 'ink'],
      'restaurant-neighbourhood-bookings': ['chef', 'Dinner tonight', 'Reserve a table', 'rose'],
      'restaurant-private-events': ['glass', 'Private dining', 'Plan an event', 'rust'],
      'saas-onboarding-activation': ['research', 'Getting started', 'Create a report', 'sky'],
    }[k]
    const chapters = page.body.split('</section>')
    if (chapters.length > 2) {
      const at = Math.floor((chapters.length - 1) / 2)
      const [file, name, action, tone] = study || []
      const media = ['editorial', 'coding', 'retail', 'data', 'research'].includes(file)
        ? experience.loop(file) : file ? img(file) : ''
      const insert = campaigns[k]
        ? experience.loop(campaigns[k]) + '<button class="button pause-scene" data-play="Play" data-pause="Pause">Pause</button>'
        : study ? `<div class="study ${tone}" aria-hidden="true">
            <div>${media}</div><div><b>${esc(name)}</b>${img(art)}<span>${esc(action)}</span></div>
          </div>` : img(art)
      chapters[at] = `<div class="panorama expand cutaway">${insert}</div>` + chapters[at]
    }
    const focus = {
      'estate-agent-valuation': 'seller', 'harlow-pike-legal': 'Partners',
      'lumen-creative': 'Rules', 'meridian-health-tech': 'Report',
      'greenleaf-supplies': 'Decision', 'salt-anchor-inn': 'room',
      'saas-onboarding-activation': 'demo', 'fashion-collection-launch': 'fabric',
      'furniture-modular-sofas': 'sofas', 'restaurant-private-events': 'briefs',
      'landscaping-design-build': 'garden', 'landscaping-seasonal-routes': 'local',
      'local-appointments': 'booking', 'northfield-analytics': 'shortlist',
      'dentist-treatment-enquiries': 'dental', 'furniture-trade-showroom': 'trade',
      'saas-answers': 'answers', 'ember-oak': 'book',
    }
    const narrative = chapters.join('</section>')
    return `<div class="wrap case-head"><header class="editorial-head"><div class="eyebrow"><div><b>Project</b><p>${results[k] ? 'Reported case study' : concept(k) ? 'Studio concept' : page.brief ? 'Illustrative case study' : 'In-house project'}</p></div><div><b>Services</b><p>${esc(service)}</p></div>${share()}</div><h1>${esc(page.label)} <span class="serif case-deck">${headline(esc(results[k]?.title || line || page.name), focus[k] || true, false)}</span></h1></header><div class="panorama expand">${photo}${k === 'salt-anchor-inn' ? '<button class="button openfilm">Watch film <span>00:30</span></button>' : ''}</div></div>
   ${k === 'salt-anchor-inn' ? experience.film(true) : ''}
   <article class="wrap reading narrative"><aside><p>${note}</p>${flat(matching, (s) => go('services/' + s.slug, s.name, 'button button-outline case-service'))}${go('work', 'All work')}</aside>${prose((page.brief ? '<p>' + esc(page.brief) + '</p>' : '') + narrative)}</article>
   ${k === 'aurelium-studio' ? experience.evidence() : experience.outcome(k)}
   ${cta()}<section class="more-projects wide"><h2 class="extended" data-words>More projects</h2><div class="story-grid">${flat([1, 2, 3], (i) => workTile(projects[(projects.indexOf(k) + i) % projects.length]))}</div></section>`
  }
  function editorialCover(story, controls = false) {
    const key = story.slug.split('/').at(-1)
    const match = [
      [/generative|geo-|ai-|answer-engine/, 'field'],
      [/technical|speed|wordpress|coding|performance|developer/, 'coding'],
      [/report|audit|measuring|analytics|research/, 'research'],
      [/script|film|video/, 'filming'],
      [/social-media|instagram|social-content/, 'calm'],
      [/brand|storytelling|content-strategy|copywriting/, 'production'],
      [/brief|collaboration|planning|design-process/, 'workshop'],
      [/redesign|website-motion|portfolio|web-design/, 'folio'],
      [/local-seo|hotel/, 'inn'],
      [/retail|shopify|store|commerce/, 'retail'],
    ].find(([pattern]) => pattern.test(key))
    if (!match) return img(cover(story.slug), '', true)
    return experience.loop(match[1]) + (controls
      ? `<button class="button pause-scene" data-play="${L.play}" data-pause="${L.pause}">${L.pause}</button>` : '')
  }
  function insights() {
    const group = slug.split('/')[1]
    const guides = longReads.filter(([, d]) => d.lang === lang && (!group || category(d) === group))
    const sections = flat(['', ...chapters], (ch) =>
      tag(
        href('insights' + (ch ? '/' + ch : '')),
        !ch ? L.all : sName(ch === 'seo' ? 0 : ch === 'content-creation' ? 2 : 3),
        (group || '') === ch ? 'current' : '',
      ),
    )
    const [pick, story] = guides[0]
    return `<div class="wide journal">
      <header class="issue"><time></time><h1><span>${group ? headline(esc(page.name), true, false) : ring(L.insights)}</span><strong>aurelium</strong></h1></header>
      <div class="topic-bar"><nav class="filters">${sections}</nav>${panel('Filters', `<nav class="topic-filter">${sections}</nav>`, L.insights)}</div>
      <section class="editor-choice"><h2 class="extended" data-words>${en ? 'Editor’s Pick' : L.selected}</h2><a href="${pick}"><div class="panorama expand">${editorialCover(story)}</div><div class="pick-copy"><p class="category">${en ? 'Blog Post' : L.insights}</p><h2>${headline(esc(story.name), false)}</h2><small>Aurelium Studio &nbsp; ${esc(story.minutes)}</small></div></a></section>
      ${storyCards(guides.slice(1, 4))}
      <div class="library"><div class="browse-title"><h2 class="extended" data-words>${en ? 'Explore More' : L.guides}</h2><input type="search" id="search" aria-label="${L.search}" placeholder="${L.search}"></div>
      <div class="browse-results"><p id="empty" hidden role="status">${L.none}</p>${guides.map((v) => guideRow(v, true)).join('')}<button class="button show-guides">${en ? 'Load more' : L.guides}</button></div></div></div>`
  }
  function guide() {
    const list = page.related.map((p) => [p, pages[p]]).filter(([, v]) => v?.kind === 'guide')
    return `<article class="wrap article"><header class="reader-head"><div class="reader-title"><h1>${headline(esc(page.name))}</h1><div class="byline">${go('insights', L.insights, '')}<span>${esc(page.minutes)}</span></div></div>${share()}<div class="author">${img('studio')}<div>${en ? 'Written by<br>' : ''}${go('about', 'Aurelium Studio', '')}</div></div></header>
  <div class="panorama expand">${editorialCover(page, true)}</div><p class="standfirst" data-reveal>${esc(page.lead)}</p>
  <div class="reading"><aside class="contents"><nav>${flat([...page.body.matchAll(/<section id="(.*?)"><h2>(.*?)<\/h2>/g)], ([, id, text]) => `<a href="#${esc(id)}">${text}</a>`)}</nav>${go('insights', L.guides)}</aside>${prose(page.body)}</div></article>${related(list)}`
  }
  function about() {
    const content = en
      ? [
          [
            'Who we work with',
            [
              'We work with founders, marketing teams and agencies. For a local restaurant, a valuable enquiry might be a private dinner for twenty. For a software company, it might be a demo with someone who can make a buying decision. We start by asking what counts for you.',
            ],
          ],
          [
            'How a project runs',
            [
              'We ask for the last few questions your sales team heard before a customer said yes. Then we try to answer them using only what a visitor can find online.',
              'Together we choose one journey to improve. You see the proposed copy, design or search fixes and can try them on a phone before anything goes live.',
              'After launch we check which visitors reached the right page, who got in touch and which enquiries were worth your time. That guides the next round of work.',
            ],
          ],
          [
            'For agencies',
            [
              'We can deliver research, copy or development under your name. We agree on reporting, confidentiality and client contact before you share the brief.',
            ],
          ],
        ]
      : page.about
    return (
      `<section class="agency-hero"><div class="question-line"><p class="topic">${L.about}</p><h1>${en ? `Meet Aurelium ${ring('Studio')}. <span class="serif">How we work with you.</span>` : headline(esc(page.name))}</h1></div>${contact()}${cue('overview')}</section><div class="statement" id="overview"><h2 class="extended" data-words>${en ? 'We’re an independent team working across search, editorial and web development.' : esc(page.lead)}</h2></div>` +
      gallery(['atelier', 'workshop', 'design'], (n) => n === 'workshop' ? experience.loop(n) : img(n)) +
      flat(content, ([title, paras]) =>
        section(
          esc(title),
          `<div class="essay">${flat(paras, (p) => '<p>' + esc(p) + '</p>')}</div>`,
        ),
      ) +
      (en ? experience.process() + projectSequence(3) : '') + selected()
    )
  }

  function enquiry() {
    const data = pages[href('contact')]
    const title = en
      ? slug
        ? `Tell us what <span class="serif">${ring('you')} need.</span>`
        : `What’s your ${ring('next')} project?`
      : headline(esc(data.name))
    const hero = slug
      ? `<header class="contact-hero wide"><div class="question-line"><p class="topic">${en ? 'Connect' : L.contact}</p><h1>${title}</h1></div>${tag('#contact', en ? 'Get in touch' : L.start, 'button')}</header>`
      : ''
    return (
      hero +
      `<div class="wrap enquiry" id="contact"><div id="booking" data-reveal>${!slug ? `<h2>${title}</h2>` : en ? '<h2>Get in touch.</h2>' : ''}
   <p>${esc(en ? 'Tell us what you want your website to do better. We’ll reply with a starting point and what we’d need to quote for the work.' : data.lead)}</p>
   <div class="booking">${book('button button-outline')}<p>${esc(en ? 'Prefer a conversation? Choose a time for a free 30-minute call.' : data.booking)}</p></div></div>
   ${briefForm(false)}</div>`
    )
  }
  function policy() {
    if (slug === 'sitemap')
      return (
        heading('Site <span class="accent">map.</span>') +
        flat(['', 'services', 'work', 'insights'], (kind) =>
          section(
            kind ? L[kind] : 'Studio',
            `<div class="directory-links">${flat(
              Object.entries(pages).filter(
                ([, v]) =>
                  v.lang === 'en' && (kind ? v.slug.startsWith(kind + '/') : !v.slug.includes('/')),
              ),
              ([k, v]) => tag(k, v.label || v.name || v.title),
            )}</div>`,
          ),
        )
      )
    const privacy = en
      ? `<h2>Project enquiries</h2><p>We use your name, email address, project details and any company or referral information you provide to answer your enquiry. We store enquiries in a private database. Please keep sensitive details out of the form.</p><h2>Scheduling a call</h2><p>When you follow our booking link, Cal.com handles availability, booking details and confirmations under its <a href="https://cal.com/privacy">privacy policy</a>.</p><h2>Cookies and media</h2><p>This site serves its fonts and video from our own server. It uses no advertising or analytics cookies.</p><h2>Your information</h2><p>To ask about, update or delete a previous enquiry, contact us using the same email address so we can identify your message.</p>`
      : `<p>${esc(page.lead.split(/(?<=[.?!])\s+/)[0])}</p><p>${go('contact', L.contact)} &nbsp; ${tag('https://cal.com/privacy', 'Cal.com · ' + L.privacy, 'button button-outline')}</p>${tag('/privacy', L.readEn, 'button button-outline')}`
    return `<article class="wrap policy"><h1>${en ? (slug === 'privacy' ? 'Privacy' : 'Editorial policy') : esc(page.name)}</h1>${prose(slug === 'privacy' ? privacy : page.body)}</article>`
  }
  function main() {
    if (!slug) return experience.home() + cta()
    if (slug === 'about') return about()
    if (slug === 'contact') return enquiry() + selected() + exploreServices()
    if (slug === 'services')
      return (
        `<section class="agency-hero"><div class="question-line"><p class="topic">${L.services}</p><h1>${en ? `Start with the problem <span class="serif">${ring('you')} want to solve.</span>` : headline(esc(page.name))}</h1></div>${contact()}${cue('overview')}</section><div class="statement" id="overview"><p data-reveal>${en ? 'Do the right people find you? Can they see why you’re a good fit? Is it easy to get in touch? We start with the question that’s costing you business.' : esc(page.lead)}</p></div>` +
        directory() +
        (en ? faqSection() : '')
      )
    if (slug === 'work') return experience.portfolio()
    if (page.kind === 'case') return casePage()
    if (page.kind === 'guide') return guide()
    if (page.kind === 'detail') return servicePage()
    if (slug.startsWith('insights')) return insights()
    if (slug === 'missing')
      return heading(
        'Page not found.',
        'This address doesn’t lead to a page on our website.',
        go('', 'Back to the studio'),
      )
    return policy()
  }
  const art =
    workArt[slug.split('/')[1]]?.[0] ||
    (['guide', 'detail'].includes(page.kind) ? cover(slug) : 'opening')
  const title = esc(
    page.title.includes('Aurelium Studio') ? page.title : page.title + ' | Aurelium Studio',
  )
  const style =
    page.kind === 'case'
      ? 'case-page'
      : page.kind === 'guide'
        ? 'guide-page'
        : page.kind === 'detail'
          ? services.some((s) => 'services/' + s.slug === slug)
            ? 'film-page'
            : 'topic-page'
          : ['services', 'about'].includes(slug)
            ? 'agency-page'
            : slug === 'contact'
              ? 'contact-page'
              : slug.startsWith('insights')
                ? 'journal-page'
                : slug === 'work'
                  ? 'inventory-page'
                  : slug
                    ? 'policy-page'
                    : ''
  const canonical = origin + route
  const schema = {
    '@context': 'https://schema.org',
    '@type': !slug
      ? 'Organization'
      : page.kind === 'guide'
        ? 'Article'
        : page.kind === 'detail'
          ? 'Service'
          : 'WebPage',
    name: !slug ? 'Aurelium Studio' : page.name || page.title,
    description: page.desc,
    url: canonical,
    image: origin + '/assets/' + art + '.webp',
  }
  if (page.kind === 'guide')
    Object.assign(schema, {
      headline: page.name,
      author: { '@type': 'Organization', name: 'Aurelium Studio', url: origin + '/about' },
    })
  if (page.kind === 'detail')
    schema.provider = { '@type': 'Organization', name: 'Aurelium Studio', url: origin }
  return `<!doctype html><html lang="${en ? 'en-GB' : lang}"><head><meta charset="utf-8"><style>@view-transition{navigation:auto}</style><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
 <meta name="description" content="${esc(page.desc)}"><meta name="theme-color" content="#eae8e4"><link rel="canonical" href="${canonical}">
 ${flat(otherRoutes, ([l]) => `<link rel="alternate" hreflang="${l}" href="${origin + linkFor(l, slug)}">`)}
 <meta property="og:title" content="${title}"><meta property="og:description" content="${esc(page.desc)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin}/assets/${art}.webp">
 <link rel="preload" href="/assets/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
 ${slug ? '' : '<link rel="preload" href="/assets/opening.webp" as="image">'}
 <link rel="stylesheet" href="/assets/site.css"><script src="/assets/site.js" defer blocking="render"></script><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script></head>
 <body class="${!slug ? 'homepage' : 'inner'} ${en ? '' : 'international'} ${style}">${header}<main id="main" data-path="${esc(route)}">${main()}${!slug || slug === 'contact' || slug === 'missing' || page.kind === 'case' ? '' : cta()}</main>${footer}</body></html>`
}
export const sitemap = () =>
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  flat(Object.keys(pages), (p) => '<url><loc>' + origin + p + '</loc></url>') +
  '</urlset>'
