import { ring, headline, cover, gallery } from './motion.mjs'
import { studio, results } from './stories.mjs'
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
      `<a href="${href(k)}"${slug.split('/')[0] === k ? ' aria-current="page"' : ''}>${L[k]}</a>`,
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
       <span class="post-kind">${en ? 'Blog Post' : L.insights}</span><h3>${headline(esc(d.name), false)}</h3><small>${esc(d.minutes)}</small>
       <span class="button">${read}</span><div aria-hidden="true" class="hover-shot">${img(cover(d.slug))}</div></a>`
  }
  const experience = studio({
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
  const header = `<header class="mast wide">${logo}<nav id="navigation">${experience.nav()}</nav><div class="actions">${tag(slug ? href('contact') : '#contact', en ? 'Connect' : L.contact, 'connect')}<button class="menu" type="button" aria-expanded="false" aria-controls="navigation" data-close="${L.close}">${L.menu}</button></div></header>`
  const otherRoutes = Object.entries(languages).filter(([l]) => pages[linkFor(l, slug)]?.lang === l)
  const footer = `<footer class="wrap"><div class="footer-top">${logo}<nav>${nav}${go('contact', L.contact, '')}</nav></div>
 <div class="footer-end"><span>Aurelium Studio © ${new Date().getFullYear()}</span>
 <div class="locales">${flat(Object.entries(languages), ([l, title]) => `<a lang="${l}" hreflang="${l}" href="${pages[linkFor(l, slug)]?.lang === l ? linkFor(l, slug) : linkFor(l, '')}" ${l === lang ? 'aria-current="true"' : ''}>${title}</a>`)}</div>
 <div>${go('privacy', L.privacy, '')}${tag(origin + '/login', 'Login')}${en ? tag('/editorial-policy', 'Editorial policy') + tag('/sitemap', 'Sitemap') : ''}</div></div></footer>`
  const cta = () =>
    `<section class="wrap end-cta block" data-reveal><h2>${en ? `Let’s ${ring('talk')}.` : L.start}</h2><p>${en ? 'Tell us where you want more enquiries. We’ll spend 30 minutes looking at what’s getting in the way.' : esc(pages[href('contact')].booking)}</p><div class="ctas">${book()}${contact(en ? 'Send a message' : L.enquiry, 'button button-outline')}</div></section>`
  function directory() {
    return `<section class="wrap block offerings" id="services"><div class="section-title"><h2 data-reveal>${en ? `What we ${ring('do')}.` : L.what}</h2>${slug !== 'services' ? go('services', L.allServices) : ''}</div>
  <div class="offer-content"><div class="offer-art" data-reveal>${flat(services, (s) => img(s.image))}</div>
   <div class="offer-list">${flat(services, (s, i) => `<a data-image="${i}" href="${href('services/' + s.slug)}"><h3>${esc(sName(i))}</h3><p>${esc(en ? s.short : pages[href('services/' + s.slug)].lead)}</p></a>`)}</div>
  </div></section>`
  }
  function workTile(k, large = false) {
    const d = pages['/work/' + k],
      [art, service, line] = workArt[k]
    return `<a class="tile ${large ? 'feature' : ''}" href="/work/${k}" data-reveal lang="en" data-type="${concept(k) ? 'concept' : 'case'}">
   <div class="picture">${img(art)}</div><div class="tile-note"><h3>${esc(k === 'aurelium-studio' ? 'Aurelium Studio' : d.label)}</h3><span>${esc(concept(k) ? 'Studio concept' : service)}</span></div>
   ${large ? `<p>${esc(line || d.lead)}</p>` : ''}</a>`
  }
  const selected = () =>
    `<section class="wrap block"><div class="section-title"><h2 data-reveal>${en ? `Selected ${ring('work')}.` : L.selected}</h2>${go('work', L.allWork)}</div><div class="work-grid">${projects
      .slice(0, 2)
      .map((k) => workTile(k, true))
      .join('')}</div></section>`
  const related = (arr) =>
    arr.length
      ? section(
          L.insights,
          arr.map((v) => guideRow(v)).join('') +
            go('insights', L.guides, 'button button-outline more'),
          'related',
        )
      : ''
  const faqSection = (q = faq) =>
    section('Common <span class="accent">questions.</span>', questions(q), 'faqs')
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
      L.start,
      'button',
      '?service=' + encodeURIComponent(index === 1 ? 'GEO' : group),
    )
    const title =
      en && s
        ? [
            `Show up <span class="serif">when it ${ring('matters')}.</span>`,
            `Make the <span class="serif">${ring('shortlist')}.</span>`,
            `Answer the ${ring('question')} <span class="serif">behind the click.</span>`,
            `A website that earns <span class="serif">the next ${ring('click')}.</span>`,
          ][index]
        : headline(esc(page.name))
    const main = `<header class="wrap service-head editorial-head"><p class="eyebrow">${s ? sName(index) : L.services}</p><div><h1>${title}</h1><div class="intro"><p>${esc(text)}</p>${control}</div></div></header>`
    const clip = ['tide', 'retail', 'editorial', 'studio'][index]
    const media = clip
      ? experience.loop(clip) +
        `<button class="button pause-scene" data-play="${L.play}" data-pause="${L.pause}">${L.pause}</button>`
      : img(art, '', true)
    return (
      main +
      `<div class="wrap"><div class="panorama expand">${media}</div></div>` +
      (en && s
        ? section('What we’ll <span class="accent">do.</span>', rows(s.steps))
        : `<div class="wrap reading"><aside>${go('services', L.allServices)}</aside>${prose(page.body)}</div>`) +
      (page.deliverables?.length
        ? section('What you <span class="accent">get.</span>', rows(page.deliverables))
        : '') +
      (s && en
        ? section('In <span class="accent">practice.</span>', workTile(s.example, true))
        : '') +
      (more.length
        ? section(
            L.services,
            `<div class="directory-links">${flat(more, ([url, d]) => tag(url, shorten(d.name)))}</div>`,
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
    const cutaway = {
      'salt-anchor-inn': 'coast',
      'northfield-analytics': 'market',
      'still-point-studio': 'yoga',
      'patel-sons-heating': 'home',
      'aurelium-studio': 'opening',
      'fashion-collection-launch': 'fashion',
      'lumen-creative': 'design',
      'ember-oak': 'service',
      'greenleaf-supplies': 'shelves',
      'harlow-pike-legal': 'office',
      'meridian-health-tech': 'computer',
      'castellan-software': 'studio',
    }[k]
    const chapters = page.body.split('</section>')
    if (cutaway && chapters.length > 2) {
      const at = Math.floor((chapters.length - 1) / 2)
      const insert =
        k === 'salt-anchor-inn'
          ? `<video class="loop" muted playsinline loop aria-hidden="true" preload="none" poster="/assets/coast.webp" data-src="/assets/ocean.mp4"></video><button class="button pause-scene" data-play="Play" data-pause="Pause">Pause</button>`
          : img(cutaway)
      chapters[at] = `<div class="panorama expand cutaway">${insert}</div>` + chapters[at]
    }
    const narrative = chapters.join('</section>')
    return `<div class="wrap case-head"><header class="editorial-head"><div class="eyebrow">${esc(service)}<p>${results[k] ? 'Reported case study' : concept(k) ? 'Studio concept' : page.brief ? 'Illustrative case study' : 'In-house project'}</p></div><h1>${esc(page.label)} <span class="serif case-deck">${headline(esc(results[k]?.title || line || page.name), true, false)}</span></h1></header><div class="panorama expand">${photo}${k === 'salt-anchor-inn' ? '<button class="button openfilm">Watch film <span>00:30</span></button>' : ''}</div></div>
   ${k === 'salt-anchor-inn' ? experience.film(true) : ''}
   ${k === 'aurelium-studio' ? experience.evidence() : experience.outcome(k)}
   <article class="wrap reading narrative"><aside><p>${note}</p>${flat(matching, (s) => go('services/' + s.slug, s.name, 'button button-outline case-service'))}${go('work', 'All work')}</aside>${prose((page.brief ? '<p>' + esc(page.brief) + '</p>' : '') + narrative)}</article>
   ${section('Next <span class="accent">project.</span>', workTile(projects[(projects.indexOf(k) + 1) % projects.length], true))}`
  }
  function insights() {
    const group = slug.split('/')[1]
    const guides = longReads.filter(([, d]) => d.lang === lang && (!group || category(d) === group))
    return (
      heading(
        en && !group
          ? `Notes from <span class="serif">the ${ring('studio')}.</span>`
          : headline(esc(page.name)),
        en && !group
          ? 'Practical guides for the people responsible for bringing better enquiries through a website.'
          : page.lead,
      ) +
      `<div class="wrap index-hero"><a href="${guides[0][0]}"><div class="panorama expand">${img(cover(guides[0][1].slug), '', true)}</div><div><p class="category">${L.insights}</p><h2>${headline(esc(guides[0][1].name), false)}</h2><span class="button">${en ? 'Read now' : L.guides}</span></div></a></div><div class="wrap library"><div class="searchbar"><nav class="filters">${flat(['', ...chapters], (ch) => tag(href('insights' + (ch ? '/' + ch : '')), !ch ? L.all : sName(ch === 'seo' ? 0 : ch === 'content-creation' ? 2 : 3), (group || '') === ch ? 'current' : ''))}</nav><input type="search" id="search" aria-label="${L.search}" placeholder="${L.search}"></div>
  <p id="empty" hidden role="status">${L.none}</p>${guides.map((v) => guideRow(v, true)).join('')}</div>`
    )
  }
  function guide() {
    const list = page.related.map((p) => [p, pages[p]]).filter(([, v]) => v?.kind === 'guide')
    return `<article class="wrap article"><header class="reader-head"><p class="eyebrow">${L.insights}</p><h1>${headline(esc(page.name))}</h1><div class="byline">${go('about', 'Aurelium Studio', '')}<span>${esc(page.minutes)}</span></div><p>${esc(page.lead)}</p></header>
  <div class="panorama expand">${img(cover(slug), '', true)}</div>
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
      heading(
        en
          ? `Inside <span class="serif">Aurelium ${ring('Studio')}.</span>`
          : headline(esc(page.name)),
        en
          ? 'We’re an independent team working across search, editorial and web development. The first thing we want to know is what a good enquiry looks like for your business.'
          : page.lead,
        contact(),
      ) +
      gallery(['studio', 'photoshoot', 'design'], img) +
      flat(content, ([title, paras]) =>
        section(
          esc(title),
          `<div class="essay">${flat(paras, (p) => '<p>' + esc(p) + '</p>')}</div>`,
        ),
      ) +
      selected()
    )
  }

  function enquiry() {
    const data = pages[href('contact')]
    const title = en
      ? slug
        ? `We’d love to <span class="serif">hear from ${ring('you')}.</span>`
        : `What’s your ${ring('next')} project?`
      : headline(esc(data.name))
    return `<div class="wrap enquiry" id="contact">${slug ? `<h1>${title}</h1>` : ''}<div id="booking" data-reveal>${!slug ? `<h2>${title}</h2>` : en ? '<h2>Get in touch.</h2>' : ''}
   <p>${esc(en ? 'Tell us what you want your website to do better. We’ll reply with a starting point and what we’d need to quote for the work.' : data.lead)}</p>
   <div class="booking">${book('button button-outline')}<p>${esc(en ? 'Prefer a conversation? Choose a time for a free 30-minute call.' : data.booking)}</p></div></div>
   <form id="project" action="/api/contact" method="post" data-error="${L.error}">
   <div class="fields"><label>${L.name}<input autocomplete="name" required name="name" maxlength="100" pattern=".*\\S.*"></label>
   <label>${L.email}<input autocomplete="email" type="email" name="email" maxlength="240" required></label></div>
   <label>${L.company} <small>${L.optional}</small><input autocomplete="organization" name="company" maxlength="200"></label>
   <fieldset><legend>${L.type} <small>${L.optional}</small></legend><div class="options">${flat(['seo', 'GEO', 'content-creation', 'web-development', 'other'], (v, i) => `<label><input type="checkbox" name="service" value="${v}"><span>${i === 4 ? L.other : i === 3 && en ? 'Website' : sName(i)}</span></label>`)}</div></fieldset>
   <label>${L.message}<textarea rows="3" required name="project" maxlength="4000"></textarea></label>
   <input class="honey" tabindex="-1" aria-hidden="true" autocomplete="off" name="website">
   <p class="fineprint">${L.use} ${go('privacy', L.privacy)}</p>
   <button type="submit" class="button">${L.submit}</button><p role="alert"></p></form>
   <div id="sent" tabindex="-1" hidden><h2>${L.success}</h2><p>${L.thanks}</p>${go('work', L.allWork)}</div></div>`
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
      ? `<h2>Project enquiries</h2><p>We use your name, email address, project details and any company information you provide to answer your enquiry. We store enquiries in a private database. Please keep sensitive details out of the form.</p><h2>Scheduling a call</h2><p>When you follow our booking link, Cal.com handles availability, booking details and confirmations under its <a href="https://cal.com/privacy">privacy policy</a>.</p><h2>Cookies and media</h2><p>This site serves its fonts and video from our own server. It uses no advertising or analytics cookies.</p><h2>Your information</h2><p>To ask about, update or delete a previous enquiry, contact us using the same email address so we can identify your message.</p>`
      : `<p>${esc(page.lead.split(/(?<=[.?!])\s+/)[0])}</p><p>${go('contact', L.contact)} &nbsp; ${tag('https://cal.com/privacy', 'Cal.com · ' + L.privacy, 'button button-outline')}</p>${tag('/privacy', L.readEn, 'button button-outline')}`
    return `<article class="wrap policy"><h1>${en ? (slug === 'privacy' ? 'Privacy' : 'Editorial policy') : esc(page.name)}</h1>${prose(slug === 'privacy' ? privacy : page.body)}</article>`
  }
  function main() {
    if (!slug) return experience.home() + enquiry()
    if (slug === 'about') return about()
    if (slug === 'contact') return enquiry() + selected()
    if (slug === 'services')
      return (
        heading(
          en
            ? `What can we do <span class="serif">for ${ring('you')}?</span>`
            : headline(esc(page.name)),
          en
            ? 'Do the right people find you? Can they see why you’re a good fit? Is it easy to get in touch? We start with the question that’s costing you business.'
            : page.lead,
          contact(),
        ) +
        gallery(['building', 'editorial-still', 'computer'], img) +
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
 <body class="${!slug ? 'homepage' : 'inner'} ${en ? '' : 'international'}">${header}<main id="main">${main()}${!slug || slug === 'contact' || slug === 'missing' ? '' : cta()}</main>${footer}</body></html>`
}
export const sitemap = () =>
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  flat(Object.keys(pages), (p) => '<url><loc>' + origin + p + '</loc></url>') +
  '</urlset>'
