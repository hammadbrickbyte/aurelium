import { clients } from './client-work.mjs'
import { labels, services } from './copy.mjs'
import { specialties } from './specialties.mjs'

const strings = {
  en:'Login|Editorial policy|Accessibility|Sitemap|Client|Client feedback|More projects|Filters|Share|Copied|Copy URL|Previous|Next',
  fr:'Connexion|Charte éditoriale|Accessibilité|Plan du site|Client|Avis client|Autres projets|Filtres|Partager|Copié|Copier le lien|Précédent|Suivant|Sur cette page|Étude de cas|Climatisation à Sydney|Notre démarche|Résultats et limites|Notre intervention|Le contact du projet',
  de:'Anmelden|Redaktionelle Richtlinien|Barrierefreiheit|Sitemap|Kunde|Kundenfeedback|Weitere Projekte|Filter|Teilen|Kopiert|URL kopieren|Zurück|Weiter|Auf dieser Seite|Fallstudie|Klimaservice in Sydney|Unser Vorgehen|Ergebnis und Grenzen|Unsere Leistungen|Ihre Ansprechperson',
  nl:'Inloggen|Redactiebeleid|Toegankelijkheid|Siteoverzicht|Klant|Klantreactie|Andere projecten|Filters|Delen|Gekopieerd|Kopieer URL|Vorige|Volgende|Op deze pagina|Klantcase|Aircoservice in Sydney|Onze aanpak|Resultaten en beperkingen|Ons werk|Contactpersoon',
  it:'Accedi|Linee guida editoriali|Accessibilità|Mappa del sito|Cliente|Parere del cliente|Altri progetti|Filtri|Condividi|Copiato|Copia URL|Indietro|Avanti|In questa pagina|Caso studio|Climatizzazione a Sydney|Il nostro metodo|Risultati e limiti|Il nostro lavoro|Referente',
  ru:'Войти|Редакционная политика|Доступность|Карта сайта|Клиент|Отзыв клиента|Другие проекты|Фильтры|Поделиться|Скопировано|Скопировать ссылку|Назад|Далее|На этой странице|Проект|Ремонт кондиционеров в Сиднее|Что мы сделали|Результаты и ограничения|Состав работ|Контактное лицо',
}
export const ui = lang => strings[lang].split('|')

