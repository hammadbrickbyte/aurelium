import { languages } from './copy.mjs'
import { ring } from './motion.mjs'

// Keep error documents outside the catalogue, search results and XML sitemap.
const messages = {
  en: ['Page not', 'found', 'The link may be out of date. Check the address or choose another page below.', 'Back to home'],
  fr: ['Page', 'introuvable', 'Le lien a peut-être changé. Vérifiez l’adresse ou choisissez une autre page ci-dessous.', 'Retour à l’accueil'],
  de: ['Seite nicht', 'gefunden', 'Der Link ist möglicherweise veraltet. Prüfen Sie die Adresse oder wählen Sie eine andere Seite.', 'Zur Startseite'],
  it: ['Pagina non', 'trovata', 'Il link potrebbe essere cambiato. Controlla l’indirizzo o scegli un’altra pagina qui sotto.', 'Torna alla home'],
  nl: ['Pagina niet', 'gevonden', 'De link is mogelijk verouderd. Controleer het adres of kies hieronder een andere pagina.', 'Naar de homepage'],
  ru: ['Страница не', 'найдена', 'Возможно, ссылка устарела. Проверьте адрес или выберите другую страницу ниже.', 'На главную'],
}
export const errorPages = Object.fromEntries(Object.keys(languages).map(lang=>{
  const [start,end,desc,homeLabel] = messages[lang]
  const path = lang === 'en' ? '/404' : '/' + lang + '/404'
  return [path,{lang,slug:'missing',title:'404 · '+start+' '+end,desc,start,end,homeLabel}]
}))

export function errorPath(path) {
  const candidate = '/' + path.split('/')[1] + '/404'
  return Object.hasOwn(errorPages,candidate) ? candidate : '/404'
}

const four = '<path fill="currentColor" fill-rule="evenodd" d="M0 149 98 0H157V141H183V184H157V226H107V184H0ZM50 141H107V54Z"/>'
const art = `<svg class="lost-art" viewBox="0 0 680 422" aria-hidden="true" focusable="false">
  <g fill="none" stroke="currentColor" stroke-width="1.4" opacity=".68">
    <ellipse cx="340" cy="211" rx="345" ry="103" transform="rotate(-24 340 211)"/>
    <ellipse cx="340" cy="211" rx="340" ry="100" transform="rotate(-22 340 211)"/>
  </g>
  <g transform="translate(23 98)">${four}</g>
  <g transform="translate(474 98)">${four}</g>
  <g transform="translate(340 211) rotate(-12)">
    <ellipse rx="116" ry="132" fill="#c59bf6"/>
    <g fill="white"><ellipse cx="-32" cy="-14" rx="33" ry="52"/><ellipse cx="34" cy="-14" rx="33" ry="52"/></g>
    <g class="lost-look" fill="currentColor"><ellipse cx="-26" cy="-11" rx="15" ry="26"/><ellipse cx="40" cy="-11" rx="15" ry="26"/></g>
    <path d="M-14 63 Q4 50 20 62" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
  </g>
  <path class="lost-star" d="M503 18Q503 55 541 55Q503 55 503 93Q503 55 465 55Q503 55 503 18Z" fill="#5527ce"/>
  <circle cx="145" cy="373" r="10" fill="#5527ce"/>
</svg>`

export function notFound(page,go,L,pricing) {
  return `<section class="lost wide">
    ${art}
    <div class="lost-copy">
      <h1><span class="lost-code">404</span> ${page.start} <span class="serif">${ring(page.end)}.</span></h1>
      <p>${page.desc}</p>
      ${go('',page.homeLabel,'button')}
      <div class="lost-links">${go('services',L.services,'')}${go('work',L.work,'')}${go('pricing',pricing,'')}</div>
    </div>
  </section>`
}
