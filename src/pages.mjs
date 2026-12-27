import { aussie } from './aussie.mjs'
import { dannijopro } from './dannijopro.mjs'
import { sydney } from './sydney.mjs'
import { addPricing, pricingPage, pricingLabel, planChoices } from './pricing.mjs'
import { browserChoices, addPolicies, noticePage } from './policies.mjs'
import { cardTitle, scrollCue, ring, headline, cover, gallery } from './motion.mjs'
import { studio, serviceFilms } from './stories.mjs'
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
addPolicies(pages)
addPricing(pages)
for (const project of [sydney, dannijopro, aussie]) pages['/' + project.slug] = project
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
const projects = ['aurelium-studio', ...Object.keys(workArt).filter(k => k !== 'aurelium-studio')]
const longReads = Object.entries(pages).filter(([, d]) => d.kind === 'guide')
const details = Object.entries(pages).filter(([, d]) => d.kind === 'detail')
const projectGroup = (k) => {
  const project = pages['/work/' + k]
  if (project.client) return 'client'
  if (k === 'aurelium-studio') return 'rebuild'
  return project.study ? 'case' : 'concept'
}
const projectType = (k) => k === 'aurelium-studio' ? 'Website rebuild' : pages['/work/' + k].tag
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
      `<a href="${href(k)}"${slug.split('/')[0] === k ? ' aria-current="page"' : ''}>${en ? { services: 'What We Do', work: 'Work', about: 'About Us', insights: 'Insights' }[k] : L[k]}</a>`,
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
    projectGroup,
    projectType,
    pricing:pricingLabel(lang),
    origin,
  })
  const login = tag('https://auth.aureliumstudio.com/internal/login', 'Login', 'login-link')
  const browser = browserChoices(lang)
  const header = `<a href="#main" class="skip-main">${browser.skip}</a><header class="mast wide">${logo}<nav id="navigation" data-title="${L.menu}">${experience.nav()}${tag(href('contact'), en ? 'Connect' : L.contact, 'mobile-contact')}${login}</nav><div class="actions">${tag(href('contact'), en ? 'Connect' : L.contact, 'connect')}<button class="menu" type="button" aria-expanded="false" aria-controls="navigation" data-close="${L.close}">${L.menu}</button></div></header>`
  const otherRoutes = Object.entries(languages).filter(([l]) => pages[linkFor(l, slug)]?.lang === l)
  const languagePrompt = {
    en: 'Choose your language', fr: 'Choisir la langue', de: 'Sprache wählen',
    nl: 'Kies je taal', it: 'Scegli la lingua', ru: 'Выбрать язык',
  }[lang]
  const footer = `<footer class="site-end"><div class="wide">
 <div class="foot-map"><p>${en ? 'Keep Exploring…' : L.what}</p><nav>${nav}${go('pricing', pricingLabel(lang), '')}${go('contact', en ? 'Connect' : L.contact, '')}${login}</nav>
 <div class="foot-legal">${flat(services, (service, i) => go('services/' + service.slug, en && i === 3 ? 'Web development' : sName(i), ''))}${go('privacy', en ? 'Privacy policy' : L.privacy, '')}${tag('/cookie-policy',browser.policy)}<button type="button" data-preferences>${browser.settings}</button>${tag('/editorial-policy', 'Editorial policy') + tag('/accessibility', 'Accessibility') + tag('/sitemap', 'Sitemap')}</div>
 <details class="languages"><summary><span>${languagePrompt}</span></summary><div class="locales">${flat(Object.entries(languages), ([l, title]) => `<a lang="${l}" hreflang="${l}" href="${pages[linkFor(l, slug)]?.lang === l ? linkFor(l, slug) : linkFor(l, '')}" ${l === lang ? 'aria-current="true"' : ''}>${title}</a>`)}</div></details></div>
 <div class="foot-base"><button type="button" data-top>${{ en: 'Back to top', de: 'Nach oben', it: 'Torna su', nl: 'Naar boven', fr: 'Haut de page', ru: 'Наверх' }[lang]}</button><span>© 2027</span>${logo}</div></div></footer>`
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
      <figure class="service-backdrop" aria-hidden="true">${img(page.kind === 'detail' ? cover(slug === 'services/seo/geo' ? slug : 'services/' + slug.split('/')[1]) : page.kind === 'guide' ? cover('services/' + category(page)) : ({about:'atelier', work:'design', contact:'paper', services:'office', insights:'book'}[slug] || 'opening'))}${flat(links, ([,,film]) => img(film + '-still'))}</figure>
      <div class="wide">
      <h2 class="extended">${heading}</h2>
      <nav aria-label="${heading}">${flat(links, ([url, label]) =>
        `<a href="${url}"><span>${esc(label)}</span></a>`)}</nav>
    </div></section>`
  }

  const cta = () => {
    const focus = slug.startsWith('services/seo/geo') ? 'GEO' : slug.split('/')[1]
    const prompt = { seo: 'What would you like people to find?', GEO: 'What should AI know about your business?', 'content-creation': 'What do buyers ask before they call?', 'web-development': 'What should visitors be able to do on your site?' }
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
  <div class="offer-content"><div class="offer-art" data-reveal>${flat(services, (s) => img(cover('services/' + s.slug)))}</div>
   <div class="offer-list">${flat(services, (s, i) => `<a data-image="${i}" href="${href('services/' + s.slug)}"><h3>${esc(sName(i))}</h3><p>${esc(en ? ['People search for our services but can’t find us on Google.', 'AI assistants leave us out or get our details wrong.', 'Visitors read the page but still have questions.', 'Our site is slow or hard to use on a phone.'][i] : pages[href('services/' + s.slug)].lead)}</p></a>`)}</div>
  </div></section>`
  }
  function workTile(k, large = false) {
    const d = pages['/work/' + k],
      [, service] = workArt[k]
    return `<a class="tile ${large ? 'feature' : ''}" href="/work/${k}" data-reveal lang="en" data-type="${projectGroup(k)}">
   <div class="picture">${img(cover(d.slug))}</div><div class="tile-note"><h3>${cardTitle(esc(k === 'aurelium-studio' ? 'Aurelium Studio' : d.label))}</h3><span>${esc(projectType(k))}</span></div>
   ${large ? `<p>${esc(d.lead)}</p>` : ''}</a>`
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
      <div class="story-media" data-reveal>${video}</div></div>
      <div class="showcase-details"><div class="showcase-detail story-media" data-reveal>${img(cover('work/' + example))}</div>
      <div class="showcase-copy"><p class="category">${en ? projectType(example) : sName(index)}</p>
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
  function companionGuides() {
    // The three links follow the task on this page, in reading order.
    const topics = {
      aeo: 'answer-engine-optimisation generative-engine-optimisation seo-content-writing-guide',
      aio: 'generative-engine-optimisation measuring-seo-performance answer-engine-optimisation',
      leo: 'local-seo-for-small-businesses generative-engine-optimisation small-business-seo-foundations',
      local: 'local-seo-for-small-businesses service-page-copywriting measuring-seo-performance',
      'off-page': 'off-page-seo-and-link-earning b2b-case-study-writing content-repurposing',
      'on-page': 'on-page-seo-guide internal-linking-and-topic-clusters seo-keyword-research-process',
      technical: 'technical-seo-checklist website-performance-core-web-vitals website-migration-checklist',
      voice: 'answer-engine-optimisation local-seo-for-small-businesses service-page-copywriting',
      youtube: 'video-script-writing seo-keyword-research-process content-repurposing',
      brand: 'clearer-saas-website-messaging website-copywriting-guide service-page-copywriting',
      'e-commerce': 'product-description-writing ecommerce-seo-guide shopify-vs-woocommerce',
      email: 'email-copywriting content-repurposing content-strategy-for-small-businesses',
      'social-media': 'social-media-content-plan video-script-writing content-repurposing',
      web: 'website-copywriting-guide service-page-copywriting seo-content-writing-guide',
      backend: 'website-maintenance-plan website-migration-checklist website-performance-core-web-vitals',
      framer: 'website-motion-without-friction website-redesign-checklist website-accessibility-checklist',
      'full-stack': 'a-sharper-b2b-website-brief nextjs-vs-react-for-business website-maintenance-plan',
      nextjs: 'nextjs-vs-react-for-business react-websites-and-seo website-performance-core-web-vitals',
      react: 'react-websites-and-seo website-accessibility-checklist nextjs-vs-react-for-business',
      shopify: 'shopify-vs-woocommerce ecommerce-seo-guide product-description-writing',
      webflow: 'webflow-vs-wordpress website-motion-without-friction website-redesign-checklist',
      wix: 'wix-website-for-business wordpress-vs-wix website-copywriting-guide',
      wordpress: 'wordpress-website-planning webflow-vs-wordpress website-maintenance-plan',
    }
    const keys = topics[slug.split('/').at(-1)]
    if (!keys) return ''
    const guides = keys.split(' ').map(key => longReads.find(([, d]) => d.lang === lang && d.slug.endsWith('/' + key)))
    return `<section class="project-sequence"><div class="project-stage">
      <div class="wide chapter-heading"><h2 class="extended" data-words>${L.insights}</h2>${go('insights', L.guides)}</div>
      <div class="project-strip"><div class="project-track">${flat(guides, ([url, guide], i) => `<figure>
        <div><a href="${url}" aria-label="${esc(guide.name)}">${img(cover(guide.slug))}</a></div>
        <figcaption><span>0${i + 1}</span>${tag(url,guide.name)}</figcaption></figure>`)}
      </div></div><div class="chapter-meter wide" aria-hidden="true"></div></div></section>`
  }
  const reviewLabels = {
    "en": [
      "Before we start",
      "What to share",
      "How to check the work"
    ],
    "fr": [
      "Avant de commencer",
      "À partager",
      "Comment vérifier le travail",
      "Voir le projet en anglais",
      "Avant de nous confier le projet",
      "Nous précisons les livrables, le prix, les délais, les frais externes et les étapes de validation avant votre accord. Choisissons ensemble une tâche client à tester avant la mise en ligne."
    ],
    "de": [
      "Vor dem Start",
      "Was wir brauchen",
      "So prüfen Sie das Ergebnis",
      "Projekt auf Englisch ansehen",
      "Vor der Beauftragung",
      "Wir klären Umfang, Preis, Termine, externe Kosten und Freigaben vor der Beauftragung. Gemeinsam legen wir fest, welche Kundenaufgabe vor dem Start funktionieren muss."
    ],
    "it": [
      "Prima di iniziare",
      "Cosa condividere",
      "Come verificare il lavoro",
      "Vedi il progetto in inglese",
      "Prima di confermare",
      "Definiamo insieme attività, costi, scadenze, spese esterne e approvazioni prima del via. Concordiamo un’azione che il cliente deve poter completare prima del lancio."
    ],
    "nl": [
      "Voor de start",
      "Wat we nodig hebben",
      "Zo controleer je het werk",
      "Bekijk het project in het Engels",
      "Voordat je akkoord gaat",
      "We leggen vooraf vast wat je krijgt, wat het kost, welke externe kosten erbij komen en wanneer je het werk beoordeelt. Kies samen met ons een klanttaak om voor de lancering te testen."
    ],
    "ru": [
      "Перед началом",
      "Что прислать",
      "Как проверить результат",
      "Проект на английском",
      "До начала работы",
      "Согласуем объём, стоимость, сроки, расходы на внешние сервисы и порядок приёмки. Выберем задачу клиента, которую проверим до запуска."
    ]
  }[lang]
  function prepare() {
    const d = page.review
    if (!d) return ''
    const project = pages['/work/' + d.example]
    const rateId = {seo:'seo-geo', 'web-development':'web', 'content-creation':'content'}[slug.split('/')[1]]
    return `<section class="brief-check wide"><div><p class="topic">${reviewLabels[0]}</p>
      <h2 data-words>${esc(d.title)}</h2></div><div>
      <h3>${reviewLabels[1]}</h3><p>${esc(d.bring)}</p>
      <h3>${reviewLabels[2]}</h3><p>${esc(d.accept)}</p>
      ${tag('/work/' + d.example,!en ? reviewLabels[3] : project.study ? 'Try the ' + project.label.toLowerCase().replace(/^(a |an )/,'') + ' prototype' : 'See the website checks','button button-outline')}
      ${tag(href('pricing') + '#' + rateId,pricingLabel(lang),'rate-link')}</div></section>`
  }
  const agreement = () => en ? section('Before you commit.', rows([
    ['A first conversation','Bring one page and a customer question. A free 30-minute call is enough to decide whether a small edit, an audit or a build is the right next step.'],
    ['A written scope','Agree the pages, price, delivery dates and review rounds before work starts. Ask which third-party costs, implementation and ongoing support are included.'],
    ['A way to check the result','Choose the task a customer should be able to complete. Decide how to test it, who will sign off and what to compare after launch.'],
  ]), 'agreement') : section(reviewLabels[4], `<div class="essay"><p>${reviewLabels[5]}</p></div>`, 'agreement')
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
    const deckTitle = en ? {
      seo: 'How do customers find you in search?',
      'content-creation': 'What do people need to know before they buy?',
      'web-development': 'What should your website let people do?',
    }[group] : L.services
    const intro = `<div class="intro"><p>${esc(text)}</p>${control}</div>`
    const main = s
      ? `<header class="solution-film" data-film="${serviceFilms[index]}">${experience.loop(serviceFilms[index])}<div class="service-head"><p class="topic">${esc(sName(index))}</p><h1>${title}</h1>${control}</div>${cue('overview')}</header>
    <section class="statement" id="overview"><h2 class="extended" data-words>${esc(en ? s.headline : page.name)}</h2><p data-reveal>${esc(text)}</p></section>`
      : `<header class="service-head floated"><div class="context-links">${go('services', L.services, '')}${go('services/' + group, sName(group === 'seo' ? 0 : group === 'content-creation' ? 2 : 3), '')}</div><div><h1>${title}</h1>${intro}</div>${cue('overview')}${gallery([art],img)}</header><div id="overview"></div>`
    return (
      main +
      (en && s ? serviceStory(s, index) :
        `<div class="wrap reading service-copy"><aside>${go('services', L.allServices)}</aside>${prose(page.body)}</div>` +
        (page.deliverables?.length ? section(en ? 'What you get.' : L.services, rows(page.deliverables)) : '') +
        (s ? serviceExample(index) : companionGuides())) +
      prepare() + experience.invitation() +
      (more.length
        ? section(
            deckTitle,
            `<div class="deck-controls"><span>${en ? 'Featured<br>services' : L.services}</span><svg aria-hidden="true" viewBox="0 0 50 41"><path pathLength="1" d="M3 2Q31 6 44 35M31 26 44 35 43 18"/></svg><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button></div><div class="directory-links">${flat(more, ([url, d]) => `<a href="${url}"><span>${esc(shorten(d.name))}</span>${en ? `<p>${esc(d.summary)}</p>` : ''}${img(cover(d.slug))}</a>`)}</div>`,
            'service-deck',
          )
        : '') +
      (page.faqs?.length ? faqSection(page.faqs) : '') +
      (!en
        ? section(L.readEn, tag('/' + slug, pages['/' + slug].name, 'button button-outline'))
        : '') +
      (s ? related(longReads.filter(([, d]) => d.lang === lang && category(d) === group).slice(0, 2)) : '')
    )
  }
  function prototype(key, d) {
    if (!d) return ''
    const controls = flat(d.fields, f => {
      const attr = `data-initial="${f.initial}"`
      return `<label>${esc(f.label)}${f.choices
        ? `<select ${attr}>${flat(f.choices,(v,i)=>`<option value="${i}">${esc(v)}</option>`)}</select>`
        : ` <small>(${f.min}–${f.max})</small><input type="number" value="${f.initial}" min="${f.min}" max="${f.max}" required step="1" inputmode="numeric" ${attr}>`}</label>`
    })
    return `<section class="lab wide" data-study="${key}" id="prototype">
      <div><p class="topic">Interactive prototype</p><h2>${esc(d.title)}</h2><p>${esc(d.note)}</p></div>
      <div class="lab-ui"><div>${controls}</div>
      <output aria-live="polite">Enable JavaScript to try the prototype.</output><button type="button">Reset values</button></div>
      </section>`
  }
  function caseShare() {
    const url = encodeURIComponent(origin + route)
    return `<div class="case-share" role="group" aria-label="Share this case study">
      <span>Share</span>
      <a href="https://twitter.com/intent/tweet?url=${url}" aria-label="Share on X" data-social="x" rel="noopener noreferrer" target="_blank">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M18.8 2h3.5l-7.8 8.9L23.6 22h-7.1l-5.6-6.9L4.8 22H1.3l8-9.1L.6 2h7.3l5 6.3L18.8 2Zm-1.2 18h2L6.8 3.9H4.6Z"/></svg></a>
      <a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" aria-label="Share on LinkedIn" data-social="linkedin" rel="noopener noreferrer" target="_blank">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><circle cx="4.4" cy="4.8" r="2.4"/><path d="M2.3 9h4.2v13H2.3ZM9 9h4v1.8a4.6 4.6 0 0 1 4.1-2.2c4.4 0 5 3 5 6.5V22h-4.2v-6.1c0-1.7-.1-3.7-2.3-3.7S13.2 14 13.2 16v6H9Z"/></svg></a>
      <button type="button" data-copy data-url="${origin + route}" data-done="Copied"><span aria-live="polite">Copy URL</span>
        <span class="case-copy-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M15 8V4H4v11h4"/></svg></span></button>
      <input hidden aria-label="Case study URL for manual copying" readonly>
    </div>`
  }
  function clientHero(service) {
    const [target, action] = page.jump
    return `<header class="case-head client-hero">
      <div class="panorama expand">${img(cover(slug), page.alt, true)}</div>
      <div class="client-intro wide">
        <p data-reveal>${esc(page.tag)}</p>
        <h1>${esc(page.label)}<span class="serif">${headline(esc(page.name), page.highlight, false)}</span></h1>
        ${tag(target, action, 'button lab-link')}
      </div>
      <div class="client-meta wide">
        <div><b>Client</b><p>${esc(page.clientName)}</p></div>
        <div><b>Services</b><p>${esc(service)}</p></div>
        ${caseShare()}
      </div>
    </header>`
  }
  function casePage() {
    const k = slug.split('/')[1],
      [, service] = workArt[k]
    const matching = services.filter((s) => s.example === k || service.toLowerCase().includes(s.name.split(' ')[0].toLowerCase()))
    const note = page.note || (page.study ? 'Built in-house at Aurelium Studio. The inputs are illustrative. The results below come from testing this prototype.' : projectGroup(k) === 'concept' ? 'Sample brief. This is a proposed approach with illustrative photography.' : 'Aurelium Studio’s own website.')
    const h = k !== 'aurelium-studio' ? page.name : 'How we kept the original website addresses'
    const hero = page.client ? clientHero(service) : `<div class="wrap case-head"><header class="editorial-head"><div class="eyebrow"><div><b>Project</b><p>${projectType(k)}</p></div><div><b>Services</b><p>${esc(service)}</p></div>${caseShare()}</div>
     <h1>${esc(page.label)} <span class="serif case-deck">${headline(esc(h), k === 'salt-anchor-inn' ? 'room' : true, false)}</span></h1>${page.study ? tag('#prototype','Try the prototype','button lab-link') : ''}</header>
     <div class="panorama expand">${img(cover(slug), page.alt, true)}${k === 'salt-anchor-inn' ? '<button class="button openfilm">Watch film <span>00:30</span></button>' : ''}</div></div>`
    return `${hero}
     ${k === 'salt-anchor-inn' ? experience.film(true) : ''}
     ${page.overview || prototype(k, page.study)}
     ${page.feedback ? `<section class="client-feedback wide" aria-labelledby="client-feedback-heading">
       ${img(page.feedback.photo)}
       <div><h2 id="client-feedback-heading">Client feedback</h2>
       ${page.feedback.quote
         ? `<blockquote class="serif" data-reveal>“${esc(page.feedback.quote)}”</blockquote>`
         : `<p class="serif" data-reveal>${esc(page.feedback.summary)}</p>`}
       <div class="client-credit"><strong>${esc(page.clientName)}</strong><span>${esc(page.feedback.credit)}</span></div></div>
     </section>` : ''}
     <article class="wrap reading narrative"><aside><p>${note}</p>${flat(matching, s => go('services/' + s.slug, s.name, 'button button-outline case-service'))}${go('work', 'All work')}</aside>${prose(page.body)}</article>
     ${k === 'aurelium-studio' ? experience.evidence() : ''}
     ${cta()}<section class="more-projects wide"><h2 class="extended" data-words>More projects</h2><div class="story-grid">${flat([1,2,3], i => workTile(projects[(projects.indexOf(k) + i) % projects.length]))}</div></section>`
  }
  const editorialCover = story => img(cover(story.slug), '', true)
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
    return `<article class="wrap article"><header class="reader-head">
    <div class="byline">${go('insights', L.insights, '')}<span>${esc(page.minutes)}</span></div>
    <h1>${headline(esc(page.name))}</h1>
    <div class="reader-tools"><div class="author"><span aria-hidden="true" class="author-mark">a.</span><div>${en ? 'Written by<br>' : ''}${go('about', 'Aurelium Studio', '')}</div></div>${share()}</div>
    </header>
  <div class="panorama expand">${editorialCover(page)}</div><p class="standfirst" data-reveal>${esc(page.lead)}</p>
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
      (en ? experience.process() : '') + agreement() + selected()
    )
  }

  function enquiry() {
    const data = pages[href('contact')]
    const title = en ? `Tell us what <span class="serif">${ring('you')} need.</span>` : headline(esc(data.name))
    const hero = `<header class="contact-hero wide"><div class="question-line"><p class="topic">${en ? 'Connect' : L.contact}</p><h1>${title}</h1></div>${tag('#contact', en ? 'Get in touch' : L.start, 'button')}</header>`
    return (
      hero +
      `<div class="wrap enquiry"><div id="booking" data-reveal><div class="chosen-plan" hidden data-plans="${esc(JSON.stringify(planChoices(lang)))}"><strong></strong>${go('pricing',pricingLabel(lang),'')}</div>
   <p>${esc(en ? 'Tell us what you want your website to do better. We’ll reply with a starting point and what we’d need to quote for the work.' : data.lead)}</p>
   <div class="booking">${book('button button-outline')}<p>${esc(en ? 'Prefer a conversation? Choose a time for a free 30-minute call.' : data.booking)}</p></div></div>
   <div id="contact">${briefForm(false)}</div></div>`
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
    if (page.kind === 'notice') return noticePage(slug, ring)
    const summary = {
      de:'Wir verwenden Ihre Kontaktdaten, um Ihre Anfrage zu beantworten. Die Vorschau speichert nur eine lokale Datei. Auf der Website werden Anfragen in einer Datenbank gespeichert. Sie können Auskunft, Berichtigung oder Löschung beantragen. Die automatische Wiedergabe wird nur mit Ihrer Zustimmung gespeichert.',
      fr:'Vos coordonnées servent à répondre à votre demande. L’aperçu enregistre un fichier local. Le site enregistre les demandes envoyées dans une base de données. Vous pouvez demander une copie, une rectification ou une suppression. La mémorisation de la lecture vidéo est facultative.',
      it:'Usiamo i recapiti per rispondere alla richiesta. L’anteprima salva un file locale. Le richieste inviate sul sito vengono registrate in un database. Puoi richiedere accesso, correzione o cancellazione. Memorizzare la preferenza video è facoltativo.',
      nl:'We gebruiken je contactgegevens om je aanvraag te beantwoorden. De preview slaat een lokaal bestand op. Verzonden aanvragen op de website worden opgeslagen in een database. Je kunt inzage, correctie of verwijdering vragen. Je videokeuze wordt alleen met toestemming bewaard.',
      ru:'Мы используем контактные данные, чтобы ответить на запрос. В демоверсии файл сохраняется на вашем устройстве. На сайте отправленные запросы сохраняются в базе данных. Можно запросить копию, исправление или удаление. Настройки видео сохраняются только с вашего согласия.',
    }[lang]
    return `<article class="wrap policy"><h1>${esc(page.name)}</h1><div class="prose"><p>${esc(summary)}</p><p>${tag('/privacy','Privacy policy (English)')} · ${go('contact', L.contact, '')}</p><button type="button" class="button" data-preferences>${browser.settings}</button></div></article>`
  }
  function main() {
    if (!slug) return experience.home() + cta()
    if (slug === 'pricing') return pricingPage(lang, href, ring)
    if (slug === 'about') return about()
    if (slug === 'contact') return enquiry() + selected() + exploreServices()
    if (slug === 'services')
      return (
        `<section class="agency-hero"><div class="question-line"><p class="topic">${L.services}</p><h1>${en ? `Start with the problem <span class="serif">${ring('you')} want to solve.</span>` : headline(esc(page.name))}</h1></div>${contact()}${cue('overview')}</section><div class="statement" id="overview"><p data-reveal>${en ? 'Do the right people find you? Can they see why you’re a good fit? Is it easy to get in touch? We start with the question that’s costing you business.' : esc(page.lead)}</p></div>` +
        directory() + `<div class="wrap compare-link">${go('pricing', pricingLabel(lang),'button')}</div>` + agreement() +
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
  const art = ['guide', 'detail', 'case'].includes(page.kind) ? cover(slug) : 'opening'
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
 ${slug ? '' : '<link rel="preload" href="/assets/studio-open.webp" as="image">'}
 <link rel="stylesheet" href="/assets/site.css"><script src="/assets/site.js" defer blocking="render"></script><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script></head>
 <body class="${!slug ? 'homepage' : 'inner'} ${en ? '' : 'international'} ${style}">${header}<main id="main" tabindex="-1" data-path="${esc(route)}">${main()}${page.kind === 'notice' ? exploreServices() : !slug || slug === 'contact' || slug === 'missing' || page.kind === 'case' ? '' : cta()}</main>${footer}${browser.html}</body></html>`
}
export const sitemap = () =>
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  flat(Object.keys(pages), (p) => '<url><loc>' + origin + p + '</loc></url>') +
  '</urlset>'