// The same three projects in every language, including the distinction between a quote and a summary.
const accounts = {
  fr:[
    ['48 sujets pour préparer un voyage en Australie','Faut-il prendre sa voiture sur le ferry pour Magnetic Island ? Nous avons réparti 1 440 entrées de recherche par décision à prendre. Chaque fiche indique la question du lecteur, les faits à vérifier et les liens vers les autres guides.','Le plan comprend 12 guides principaux et 36 articles complémentaires. Les fiches ont été livrées avant publication. Nous ne disposons pas de chiffres de fréquentation après publication.','J’ai vraiment aimé travailler sur ce projet.','Traduit de l’anglais'],
    ['De 40 à 105 appels mensuels en cinq mois','Six techniciens desservaient plusieurs quartiers. À partir des interventions passées, nous avons précisé les zones couvertes, séparé dépannage et installation et ajouté un outil de vérification par quartier. Sur mobile, on peut appeler ou joindre une photo à une demande de devis.','Les visites mensuelles sont passées de 310 à 1 250, les demandes de devis de 7 à 24 et les réservations d’entretien de 6 à 28. La chaleur stimule la demande. Pour isoler son effet, il faudrait comparer les mêmes mois de l’année précédente.','Jude a apprécié la qualité du travail et a remercié l’équipe.','Avis résumé par Aurelium Studio'],
    ['Pourquoi proposer un sac à 375 $ après une casquette à 60 $ ?','L’audit du site a comparé trois concurrents et six recherches. Sur la page de la casquette des Celtics, nous avons recommandé de proposer des produits de la même équipe.','Peter a reçu un bilan distinct du contenu des pages, des liens externes et des problèmes techniques. Les recommandations portent sur le site au moment de l’audit. Les ventes ultérieures ne sont pas connues.','Le rapport était excellent. Merci pour la synthèse séparée des problèmes sur le site, hors site et techniques.','E-mail du 14 novembre 2025 · Traduit et légèrement remanié'],
  ],
  de:[
    ['48 Themen für die Reiseplanung in Australien','Soll das Auto mit auf die Fähre nach Magnetic Island? Wir ordneten 1.440 Suchbegriffe nach solchen Entscheidungen. Jedes Briefing nennt die Leserfrage, zu prüfende Fakten und passende interne Links.','Der Plan umfasst 12 Hauptartikel und 36 ergänzende Beiträge. Die Briefings entstanden vor der Veröffentlichung. Zahlen zur späteren Reichweite liegen uns nicht vor.','Die Arbeit an diesem Projekt hat mir wirklich Spaß gemacht.','Aus dem Englischen übersetzt'],
    ['In fünf Monaten von 40 auf 105 Anrufe pro Monat','Sechs Techniker betreuten mehrere Stadtteile. Anhand früherer Aufträge grenzten wir das Einsatzgebiet ein. Reparatur und Einbau bekamen eigene Seiten. Auf dem Handy lassen sich Stadtteil und Verfügbarkeit prüfen, Fotos anhängen und Anrufe starten.','Die monatlichen Besuche stiegen von 310 auf 1.250, Angebotsanfragen von 7 auf 24 und Wartungsbuchungen von 6 auf 28. Auch die Sommerhitze erhöht die Nachfrage. Zum Vergleich wären dieselben Monate des Vorjahrs nötig.','Jude war mit der Qualität der Arbeit zufrieden und bedankte sich beim Team.','Von Aurelium Studio zusammengefasst'],
    ['Warum folgt auf eine 60-Dollar-Kappe eine Tasche für 375 Dollar?','Wir verglichen drei Mitbewerber und sechs Suchanfragen. Auf der Produktseite der Celtics-Kappe empfahlen wir weitere Artikel desselben Teams.','Peter erhielt eine separate Übersicht zu Onpage-, Offpage- und technischen Problemen. Der Bericht dokumentiert Empfehlungen zum Prüfzeitpunkt. Verkaufszahlen nach dem Audit liegen uns nicht vor.','Der Bericht war großartig. Vielen Dank für die separate Zusammenfassung der Onpage-, Offpage- und technischen Probleme.','E-Mail vom 14. November 2025 · Übersetzt und leicht bearbeitet'],
  ],
  it:[
    ['48 articoli per organizzare un viaggio in Australia','Conviene portare l’auto sul traghetto per Magnetic Island? Abbiamo raggruppato 1.440 voci di ricerca per decisione da prendere. Ogni scheda indica la domanda del lettore, i dati da verificare e i collegamenti ad altre guide.','Il piano comprende 12 guide principali e 36 articoli di approfondimento. Le schede precedono la pubblicazione. Non abbiamo dati sulle visite successive.','Mi è piaciuto molto lavorare a questo progetto.','Traduzione dall’inglese'],
    ['Da 40 a 105 chiamate al mese in cinque mesi','Sei tecnici coprivano diversi quartieri. Con lo storico degli interventi abbiamo definito le zone servite e creato pagine distinte per riparazione e installazione. Dal telefono si può verificare il quartiere, chiamare o allegare una foto al preventivo.','Le visite mensili sono passate da 310 a 1.250, le richieste di preventivo da 7 a 24 e le prenotazioni di manutenzione da 6 a 28. Anche il caldo estivo incide sulla domanda. Servirebbe un confronto con gli stessi mesi dell’anno precedente.','Jude ha apprezzato la qualità del lavoro e ha ringraziato il gruppo.','Sintesi di Aurelium Studio'],
    ['Perché proporre una borsa da 375 $ dopo un cappellino da 60 $?','Abbiamo confrontato tre concorrenti e sei ricerche. Sulla pagina del cappellino dei Celtics abbiamo suggerito di mostrare altri prodotti della stessa squadra.','Peter ha ricevuto una sintesi separata dei problemi interni alle pagine, dei collegamenti esterni e degli aspetti tecnici. Il rapporto contiene raccomandazioni. Non disponiamo di dati sulle vendite successive.','Ottimo rapporto. Grazie per la sintesi separata dei problemi SEO on-page, off-page e tecnici.','E-mail del 14 novembre 2025 · Tradotta e leggermente rivista'],
  ],
  nl:[
    ['48 artikelen voor een reis door Australië','Moet de auto mee op de veerboot naar Magnetic Island? We groepeerden 1.440 zoektermen rond dit soort keuzes. Elke schrijfopdracht bevat de lezersvraag, te controleren feiten en links naar andere gidsen.','Het plan omvat 12 hoofdartikelen en 36 verdiepende artikelen. De opdrachten zijn voor publicatie opgeleverd. We hebben geen bezoekcijfers van na de publicatie.','Ik heb hier met veel plezier aan gewerkt.','Vertaald uit het Engels'],
    ['Van 40 naar 105 telefoontjes per maand in vijf maanden','Zes monteurs werkten in meerdere wijken. Eerdere opdrachten bepaalden het werkgebied. We maakten aparte pagina’s voor reparatie en installatie. Op een telefoon kunnen klanten hun wijk controleren, bellen of een foto meesturen met een offerteaanvraag.','Het maandelijkse bezoek steeg van 310 naar 1.250, het aantal offerteaanvragen van 7 naar 24 en de onderhoudsboekingen van 6 naar 28. Ook de zomerhitte vergroot de vraag. Vergelijk daarom dezelfde maanden van het voorgaande jaar.','Jude waardeerde de kwaliteit van het werk en bedankte het team.','Samengevat door Aurelium Studio'],
    ['Waarom volgt op een pet van 60 dollar een tas van 375 dollar?','We vergeleken drie concurrenten en zes zoekopdrachten. Op de pagina van de Celtics-pet stelden we andere artikelen van hetzelfde team voor.','Peter kreeg een apart overzicht van problemen op de pagina, externe verwijzingen en technische knelpunten. Het rapport bevat aanbevelingen. Verkoopcijfers na de controle ontbreken.','Het rapport was uitstekend. Bedankt voor de aparte samenvatting van de on-page, off-page en technische problemen.','E-mail van 14 november 2025 · Vertaald en licht bewerkt'],
  ],
  ru:[
    ['48 тем для путешествий по Австралии','Стоит ли брать машину на паром до острова Магнетик? Мы сгруппировали 1 440 поисковых записей по таким вопросам. Каждое задание содержит вопрос читателя, список фактов для проверки и ссылки на другие материалы.','В плане 12 основных путеводителей и 36 дополнительных статей. Задания подготовлены до публикации. Данных о последующей посещаемости у нас нет.','Мне очень понравилось работать над этим проектом.','Перевод с английского'],
    ['С 40 до 105 звонков в месяц за пять месяцев','Шесть мастеров обслуживали несколько районов. По истории заказов мы уточнили территорию выезда и разделили страницы ремонта и установки. С телефона можно проверить район, позвонить и приложить фото к заявке.','Число посещений в месяц выросло с 310 до 1 250, запросов на расчёт установки — с 7 до 24, записей на обслуживание — с 6 до 28. Летом спрос растёт и из-за жары. Для оценки сезонности нужны данные за те же месяцы прошлого года.','Джуд оценил качество работы и поблагодарил команду.','Пересказ Aurelium Studio'],
    ['Зачем предлагать сумку за 375 долларов покупателю кепки за 60?','Мы изучили три конкурирующих магазина и шесть запросов. Для страницы кепки Celtics предложили подборку товаров той же команды.','Питер получил отдельную сводку по содержанию страниц, внешним ссылкам и техническим ошибкам. Отчёт отражает рекомендации на момент аудита. Данных о последующих продажах у нас нет.','Отличный отчёт. Спасибо за отдельную сводку по внутренней и внешней оптимизации и техническим проблемам.','Письмо от 14 ноября 2025 г. · Переведено и слегка отредактировано'],
  ],
}


