// Keep this inventory in sync with server.mjs, offline.mjs and the browser consent controls.
const notices = {
  privacy: {
    title: 'Privacy policy', prefix: 'What happens to the', accent: 'information', suffix: 'you share?',
    lead: 'You can read our guides and try our tools without giving us your name. Here’s what changes when you contact Aurelium Studio, book a call or save a preference.',
    sections: [
      ['Who handles your data', 'This notice covers the public Aurelium Studio website. Aurelium Studio handles project enquiries. The private sign-in area and the booking service have their own data flows. This notice only covers what happens on these public pages.'],
      ['When you visit', 'Your browser sends a request for the page and its files. The host can see technical details such as your IP address, browser, requested address and request time. These details help deliver the site and investigate errors or abuse.', 'We serve our fonts, photographs and films with the website. The public pages do not load advertising pixels, analytics trackers or embedded booking calendars. The interactive work studies calculate results in your browser. Their inputs stay there.'],
      ['When you get in touch', 'The live enquiry form asks for your name, email address and project description. You may also give a company, service preferences and how you found us. The form includes the page you used. We use these details to understand the request, discuss a quote and follow up with you.', 'Please leave out passwords, financial records, patient information and confidential client files. A public page address and a short description are enough to start.', 'On the preview and in the downloaded site, Save brief creates a text file on your device. It sends nothing to the studio. Use Contact online to reach the live site.'],
      ['Why we use it', 'For people covered by UK or EU data protection rules, answering a request for a quote may be a step you ask us to take before entering a contract. We rely on our legitimate interests in answering other business enquiries and keeping the site secure. We ask for your permission before saving optional playback preferences. You can withdraw it in Cookie settings.'],
      ['Who else is involved', 'People handling an enquiry need its details. Hosting and technical providers may process data to run and support the site. If an enquiry integration is enabled, the application also forwards a copy to the configured service. We do not sell the information you enter or use the enquiry form to subscribe you to marketing.', 'Book a free call takes you to <a href="https://cal.com/privacy">Cal.com</a>. Once you follow the link, its service processes the details needed to arrange the meeting. Providers may handle information outside your country. Ask us about the provider and transfer arrangements relevant to your request.'],
      ['Storage and retention', 'The live application stores submitted briefs in a database outside the public web pages. It briefly uses the sending address and email to limit repeated submissions. No automatic deletion date is set for stored enquiries in this application. Contact us to check what we still hold or request deletion. Some records may need to be kept for accounting or legal obligations.', 'Files you download stay on your device until you remove them. Clearing browser storage does not remove a submitted enquiry.'],
      ['Your choices and rights', 'Depending on where you live, you can ask for access, correction, deletion, a portable copy or a restriction on use. You may also object to certain uses and raise a concern with your local data protection authority.', 'Use the <a href="/contact#contact">contact page</a> with the subject “Privacy request”. Include the address you used and an approximate date. We may need to check your identity before sharing or deleting records. Please do not send identification documents with your first message.'],
      ['Cookies and updates', 'Our <a href="/cookie-policy">cookie policy</a> lists the settings this site saves. If we change how the website handles information, we’ll update this page.']
    ]
  },
  'editorial-policy': {
    title: 'Editorial policy', prefix: 'How we write, check and', accent: 'correct', suffix: 'our work.',
    lead: 'A guide should help you make a decision. You should be able to tell what we tested, what a source says and where our judgement comes in.',
    sections: [
      ['Who writes the guides', 'Aurelium Studio publishes the Insights library under a studio byline. It covers search, AI visibility, content and web development. A studio byline identifies the publisher. It does not imply that a named specialist has personally reviewed every page.'],
      ['Where claims come from', 'For a platform rule, start with its current documentation. For a technical recommendation, look for a reproducible check. For example, a page returning a successful HTTP response only tells us that the server answered. To check indexing, inspect the page in the relevant search engine’s tools.', 'Our reference points include <a href="https://developers.google.com/search/docs">Google Search Central</a>, <a href="https://www.w3.org/WAI/standards-guidelines/wcag/">W3C accessibility guidance</a> and the documentation of the product in question. Check the current version before acting on older advice.'],
      ['Use of AI', 'We use AI assistance in research, structuring, drafting and editing. A generated answer is a lead to check against an original source. It cannot establish a client relationship, a qualification or a commercial result. We welcome corrections when a source or example falls short.'],
      ['How to read our work', 'The <a href="/work/aussie-bucket-list">Aussie Bucket List content plan</a> shows what writers received before publication. The <a href="/work/dannijopro-seo-audit">DannijoPro audit</a> describes recommendations made during a store review. The <a href="/work/sydney-ac-repair">Sydney client case study</a> compares reported monthly figures and explains how summer demand affects the comparison. The <a href="/work/aurelium-studio">website rebuild</a> describes our own site. A studio case study includes a working prototype with illustrative inputs that you can change. A sample brief describes a proposed approach. The photographs illustrate the subject and do not identify clients or staff.', 'A test of a prototype can show what happens when a room is full. It cannot tell us how many additional bookings a hotel received. We need permission and records for a client claim, including the source, period and comparison behind any figures.'],
      ['Commercial interests', 'We sell the services discussed in our guides. Reading an article does not commit you to a project. Our standard is to identify paid placements or referral arrangements close to the recommendation and to explain when a simpler fix may be enough.'],
      ['Updates and corrections', 'Search features, platform controls and documentation change. An example reflects the conditions described in the article. A reading time is an estimate.', 'If you spot an error, use <a href="/contact#contact">the contact form</a> and include the article address, the sentence in question and a source or steps we can check. We aim to verify the issue against the original material and explain significant corrections on the affected page.']
    ]
  },
  'cookie-policy': {
    title: 'Cookie policy', prefix: 'Your browser, your', accent: 'choices', suffix: '.',
    lead: 'The public site works with essential storage only. You can also let this browser remember whether background films should play automatically.',
    sections: [
      ['What the browser stores', 'A cookie can travel with a request to a server. Local storage keeps a value in this browser for this site. Our preference controls use local storage. The marketing application does not set tracking cookies.'],
      ['Essential choice', '<code>aurelium.consent.v1</code> records whether you chose essential storage or also allowed preferences, along with an expiry time. It keeps the banner from asking again on every page. We check the choice for up to 180 days and clear an expired choice on your next visit.'],
      ['Optional playback setting', '<code>aurelium.autoplay.v1</code> stores “on” or “off” only when preferences are allowed. It expires with your choice. Selecting essential only removes the saved playback setting. Device requests for reduced motion or reduced data take priority over automatic playback.'],
      ['Analytics and advertising', 'The site code does not install advertising, cross-site tracking or analytics cookies. Choosing Allow preferences does not opt you into marketing. We do not put form answers in either preference key.'],
      ['Other services', 'Following a booking or sign-in link opens a separate service. It can use cookies for its own functions, such as keeping you signed in. Read the <a href="https://cal.com/privacy">Cal.com privacy notice</a> for bookings. The platform hosting a preview may also use its own storage.'],
      ['Change your choice', 'Open Cookie settings in the footer at any time. You can also remove this site’s data in your browser’s privacy settings. That resets the choice on that browser. If your browser blocks storage, the choice may only last while this page is open.', 'Read the <a href="/privacy">privacy policy</a> or <a href="/contact#contact">ask about your data</a>.']
    ]
  },
  accessibility: {
    title: 'Accessibility statement', prefix: 'Using this', accent: 'website', suffix: '.',
    lead: 'Here are the controls available on this site and how to let us know if something gets in your way.',
    sections: [
      ['Navigation and keyboard', 'Use Tab and Shift + Tab to move between links and controls. Press Enter to follow a link and Escape to close an open menu or dialog. Skip to content takes you past the main navigation.'],
      ['Motion and film', 'Use your device’s reduced motion setting to limit transitions and automatic playback. You can also turn off automatic background films in Cookie settings. A film opened in a player can be closed with Escape. The project description and interactive checks are available without playing the film.'],
      ['Reading and forms', 'Use your browser zoom to enlarge the page. The <a href="/contact">full contact form</a> shows the fields together if you prefer it to the step-by-step version. You can reach the studio without booking a call.'],
      ['Known limits and feedback', 'We have not established full WCAG conformance. Some films do not have a separate audio description. External scheduling and sign-in pages have their own interfaces.', 'If a control, page or file is difficult to use, <a href="/contact#contact">report the issue</a>. Include the page address, what you were trying to do and your preferred format. A browser or assistive technology name is helpful if you want to share it.']
    ]
  }
}
export function addPolicies(pages) {
  for (const [slug, d] of Object.entries(notices)) {
    pages['/' + slug] = { lang:'en', slug, title:d.title, name:d.title, desc:d.lead, lead:d.lead, kind:'notice' }
  }
}
export function noticePage(slug, ring) {
  const d = notices[slug]
  const settings = ['privacy','cookie-policy','accessibility'].includes(slug)
  return `<article class="notice wide">
    <header><p class="topic">${d.title}</p>
    <h1>${d.prefix} <span class="serif">${ring(d.accent)}${d.suffix.startsWith('.') ? '' : ' '}${d.suffix}</span></h1>
    <p class="notice-lead">${d.lead}</p>
    ${settings ? '<button class="button" type="button" data-preferences>Cookie settings</button>' : '<a class="button" href="/contact#contact">Suggest a correction</a>'}</header>
    <div class="notice-layout"><nav aria-label="On this page"><p>On this page</p>${d.sections.map(([title],i)=>`<a href="#part-${i+1}">${title}</a>`).join('')}</nav>
    <div>${d.sections.map(([title,...text],i)=>`<section id="part-${i+1}"><h2>${title}</h2>${text.map(p=>`<p>${p}</p>`).join('')}</section>`).join('')}</div></div>
    <nav class="notice-related" aria-label="Other policies">${Object.entries(notices).filter(([key])=>key!==slug).map(([key,item])=>`<a href="/${key}">${item.title} <span aria-hidden="true">↗</span></a>`).join('')}</nav>
  </article>`
}

