import { cover, cardTitle, ring, headline, scrollCue } from './motion.mjs'
import { clients as originals, casesFor, caseSummary } from './client-work.mjs'
import { services } from './copy.mjs'

const translated = {
  en: [
    'Aurelium Studio',
    'Can customers find you?',
    'Can they book?',
    'Book a free call',
    'Explore work',
    'Where do customers lose their way?',
    'What can we do for you?',
    'Connect',
    'Our work',
    'On our minds',
    'Services',
    'Learn more',
  ],
  de: [
    'Unser Ziel',
    'Gefunden werden.',
    'Überzeugen.',
    'Kontakt',
    'Projekte',
    'Vier Leistungen, die Sie und Ihre Kunden zusammenbringen.',
    'Was können wir für Sie tun?',
    'Kontakt',
    'Projekte',
    'Einblicke',
    'Leistung',
    'Mehr erfahren',
  ],
  fr: [
    'Notre promesse',
    'Soyez visible.',
    'Soyez choisi.',
    'Parlons-en',
    'Projets',
    'Quatre façons de vous faire connaître et choisir.',
    'Comment pouvons-nous vous aider ?',
    'Contact',
    'Nos projets',
    'Ressources',
    'Service',
    'En savoir plus',
  ],
  it: [
    'La nostra promessa',
    'Fatti trovare.',
    'Fatti scegliere.',
    'Parliamone',
    'Progetti',
    'Quattro modi per farti trovare e scegliere dai clienti.',
    'Come possiamo aiutarti?',
    'Contatti',
    'I nostri progetti',
    'Approfondimenti',
    'Servizio',
    'Scopri di più',
  ],
  nl: [
    'Onze belofte',
    'Word gevonden.',
    'Word gekozen.',
    'Contact',
    'Projecten',
    'Vier manieren om klanten voor je te winnen.',
    'Hoe kunnen we je helpen?',
    'Contact',
    'Ons werk',
    'Kennisbank',
    'Dienst',
    'Meer informatie',
  ],
  ru: [
    'Наша цель',
    'Вас найдут.',
    'Вас выберут.',
    'Связаться',
    'Проекты',
    'Четыре способа привлечь новых клиентов.',
    'Чем мы можем вам помочь?',
    'Связаться',
    'Наши проекты',
    'Материалы',
    'Услуга',
    'Подробнее',
  ],
}
export const serviceFilms = ['lookup', 'query', 'compose', 'build']
const reading = [
  'seo/generative-engine-optimisation',
  'seo/local-seo-for-small-businesses',
  'content-creation/video-script-writing',
  'web-development/website-redesign-checklist',
  'seo/measuring-seo-performance',
  'content-creation/b2b-case-study-writing',
]
export function studio({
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
  contact,
  pricing,
  guideRow,
}) {
  const t = translated[lang]
  const localProject = d => pages[href(d.slug)]
  const clients = originals.map(localProject)
  function nav() {
    const navGroups = [
      [
        L.services,
        [['services', L.allServices], ...services.map((s, i) => ['services/' + s.slug, en && i === 3 ? 'Web development' : sName(i)])],
      ],
      ...(en
        ? [
            [
              'Search marketing',
              [
                ['services/seo', 'SEO'],
                ['services/seo/geo', 'GEO and AI search'],
                ['services/seo/local', 'Local SEO'],
                ['services/seo/technical', 'Technical SEO'],
                ['services/seo/aeo', 'Answer engine optimisation'],
              ],
            ],
            [
              'Content & web',
              [
                ['services/content-creation', 'Content creation'],
                ['services/content-creation/brand', 'Brand content'],
                ['services/content-creation/e-commerce', 'E-commerce content'],
                ['services/web-development', 'Web development'],
                ['services/web-development/shopify', 'Shopify'],
                ['services/web-development/wordpress', 'WordPress'],
              ],
            ],
          ]
        : []),
    ]
    const group = ([name, opts], i) =>
      `<div class="dropdown"><button type="button" class="nav-trigger" aria-controls="sub-${i}" aria-expanded="false"><span>${esc(name)}</span></button><div class="submenu" id="sub-${i}"><div class="sub-list">${flat(opts, ([s, n]) => `<a href="${href(s)}"><span>${esc(n)}</span></a>`)}</div></div></div>`
    return (
      flat(navGroups, group) +
      go('work', L.work, '') +
      go('pricing', pricing, '') +
      group(
        [
          en ? 'About us' : L.about,
          [
            ['about', en ? 'Our studio' : L.about],
            ['editorial-policy',pages[href('editorial-policy')].name],
            ['contact', L.contact],
          ],
        ],
        navGroups.length,
      ) +
      group(
        [
          L.insights,
          [
            ['insights', L.guides],
            ...['seo', 'content-creation', 'web-development'].map((k, i) => [
              'insights/' + k,
              sName([0, 2, 3][i]),
            ]),
          ],
        ],
        navGroups.length + 1,
      )
    )
  }
  function loop(clip, opts = '') {
    return `<video class="loop" muted playsinline loop aria-hidden="true" preload="none" poster="/assets/${clip}-still.webp" data-src="/assets/${clip}.mp4" ${opts}></video>`
  }
  function servicesBlock() {
    return `<section class="studio-services wide" id="services">
   <h2 class="extended" data-words>${esc(t[5])}</h2>
   <button type="button" class="next-service" aria-label="${en ? 'Next service' : L.services}" aria-controls="service-track">
     <svg viewBox="0 0 42 42" fill="none" stroke="currentColor" aria-hidden="true"><path pathLength="1" d="M3 4 Q25 9 34 35 M24 28 L34 35 L35 23"/></svg>
   </button>
   <div class="service-rail" id="service-track">${flat(
     services,
     (s, i) => `<a class="service-item" href="${href('services/' + s.slug)}" data-reveal>
    <span class="sequence" aria-hidden="true">0${i + 1}</span><div class="service-image">${img(cover('services/' + s.slug))}</div>
    <p class="category">${t[10]}</p><h3>${cardTitle(esc(en && i === 3 ? 'Web development' : sName(i)))}</h3><p class="summary">${esc(
      en
        ? [
            'See which searches bring customers to your site and fix pages Google can’t reach.',
            'Check the sources behind an AI answer and correct outdated details about your business.',
            'Turn questions from your inbox into articles, videos and product pages.',
            'Give customers a shorter route from choosing a service to booking it on their phone.',
          ][i]
        : pages[href('services/' + s.slug)].lead,
    )}</p>
    <span class="button button-outline">${t[11]}</span></a>`,
   )}</div>
   <div class="rail-progress" aria-hidden="true"></div>
   <div class="below-rail">${go('services', L.allServices)}</div>
  </section>`
  }
  function opening() {
    return `<section class="opening reel" aria-label="${L.studioFilm}">
     <div class="cinema"><video class="trailer" aria-hidden="true" playsinline muted loop preload="none" poster="/assets/studio-open.webp" data-poster="/assets/studio-vertical.webp" data-src="/assets/trailer.mp4" data-mobile="/assets/preview.mp4"></video></div>
     <div class="promise"><h1><span class="firstline"><span class="topic">${t[0]}</span> <span class="line-clip"><span>${esc(t[1])}</span></span></span> <span class="line-clip"><span>${esc(t[2])}</span></span></h1>
      ${en ? '<p class="hero-summary">We check how people find your business in Google and AI search, write the pages they need and build websites that make it easy to get in touch.</p>' : `<p class="hero-summary">${esc(pages[href('')].lead)}</p>`}
      <div class="ctas">${contact(en ? 'Let’s connect' : t[3])}${go('work', t[4])}</div>
     </div>
     ${scrollCue(L.services)}
  </section>`
  }
  function readingList() {
    return `<section class="wide reading-list" id="insights"><div class="section-title"><h2 class="extended" data-words>${t[9]}</h2></div>
    ${flat(reading, (p) => {
      const path = href('insights/' + p),
        d = pages[path]
      return guideRow([path, d], true)
    })}<div class="library-link">${go('insights', L.guides)}</div></section>`
  }
  function studioFeature() {
    const [title, intro, watch] = {
      en: ['How we work', 'What goes into a website before the first visitor arrives?', 'Watch'],
      de: ['So arbeiten wir', 'Wie entsteht eine Website, bevor die ersten Besucher kommen?', 'Ansehen'],
      fr: ['Notre méthode', 'Comment construit-on un site avant sa première visite ?', 'Regarder'],
      nl: ['Zo werken we', 'Wat komt er kijken bij een website voordat de eerste bezoeker er is?', 'Bekijk'],
      it: ['Come lavoriamo', 'Come nasce un sito prima che arrivi il primo visitatore?', 'Guarda'],
      ru: ['Как мы работаем', 'Что происходит с сайтом до прихода первого посетителя?', 'Смотреть'],
    }[lang]
    return `<section class="studio-feature" aria-labelledby="studio-heading">
      <header class="studio-intro">
        <p class="category">${title}</p>
        <h2 class="extended" data-words id="studio-heading">${intro}</h2>
      </header>
      <div class="studio-scroll" id="studio">
        <div class="studio-frame">
          <div class="studio-mark">
            <div class="studio-type" aria-hidden="true">
              ${en ? `<span>how we work how we <b>w</b></span>
              <span><b>rk</b> how we work how we work</span>` : `<span>${title} · ${title}</span><span>${title} · ${title}</span>`}
            </div>
            <button class="studio-play" aria-label="${watch} · ${title} · 00:18" aria-haspopup="dialog" aria-controls="studio-player">
              <img loading="lazy" src="/assets/director.webp" alt="" width="768" height="768">
              <svg viewBox="0 0 70 70" aria-hidden="true"><path d="M30 27 44 35 30 43Z"/></svg>
            </button>
            <div class="studio-caption"><button type="button" aria-haspopup="dialog" aria-controls="studio-player">${ring(watch)}</button><p>Aurelium Studio<br>${title} · 00:18</p></div>
          </div>
        </div>
      </div>
      <dialog id="studio-player" aria-label="${title}">
        <header><span>${title} · Aurelium Studio</span><button type="button" autofocus>${L.close}</button></header>
        <video playsinline tabindex="0" preload="none" data-src="/assets/process.mp4" aria-label="${title}"></video>
      </dialog>
    </section>`
  }

  function process() {
    return `<section class="wide plan"><h2 class="extended" data-words>How we work.</h2><div>${flat([
        ['Review', 'Show us where visitors drop off. We check the page, the search results and what your competitors offer.'],
        ['Plan', 'Choose what to fix first. We set out the cost, timing and what we need from you.'],
        ['Build', 'Review the copy or try the new page on your phone before it goes live.'],
        ['Measure', 'Compare calls, bookings and useful enquiries. If something didn’t work, we look at why.']
      ], ([title, text]) => `<div data-reveal><h3>${title}</h3><p>${text}</p></div>`)}</div></section>`
  }
  const invitation = () =>
    `<section class="invitation"><div class="question-line" data-reveal><p class="topic">${t[7]}</p><h2>${en ? `What can we do for ${ring('you')}?` : headline(esc(t[6]), true, false)}</h2></div><div class="ctas">${contact(en ? 'Reach out' : L.contact)}</div></section>`
  const [category, title, read, sydneyText, auditText, travelText] = {
      en: ['Client case study', 'What clients say.', 'Read case study',
        'From 40 to 105 monthly calls in five months.',
        'What a $60 hat revealed in an e-commerce SEO audit.',
        'How we planned 48 travel guides around the choices visitors face.'],
      de: ['Kundenprojekt', 'Kundenstimmen.', 'Zur Fallstudie',
        'Von 40 auf 105 Anrufe pro Monat in fünf Monaten.',
        'Was ein Hut für 60 Dollar beim SEO-Audit eines Onlineshops zeigte.',
        'Wie wir 48 Reiseführer rund um die Fragen von Reisenden planten.'],
      fr: ['Étude de cas', 'Paroles de clients.', 'Lire l’étude de cas',
        'De 40 à 105 appels par mois en cinq mois.',
        'Ce qu’un chapeau à 60 dollars a révélé lors de l’audit SEO de la boutique.',
        'Les questions des voyageurs ont guidé la préparation de 48 articles.'],
      it: ['Caso studio', 'La voce dei clienti.', 'Leggi il caso studio',
        'Da 40 a 105 chiamate al mese in cinque mesi.',
        'Cosa ha rivelato un cappello da 60 dollari durante l’audit SEO del negozio.',
        'Come abbiamo pianificato 48 guide partendo dalle domande di chi viaggia.'],
      nl: ['Klantcase', 'Klanten aan het woord.', 'Bekijk de case',
        'Van 40 naar 105 telefoontjes per maand in vijf maanden.',
        'Wat een hoed van 60 dollar liet zien bij de SEO-audit van een webshop.',
        'Hoe we 48 reisgidsen planden aan de hand van vragen van reizigers.'],
      ru: ['Кейс клиента', 'Отзывы клиентов.', 'Читать кейс',
        'С 40 до 105 звонков в месяц за пять месяцев.',
        'Что показала шляпа за 60 долларов при SEO-аудите интернет-магазина.',
        'Как мы составили план 48 статей на основе вопросов путешественников.'],
    }[lang]
  const excerpts = {
    'work/aussie-bucket-list': travelText,
    'work/sydney-ac-repair': sydneyText,
    'work/dannijopro-seo-audit': auditText,
  }
  function clientWork() {
    const featured = flat(clients, (d) => `<a class="story-tile client-tile" data-reveal href="${href(d.slug)}">
      <div class="story-media">${img(cover(d.slug))}</div>
      <p class="category">${category} <span aria-hidden="true">·</span> ${esc(d.clientName)}</p>
      <h3>${cardTitle(esc(d.label))}</h3><p class="outcome">${esc(excerpts[d.slug])}</p>
    </a>`)
    const feedback = flat(clients, (d) => {
      const { quote, summary, photo, credit } = d.feedback
      return `<figure class="client-voice" data-reveal>
        ${quote ? `<blockquote>“${esc(quote)}”</blockquote>` : `<p>${esc(summary)}</p>`}
        <figcaption>${img(photo)}<div><strong>${esc(d.clientName)}</strong>
          <span>${esc(d.label)}</span><small>${esc(credit.replace(d.label + ' · ', ''))}</small></div>
          <a href="${href(d.slug)}" aria-label="${esc(read)} — ${esc(d.label)}">${read}</a>
        </figcaption>
      </figure>`
    })
    return `<section class="wide highlights" id="work">
        <div class="section-title"><h2 class="extended" data-words>${t[8]}</h2>${go('work', L.allWork)}</div>
        <div class="home-clients">${featured}</div>
      </section>
      <section class="voices" id="testimonials" aria-labelledby="voices-title">
        <div class="wide voice-layout">
          <header><h2 id="voices-title">${en ? `What clients <span class="serif">${ring('say')}.</span>` : esc(title)}</h2>
            <svg aria-hidden="true" viewBox="0 0 135 87" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path pathLength="1" d="M6 7 C-3 40 51 71 66 42 C77 18 36 10 38 38 C40 68 98 75 128 57 M108 49 Q119 56 129 57 Q120 65 113 78"/>
            </svg>
          </header>
          <div>${feedback}</div>
        </div>
      </section>`
  }
  function home() {
    return (
      opening() +
      servicesBlock() +
      invitation() +
      clientWork() +
      studioFeature() +
      readingList()
    )
  }
  function quote(d) {
    const {quote, summary, credit} = d.feedback
    return `<figure class="work-quote">
      ${quote ? `<blockquote>“${esc(quote)}”</blockquote>` : `<p>${esc(summary)}</p>`}
      <figcaption><strong>${esc(d.clientName)}</strong><span>${esc(credit.replace(d.label + ' · ', ''))}</span></figcaption>
    </figure>`
  }
  const summary = (d, slug) => en ? caseSummary(d, slug) : excerpts[d.slug]
  function linkedCases(slug, {featured = false, listing = false} = {}) {
    const items = listing ? clients : casesFor(slug).slice(featured ? 1 : 0).map(localProject)
    if (!items.length) return ''
    const heading = featured && en ? 'More client work' : L.selected
    return `<section class="wide client-list" id="${listing ? 'industry-case-studies' : 'related-work'}" aria-label="${esc(L.work)}">
      ${listing ? '' : `<div class="section-title"><h2 class="extended" data-words>${esc(heading)}</h2>${go('work',L.allWork)}</div>`}
      <div class="client-grid">${flat(items,d => `<article class="client-entry" data-reveal>
        <a href="${href(d.slug)}" data-type="client">
          <div class="story-media">${img(cover(d.slug),d.alt)}</div>
          <p class="category">${esc(category)}</p>
          <h3>${esc(d.label)}</h3>
          <p class="work-blurb">${esc(summary(d, slug))}</p>
          <span class="button button-outline">${esc(read)}</span>
        </a>
        ${quote(d)}
      </article>`)}</div>
    </section>`
  }
  function serviceExample(slug) {
    const [d] = casesFor(slug).map(localProject)
    return `<section class="wide showcase" id="client-story">
      <div><h2 class="extended" data-words>${esc(d.label)}</h2>
        <a class="story-media" href="${href(d.slug)}" aria-label="${esc(read)} — ${esc(d.label)}">${img(cover(d.slug), d.alt)}</a>
      </div>
      <div class="showcase-details"><div class="showcase-detail story-media" aria-hidden="true">${img(d.feedback.photo)}</div>
        <div class="showcase-copy"><p class="category">${esc(category)}</p>
          <h3>${esc(summary(d,slug))}</h3>
          ${quote(d)}
          ${tag(href(d.slug), read, 'button')}
        </div>
      </div>
    </section>`
  }
  function portfolio() {
    return `<div class="client-portfolio">
      <header class="wide"><h1>${en ? `Client ${ring('case')} <span class="serif">studies.</span>` : headline(esc(pages[href('work')].name))}</h1></header>
      ${linkedCases('work', {listing:true})}
    </div>`
  }
  return { home, invitation, process, nav, loop, portfolio, linkedCases, serviceExample }
}
