import { errorPages } from './src/not-found.mjs'
import { rmSync, mkdirSync, writeFileSync, cpSync } from 'node:fs'
import { pages, render, sitemap, origin } from './src/pages.mjs'
const destination = new URL('./dist/', import.meta.url)
const emit = (name, text) => writeFileSync(new URL(name, destination), text)
// Remove stale generated pages and media when a project is retired.
rmSync(destination, { recursive: true, force: true })
mkdirSync(destination, { recursive: true })
cpSync(new URL('./assets/', import.meta.url), new URL('assets/', destination), { recursive: true })
for (const path of Object.keys(pages)) {
  const directory = path === '/' ? '' : path.slice(1) + '/'
  mkdirSync(new URL(directory, destination), { recursive: true })
  emit(directory + 'index.html', render(path))
}
for (const path of Object.keys(errorPages)) emit(path.slice(1) + '.html', render(path))
emit('sitemap.xml', sitemap())
emit('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
emit(
  '_redirects',
  '/journal /insights 301\n/sitemap-core.xml /sitemap.xml 301\n/sitemap-services.xml /sitemap.xml 301\n/sitemap-articles.xml /sitemap.xml 301\n/sitemap-work.xml /sitemap.xml 301\n',
)
console.log(
  'Rendered',
  Object.keys(pages).length,
  'public pages. The enquiry form requires the Node service at /api/contact.',
)
