import { aussie } from './aussie.mjs'
import { dannijopro } from './dannijopro.mjs'
import { sydney } from './sydney.mjs'

// The first match on a core service is the featured case. Specialist pages
// only show work we can connect to that specific discipline.
export const clients = [aussie, sydney, dannijopro]
const matches = {
  services: clients,
  'services/seo': [dannijopro, sydney, aussie],
  'services/seo/geo': [sydney],
  'services/seo/aeo': [sydney],
  'services/seo/aio': [sydney],
  'services/seo/leo': [sydney],
  'services/seo/local': [sydney],
  'services/seo/on-page': [dannijopro, aussie, sydney],
  'services/seo/technical': [dannijopro, sydney],
  'services/seo/off-page': [dannijopro],
  'services/content-creation': [aussie, dannijopro, sydney],
  'services/content-creation/e-commerce': [dannijopro],
  'services/content-creation/web': [sydney, aussie, dannijopro],
  'services/web-development': [sydney],
}
export const casesFor = slug => matches[slug] ?? []

const local = 'We used past jobs and travel times to choose suburbs, then built local pages around work the team could show.'
const answers = 'We put a short answer at the top of each service page, added structured data and checked monthly how AI tools described the company.'
const queries = 'We grouped search terms by the question each travel guide would answer, then mapped the links between guides.'
const collections = 'We recommended short introductions for team collections and product suggestions that matched the team a fan was shopping for.'
const writing = 'We turned questions from service calls into guides about leaking units, unusual noises and air conditioners that wouldn’t cool.'
const summaries = new Map([
  [sydney, {
    default: 'Monthly calls rose from 40 to 105 over five months as the team prepared for the Sydney summer.',
    seo: local, local, leo: local, aeo: answers, geo: answers,
    aio: 'We checked AI answers every month for mentions of the company and made its service areas easier to verify on the website.',
    'on-page': 'We split repairs, installations and ducted systems into separate pages, each with a direct answer at the top.',
    technical: 'We checked the website for technical issues, improved mobile speed and added structured data to service pages.',
    'content-creation': writing, web: writing,
    'web-development': 'Customers could check their suburb, tap to call a technician or attach a photo of their unit to a quote request.',
  }],
  [aussie, {
    default: 'We planned 48 travel articles around decisions such as whether to take a car on the ferry to Magnetic Island.',
    seo: queries, 'on-page': queries,
    'content-creation': 'We wrote 48 briefs for 12 main guides and 36 related articles. Each brief gave the writer a reader question and a list of facts to check.',
    web: 'For island day trips, we gave each page a different question, from how long visitors could spend ashore to which ferry ticket to book.',
  }],
  [dannijopro, {
    default: 'A $60 Celtics hat led shoppers to a $375 bag. Our store audit looked at what a fan would actually want to see next.',
    seo: 'We compared the store with three competitors and mapped searches for jerseys to styling guides, team collections and product pages.',
    technical: 'We flagged the homepage heading and a product page that failed to open. The report set out what to verify before changing the site.',
    'off-page': 'Peter received a separate summary of on-page, off-page and technical SEO issues alongside the store audit.',
    'on-page': collections, 'e-commerce': collections, web: collections,
    'content-creation': 'We proposed a story about the hand stitching and painted details on the 1/WON bags, with a link back to the collection.',
  }],
])

export function caseSummary(project, slug) {
  const copy = summaries.get(project)
  return copy[slug.split('/').at(-1)] ?? copy.default
}
