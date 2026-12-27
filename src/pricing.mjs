// Amounts are in USD. Both the comparison and the enquiry summary use this catalogue.
const monthly = ['Growth', 'Business', 'Premium']
const groups = [
  { id:'seo-geo', services:['seo','GEO'], names:monthly, prices:[125,235,395] },
  { id:'web', services:['web-development'], names:['Business','Professional','Online store'], prices:[180,325,540] },
  { id:'content', services:['content-creation'], names:monthly, prices:[110,200,325] },
]

const copy = {
  en: {
    name:'Pricing', web:'Web development', content:'Content creation', terms:'Payment & terms',
    month:'Monthly', minimum:'3-month minimum', once:'One-time project', from:'From', select:'Choose', included:'Included', limit:'Up to',
    seo:['Total website pages','Keywords','Technical SEO','New blog posts','Existing pages updated','Pages with FAQs','AI questions tracked (GEO)','Google Business Profile'],
    tech:['Audit + basic fixes','Audit + fixes','Full technical SEO'],
    sites:['6 pages|WhatsApp button|Contact form|Basic SEO','12 pages|Custom design|Blog|Analytics','WooCommerce|Payment setup|40 products'],
    posts:['Social posts','Blog posts','Reels'],
    rules:['Web projects require a 50% deposit. Monthly packages are paid in full at the start of each month.','SEO + GEO requires a minimum commitment of three months.','Each deliverable includes two rounds of revisions.','Domain names, hosting, ad spend and video shoots are separate costs.','We can’t guarantee a Google ranking or a mention in AI answers.'],
  },
  fr: {
    name:'Tarifs', web:'Développement web', content:'Création de contenu', terms:'Paiement et conditions',
    month:'Par mois', minimum:'3 mois minimum', once:'Paiement unique', from:'Dès', select:'Choisir', included:'Inclus', limit:'Jusqu’à',
    seo:['Pages du site au total','Mots-clés','SEO technique','Nouveaux articles','Pages mises à jour','Pages avec FAQ','Questions suivies (GEO)','Fiche Google Business'],
    tech:['Audit et corrections de base','Audit et corrections','SEO technique complet'],
    sites:['6 pages|Bouton WhatsApp|Formulaire de contact|SEO de base','12 pages|Design personnalisé|Blog|Analyse du trafic','WooCommerce|Configuration du paiement|40 produits'],
    posts:['Publications sociales','Articles de blog','Reels'],
    rules:['Acompte de 50 % pour le web. Les forfaits mensuels sont payables intégralement à l’avance chaque mois.','SEO + GEO demande un engagement de trois mois minimum.','Deux séries de modifications sont comprises par livrable.','Domaine, hébergement, budget publicitaire et tournages sont facturés séparément.','Aucune garantie de classement Google ou de mention dans les réponses IA.'],
  },
  de: {
    name:'Preise', web:'Webentwicklung', content:'Content-Erstellung', terms:'Zahlung und Konditionen',
    month:'Monatlich', minimum:'Mindestens 3 Monate', once:'Einmalig', from:'Ab', select:'Wählen', included:'Inklusive', limit:'Bis zu',
    seo:['Seiten der gesamten Website','Keywords','Technische SEO','Neue Blogbeiträge','Aktualisierte Seiten','Seiten mit FAQ','Beobachtete KI-Fragen (GEO)','Google Unternehmensprofil'],
    tech:['Audit und Basiskorrekturen','Audit und Korrekturen','Umfassende technische SEO'],
    sites:['6 Seiten|WhatsApp-Button|Kontaktformular|SEO-Grundlagen','12 Seiten|Eigenes Design|Blog|Webanalyse','WooCommerce|Zahlungseinrichtung|40 Produkte'],
    posts:['Social-Media-Beiträge','Blogbeiträge','Reels'],
    rules:['Webprojekte erfordern 50 % Anzahlung. Monatspakete sind jeden Monat vollständig im Voraus zu zahlen.','SEO + GEO hat eine Mindestlaufzeit von drei Monaten.','Zwei Korrekturrunden pro Leistung sind enthalten.','Domain, Hosting, Werbebudget und Videodrehs kosten extra.','Wir garantieren keine Google-Platzierung oder Erwähnung in KI-Antworten.'],
  },
  it: {
    name:'Prezzi', web:'Sviluppo web', content:'Creazione di contenuti', terms:'Pagamento e condizioni',
    month:'Al mese', minimum:'Minimo 3 mesi', once:'Una tantum', from:'Da', select:'Scegli', included:'Incluso', limit:'Fino a',
    seo:['Pagine totali del sito','Parole chiave','SEO tecnica','Nuovi articoli','Pagine aggiornate','Pagine con FAQ','Domande IA monitorate (GEO)','Profilo Google Business'],
    tech:['Audit e correzioni di base','Audit e correzioni','SEO tecnica completa'],
    sites:['6 pagine|Pulsante WhatsApp|Modulo di contatto|SEO di base','12 pagine|Design su misura|Blog|Analisi del traffico','WooCommerce|Configurazione pagamenti|40 prodotti'],
    posts:['Post social','Articoli del blog','Reel'],
    rules:['Acconto del 50% sui progetti web. I pacchetti mensili si pagano per intero in anticipo ogni mese.','SEO + GEO richiede almeno tre mesi.','Due cicli di revisioni inclusi per ogni lavoro.','Dominio, hosting, budget pubblicitario e riprese video sono a parte.','Non garantiamo il posizionamento su Google né citazioni nelle risposte IA.'],
  },
  nl: {
    name:'Prijzen', web:'Webontwikkeling', content:'Contentcreatie', terms:'Betaling en voorwaarden',
    month:'Per maand', minimum:'Minimaal 3 maanden', once:'Eenmalig', from:'Vanaf', select:'Kies', included:'Inbegrepen', limit:'Tot',
    seo:['Totaal aantal webpagina’s','Zoekwoorden','Technische SEO','Nieuwe blogs','Bijgewerkte pagina’s','Pagina’s met FAQ','Gevolgde AI-vragen (GEO)','Google Bedrijfsprofiel'],
    tech:['Audit en basiscorrecties','Audit en correcties','Volledige technische SEO'],
    sites:['6 pagina’s|WhatsApp-knop|Contactformulier|Basis-SEO','12 pagina’s|Ontwerp op maat|Blog|Webanalyse','WooCommerce|Betalingen instellen|40 producten'],
    posts:['Sociale berichten','Blogartikelen','Reels'],
    rules:['Voor webprojecten betaal je 50% vooraf. Maandpakketten betaal je elke maand volledig vooraf.','SEO + GEO heeft een minimumduur van drie maanden.','Twee correctierondes per onderdeel zijn inbegrepen.','Domein, hosting, advertentiebudget en video-opnames kosten extra.','We garanderen geen positie in Google of vermelding in AI-antwoorden.'],
  },
  ru: {
    name:'Цены', web:'Веб-разработка', content:'Создание контента', terms:'Оплата и условия',
    month:'В месяц', minimum:'Минимум 3 месяца', once:'Разовая оплата', from:'От', select:'Выбрать', included:'Включено', limit:'До',
    seo:['Всего страниц сайта','Ключевые слова','Техническое SEO','Новые статьи','Обновлённые страницы','Страницы с FAQ','Вопросы к ИИ (GEO)','Профиль компании в Google'],
    tech:['Аудит и базовые правки','Аудит и правки','Полное техническое SEO'],
    sites:['6 страниц|Кнопка WhatsApp|Форма связи|Базовое SEO','12 страниц|Индивидуальный дизайн|Блог|Аналитика','WooCommerce|Настройка оплаты|40 товаров'],
    posts:['Посты в соцсетях','Статьи в блог','Reels'],
    rules:['Предоплата за сайт — 50%. Ежемесячные пакеты оплачиваются полностью в начале каждого месяца.','Минимальный срок SEO + GEO — три месяца.','В каждую работу входят два раунда правок.','Домен, хостинг, реклама и видеосъёмка оплачиваются отдельно.','Мы не гарантируем место в Google или упоминание в ответах ИИ.'],
  },
}