const notices = {
  fr:[
    'Vous pouvez lire le site sans vous identifier. L’hébergeur reçoit l’adresse IP, la page et l’heure pour servir le site et analyser les erreurs.|Le formulaire en ligne enregistre nom, e-mail et projet pour traiter votre demande. Aucune suppression automatique n’est prévue. L’aperçu télécharge un fichier local sans l’envoyer. Cal.com traite les réservations séparément.|Pour obtenir, rectifier ou supprimer vos données, indiquez la date approximative de votre demande. N’envoyez jamais de mot de passe.',
    'Ce site utilise le stockage local de votre navigateur. Aucun traceur publicitaire ou de mesure d’audience n’est intégré.|Le choix est conservé 180 jours. Avec votre accord, la lecture automatique des vidéos est mémorisée sur ce navigateur.|Modifiez votre choix dans le pied de page. Effacer les données du site réinitialise vos préférences. Les réglages de réduction des animations restent prioritaires.',
    'Aurelium Studio publie ces guides et propose les services décrits. Nous utilisons l’IA pour préparer et réviser les textes.|Pour vérifier une règle, consultez la documentation de la plateforme. Les études de cas distinguent recommandations et résultats. Les photos sont illustratives.|Signalez une erreur avec l’adresse de la page, le passage concerné et une source vérifiable.',
    'Utilisez la touche Tab pour parcourir les liens et Échap pour fermer les fenêtres de dialogue.|Les réglages permettent de désactiver les vidéos de fond. Certains films ne proposent pas d’audiodescription. La conformité complète aux WCAG reste à vérifier.|Indiquez la page, la difficulté rencontrée et le format souhaité.',
    'Fonctionnement|Vos choix|Données et délais|Sources|Corrections|Lecture et navigation|Signaler un problème',
  ],
  de:[
    'Sie können die Seiten ohne Anmeldung lesen. Für die Auslieferung und Fehlersuche erhält der Hoster IP-Adresse, Seitenadresse und Uhrzeit.|Das Onlineformular speichert Name, E-Mail und Projektdaten zur Bearbeitung Ihrer Anfrage ohne automatische Löschfrist. Die Vorschau erzeugt nur eine lokale Datei. Termine verarbeitet Cal.com separat.|Für Auskunft, Berichtigung oder Löschung nennen Sie uns das ungefähre Datum der Anfrage. Bitte senden Sie keine Passwörter.',
    'Die Website speichert Einstellungen lokal im Browser und enthält keine Werbe- oder Analysetracker.|Wir speichern Ihre Entscheidung für 180 Tage. Mit Erlaubnis merkt sich der Browser auch die automatische Videowiedergabe.|Über die Fußzeile ändern Sie Ihre Wahl. Das Löschen der Websitedaten setzt sie zurück. Reduzierte Bewegung hat Vorrang.',
    'Aurelium Studio veröffentlicht die Ratgeber und bietet die beschriebenen Leistungen an. KI unterstützt die Vorbereitung und Überarbeitung.|Prüfen Sie Plattformregeln in der aktuellen Dokumentation. Wir unterscheiden Empfehlungen und Ergebnisse. Fotos dienen der Veranschaulichung.|Melden Sie Fehler mit Seitenadresse, Textstelle und einer überprüfbaren Quelle.',
    'Mit Tab wechseln Sie zwischen Links. Escape schließt Dialogfenster.|Hintergrundvideos lassen sich deaktivieren. Nicht alle Filme haben eine Audiodeskription. Die vollständige WCAG-Konformität ist noch offen.|Nennen Sie die Seite, das Problem und das gewünschte Format.',
    'Funktionsweise|Ihre Wahl|Daten und Fristen|Quellen|Korrekturen|Lesen und Navigieren|Problem melden',
  ],
  nl:[
    'Je kunt de site zonder account lezen. De host ontvangt je IP-adres, pagina en tijdstip om de site te leveren en storingen te onderzoeken.|Het online formulier bewaart naam, e-mail en project om je aanvraag te behandelen. Er is geen automatische verwijderdatum. Het voorbeeld slaat alleen een lokaal bestand op. Cal.com verwerkt afspraken apart.|Vermeld bij inzage, correctie of verwijdering ongeveer wanneer je de aanvraag deed. Stuur geen wachtwoorden.',
    'De site bewaart instellingen lokaal in je browser en gebruikt geen advertentie- of analysetrackers.|We bewaren je keuze 180 dagen. Met toestemming onthoudt je browser ook of video’s vanzelf mogen starten.|Wijzig je keuze onderaan de pagina. Wis de sitegegevens om opnieuw te kiezen. Je voorkeur voor minder beweging gaat voor.',
    'Aurelium Studio publiceert de gidsen en verkoopt de beschreven diensten. We gebruiken AI bij het voorbereiden en bewerken van teksten.|Controleer platformregels in de actuele documentatie. We onderscheiden adviezen en resultaten. Foto’s dienen als illustratie.|Meld een fout met het pagina-adres, de passage en een controleerbare bron.',
    'Met Tab ga je langs de links. Met Escape sluit je dialoogvensters.|Je kunt achtergrondvideo’s uitschakelen. Sommige films missen audiodescriptie. Volledige naleving van WCAG is nog niet vastgesteld.|Vermeld de pagina, het probleem en je gewenste bestandsformaat.',
    'Werking|Je keuzes|Gegevens en bewaartermijn|Bronnen|Correcties|Lezen en navigeren|Probleem melden',
  ],
  it:[
    'Puoi leggere il sito senza registrarti. Il fornitore di hosting riceve indirizzo IP, pagina e ora per fornire il servizio e analizzare gli errori.|Il modulo online salva nome, e-mail e progetto per gestire la richiesta, senza cancellazione automatica. L’anteprima scarica solo un file locale. Cal.com gestisce separatamente le prenotazioni.|Per accesso, rettifica o cancellazione indica la data approssimativa della richiesta. Non inviare password.',
    'Il sito usa la memoria locale del browser e non integra tracciamenti pubblicitari o statistici.|Conserviamo la scelta per 180 giorni. Con il tuo consenso il browser ricorda anche la riproduzione automatica dei video.|Modifica la scelta a fondo pagina o cancella i dati del sito per ripristinarla. La riduzione del movimento ha la precedenza.',
    'Aurelium Studio pubblica le guide e offre i servizi descritti. Usiamo l’IA nella preparazione e revisione dei testi.|Controlla le regole nella documentazione della piattaforma. I casi studio distinguono i consigli dai risultati. Le foto sono illustrative.|Segnala un errore indicando indirizzo della pagina, passaggio e fonte verificabile.',
    'Usa Tab per spostarti tra i link ed Esc per chiudere le finestre di dialogo.|Puoi disattivare i video di sfondo. Alcuni filmati sono privi di audiodescrizione. La piena conformità alle WCAG resta da verificare.|Indica pagina, problema e formato desiderato.',
    'Come funziona|Le tue scelte|Dati e tempi|Fonti|Correzioni|Lettura e navigazione|Segnala un problema',
  ],
  ru:[
    'Сайт можно читать без регистрации. Хостинг получает IP-адрес, адрес страницы и время запроса для работы сайта и поиска ошибок.|Форма сохраняет имя, почту и описание проекта для ответа на заявку. Срок автоматического удаления не задан. В демоверсии файл остаётся на устройстве. Запись на встречу обрабатывает Cal.com.|Для доступа, исправления или удаления данных сообщите примерную дату обращения. Не присылайте пароли.',
    'Сайт хранит настройки в браузере. Рекламные и аналитические трекеры не используются.|Ваш выбор сохраняется на 180 дней. С вашего согласия браузер запомнит настройку автоматического запуска видео.|Настройки можно изменить внизу страницы или сбросить, очистив данные сайта. Системная настройка уменьшения движения имеет приоритет.',
    'Aurelium Studio публикует руководства и предлагает описанные услуги. При подготовке и редактировании текстов мы используем ИИ.|Правила платформ сверяйте с актуальной документацией. В описаниях проектов мы разделяем рекомендации и результаты. Фотографии служат иллюстрациями.|При сообщении об ошибке укажите адрес страницы, фрагмент и источник для проверки.',
    'Клавиша Tab перемещает фокус между ссылками, Esc закрывает диалоговые окна.|Фоновые видео можно отключить. У некоторых роликов нет аудиоописания. Полное соответствие WCAG пока не подтверждено.|Укажите адрес страницы, суть проблемы и удобный формат.',
    'Как это работает|Ваш выбор|Данные и сроки|Источники|Исправления|Чтение и навигация|Сообщить о проблеме',
  ],
}
export function addLocalPages(pages, browserChoices) {
  for (const [lang,projects] of Object.entries(accounts)) {
    const U=ui(lang), L=labels[lang], browser=browserChoices(lang)
    const url = slug => '/' + lang + '/' + slug
    const put = (slug,name,desc,extra={}) => {
      pages[url(slug)] = {slug, lang, name, title:name, desc, lead:desc, ...extra}
    }
    put('sitemap',U[3],[L.services,L.work,L.insights,L.contact].join(' · '))
    const names=[L.privacy,browser.policy,U[1],U[2]]
    const headings=notices[lang][4].split('|')
    const keys=['privacy','cookie-policy','editorial-policy','accessibility']
    keys.forEach((slug,i)=>{
      const [desc,...text]=notices[lang][i].split('|')
      const sections=[[2,1],[0,1],[3,4],[5,6]][i].map((n,j)=>[headings[n],text[j]])
      put(slug,names[i],desc,{title:slug==='privacy'?pages[url(slug)].title:names[i],kind:'notice',sections,other:keys.flatMap((key,j)=>i===j?[]:[[key,names[j]]])})
    })
    const main=[0,2,3].map(i=>pages[url('services/'+services[i].slug)])
    for(const d of main) put(d.slug.replace('services/','insights/'),L.insights+' · '+d.name,d.lead)
    projects.forEach(([name,method,result,feedback,credit],i)=>{
      const source=clients[i], label=i===1?U[15]:source.label
      put(source.slug,name,method,{kind:'case',label,tag:U[14],clientName:source.clientName,alt:'',
        jump:['#project-info',U[16]],highlight:false,note:label,
        feedback:{photo:source.feedback.photo,credit,[i===1?'summary':'quote']:feedback},
        overview:`<section class="wrap block" id="project-info"><h2>${U[16]}</h2><div class="prose"><p>${method}</p></div></section>`,
        body:`<h2>${U[17]}</h2><p>${result}</p>`})
    })
    for(const [slug,translations] of Object.entries(specialties)){
      const parent=pages[url('services/'+slug.split('/')[0])]
      const [name,lead,check]=translations[lang].split('|')
      const {title,bring}=parent.review
      put('services/'+slug,name,lead,{kind:'detail',title:name+' · '+L.services,summary:lead,body:`<h2>${U[18]}</h2><p>${check}</p>`,review:{title,bring,accept:parent.review.accept}})
    }
  }
}
export function localNotice(page,U,go,browser,L){
  const {name,lead,sections,other,slug}=page
  return `<article class="notice wide">
    <header><h1>${name}</h1><p class="notice-lead">${lead}</p>
    ${slug==='editorial-policy'?'':`<button class="button" type="button" data-preferences>${browser.settings}</button>`}</header>
    <div class="notice-layout"><nav aria-label="${U[13]}"><p>${U[13]}</p>${sections.map(([title],i)=>`<a href="#part-${i+1}">${title}</a>`).join('')}</nav>
    <div>${sections.map(([title,text],i)=>`<section id="part-${i+1}"><h2>${title}</h2><p>${text}</p></section>`).join('')}${go('contact',L.contact)}</div></div>
    <nav class="notice-related">${other.map(([key,title])=>go(key,title,'')).join('')}</nav></article>`
}
