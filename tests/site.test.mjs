import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { server } from '../server.mjs'
import { pages, render, sitemap } from '../src/pages.mjs'

test('All pages have one title, a canonical URL, a single heading and resolvable internal links', () => {
  const titles = new Set()
  const xml = sitemap()
  for (const path of Object.keys(pages)) {
    const page = render(path)
    assert.equal((page.match(/<h1[> ]/g) || []).length, 1, path)
    assert.ok(page.includes('rel="canonical" href="https://aureliumstudio.com' + path + '"'), path)
    assert.ok(xml.includes('https://aureliumstudio.com' + path + '</loc>'))
    const title = page.match(/<title>(.+?)<\/title>/)[1]
    assert.ok(!titles.has(title), title)
    titles.add(title)
    JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    for (const [, url] of page.matchAll(
      /(?:href|src|poster|data-mobile|data-src|data-portrait)="(\/[^"]+)"/g,
    )) {
      const target = url.split(/[?#]/)[0]
      if (target.startsWith('/assets/'))
        assert.ok(existsSync(new URL('..' + target, import.meta.url)), target)
      else assert.ok(Object.hasOwn(pages, target), path + ' links to ' + url)
    }
  }
})
test('Typography stays upright and the secondary actions use visible buttons', () => {
  const css = readFileSync(new URL('../assets/site.css', import.meta.url), 'utf8')
  assert.doesNotMatch(css, /\b(italic|oblique|underline)\b/i)
  assert.match(css, /font-synthesis:\s*none/)
  assert.match(css, /\.button-outline\s*\{[^}]*border-color:/)
  const home = render('/')
  for (const label of ['Explore work', 'View all work', 'All services', 'Send a message']) {
    assert.ok(home.includes('class="button button-outline">' + label + '</a>'), label)
  }
  for (const path of Object.keys(pages)) {
    assert.doesNotMatch(render(path), /<(?:em|i|u)\b|class="textlink/, path)
  }
})
test('Preview, media ranges and contact processing', async (t) => {
  const dir = mkdtempSync(
    process.env.TMPDIR ? process.env.TMPDIR + '/studio-test-' : '/tmp/studio-test-',
  )
  process.env.DATA_DIRECTORY = dir
  delete process.env.ENQUIRY_WEBHOOK
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port
  const post = (data) =>
    fetch(url + '/api/contact', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    })
  assert.equal((await fetch(url + '/unknown')).status, 404)
  const arrow = await fetch(url + '/assets/arrow.svg')
  assert.equal(arrow.status, 200)
  assert.equal(arrow.headers.get('content-type'), 'image/svg+xml')
  const range = await fetch(url + '/assets/trailer.mp4', { headers: { range: 'bytes=0-45' } })
  assert.equal(range.status, 206)
  assert.equal((await range.arrayBuffer()).byteLength, 46)
  const data = {
    name: 'Preview',
    email: 'preview@example.com',
    service: ['seo', 'GEO'],
    project: 'Sample project',
    referral: 'Google',
  }
  assert.equal((await post({ ...data, email: 'invalid' })).status, 422)
  assert.equal((await post({ ...data, website: 'spam' })).status, 400)
  assert.equal((await post({ ...data, project: ' ' })).status, 422)
  assert.equal((await post(data)).status, 201)
  assert.equal((await fetch(url + '/private/enquiries.sqlite')).status, 404)
  const db = new DatabaseSync(dir + '/enquiries.sqlite', { readOnly: true })
  const row = db.prepare('SELECT email,service,project FROM enquiries').all()
  assert.equal(row.length, 1)
  assert.equal(row[0].service, 'seo, GEO')
  assert.equal(row[0].email, data.email)
  assert.match(row[0].project, /Referred by Google/)
  db.close()
})
test('Retained routes and newly added pages account for the entire website', () => {
  const original = JSON.parse(readFileSync(new URL('source-paths.json', import.meta.url), 'utf8'))
  assert.equal(Object.keys(original).length, 348)
  const routes=Object.values(pages).filter(p=>p.lang==='en').map(p=>p.slug)
  assert.equal(routes.length,85)
  assert.deepEqual(Object.keys(pages).sort(),['','/fr','/de','/nl','/it','/ru'].flatMap(prefix =>
    routes.map(slug=>prefix + (slug ? '/' + slug : '') || '/')).sort())
  for (const path of Object.keys(original)) {
    assert.equal(
      { services: 'services', work: 'work', insights: 'articles' }[pages[path].slug.split('/')[0]] ||
        'core',
      original[path],
    )
  }
})
const clientRoutes = ['/work/aussie-bucket-list', '/work/dannijopro-seo-audit', '/work/sydney-ac-repair']
test('Only client projects appear in Work, the public routes and both sitemaps', () => {
  assert.deepEqual(Object.keys(pages).filter(path => path.startsWith('/work/')).sort(), clientRoutes)
  assert.equal(Object.values(pages).filter(p => p.kind === 'guide').length, 240)
  for (const source of [render('/sitemap'), render('/work')]) {
    const routes = Array.from(source.matchAll(/\/work\/[a-z0-9-]+/g), m => m[0]).sort()
    assert.deepEqual(routes, clientRoutes)
  }
  for (const path of clientRoutes) {
    const links = Array.from(render(path).split('class="more-projects')[1].split('</section>')[0].matchAll(/href="(\/work\/[^"]+)"/g), m => m[1]).sort()
    assert.deepEqual(links, clientRoutes.filter(k => k !== path))
  }
  for (const url of Object.keys(pages)) {
    assert.doesNotMatch(render(url), /data-study=|Sample brief|Studio case study|Try the prototype|Our rebuild/, url)
  }
})

