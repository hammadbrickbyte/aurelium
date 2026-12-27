import { cover, cardTitle, ring, headline, scrollCue } from './motion.mjs'
import { services, workArt, filmLines } from './copy.mjs'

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
    'Watch film',
    'Try the prototype',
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
    'Film ansehen',
    'Fallstudie lesen',
    'Leistung',
    'Mehr erfahren',
    'Gemeldete Zahlen wurden nicht unabhängig überprüft.',
    'Fallstudie',
    'Gemeldete Ergebnisse',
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
    'Voir le film',
    'Voir le projet',
    'Service',
    'En savoir plus',
    'Les résultats déclarés n’ont pas été vérifiés de façon indépendante.',
    'Étude de cas',
    'Résultats déclarés',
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
    'Guarda il film',
    'Leggi il caso',
    'Servizio',
    'Scopri di più',
    'I dati riportati non sono stati verificati in modo indipendente.',
    'Caso di studio',
    'Risultati riportati',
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
    'Bekijk film',
    'Bekijk de case',
    'Dienst',
    'Meer informatie',
    'De gemelde cijfers zijn niet onafhankelijk geverifieerd.',
    'Casestudy',
    'Gemelde resultaten',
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
    'Смотреть фильм',
    'Читать кейс',
    'Услуга',
    'Подробнее',
    'Заявленные результаты не проверялись независимо.',
    'Кейс',
    'Результаты',
  ],
}
const stories = ['salt-anchor-inn', 'northfield-analytics', 'still-point-studio']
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
  book,
  contact,
  logo,
  projects,
  projectGroup,
  projectType,
  pricing,
  origin,
  guideRow,
  panel,
}) {
  const t = translated[lang]
  const project = (k) => pages['/work/' + k]
  const label = (k) => esc(k === 'aurelium-studio' ? 'Aurelium Studio' : project(k).label)
  const btn = (url, title) => tag(url, title, 'button')
  const type = projectType
  const exampleLabel = {en:'Studio case study', de:'Interne Fallstudie', fr:'Étude interne', it:'Caso interno', nl:'Eigen project', ru:'Проект студии'}[lang]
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
            ['work/aurelium-studio', en ? 'Our rebuild' : 'Aurelium Studio'],
            ...(en ? [['editorial-policy', 'Editorial policy']] : []),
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
  function film(onCase = false) {
    return `<dialog class="theatre" aria-label="Booking a coastal stay">
   <div class="film-stage"><video playsinline preload="none" data-src="/assets/film.mp4" data-portrait="/assets/portrait.mp4" data-mobile="/assets/mobile.mp4" poster="/assets/seaside.webp" aria-label="A coastal inn makes it easier to book direct. Illustrative footage and instrumental score."></video>
   <p class="captions" lang="en" data-lines="${esc(JSON.stringify(filmLines))}"></p></div>
   <div class="film-top"><span>A coastal stay</span><button class="exit-film">${L.close}</button></div>
   <div class="film-bottom"><span class="time">00:00</span><input type="range" aria-label="${L.studioFilm}" min="0" max="30" step=".05" value="0"><span>00:30</span><button class="mute" data-on="${L.soundOn}" data-off="${L.soundOff}">${L.soundOff}</button></div>
   <div class="credits" hidden>${logo} ${onCase ? go('work', L.allWork) : tag('/work/salt-anchor-inn', t[11], 'button button-outline')}</div>
  </dialog>`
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
    <p class="category">${t[12]}</p><h3>${cardTitle(esc(en && i === 3 ? 'Web development' : sName(i)))}</h3><p class="summary">${esc(
      en
        ? [
            'See which searches bring customers to your site and fix pages Google can’t reach.',
            'Check the sources behind an AI answer and correct outdated details about your business.',
            'Turn questions from your inbox into articles, videos and product pages.',
            'Give customers a shorter route from choosing a service to booking it on their phone.',
          ][i]
        : pages[href('services/' + s.slug)].lead,
    )}</p>
    <span class="button button-outline">${t[13]}</span></a>`,
   )}</div>
   <div class="rail-progress" aria-hidden="true"></div>
   <div class="below-rail">${go('services', L.allServices)}</div>
  </section>`
  }
  function opening() {
    return `<section class="opening reel" aria-label="${L.studioFilm}">
     <div class="cinema"><video class="trailer" aria-hidden="true" playsinline muted loop preload="none" poster="/assets/studio-open.webp" data-poster="/assets/studio-vertical.webp" data-src="/assets/trailer.mp4" data-mobile="/assets/preview.mp4"></video></div>
     <div class="promise"><h1><span class="firstline"><span class="topic">${t[0]}</span> <span class="line-clip"><span>${esc(t[1])}</span></span></span> <span class="line-clip"><span>${esc(t[2])}</span></span></h1>
      ${en ? '<p class="hero-summary">We check how people find your business in Google and AI search, write the pages they need and build websites that make it easy to get in touch.</p>' : ''}
      <div class="ctas">${contact(en ? 'Let’s connect' : t[3])}${go('work', t[4])}</div>
     </div>
     ${scrollCue(L.services)}
     ${film()}</section>`
  }
  function feature() {
    const k = 'salt-anchor-inn'
    return `<section class="feature-intro wide">
    <p class="topic">${exampleLabel}</p><div lang="en"><h2 class="extended" data-words>Can I bring my dog?</h2>
    <p>Picture a guest who has found a room for the weekend. The inn welcomes dogs, but only in certain rooms. Where would you put that detail so the guest can book with confidence?</p>
    ${btn('/work/' + k, t[11])}</div></section>
    <section class="scenes" aria-label="A booking example" lang="en">
     <div class="sequence-film"><div class="scene-frame">${loop('tide', 'data-stay="/assets/stay.mp4" data-ocean="/assets/ocean.mp4"')}
      <div class="shot-text"><p>A coastal stay</p><h2><span data-figure>01</span></h2><p data-legend>Find a room.</p></div>
      <div class="scene-commands"><button class="button openfilm">${t[10]} <span>00:30</span></button></div>
     </div></div>
     <div class="beats">
      ${flat(
        [
          ['01', 'Find a room.', 'Put a pet filter next to the dates. If the guest arrives from a search for dog-friendly rooms, show the policy and link straight to availability.'],
          ['02', 'Check the details.', 'Explain how many dogs can stay, whether there’s a charge and where a guest can walk from the door. Keep these details with the room.'],
          ['03', 'Confirm the stay.', 'Show the selected room, dates, pet charge and deposit together. Let the guest change a date without losing the room selection.'],
        ],
        ([stat, line, detail], i) =>
          `<div class="beat" data-stat="${stat}" data-line="${line}"><div><p class="category">${['Search', 'Room details', 'Checkout'][i]}</p><h3>${['Which rooms take dogs?', 'What will it cost?', 'Is everything in the booking?'][i]}</h3><p>${detail}</p>${i === 2 ? `${tag('/work/' + k, t[11], 'button button-outline')}` : ''}</div></div>`,
      )}
     </div></section>`
  }
  function cards(keys = stories) {
    return `<div class="work-highlights">${flat(keys, (k, i) => {
      const d = project(k)
      return `<a class="story-tile" data-reveal href="/work/${k}" lang="en"><div class="story-media">${img(cover(d.slug))}<strong>${label(k)}</strong></div>
     <p class="category">${d.client ? type(k) : exampleLabel}</p><h3>${cardTitle(label(k))}</h3><p class="outcome">${esc(d.name)}</p>
     <span class="button button-outline">${t[11]}</span></a>`
    })}</div>`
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
              <span>how we work how we <b>w</b></span>
              <span><b>rk</b> how we work how we work</span>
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
  function clientWork() {
    const [category, title, read, studioTitle, sydneyText, auditText, travelText] = {
      en: ['Client case study', 'What clients say.', 'Read case study', 'Studio projects',
        'From 40 to 105 monthly calls in five months.',
        'What a $60 hat revealed in an e-commerce SEO audit.',
        'How we planned 48 travel guides around the choices visitors face.'],
      de: ['Kundenprojekt', 'Kundenstimmen.', 'Zur Fallstudie', 'Studioprojekte',
        'Von 40 auf 105 Anrufe pro Monat in fünf Monaten.',
        'Was ein Hut für 60 Dollar beim SEO-Audit eines Onlineshops zeigte.',
        'Wie wir 48 Reiseführer rund um die Fragen von Reisenden planten.'],
      fr: ['Étude de cas', 'Paroles de clients.', 'Lire l’étude de cas', 'Projets du studio',
        'De 40 à 105 appels par mois en cinq mois.',
        'Ce qu’un chapeau à 60 dollars a révélé lors de l’audit SEO de la boutique.',
        'Les questions des voyageurs ont guidé la préparation de 48 articles.'],
      it: ['Caso studio', 'La voce dei clienti.', 'Leggi il caso studio', 'Progetti dello studio',
        'Da 40 a 105 chiamate al mese in cinque mesi.',
        'Cosa ha rivelato un cappello da 60 dollari durante l’audit SEO del negozio.',
        'Come abbiamo pianificato 48 guide partendo dalle domande di chi viaggia.'],
      nl: ['Klantcase', 'Klanten aan het woord.', 'Bekijk de case', 'Studioprojecten',
        'Van 40 naar 105 telefoontjes per maand in vijf maanden.',
        'Wat een hoed van 60 dollar liet zien bij de SEO-audit van een webshop.',
        'Hoe we 48 reisgidsen planden aan de hand van vragen van reizigers.'],
      ru: ['Кейс клиента', 'Отзывы клиентов.', 'Читать кейс', 'Проекты студии',
        'С 40 до 105 звонков в месяц за пять месяцев.',
        'Что показала шляпа за 60 долларов при SEO-аудите интернет-магазина.',
        'Как мы составили план 48 статей на основе вопросов путешественников.'],
    }[lang]
    const clients = [
      [project('aussie-bucket-list'), travelText],
      [project('sydney-ac-repair'), sydneyText],
      [project('dannijopro-seo-audit'), auditText],
    ]
    const featured = flat(clients, ([d, text]) => `<a class="story-tile client-tile" data-reveal href="/${d.slug}">
      <div class="story-media">${img(cover(d.slug))}</div>
      <p class="category">${category} <span aria-hidden="true">·</span> ${esc(d.clientName)}</p>
      <h3 lang="en">${cardTitle(esc(d.label))}</h3><p class="outcome">${esc(text)}</p>
    </a>`)
    const feedback = flat(clients, ([d]) => {
      const { quote, summary, photo, credit } = d.feedback
      return `<figure class="client-voice" data-reveal>
        ${quote ? `<blockquote lang="en">“${esc(quote)}”</blockquote>` : `<p lang="en">${esc(summary)}</p>`}
        <figcaption>${img(photo)}<div lang="en"><strong>${esc(d.clientName)}</strong>
          <span>${esc(d.label)}</span><small>${esc(credit.replace(d.label + ' · ', ''))}</small></div>
          <a href="/${d.slug}" aria-label="${esc(read)} — ${esc(d.label)}">${read}</a>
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
      </section>
      <section class="wide highlights studio-projects" aria-labelledby="prototypes-title">
        <div class="section-title"><h2 class="extended" id="prototypes-title" data-words>${studioTitle}</h2></div>
        ${cards(['northfield-analytics', 'still-point-studio', 'patel-sons-heating'])}
      </section>`
  }
  function home() {
    return (
      opening() +
      servicesBlock() +
      invitation() +
      feature() +
      clientWork() +
      studioFeature() +
      readingList()
    )
  }
  function portfolio() {
    const order = projects
    return `<div class="wide collection">
     <div class="invitation"><div class="question-line"><p class="topic">${t[8]}</p><h1>${en ? `Work you can ${ring('try')} <span class="serif">for yourself.</span>` : esc(pages[href('work')].name)}</h1></div></div>
     <p class="work-note" lang="en">Explore the Aussie Bucket List content plan, the Sydney AC project and the DannijoPro store audit. Try 15 tools we built in-house, see our website rebuild or browse 10 sample briefs.</p>
     <div class="index-bar"><p>${en ? 'Showing' : ' '} <span data-total>${order.length}</span> ${en ? 'projects' : L.work}</p>
     ${panel(
       'Filters',
       `<nav class="filters" aria-label="Filter work" lang="en"><button data-filter="all" aria-pressed="true">All work</button><button data-filter="client" aria-pressed="false">Client case studies</button><button data-filter="case" aria-pressed="false">Studio case studies</button><button data-filter="rebuild" aria-pressed="false">Website rebuild</button><button data-filter="concept" aria-pressed="false">Sample briefs</button></nav>
     <nav class="disciplines">${['SEO', 'GEO', 'Content', 'Web', 'E-commerce'].map((label) => `<button data-discipline="${label}" aria-pressed="false">${label}</button>`).join('')}</nav>`,
       en ? 'See work' : L.work,
     )}</div>
     <div class="featured-row"><p>${L.selected}</p>${cards(['aussie-bucket-list', 'sydney-ac-repair', 'dannijopro-seo-audit'])}</div>
     <div class="listing project-index" id="industry-case-studies" lang="en"><div class="index-label"><span>Project</span><span>Focus</span><span>Services</span><span></span></div>
      ${flat(order, (k) => {
        const [, service] = workArt[k]
        return `<a class="project-row" data-focus="${esc(service)}" href="/work/${k}" data-type="${projectGroup(k)}"><div><h3>${label(k)}</h3><small>${type(k)}</small></div><p>${esc(project(k).name)}</p><span>${cardTitle(esc(service))}</span><span class="button project-visit">View work</span><div class="hover-shot" aria-hidden="true">${img(cover(project(k).slug))}</div></a>`
      })}</div>
     <button class="button show-projects">${en ? 'Load more' : L.allWork}</button><p class="disclaimer" lang="en">Sample briefs describe proposed work. The photographs illustrate each subject and do not identify clients.</p>
    </div>`
  }
  function evidence() {
    return `<section class="report wrap"><div><p class="category">Build checks</p><h2>Keeping ${ring('every')} search destination.</h2><p>We matched the four original sitemaps against the rebuilt site, then checked every internal page link in the generated HTML. These checks cover the preview build. Live traffic and lead volume still need to be measured after launch.</p>
    ${go('sitemap', 'Browse the site map')}</div>
   <div><div class="comparison"><div>URLs retained<strong data-count="374">374</strong></div><div>Missing pages<strong>0</strong></div></div>
    ${flat(
      [
        ['Core pages', 'core'],
        ['Services', 'services'],
        ['Project pages', 'work'],
        ['Insights pages', 'articles'],
      ],
      ([a, v]) =>
        `<p class="comparison-row"><span>${a}</span><span>${Object.values(pages).filter((p) => !p.client && !['sitemap','cookie-policy','accessibility','pricing'].includes(p.slug) && ({ services: 'services', work: 'work', insights: 'articles' }[p.slug.split('/')[0]] || 'core') === v).length}</span>${tag(origin + '/sitemap-' + v + '.xml', 'Source', 'button button-outline')}</p>`,
    )}
    <small>These counts cover the original addresses. The three client case studies, site map, pricing pages, cookie policy and accessibility statement are additional pages.</small></div></section>`
  }
  return { home, invitation, process, nav, loop, portfolio, evidence, film }
}
