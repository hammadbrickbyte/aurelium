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
    short: 'Help people looking for your services find you on Google.',
    headline: 'Which pages bring in calls?',
    intro: 'People search for your service, but land on a competitor’s page. We check what Google can read, match each search to the right page and track the calls, bookings or purchases that follow.',
    story: {
      "title": "Can guests book without calling first?",
      "name": "Booking a coastal stay",
      "copy": "A guest travelling with a dog needs to know which rooms accept pets before paying a deposit. Try the room check to see which rooms allow dogs and what each stay costs.",
      "video": "stay",
      "art": "seaside",
      "inset": "coast",
      "link": "Review the booking journey",
      "process": "An example of the first 90 days",
      "phases": [
        [
          "Days 1–30",
          "Check indexing, mobile speed and tracking. Find which search terms already lead to enquiries."
        ],
        [
          "Days 31–60",
          "Improve the pages nearest to a sale. For a local business, check service areas and the Google Business Profile too."
        ],
        [
          "Days 61–90",
          "Publish the next priority pages and compare calls and forms with the starting point. Enquiries can take months to grow."
        ]
      ],
      "question": "Is SEO right for you?",
      "answer": "SEO makes sense if customers already search for your service. If you need sales this week, paid search may be a better fit. No agency controls Google’s rankings.",
      "cost": "A small local site may need a few fixes. A large catalogue needs more research and page edits. The number of markets and the writing involved shape the monthly cost."
    },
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
    short: 'Make your business easier for AI assistants to understand and cite.',
    headline: 'What does AI say about you?',
    intro: 'People ask ChatGPT and Google which companies to hire. Generative engine optimisation (GEO) helps these tools find accurate answers about your services, prices and location. We check what they say, trace the sources and fix the gaps on your site.',
    story: {
      "title": "What makes a source worth citing?",
      "name": "Comparing retail software",
      "copy": "Does a subscription cover one shop or all your locations? A clear pricing table gives a buyer a way to check the answer they get from an assistant.",
      "video": "research",
      "art": "office",
      "inset": "blue",
      "link": "Try the plan finder",
      "process": "How we check AI answers",
      "phases": [
        [
          "Start with a baseline",
          "Choose a set of buyer questions. Record the date, tool, answer, brands and sources for each one."
        ],
        [
          "Check your sources",
          "Check access for search crawlers. Compare the service details on your site with the information in business listings."
        ],
        [
          "Repeat the questions",
          "Run the same checks after changes go live. Track mentions, inaccurate answers and referrals separately."
        ]
      ],
      "question": "How is GEO different from SEO?",
      "answer": "SEO helps search engines find and index your pages. GEO adds a check on what assistants say about you and where they get their facts. Answers vary by tool, person and date. A mention is never guaranteed.",
      "cost": "The quote depends on how many questions, languages and markets you want to track, which tools we test and how many pages need work."
    },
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
    short: 'Give buyers a useful answer before they call.',
    headline: 'Answer the questions that hold up a sale.',
    intro: 'When a buyer asks how long an installation takes, a list of product features won’t help. We interview your team and turn the answers into service pages, articles and case studies that help customers decide.',
    story: {
      "title": "What would a first-time visitor ask?",
      "name": "A first yoga class",
      "copy": "A class name means little to a beginner. We put the pace, equipment and first-visit advice beside the sessions a newcomer can book.",
      "video": "stillness",
      "art": "yoga",
      "inset": "paper",
      "link": "Explore the class guide",
      "process": "From interview to published page",
      "phases": [
        [
          "Interview and research",
          "Share a customer question and introduce us to someone who answers it every day. We check what is already on your site."
        ],
        [
          "Draft and review",
          "We write with your examples. Your team checks the facts, tone and claims before publication."
        ],
        [
          "Publish and improve",
          "Add headings, images and internal links. Review the enquiries the piece attracts and update answers as the product changes."
        ]
      ],
      "question": "What should we write first?",
      "answer": "Start with a question that comes up just before someone buys. If a clear example on an existing page can answer it, update that page first.",
      "cost": "A short product page takes different work from a case study with interviews. We agree on the number of pieces, research, revision rounds and who publishes before quoting."
    },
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
    short: 'Build a faster website with a clear way to enquire, book or buy.',
    headline: 'Can a visitor book from a phone?',
    intro: 'A slow page or a confusing form can cost you a booking. We build service websites, landing pages and online shops around the task your customer came to complete. You can try the key steps on a phone before launch.',
    story: {
      "title": "How do you redesign a site without losing its links?",
      "name": "Aurelium Studio",
      "copy": "We compared our new routes with the original site map. All 374 original addresses across six languages still resolve in this build. You can check them in our public site map.",
      "video": "workshop",
      "art": "computer",
      "inset": "design",
      "link": "See our rebuild",
      "process": "From the first call to launch",
      "phases": [
        [
          "Discovery and design",
          "Bring your priorities and current site. We agree on pages and features, then you review the key layouts."
        ],
        [
          "Build and test",
          "Try the site on a private link. We check speed, mobile layouts, forms and integrations while you confirm content."
        ],
        [
          "Launch and handover",
          "Approve the site before it goes live. We check redirects and enquiries again and show your team how to update the pages."
        ]
      ],
      "question": "What affects the launch date?",
      "answer": "Content approvals, product data and access to existing accounts can set the pace. We agree on an estimate after checking those dependencies. A simple landing page needs less time than a shop migration.",
      "cost": "The quote depends on page templates, copy, checkout and integrations. We identify recurring costs such as hosting, domains and paid software separately."
    },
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
  'aussie-bucket-list': ['islands', 'Travel content strategy, SEO research and editorial planning'],
  'dannijopro-seo-audit': ['basketball', 'E-commerce SEO, competitor analysis and content strategy'],
  'sydney-ac-repair': ['cooling', 'SEO, GEO, content and web development'],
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
  ['Can I hire you for one service?', 'Yes. We can start with one page, a search audit or a single booking form. Tell us what is going wrong so we can recommend the smallest useful change.'],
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
    'Web development starts at $180 per project. Monthly plans start at $125 for SEO + GEO and $110 for content creation. We’ll confirm the scope and any separate costs before you commit.',
  ],
  [
    'Do you work with other agencies?',
    'Yes. We can work under your brand, follow your briefs and hand deliverables back to your team. We agree who speaks to the client and how we handle confidential material before starting.',
  ],
]
export const filmLines = [
  [0, 'Booking a coastal stay'],
  [3.4, 'Imagine a weekend by the sea.'],
  [5.96, 'You’ve found a place to stay.'],
  [9.26, 'But which rooms take dogs?'],
  [13, 'Is there an extra charge?'],
  [15.6, 'Where can you walk from the door?'],
  [18, 'Put the answers beside the room.'],
  [21.12, 'Keep the dates when the room changes.'],
  [24, 'Show the full price before the deposit.'],
  [27, 'A booking example by Aurelium Studio'],
]