test('Services show matching client links with their own attributed feedback in all languages', () => {
  const [travel, retail, local] = clientRoutes
  for (const [path, p] of Object.entries(pages)) {
    if (p.slug !== 'services' && p.kind !== 'detail') continue
    const expected = {
      services: clientRoutes, seo: clientRoutes, 'content-creation': clientRoutes,
      aeo: [local], aio: [local], geo: [local], leo: [local], local: [local],
      'on-page': clientRoutes, 'off-page': [retail], technical: [local, retail],
      'e-commerce': [retail], web: clientRoutes, 'web-development': [local],
    }[p.slug.split('/').at(-1)] || []
    const html = render(path)
    for (const key of clientRoutes) {
      const localKey = (p.lang==='en'?'':'/'+p.lang)+key
      const {clientName, feedback} = pages[localKey]
      for (const text of [clientName, feedback.quote || feedback.summary, 'href="' + localKey + '"']) {
        assert.equal(html.includes(text), expected.includes(key), path + ' ' + text)
      }
    }
    assert.equal((html.match(/class="work-quote"/g) || []).length, expected.length, path)
  }
})

test('Motion on the home page, navigation and inner pages', () => {
  const home = render('/')
  assert.match(home, /class="scroll-cue" href="#services"/)
  assert.match(home, /What can we do for <span class="ink-word">you<svg/)
  assert.equal((home.match(/class="nav-trigger"/g) || []).length, 5)
  assert.equal((home.match(/class="sub-list"/g) || []).length, 5)
  assert.equal((home.match(/class="guide-link journal-row"/g) || []).length, 6)
  for (const path of [
    '/contact',
    '/work',
    '/services',
    '/about',
    '/insights',
    '/services/seo/geo',
    '/work/sydney-ac-repair',
    '/insights/seo/generative-engine-optimisation',
  ]) {
    const html = render(path)
    const title = html.match(/<h1>(.*?)<\/h1>/s)[1]
    assert.match(title, /class="ink-word/, path)
    assert.match(title, /pathLength="1"/, path)
    assert.match(html, /class="submenu"/)
    assert.equal((html.match(/id="project"/g) || []).length, 1)
  }
})
test('Project narratives and cover media remain linked to their own pages', () => {
  for (const [url, p] of Object.entries(pages)) {
    if (p.kind === 'case') {
      const html = render(url)
      assert.match(html, /class="wrap reading narrative"/)
      for (const section of p.body.split('</section>').filter(Boolean))
        assert.ok(html.includes(section), url)
    }
    if (p.kind === 'guide') {
      const html = render(url)
      assert.match(html, /class="panorama expand"/)
      assert.ok(html.includes(p.body), url)
    }
  }
})

test('Each page family provides its navigation, interactions and motion targets', () => {
  for (const [url, page] of Object.entries(pages)) {
    const html = render(url)
    assert.match(html, /class="site-end"/, url)
    assert.match(html, /data-top/, url)
    if (page.slug === 'work') {
      assert.equal((html.match(/class="client-entry"/g) || []).length, 3)
      assert.match(html, /id="industry-case-studies"/)
    }
    if (page.slug === 'contact') {
      assert.doesNotMatch(html, /data-land=|class="planet"|globe-toggle/, url)
      assert.match(html, /class="contact-hero wide"/, url)
      assert.match(html, /id="contact".*<form id="project"/s, url)
    }
    if (page.kind === 'case' || page.kind === 'guide') {
      assert.ok(html.includes('data-url="https://aureliumstudio.com' + url + '"'), url)
      assert.match(html, /class="panorama expand"/, url)
    }
    if (page.kind === 'detail')
      assert.match(html, /class="(solution-film|service-head floated)"/, url)
    if (page.kind !== 'guide' && page.slug.startsWith('insights')) {
      assert.match(html, /class="editor-choice"/, url)
      assert.match(html, /id="search"/, url)
    }
  }
})

test('Service and project arrows stay attached to the final word', () => {
  const home = render('/')
  assert.equal((home.match(/class="card-end"/g) || []).length, 7)
  assert.ok(home.includes('Aussie Bucket <span class="card-end">List</span>'))
  assert.ok(home.includes('Choose your language'))
  for (const topic of ['seo', 'geo', 'content-creation', 'web-development']) {
    assert.ok(home.includes('/assets/photo-' + topic + '.webp'))
  }
  assert.equal((render('/work').match(/class="work-quote"/g) || []).length, 3)
  assert.ok(render('/work/sydney-ac-repair').includes('class="ink-word">105<svg'))
})

test('Service pages separate the headline, explanation, example, costs and project brief', () => {
  for (const slug of ['seo', 'seo/geo', 'web-development', 'content-creation']) {
    const html = render('/services/' + slug)
    const intro = html.match(/id="overview"><h2[^>]+>(.*?)<\/h2><p data-reveal>(.*?)<\/p>/)
    assert.ok(intro && intro[1].length < 65 && intro[2].length > 100, slug)
    for (const text of ['class="wide showcase"', 'What affects the price?', 'step-controls', 'review-brief', 'name="referral"']) {
      assert.ok(html.includes(text), text)
    }
    assert.equal((html.match(/<form /g) || []).length, 1)
  }
})

test('All motion studies and their reduced motion posters resolve locally', () => {
  const files = new Set()
  for (const [url, page] of Object.entries(pages)) {
    const html = render(url)
    assert.ok(!/pause-scene|trailer-toggle|film-toggle|<video[^>]*\scontrols\b/.test(html), url)
    if (['case', 'guide', 'detail'].includes(page.kind)) {
      const prefix = page.kind === 'case' ? 'case-' : 'photo-'
      assert.ok(html.includes('/assets/' + prefix + page.slug.split('/').at(-1) + '.webp'), url)
    }
    if (page.kind === 'detail' && page.lang === 'en' && html.includes('service-head floated')) {
      assert.match(html, /class="project-track"/, url)
      assert.equal((html.split('class="project-track"')[1].split('</section>')[0].match(/<figcaption>/g) || []).length, 3, url)
    }
    for (const match of html.matchAll(/\/assets\/([a-z0-9-]+\.(?:mp4|webp))/g)) files.add(match[1])
  }
  for (const file of files) assert.ok(existsSync('assets/' + file), file)
  for (const title of ['lookup', 'query', 'build', 'compose', 'workshop']) {
    assert.ok(files.has(title + '.mp4') && files.has(title + '-still.webp'), title)
  }
})

test('The main menu and Keep Exploring both lead to the Aurelium sign-in page', () => {
  for (const url of Object.keys(pages)) {
    const html = render(url)
    const login = 'href="https://auth.aureliumstudio.com/internal/login" class="login-link"'
    assert.ok(html.split('</nav>')[0].includes(login), url)
    assert.ok(html.split('<footer')[1].split('</nav>')[0].includes(login), url)
  }
  const home = render('/')
  assert.match(home, /class="wide conversation" id="contact"/)
  assert.match(home, /class="progress-dots"/)
  assert.equal((home.match(/<form /g) || []).length, 1)
  assert.equal((home.match(/class="service-item"/g) || []).length, 4)
})

test('Homepages feature the studio film between the work and the reading list', () => {
  for (const path of ['/', '/de', '/fr', '/it', '/nl', '/ru']) {
    const page = render(path)
    assert.doesNotMatch(page, /of 374|Original public URLs|Explore the rebuild|old links survive/)
    const studio = page.indexOf('id="studio"')
    assert.ok(studio > page.indexOf('id="work"') && studio < page.indexOf('id="insights"'), path)
    assert.match(page, /aria-controls="studio-player"/)
    assert.match(page, /<dialog id="studio-player"/)
    assert.match(page, /data-src="\/assets\/process.mp4"/)
  }
  for (const name of ['director.webp', 'process.mp4']) assert.ok(existsSync('assets/' + name))
})

test('Interior motion and service navigation stay off every homepage', () => {
  for (const [path, page] of Object.entries(pages)) {
    const html = render(path)
    const bands = html.match(/<section class="explore-services" id="explore-services">.*?<\/section>/gs) || []
    if (!page.slug) {
      assert.equal(bands.length, 0, path)
      assert.match(html, /<body class="homepage/, path)
      continue
    }
    assert.match(html, /<body class="inner/, path)
    assert.equal(bands.length, 1, path)
    const links = Array.from(bands[0].matchAll(/<a href="([^"]+)"/g), match => match[1])
    assert.ok(links.length >= 3 && links.every(url => pages[url] && url !== path), path)
    if (page.kind === 'detail') {
      assert.match(html, /class="invitation"/, path)
      if (html.includes('class="solution-film"')) assert.match(html, /class="showcase-detail story-media"/, path)
    }
  }
})

test('Each service uses a dedicated photo and film and previews the other services', () => {
  const films = [
    ['seo', 'seo', 'lookup'],
    ['seo/geo', 'geo', 'query'],
    ['content-creation', 'content-creation', 'compose'],
    ['web-development', 'web-development', 'build'],
  ]
  for (const prefix of ['', '/fr', '/de', '/it', '/nl', '/ru']) {
    const home = render(prefix || '/')
    for (const [slug, photo, landscape] of films) {
      const path = prefix + '/services/' + slug
      const card = home.split('class="service-item" href="' + path + '"')[1].split('</a>')[0]
      assert.ok(card.includes('/assets/photo-' + photo + '.webp'), path)
      const page = render(path)
      const header = page.split('class="solution-film"')[1].split('</header>')[0]
      assert.ok(header.includes('data-src="/assets/' + landscape + '.mp4"'), path)
      const backdrop = page.split('class="service-backdrop"')[1].split('</figure>')[0]
      assert.ok(backdrop.includes('/assets/photo-' + photo + '.webp'), path)
      for (const [other, , file] of films) {
        assert.equal(backdrop.includes('/assets/' + file + '-still.webp'), other !== slug, path)
      }
    }
  }
})

test('Every footer uses 2027 and home links go to the full contact page in the current language', () => {
  for (const [url, page] of Object.entries(pages)) {
    const html = render(url)
    const footer = html.split('<footer')[1].split('</footer>')[0]
    assert.equal(footer.match(/© 2027/g)?.length, 1, url)
    assert.ok(!footer.includes('© 2026'), url)
    if (page.slug !== '') continue
    const target = (url === '/' ? '' : url) + '/contact'
    assert.ok(pages[target]?.lang === page.lang, url)
    assert.ok(!html.includes('href="#contact"'), url)
    for (const name of ['mobile-contact', 'connect']) {
      assert.ok(html.includes('href="' + target + '" class="' + name + '"'), url)
    }
    assert.equal(html.split('href="' + target + '" class="button"').length - 1, 2, url)
  }
  assert.ok(!readFileSync('assets/site.js', 'utf8').includes('lead-panel'))
})

test('Policies, preference controls and service checks can be reached', () => {
  for (const [url, page] of Object.entries(pages)) {
    const html = render(url)
    assert.doesNotMatch(html, /↗|&#(?:8599|x2197);|&nearr;/i, url)
    const foot = html.split('<footer')[1].split('</footer>')[0]
    for (const name of ['privacy', 'cookie-policy', 'editorial-policy', 'accessibility']) {
      assert.ok(foot.includes('/' + name + '"'), url)
    }
    assert.ok(foot.includes('data-preferences'), url)
    for (const action of ['data-essential', 'data-allow', 'data-playback', 'data-remember', 'data-store']) {
      assert.equal(html.split(action).length - 1, 1, url)
    }
    if (page.kind === 'notice') {
      assert.ok(html.includes('class="notice-layout"'), url)
      const related = html.match(/<nav class="notice-related"[^>]*>(.*?)<\/nav>/s)?.[1]
      const links = [...related.matchAll(/<a href="([^"]+)"[^>]*>[^<]+<\/a>/g)].map(m => m[1])
      assert.equal(new Set(links).size, 3, url)
      for (const path of links) {
        assert.notEqual(path, url)
        assert.equal(pages[path]?.lang, page.lang, path)
        assert.equal(pages[path]?.kind, 'notice', path)
      }
      for (const [, id] of html.matchAll(/href="#(part-\d+)"/g)) assert.ok(html.includes('id="' + id + '"'), id)
    }
    if (page.kind === 'detail') {
      assert.ok(html.includes('class="brief-check wide"'), url)
      if (page.lang === 'en') assert.ok(html.includes('How to check the work'), url)
      assert.ok(!page.review.example, url)
    }
  }
})

test('The nine pricing options and enquiry links agree across all six languages', () => {
  for (const prefix of ['', '/de', '/fr', '/ru', '/nl', '/it']) {
    const html = render(prefix + '/pricing')
    const contact = render(prefix + '/contact')
    assert.deepEqual(html.match(/\$\d+/g), ['$125','$235','$395','$180','$325','$540','$110','$200','$325'])
    const keys = [...html.matchAll(/href="([^"]*?)\/contact\?plan=([^"]+)"/g)]
    assert.equal(new Set(keys.map(m=>m[2])).size, 9)
    for (const [,locale,key] of keys) {
      assert.equal(locale, prefix)
      assert.ok(contact.includes(key), key)
    }
    assert.ok(/50\s*%/.test(html))
    assert.ok(html.includes('id="terms"'))
  }
  assert.equal(render('/contact').includes('Get in touch'), false)
})

test('Sydney case study publishes the four supplied comparisons and a matching CSV', () => {
  const html = render('/work/sydney-ac-repair')
  const csv = decodeURIComponent(html.match(/data:text\/csv;charset=utf-8,([^"]+)/)[1])
  assert.deepEqual(csv.split('\r\n').slice(1), [
    'Phone calls,40,105,65',
    'Website visitors,310,1250,940',
    'Installation quote requests,7,24,17',
    'Maintenance bookings,6,28,22',
  ])
  for (const value of ['Client case study', '1,250', 'same months a year earlier', 'tel:+923107059748',
    'https://wa.me/923107059748', 'https://www.linkedin.com/in/hammad-ashraf-494046256']) {
    assert.ok(html.includes(value), value)
  }
  assert.equal((html.match(/<span>Month [1-5]<\/span>/g) || []).length, 5)
  assert.ok(!html.includes('Sample brief. This is a proposed approach'))
})

test('Case study sharing links and the Sydney feedback summary are accessible without scripts', () => {
  for (const [path,page] of Object.entries(pages)) {
    if (page.kind !== 'case') continue
    const html = render(path)
    const encoded = encodeURIComponent('https://aureliumstudio.com' + path)
    for (const target of ['https://twitter.com/intent/tweet', 'https://www.linkedin.com/sharing/share-offsite/']) {
      assert.ok(html.includes(target + '?url=' + encoded), path)
    }
    assert.match(html,/aria-live="polite">[^<]+<\/span>/,path)
    assert.equal(html.includes('Jude Mason'), page.slug === 'work/sydney-ac-repair')
  }
  const client = render('/work/sydney-ac-repair')
  assert.ok(client.includes('class="case-head client-hero"'))
  assert.ok(client.includes('Feedback summarised by Aurelium Studio'))
  assert.ok(client.includes('sydney-split-system.webp'))
})

test('The DannijoPro client audit separates findings, recommendations and edited feedback', () => {
  const path = '/work/dannijopro-seo-audit'
  const html = render(path)
  assert.ok(render('/work').includes('href="' + path + '" data-type="client"'))
  assert.ok(render('/sitemap').includes('href="' + path + '"'))
  for (const text of ['Peter Kalanda','Explore the audit','id="findings"', '$60 Boston Celtics bucket hat',
    '$375 Camo Initial Bag','Mitchell &amp; Ness','Pro Standard','Nike','14 November 2025',
    'Lightly edited for clarity','on-page, off-page and technical issues','dannijopro-stitching.webp']) {
    assert.ok(html.includes(text), text)
  }
  assert.equal((html.match(/<strong>Recommendation<\/strong>/g) || []).length, 4)
  assert.ok(!html.includes('Hi Mark') && !html.includes('Feedback summarised by'))
})

test('Every homepage links each client story and distinguishes the quote from the summary', () => {
  for (const path of ['/', '/de', '/fr', '/it', '/ru', '/nl']) {
    const html = render(path)
    const work = html.split('id="work"')[1].split('</section>')[0]
    const feedback = html.split('id="testimonials"')[1].split('</section>')[0]
    for (const route of ['/work/aussie-bucket-list', '/work/sydney-ac-repair', '/work/dannijopro-seo-audit']) {
      const localRoute = (path==='/'?'':path)+route
      const d = pages[localRoute]
      for (const part of [work, feedback]) {
        assert.ok(part.includes('href="' + localRoute + '"'), path)
        assert.ok(part.includes(d.clientName), path)
      }
      assert.ok(feedback.includes(d.feedback.quote || d.feedback.summary), path)
      assert.ok(feedback.includes(d.feedback.credit.replace(d.label + ' · ', '')),path)
    }
    assert.equal((feedback.match(/<blockquote/g) || []).length, 2, path)
    if (path==='/') assert.ok(feedback.includes('Feedback summarised by Aurelium Studio'), path)
    if (path==='/') assert.ok(feedback.includes('Lightly edited for clarity'), path)
    assert.ok(!html.includes('id="prototypes-title"'), path)
  }
})

test('Aussie Bucket List shows the travel plan and the supplied testimonial', () => {
  const route = '/work/aussie-bucket-list'
  const html = render(route)
  assert.ok(render('/work').includes('href="' + route + '" data-type="client"'))
  assert.ok(render('/sitemap').includes('href="' + route + '"'))
  for (const part of ['Samantha Porter', '“I really enjoyed working on this.”', '48 briefs',
    'Magnetic Island', 'Bruny Island', 'Fitzroy Island', '819 entries', '621 entries',
    'id="islands"', 'href="#islands"', 'case-aussie-bucket-list.webp', 'bruny-island.webp',
    'Share this case study', 'Copy URL']) assert.ok(html.includes(part), part)
  assert.equal((html.split('id="islands"')[1].split('</section>')[0].match(/<details/g) || []).length, 4)
  assert.doesNotMatch(html, /Lightly edited|Feedback summarised|\.xlsm/)
})

test('Each language keeps visitors on local routes, with reciprocal alternates and three studies',()=>{
  const xml=sitemap()
  for(const [path,p] of Object.entries(pages)){
    const html=render(path)
    assert.equal((html.match(/rel="alternate" hreflang=/g)||[]).length,7,path)
    assert.ok(xml.includes('<loc>https://aureliumstudio.com'+path+'</loc>'),path)
    const body=html.split('<body')[1].replace(/<div class="locales">.*?<\/div>/s,'')
    for(const [,target] of body.matchAll(/href="(\/[^"?#]*)/g)){
      assert.equal(pages[target]?.lang,p.lang,path+' -> '+target)
    }
    if(p.slug==='pricing') assert.doesNotMatch(body.split('class="rate-page')[1].split('</main>')[0],/→|↓/)
    if(p.slug==='work') assert.equal((body.match(/data-type="client"/g)||[]).length,3)
    if(p.lang!=='en') assert.doesNotMatch(body,/lang="en"|I really enjoyed working|Read in English|Client feedback|Cookie settings|Get in touch/)
  }
})

test('Unknown addresses return a localised, non-indexable 404 with working recovery links',async t=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>server.close())
  const origin='http://127.0.0.1:'+server.address().port
  const xml=sitemap()
  for(const lang of ['en','de','fr','nl','it','ru']){
    const prefix=lang==='en'?'':'/'+lang
    const error=prefix+'/404'
    assert.equal(pages[error],undefined)
    assert.ok(!xml.includes(error+'</loc>'))
    for(const suffix of ['/404','/services/missing-page/?a=1']){
      const response=await fetch(origin+prefix+suffix)
      assert.equal(response.status,404)
      const html=await response.text()
      assert.equal(html,render(error))
      assert.ok(html.includes('<html lang="'+(lang==='en'?'en-GB':lang)+'">'))
      assert.match(html,/<title>404 · /)
      assert.match(html,/name="robots" content="noindex,follow"/)
      assert.doesNotMatch(html,/rel="canonical"|application\/ld\+json|<form /)
      const main=html.split('<main ')[1].split('</main>')[0]
      const targets=[...main.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
      assert.deepEqual(targets,[prefix||'/',prefix+'/services',prefix+'/work',prefix+'/pricing'])
      for(const target of targets) assert.equal(pages[target]?.lang,lang)
    }
  }
  assert.equal(render('/france/unknown'),render('/404'))
})
