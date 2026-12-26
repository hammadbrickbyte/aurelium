import { createServer } from 'node:http'
import { createReadStream, statSync, mkdirSync, chmodSync } from 'node:fs'
import { resolve, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'
import { pages, render, sitemap, origin } from './src/pages.mjs'

const root = fileURLToPath(new URL('.', import.meta.url))
const types = {
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
}
const limited = new Map()
let database
function store(data) {
  if (!database) {
    const dir = resolve(process.env.DATA_DIRECTORY || join(root, 'private'))
    mkdirSync(dir, { recursive: true, mode: 0o700 })
    const file = join(dir, 'enquiries.sqlite')
    const db = new DatabaseSync(file)
    chmodSync(file, 0o600)
    db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP,
    name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, service TEXT, project TEXT NOT NULL, page TEXT
  )`)
    database = db
  }
  const { name, email, company, service, project, page } = data
  return database
    .prepare('INSERT INTO enquiries (name,email,company,service,project,page) VALUES(?,?,?,?,?,?)')
    .run(name, email, company, service, project, page).lastInsertRow
}
async function submit(req, res) {
  const respond = (code, ok = false) => {
    res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' })
    res.end(JSON.stringify({ ok }))
  }
  if (req.headers['sec-fetch-site'] === 'cross-site') return respond(403)
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return respond(415)
  let input = '',
    data
  req.setEncoding('utf8')
  for await (const chunk of req) {
    input += chunk
    if (input.length > 14000) return respond(413)
  }
  try {
    data = JSON.parse(input)
  } catch {
    return respond(400)
  }
  if (!data || typeof data !== 'object' || data.website) return respond(400)
  const field = (k) => (typeof data[k] === 'string' ? data[k].trim() : '')
  const name = field('name'),
    email = field('email'),
    company = field('company'),
    project = field('project'),
    referral = field('referral'),
    page = field('page').slice(0, 120)
  const services = data.service ?? []
  const allowed = ['seo', 'GEO', 'content-creation', 'web-development', 'other']
  if (
    !Array.isArray(services) ||
    services.length > 5 ||
    services.some((s) => !allowed.includes(s)) ||
    !name ||
    !project ||
    project.length > 4000 ||
    referral.length > 150 ||
    name.length > 100 ||
    company.length > 200 ||
    email.length > 240 ||
    !/^\S+@[^\s@]+\.[^\s@]+$/.test(email)
  )
    return respond(422)
  const key = req.socket.remoteAddress + ' ' + email.toLowerCase()
  const now = Date.now()
  for (const [k, v] of limited) if (now - v.start > 600000) limited.delete(k)
  const rate = limited.get(key) || { start: now, count: 0 }
  if (rate.count >= 5) return respond(429)
  limited.set(key, { start: rate.start, count: rate.count + 1 })
  const enquiry = { name, email, company, project: referral ? project + '\n\nReferred by ' + referral : project, page, service: [...new Set(services)].join(', ') }
  const id = store(enquiry)
  respond(201, true)
  if (process.env.ENQUIRY_WEBHOOK) {
    try {
      const url = new URL(process.env.ENQUIRY_WEBHOOK)
      if (url.protocol !== 'https:') throw Error()
      const result = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...enquiry }),
        redirect: 'error',
        signal: AbortSignal.timeout(8000),
      })
      if (!result.ok) throw Error()
    } catch {
      console.error('Webhook delivery failed for saved enquiry', id)
    }
  }
}
function asset(req, res, path) {
  const file = join(root, path),
    type = types[extname(file)],
    st = statSync(file, { throwIfNoEntry: false })
  if (!type || !st?.isFile()) {
    res.writeHead(404)
    res.end()
    return
  }
  const size = st.size,
    range = req.headers.range
  res.setHeader('Content-Type', type)
  res.setHeader('Accept-Ranges', 'bytes')
  res.setHeader(
    'Cache-Control',
    type === 'video/mp4' || type.startsWith('image/') || type.startsWith('font/')
      ? 'public,max-age=86400'
      : 'no-cache',
  )
  let start = 0,
    end = size - 1
  if (range) {
    const m = range.match(/^bytes=(\d*)-(\d*)$/)
    if (m) {
      start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]))
      end = m[2] && m[1] ? Math.min(Number(m[2]), size - 1) : size - 1
    }
    if (!m || start > end || start >= size) {
      res.writeHead(416, { 'Content-Range': 'bytes */' + size })
      res.end()
      return
    }
    res.statusCode = 206
    res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
  }
  res.setHeader('Content-Length', end - start + 1)
  if (req.method === 'HEAD') return res.end()
  const stream = createReadStream(file, { start, end })
  stream.on('error', () => res.destroy())
  res.on('close', () => stream.destroy())
  stream.pipe(res)
}
async function handle(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; style-src 'self' 'unsafe-inline'",
  )
  if (process.env.PUBLIC_SITE !== '1') res.setHeader('X-Robots-Tag', 'noindex')
  const path = req.url.split('?')[0].replace(/\/+$/, '') || '/'
  if (path === '/api/contact' && req.method === 'POST') return submit(req, res)
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405)
    return res.end()
  }
  if (/^\/assets\/(fonts\/)?[\w-]+\.[a-z0-9]+$/i.test(path)) return asset(req, res, path)
  if (
    [
      '/journal',
      '/sitemap-core.xml',
      '/sitemap-services.xml',
      '/sitemap-work.xml',
      '/sitemap-articles.xml',
    ].includes(path)
  ) {
    res.writeHead(301, { location: path === '/journal' ? '/insights' : '/sitemap.xml' })
    return res.end()
  }
  if (path === '/robots.txt') {
    res.setHeader('Content-Type', 'text/plain')
    return res.end('User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
  }
  if (path === '/sitemap.xml') {
    res.setHeader('Content-Type', 'application/xml')
    return res.end(sitemap())
  }
  if (path === '/favicon.ico') {
    res.writeHead(204)
    return res.end()
  }
  const exists = Object.hasOwn(pages, path)
  res.writeHead(exists ? 200 : 404, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-cache',
  })
  res.end(render(exists ? path : '/404'))
}
export const server = createServer((req, res) =>
  handle(req, res).catch((error) => {
    console.error('Request failed', error.code || error.name)
    if (!res.headersSent) res.writeHead(500)
    res.end()
  }),
)
if (process.argv[1] === fileURLToPath(import.meta.url))
  server.listen(Number(process.env.PORT || 3000), '0.0.0.0', () =>
    console.log('Aurelium Studio is listening.'),
  )