const words = {
  "en": [
    "Cookie settings",
    "We save your choice. Remembering video settings is optional.",
    "Essential only",
    "Allow preferences",
    "Cookie policy",
    "Save settings",
    "Remember my playback setting for 180 days",
    "Play background videos automatically",
    "Close",
    "Skip to content",
    "Preferences are optional. Your device’s reduced motion and data settings take priority."
  ],
  "de": [
    "Cookie-Einstellungen",
    "Wir speichern Ihre Auswahl. Die Videopräferenz ist optional.",
    "Nur notwendige",
    "Präferenzen erlauben",
    "Cookie-Richtlinie",
    "Speichern",
    "Wiedergabe für 180 Tage speichern",
    "Hintergrundvideos automatisch abspielen",
    "Schließen",
    "Zum Inhalt",
    "Optionale Einstellungen. Die Geräteeinstellungen für weniger Bewegung und Datenverbrauch haben Vorrang."
  ],
  "it": [
    "Impostazioni cookie",
    "Salviamo la tua scelta. Ricordare le impostazioni video è facoltativo.",
    "Solo essenziali",
    "Consenti preferenze",
    "Informativa sui cookie",
    "Salva impostazioni",
    "Ricorda la riproduzione per 180 giorni",
    "Riproduci automaticamente i video di sfondo",
    "Chiudi",
    "Vai al contenuto",
    "Le preferenze sono facoltative. Le impostazioni del dispositivo per movimento e dati hanno la precedenza."
  ],
  "nl": [
    "Cookie-instellingen",
    "We bewaren je keuze. Je videovoorkeur opslaan is optioneel.",
    "Alleen noodzakelijk",
    "Voorkeuren toestaan",
    "Cookiebeleid",
    "Opslaan",
    "Bewaar mijn afspeelkeuze 180 dagen",
    "Speel achtergrondvideo’s automatisch af",
    "Sluiten",
    "Naar de inhoud",
    "Voorkeuren zijn optioneel. Je apparaatinstellingen voor minder beweging en dataverbruik gaan voor."
  ],
  "fr": [
    "Paramètres des cookies",
    "Nous gardons votre choix. Mémoriser la lecture vidéo est facultatif.",
    "Essentiels uniquement",
    "Accepter les préférences",
    "Politique de cookies",
    "Enregistrer",
    "Mémoriser la lecture pendant 180 jours",
    "Lire automatiquement les vidéos de fond",
    "Fermer",
    "Aller au contenu",
    "Les préférences sont facultatives. Les réglages de réduction des animations et des données restent prioritaires."
  ],
  "ru": [
    "Настройки cookie",
    "Мы сохраняем ваш выбор. Запоминать настройки видео необязательно.",
    "Только необходимые",
    "Разрешить настройки",
    "Политика cookie",
    "Сохранить",
    "Запомнить настройки на 180 дней",
    "Автоматически включать фоновые видео",
    "Закрыть",
    "К содержанию",
    "Настройки необязательны. Приоритет имеют настройки устройства для сокращения движения и экономии трафика."
  ]
}
export function browserChoices(lang) {
  const [settings, description, essential, allow, policy, save, remember, autoplay, close, skip, note] = words[lang]
  return {
    settings, policy, skip,
    html: `<section class="choice-bar" aria-label="${settings}" hidden>
      <p>${description} <a href="/cookie-policy">${policy}</a></p>
      <div><button type="button" data-preferences>${settings}</button><button type="button" data-essential>${essential}</button><button type="button" data-allow>${allow}</button></div>
    </section>
    <dialog class="choice-box" aria-labelledby="choice-heading">
      <button type="button" data-dismiss aria-label="${close}">×</button>
      <h2 id="choice-heading">${settings}</h2><p>${note}</p>
      <label><input type="checkbox" data-playback>${autoplay}</label>
      <label><input type="checkbox" data-remember>${remember}</label>
      <div><button type="button" data-store>${save}</button><a href="/cookie-policy">${policy}</a></div>
    </dialog>`,
  }
}