export const pricingLabel = lang => copy[lang].name
const headings = t => ['SEO + GEO', t.web, t.content]
export function addPricing(pages) {
  for (const [lang, t] of Object.entries(copy)) {
    pages[(lang === 'en' ? '' : '/' + lang) + '/pricing'] = {
      lang, slug:'pricing', name:t.name, title:t.name + ' | ' + headings(t).join(', '),
      desc: headings(t).join(' · ') + ' — USD. ' + t.rules[0],
    }
  }
}
const plans = {
  en:['Growth','Business','Premium','Professional','Online store','3-month total'],
  fr:['Croissance','Entreprise','Premium','Pro','Boutique en ligne','Total sur 3 mois'],
  de:['Wachstum','Business','Premium','Profi','Onlineshop','Gesamt für 3 Monate'],
  it:['Crescita','Impresa','Premium','Professionale','Negozio online','Totale per 3 mesi'],
  nl:['Groei','Zakelijk','Premium','Professioneel','Webwinkel','Totaal voor 3 maanden'],
  ru:['Рост','Бизнес','Премиум','Профи','Интернет-магазин','Итого за 3 месяца'],
}
const guidance = {
  en:'Choose a plan to discuss it with us. You’ll see the scope and fees before you commit.',
  fr:'Sélectionnez une formule pour en discuter. Nous précisons les prestations et le tarif avant votre accord.',
  de:'Wählen Sie ein Paket für Ihre Anfrage. Umfang und Kosten klären wir vor der Beauftragung.',
  it:'Scegli un piano per parlarne con noi. Concordiamo attività e costi prima della conferma.',
  nl:'Kies een pakket voor je aanvraag. We bespreken de inhoud en kosten voordat je akkoord gaat.',
  ru:'Выберите пакет для обсуждения. До начала работы мы согласуем состав услуг и стоимость.',
}
const displayName = (lang,group,i) => plans[lang][group.id==='web' ? [1,3,4][i] : i]
const planKey = (group, i) => group.id + '-' + group.names[i].toLowerCase().replace(' ', '-')
export function planChoices(lang) {
  const t = copy[lang]
  return groups.flatMap((group,g) => group.names.map((name,i) => {
    const amount = '$' + group.prices[i]
    const price = g === 1 ? t.from + ' ' + amount + ' · ' + t.once : amount + ' · ' + t.month
    return { key:planKey(group,i), services:group.services, text:headings(t)[g] + ' — ' + displayName(lang,group,i) + ' · ' + price }
  }))
}
export function pricingPage(lang, href, ring) {
  const t = copy[lang]
  const names = headings(t)
  const values = [
    [[15,40,100].map(n=>t.limit+' '+n), [30,80,200], t.tech, [3,6,9], [2,4,6], [3,6,10], [10,20,40], Array(3).fill(t.included)],
    [t.sites.map(s=>`<ul>${s.split('|').map(x=>`<li>${x}</li>`).join('')}</ul>`)],
    [[12,16,24],[3,5,8],['—',4,8]],
  ]
  const rowLabels = [t.seo, [t.included], t.posts]
  const jump = (id, name) => `<a href="#${id}">${name}</a>`
  function pick(group,g,i) {
    const label = [t.select,names[g],displayName(lang,group,i)].join(' ')
    return `<a class="rate-pick" href="${href('contact')}?plan=${planKey(group,i)}" aria-label="${label}">${t.select}</a>`
  }
  function section(group,g) {
    const cycle = g===1 ? t.once : t.month
    if (g === 1) return `<section class="rate-group rate-web" id="web" aria-labelledby="title-web">
      <header><h2 id="title-web">${t.web}</h2><p>${cycle} · USD</p></header>
      <div class="rate-sites">${group.names.map((name,i)=>`<div><h3>${displayName(lang,group,i)}</h3>
        <p><small>${t.from} </small>$${group.prices[i]}</p>${values[g][0][i]}${pick(group,g,i)}</div>`).join('')}</div>
    </section>`
    return `<section class="rate-group rate-${group.id}" id="${group.id}" aria-labelledby="title-${group.id}">
      <header><h2 id="title-${group.id}">${names[g]}</h2><p>${cycle}${g===0?' · '+t.minimum:''}</p></header>
      <table aria-labelledby="title-${group.id}">
        <thead><tr><th scope="col">USD</th>${group.names.map((name,i)=>`<th scope="col">${displayName(lang,group,i)}<span>$${group.prices[i]}</span></th>`).join('')}</tr></thead>
        <tbody>${values[g].map((cells,j)=>`<tr><th scope="row">${rowLabels[g][j]}</th>${cells.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}${g===0 ? `<tr class="rate-total"><th scope="row">${plans[lang][5]}</th>${group.prices.map(price=>`<td>${price*3} USD</td>`).join('')}</tr>` : ''}</tbody>
        <tfoot><tr><td></td>${group.names.map((name,i)=>`<td><small aria-hidden="true">${displayName(lang,group,i)}</small>${pick(group,g,i)}</td>`).join('')}</tr></tfoot>
      </table></section>`
  }
  return `<div class="rate-page wide">
    <header class="rate-title"><h1>${ring(t.name)}</h1>
      <nav aria-label="${t.name}">${groups.map((group,i)=>jump(group.id,names[i])).join('')}${jump('terms',t.terms)}</nav>
    </header>
    <p class="rate-help">${guidance[lang]}</p>
    ${groups.map(section).join('')}
    <section class="rate-terms" id="terms"><h2>${t.terms}</h2>
       <ul>${t.rules.map(rule=>`<li>${rule}</li>`).join('')}</ul></section>
  </div>`
}
