export const languages = {
  en: 'English',
  it: 'Italiano',
  nl: 'Nederlands',
  de: 'Deutsch',
  fr: 'Français',
  ru: 'Русский',
}
const phrases = {
  en: 'Services|Work|About|Insights|Let’s talk|Book a free call|Start a project|Close|Privacy|Menu|Selected work|View all work|All services|All|Search guides|No guides found. Try another search.|Your name|Email address|Website or company|What would you like to change?|Send enquiry|Enquiry received|We’ll reply to your email about the next step.|Please try again or book a call.|Optional|Studio film|Play film|Pause|Play|Sound on|Sound off|Read in English|What we do|Project enquiry|See all guides|We use your details to respond to this enquiry.|Get found.|Get chosen.|Project type|Other',
  it: 'Servizi|Progetti|Lo studio|Approfondimenti|Parliamone|Prenota una chiamata|Inizia un progetto|Chiudi|Privacy|Menu|Progetti scelti|Tutti i progetti|Tutti i servizi|Tutti|Cerca guide|Nessuna guida trovata. Riprova.|Nome|Email|Sito o azienda|Cosa vuoi migliorare?|Invia richiesta|Richiesta ricevuta|Ti risponderemo via email.|Riprova o prenota una chiamata.|Facoltativo|Film dello studio|Guarda il film|Pausa|Riproduci|Attiva audio|Disattiva audio|Leggi in inglese|Cosa facciamo|Richiesta di progetto|Tutte le guide|Usiamo i dati per rispondere alla richiesta.|Fatti trovare.|Fatti scegliere.|Tipo di progetto|Altro',
  nl: 'Diensten|Projecten|Over ons|Kennisbank|Contact|Plan een gratis gesprek|Start een project|Sluiten|Privacy|Menu|Uitgelicht werk|Alle projecten|Alle diensten|Alle|Zoek in gidsen|Geen resultaten. Probeer het opnieuw.|Naam|E-mailadres|Website of bedrijf|Wat wil je veranderen?|Versturen|Aanvraag ontvangen|We reageren per e-mail.|Probeer opnieuw of plan een gesprek.|Optioneel|Studiofilm|Bekijk de film|Pauze|Afspelen|Geluid aan|Geluid uit|Lees in het Engels|Wat we doen|Projectaanvraag|Alle gidsen|Wij gebruiken je gegevens om je vraag te beantwoorden.|Word gevonden.|Word gekozen.|Type project|Anders',
  de: 'Leistungen|Projekte|Über uns|Wissen|Kontakt|Gratisgespräch buchen|Projekt starten|Schließen|Datenschutz|Menü|Ausgewählte Projekte|Alle Projekte|Alle Leistungen|Alle|Ratgeber suchen|Keine Treffer. Bitte erneut suchen.|Ihr Name|E-Mail-Adresse|Website oder Firma|Was möchten Sie ändern?|Anfrage senden|Anfrage erhalten|Wir melden uns per E-Mail.|Bitte erneut versuchen oder ein Gespräch buchen.|Optional|Studiofilm|Film ansehen|Pause|Abspielen|Ton an|Ton aus|Auf Englisch lesen|Was wir tun|Projektanfrage|Alle Ratgeber|Wir nutzen Ihre Daten zur Beantwortung Ihrer Anfrage.|Gefunden werden.|Überzeugen.|Projektart|Sonstiges',
  fr: 'Services|Projets|Le studio|Ressources|Parlons-en|Réserver un appel gratuit|Lancer un projet|Fermer|Confidentialité|Menu|Projets choisis|Tous les projets|Tous les services|Tous|Rechercher un guide|Aucun résultat. Essayez un autre terme.|Votre nom|Adresse e-mail|Site ou entreprise|Que souhaitez-vous changer ?|Envoyer la demande|Demande reçue|Nous vous répondrons par e-mail.|Réessayez ou réservez un appel.|Facultatif|Film du studio|Voir le film|Pause|Lecture|Activer le son|Couper le son|Lire en anglais|Notre expertise|Votre demande|Tous les guides|Vos coordonnées servent à répondre à votre demande.|Soyez visible.|Soyez choisi.|Type de projet|Autre',
  ru: 'Услуги|Проекты|О студии|Материалы|Связаться|Бесплатный звонок|Начать проект|Закрыть|Конфиденциальность|Меню|Наши проекты|Все проекты|Все услуги|Все|Поиск статей|Ничего не найдено. Измените запрос.|Имя|Электронная почта|Сайт или компания|Что вы хотите изменить?|Отправить запрос|Запрос получен|Мы ответим вам по электронной почте.|Попробуйте ещё раз или запланируйте звонок.|По желанию|Фильм студии|Смотреть фильм|Пауза|Смотреть|Включить звук|Выключить звук|Читать на английском|Чем мы занимаемся|Обсудить проект|Все статьи|Мы используем данные для ответа на ваш запрос.|Вас найдут.|Вас выберут.|Тип проекта|Другое',
}
const keys =
  'services work about insights contact book start close privacy menu selected allWork allServices all search none name email company message submit success thanks error optional studioFilm playFilm pause play soundOn soundOff readEn what enquiry guides use found chosen type other'.split(
    ' ',
  )
