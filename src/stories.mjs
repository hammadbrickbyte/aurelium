import { cardTitle, ring, headline, scrollCue } from './motion.mjs'
import { services, workArt, filmLines } from './copy.mjs'

export const results = {
  'salt-anchor-inn': {
    title: 'A direct route to a room on the coast',
    metric: 'Share of direct bookings',
    period: 'One season',
    before: 22,
    after: 41,
    unit: '%',
    clip: 'tide',
    intro:
      'Guests could find the inn on booking sites. The harder part was finding a reason to book with the owners.',
    change:
      'A new booking engine took deposits, room pages answered questions about dogs and parking, and a local walking guide gave guests a reason to visit.',
    extra: [
      ['Website bookings', '96', '214'],
      ['Average stay', '1.8 nights', '2.2 nights'],
    ],
  },
  'northfield-analytics': {
    title: 'Getting on the shortlist in AI search',
    metric: 'Monthly demo requests',
    period: 'Five months',
    before: 14,
    after: 20,
    clip: 'research',
    intro:
      'Retailers were asking AI assistants which analytics tools to use. Northfield rarely made the shortlist.',
    change:
      'The team rewrote the pricing page and published a benchmark from 120 stores so that assistants could cite the original research.',
    extra: [
      ['Questions tracked', '5', '5'],
      ['Assistants tested', '3', '3'],
    ],
  },
  'still-point-studio': {
    title: 'Bringing beginners into midweek classes',
    metric: 'New students per month',
    period: 'Five months',
    before: 6,
    after: 17,
    clip: 'stillness',
    intro:
      'Monday was full. First-time visitors were unsure which of the quieter classes they could join.',
    change:
      'New class pages explained pace, level and what to bring. A first-visit guide led straight to the timetable.',
    extra: [
      ['Intro bookings online', '4', '13'],
      ['Average attendance outside Monday', '5', '9'],
    ],
  },
  'patel-sons-heating': {
    title: 'Finding local customers without a lead broker',
    metric: 'Monthly enquiries',
    period: 'Ten weeks',
    before: 14,
    after: 39,
    intro: 'A local heating company depended on a paid service for seven in ten enquiries.',
    change:
      'The team built faster service pages with local job photos, clear prices and a way to call from every screen.',
    extra: [
      ['Google reviews', '23', '71'],
      ['Estimated cost per enquiry', '£28', '£9'],
    ],
  },
}
const translated = {
  en: [
    'Aurelium Studio',
    'Get found online.',
    'Win more enquiries.',
    'Book a free call',
    'Explore work',
    'Four ways we help customers find you and get in touch.',
    'What can we do for you?',
    'Connect',
    'Our work',
    'On our minds',
    'Watch film',
    'Read case study',
    'Services',
    'Learn more',
    'Reported figures have not been independently verified.',
    'Case study',
    'Reported results',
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
// Illustrated campaigns share a still and a moving version throughout the site.
export const campaigns = {
  'salt-anchor-inn': 'inn',
  'northfield-analytics': 'field',
  'still-point-studio': 'calm',
  'aurelium-studio': 'folio',
}
const stories = ['salt-anchor-inn', 'northfield-analytics', 'still-point-studio']
// Portrait cards and widescreen headers share each service's film.
const formats = ['search', 'discovery', 'production', 'web']
export const serviceFilms = ['organic', 'answers', 'creator', 'developer']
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
  concept,
  origin,
  guideRow,
  panel,
}) {
  const t = translated[lang]
  const project = (k) => pages['/work/' + k]
  const label = (k) => esc(k === 'aurelium-studio' ? 'Aurelium Studio' : project(k).label)
  const btn = (url, title) => tag(url, title, 'button')
  const type = (k) =>
    concept(k)
      ? 'Studio concept'
      : k === 'aurelium-studio'
        ? 'In-house project'
        : results[k]
          ? 'Reported case study'
          : 'Illustrative case study'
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
    return `<dialog class="theatre" aria-label="The Salt and Anchor Inn">
   <div class="film-stage"><video playsinline preload="none" data-src="/assets/film.mp4" data-portrait="/assets/portrait.mp4" data-mobile="/assets/mobile.mp4" poster="/assets/seaside.webp" aria-label="A coastal inn makes it easier to book direct. Illustrative footage and instrumental score."></video>
   <p class="captions" lang="en" data-lines="${esc(JSON.stringify(filmLines))}"></p></div>
   <div class="film-top"><span>Salt &amp; Anchor Inn</span><button class="exit-film">${L.close}</button></div>
   <div class="film-bottom"><button class="film-toggle">${L.pause}</button><span class="time">00:00</span><input type="range" aria-label="${L.studioFilm}" min="0" max="30" step=".05" value="0"><span>00:30</span><button class="mute" data-on="${L.soundOn}" data-off="${L.soundOff}">${L.soundOff}</button></div>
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
    <span class="sequence" aria-hidden="true">0${i + 1}</span><div class="service-image">${loop(formats[i], `data-landscape="/assets/${serviceFilms[i]}.mp4" data-cover="/assets/${serviceFilms[i]}-still.webp"`)}</div>
    <p class="category">${t[12]}</p><h3>${cardTitle(esc(en && i === 3 ? 'Web development' : sName(i)))}</h3><p class="summary">${esc(
      en
        ? [
            'Reach people searching for your services in the places you serve.',
            'Help AI assistants find and cite your products when buyers ask for options.',
            'Show how your product works through articles, videos and customer stories.',
            'Turn visits into enquiries with faster pages and simpler booking forms.',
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
     <div class="cinema"><video class="trailer" aria-hidden="true" playsinline muted loop preload="none" poster="/assets/opening.webp" data-poster="/assets/mosaic.webp" data-src="/assets/trailer.mp4" data-mobile="/assets/preview.mp4"></video></div>
     <div class="promise"><h1><span class="firstline"><span class="topic">${t[0]}</span> <span class="line-clip"><span>${esc(t[1])}</span></span></span> <span class="line-clip"><span>${esc(t[2])}</span></span></h1>
      ${en ? '<p class="hero-summary">We build websites, help people find you on Google and in AI answers, and write the pages that turn visits into enquiries.</p>' : ''}
      <div class="ctas">${tag('#contact', en ? 'Let’s connect' : t[3], 'button')}${go('work', t[4])}</div>
     </div>
     ${scrollCue(L.services)}<div class="movie-controls"><span class="clock" aria-hidden="true">00:00</span><button class="trailer-toggle" data-play="${L.play}" data-pause="${L.pause}">${L.play}</button></div>
     ${film()}</section>`
  }
  function feature() {
    const k = 'salt-anchor-inn'
    return `<section class="feature-intro wide">
    <p class="topic">${t[15]}</p><div lang="en"><h2 class="extended" data-words>Could more guests book directly?</h2>
    <p>For every room booked through a travel site, the Salt &amp; Anchor Inn paid up to 18% in commission. This example shows how answering questions about a stay can help guests book directly. The inn’s reported figures are unverified.</p>
    ${btn('/work/' + k, t[11])}</div></section>
    <section class="scenes" aria-label="Salt and Anchor Inn" lang="en">
     <div class="sequence-film"><div class="scene-frame">${loop('tide', 'data-stay="/assets/stay.mp4" data-ocean="/assets/ocean.mp4"')}
      <div class="shot-text"><p>The Salt &amp; Anchor Inn</p><h2><span data-figure>22%</span></h2><p data-legend>of bookings were direct the previous season.</p></div>
      <div class="scene-commands"><button class="button openfilm">${t[10]} <span>00:30</span></button><button class="button pause-scene" data-play="${L.play}" data-pause="${L.pause}">${L.pause}</button></div>
     </div></div>
     <div class="beats">
      ${flat(
        [
          [
            '22%',
            'of bookings were direct the previous season.',
            'The inn paid a commission on most stays. On its own website, the button to book a room was hidden below the first screen.',
          ],
          [
            '11',
            'rooms at a family-run inn on the Yorkshire coast.',
            'The team answered these questions on the site and added a booking engine. Guests could see the rooms, check dates and pay a deposit in one visit.',
          ],
          [
            '41%',
            'of bookings were direct by the end of the season.',
            'The inn reported 214 website bookings, up from 96. The share of direct bookings rose from 22% to 41% in one season.',
          ],
        ],
        ([stat, line, detail], i) =>
          `<div class="beat" data-stat="${stat}" data-line="${line}"><div><p class="category">${['Before the redesign', 'The booking experience', 'Reported results'][i]}</p><h3>${['Guests found the inn on travel sites.', 'Could guests bring a dog? Where would they park?', 'More guests booked directly.'][i]}</h3><p>${detail}</p>${i === 2 ? `<small>${t[14]}</small>${tag('/work/' + k, t[11], 'button button-outline')}` : ''}</div></div>`,
      )}
     </div></section>`
  }
  function cards(keys = stories) {
    return `<div class="work-highlights">${flat(keys, (k, i) => {
      const d = results[k]
      return `<a class="story-tile" data-reveal href="/work/${k}" lang="en"><div class="story-media">${campaigns[k] ? loop(campaigns[k]) : img(workArt[k][0])}<strong>${label(k)}</strong></div>
     <p class="category">${t[16]}</p><h3>${cardTitle(label(k))}</h3><p class="outcome">${d.metric} grew from ${d.before}${d.unit || ''} to ${d.after}${d.unit || ''}.</p>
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
        <video playsinline controls preload="none" data-src="/assets/process.mp4" aria-label="${title}"></video>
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
    `<section class="invitation"><div class="question-line" data-reveal><p class="topic">${t[7]}</p><h2>${en ? `What can we do for ${ring('you')}?` : headline(esc(t[6]), true, false)}</h2></div><div class="ctas">${tag('#contact', en ? 'Reach out' : L.contact, 'button')}</div></section>`
  function home() {
    return (
      opening() +
      servicesBlock() +
      invitation() +
      feature() +
      `<section class="wide highlights" id="work"><div class="section-title"><h2 class="extended" data-words>${t[8]}</h2>${go('work', L.allWork)}</div>${cards(['northfield-analytics', 'still-point-studio', 'salt-anchor-inn'])}<p class="disclaimer">${t[14]}</p></section>` +
      studioFeature() +
      readingList()
    )
  }
  function portfolio() {
    const order = [
      ...stories,
      'patel-sons-heating',
      'aurelium-studio',
      ...projects.filter((k) => !results[k] && k !== 'aurelium-studio'),
    ]
    return `<div class="wide collection">
     <div class="invitation"><div class="question-line"><p class="topic">${t[8]}</p><h1>${en ? `From the first ${ring('search')} to a booked room, <span class="serif">a class or a sales call.</span>` : esc(pages[href('work')].name)}</h1></div></div>
     <div class="index-bar"><p>${en ? 'Showing' : ' '} <span data-total>26</span> ${en ? 'projects' : L.work}</p>
     ${panel(
       'Filters',
       `<nav class="filters" aria-label="Filter work" lang="en"><button data-filter="all" aria-pressed="true">All work</button><button data-filter="case" aria-pressed="false">Case studies</button><button data-filter="concept" aria-pressed="false">Studio concepts</button></nav>
     <nav class="disciplines">${['SEO', 'GEO', 'Content', 'Web', 'E-commerce'].map((label) => `<button data-discipline="${label}" aria-pressed="false">${label}</button>`).join('')}</nav>`,
       en ? 'See work' : L.work,
     )}</div>
     <div class="featured-row" data-type="case"><p>${L.selected}</p>${cards()}</div>
     <div class="listing project-index" id="industry-case-studies" lang="en"><div class="index-label"><span>Project</span><span>Focus</span><span>Services</span><span></span></div>
      ${flat(order, (k) => {
        const [photo, service, line] = workArt[k]
        return `<a class="project-row" data-focus="${esc(service)}" href="/work/${k}" data-type="${concept(k) ? 'concept' : 'case'}"><div><h3>${label(k)}</h3><small>${type(k)}</small></div><p>${esc(results[k]?.title || line || project(k).name)}</p><span>${cardTitle(esc(service))}</span><span class="button project-visit">View work</span><div class="hover-shot" aria-hidden="true">${img(campaigns[k] ? campaigns[k] + '-still' : photo)}</div></a>`
      })}</div>
     <button class="button show-projects">${en ? 'Load more' : L.allWork}</button><p class="disclaimer">${t[14]} ${en ? 'Six case studies use illustrative figures. Studio concepts are fictional briefs.' : ''}</p>
    </div>`
  }
  function outcome(k) {
    const d = results[k]
    if (!d) return ''
    const u = d.unit || ''
    return `<section class="report wrap"><div><p class="category">Reported results</p><h2>${headline(d.metric, true, false)}</h2><p>${d.intro}</p><p>${d.change}</p></div>
    <div><div class="comparison" role="group" aria-label="${esc(d.metric)}"><div>Before<strong>${d.before}${u}</strong></div><div>${d.period} later<strong><span data-count="${d.after}" data-from="${d.before}">${d.after}</span>${u}</strong></div></div>
    ${flat(d.extra, ([key, a, b]) => `<p class="comparison-row"><span>${key}</span><span>${a}</span><strong>${b}</strong></p>`)}
    <small>Figures from Aurelium Studio’s project write-up. ${t[14]} The imagery is illustrative.</small>
    ${tag(origin + '/work/' + k, 'Published project', 'button button-outline')}</div></section>`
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
        `<p class="comparison-row"><span>${a}</span><span>${Object.values(pages).filter((p) => p.slug !== 'sitemap' && ({ services: 'services', work: 'work', insights: 'articles' }[p.slug.split('/')[0]] || 'core') === v).length}</span>${tag(origin + '/sitemap-' + v + '.xml', 'Source', 'button button-outline')}</p>`,
    )}
    <small>We added a separate human-readable site map, bringing the new build to 375 pages across six languages.</small></div></section>`
  }
  return { home, invitation, process, nav, loop, portfolio, outcome, evidence, film }
}