export const labels = Object.fromEntries(
  Object.entries(phrases).map(([lang, line]) => [
    lang,
    Object.fromEntries(line.split('|').map((v, i) => [keys[i], v])),
  ]),
)
export const services = [
  {
    slug: 'seo',
    name: 'SEO',
    image: 'building',
    example: 'salt-anchor-inn',
    short: 'Bring people looking for your services to the page where they can book or buy.',
    headline: 'Show up when it matters.',
    intro:
      'When someone nearby searches for the exact service you sell, which page do they see? We find the gaps and fix the pages closest to a sale.',
    steps: [
      [
        'Find the missed searches',
        'We compare customer questions with the queries that bring people to your site. You see where competitors appear, where the wrong page ranks and where you have no answer yet.',
      ],
      [
        'Repair the pages that matter',
        'We tackle technical issues that keep pages out of search, then improve page titles, copy and internal links. If you serve a local area, we check your business listings too.',
      ],
      [
        'Follow the enquiry',
        'We match organic visits to bookings, calls or purchases. You get a prioritised list of what to keep, what to test and where to invest next.',
      ],
    ],
  },
  {
    slug: 'seo/geo',
    name: 'GEO',
    image: 'light',
    example: 'northfield-analytics',
    short: 'Make your expertise easier to find, verify and cite in AI answers.',
    headline: 'Make the shortlist.',
    intro:
      'Customers ask AI tools which companies to consider. Generative engine optimisation helps those tools find accurate information about you and gives buyers a reason to look closer.',
    steps: [
      [
        'Ask the questions buyers ask',
        'We take real comparison questions from sales calls, run them across AI search tools and record which companies and sources appear.',
      ],
      [
        'Trace the answer',
        'We follow the citations back to your pages, directories and industry coverage. We flag outdated details and claims that need evidence.',
      ],
      [
        'Publish something worth citing',
        'We turn first-hand data, product details and expert interviews into clear reference pages. We repeat the same queries over time, recording changes without promising a citation.',
      ],
    ],
  },
  {
    slug: 'content-creation',
    name: 'Content creation',
    image: 'paper',
    example: 'still-point-studio',
    short:
      'Turn your team’s knowledge into stories, guides and product copy that help people decide.',
    headline: 'Answer the question behind the click.',
    intro:
      'Your best sales conversations are full of material your website may be missing. We turn those conversations into clear, specific copy that sounds like you.',
    steps: [
      [
        'Listen before writing',
        'We collect questions from calls, support messages and site search. Together we pick the ones that repeatedly hold up a purchase.',
      ],
      [
        'Give the reader evidence',
        'We interview the people doing the work and turn their examples into service pages, guides, campaigns and product stories. You review facts and tone before publication.',
      ],
      [
        'Make the next step obvious',
        'We give each piece a job, from helping someone compare two options to requesting a quote. We check the links and measure the action after launch.',
      ],
    ],
  },
  {
    slug: 'web-development',
    name: 'Web design and development',
    image: 'computer',
    example: 'aurelium-studio',
    short:
      'Give visitors a fast, intuitive route from their first impression to their first enquiry.',
    headline: 'A website that earns the next click.',
    intro:
      'We plan the pages, write the copy and build the site around the decisions your customers make. You get a working prototype before development begins.',
    steps: [
      [
        'Map the buying journey',
        'We test the current mobile experience, identify where visitors get stuck and agree which pages and search rankings need protecting.',
      ],
      [
        'See it before we build it',
        'An interactive prototype puts real words and images into the key pages. You can try a booking, enquiry or checkout and refine it with us.',
      ],
      [
        'Launch with a safety net',
        'We check accessibility, loading times, forms and redirects before the switch. After launch we check the live journeys and show your team how to update the site.',
      ],
    ],
  },
]
export const workArt = {
  'ember-oak': ['chef', 'Local SEO and web design', 'Making Tuesday as easy to book as Saturday.'],
  'fashion-collection-launch': [
    'fashion',
    'Content and e-commerce',
    'A collection people can find by fit, fabric and cut.',
  ],
  'northfield-analytics': [
    'market',
    'GEO and content',
    'How does a retailer choose an analytics platform?',
  ],
  'salt-anchor-inn': ['seaside', 'SEO and web design', 'Giving guests a reason to book direct.'],
  'aurelium-studio': ['opening', 'Design and development', 'From a first impression to an enquiry.'],
  'still-point-studio': ['yoga', 'Local SEO and content'],
  'castellan-software': ['blue', 'Technical SEO'],
  'lumen-creative': ['studio', 'Agency partnership'],
  'harlow-pike-legal': ['white', 'SEO and content'],
  'greenleaf-supplies': ['plants', 'E-commerce SEO'],
  'meridian-health-tech': ['office', 'Content strategy'],
  'patel-sons-heating': ['radiator', 'Local SEO'],
  'content-workspace': ['paper', 'Content design'],
  'retail-discovery': ['shelves', 'E-commerce'],
  'local-appointments': ['building', 'Booking experience'],
  'saas-answers': ['computer', 'Product content'],
  'dentist-treatment-enquiries': ['white', 'Local SEO'],
  'estate-agent-valuation': ['home', 'Local SEO'],
  'furniture-modular-sofas': ['sofa', 'E-commerce'],
  'furniture-trade-showroom': ['design', 'Web design'],
  'hvac-local-dispatch': ['blue', 'Local SEO'],
  'landscaping-design-build': ['craft', 'Content strategy'],
  'landscaping-seasonal-routes': ['plants', 'Local SEO'],
  'restaurant-neighbourhood-bookings': ['glass', 'Local SEO'],
  'restaurant-private-events': ['service', 'Web design'],
  'saas-onboarding-activation': ['computer', 'Web development'],
}
export const faq = [
  [
    'Which service should I start with?',
    'Bring a page that should be generating enquiries and tell us what happens today. We’ll look at how people find it, what they read and where they can act. That usually tells us whether to start with search, copy or design.',
  ],
  [
    'Can you improve the site I already have?',
    'Yes. If the problem is a hard-to-find service page or a form that asks too much, we can work on that part alone. We’ll explain when a larger rebuild would be worth considering.',
  ],
  [
    'How much does a project cost?',
    'The scope depends on how many pages, markets and integrations are involved. After the free call, we’ll describe the work, timing and price so you can decide before committing.',
  ],
  [
    'Do you work with other agencies?',
    'Yes. We can work under your brand, follow your briefs and hand deliverables back to your team. We agree who speaks to the client and how we handle confidential material before starting.',
  ],
]
export const filmLines = [
  [0, 'The Salt & Anchor Inn'],
  [3.4, 'Eleven rooms on the Yorkshire coast.'],
  [5.96, 'Only 22% of stays were booked direct.'],
  [9.26, 'What did guests need to know?'],
  [13, 'Can I bring the dog?'],
  [15.6, 'Where can we walk from the door?'],
  [18, 'We put answers and availability together.'],
  [21.12, 'Guests could pay a deposit right there.'],
  [24, 'Direct bookings reached 41% of stays.'],
  [27, 'Studio-reported figures. Illustrative footage.'],
]
