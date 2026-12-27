// The project brief supplies two monthly snapshots. Do not interpolate the intervening months.
const results = [
  ['Phone calls', 40, 105],
  ['Website visitors', 310, 1250],
  ['Installation quote requests', 7, 24],
  ['Maintenance bookings', 6, 28],
]
const demand = [
  ['Emergency repairs', 'High', 'Summer', 'First'],
  ['Split system installation', 'High', 'Before summer', 'First'],
  ['Ducted air conditioning', 'Medium', 'Year-round', 'Second'],
  ['Maintenance and cleaning', 'Medium', 'Spring', 'Second'],
  ['Commercial air conditioning', 'Low', 'Year-round', 'Third'],
]
const months = [
  ['Measure demand', 'We set up call tracking, recorded the starting figures and checked the site for technical problems. That gave us a baseline before the summer rush.'],
  ['Make the mobile site faster', 'A suburb checker let customers confirm coverage before calling. Customers could then tap to call or attach a photo of the unit to a quote request.'],
  ['Separate repairs from installations', 'We gave each service its own page and updated the Google Business Profile before summer. Someone replacing a split system could now go straight to installation questions.'],
  ['Write about the symptoms', 'We wrote guides for people searching for an AC that wouldn’t cool, leaked water or made a noise. Each guide explained when to call a technician and warned readers to leave electrical work to a licensed professional.'],
  ['Open up the quieter months', 'We added maintenance booking and separate pages for ducted systems and commercial air conditioning. Customers could arrange a service before their unit broke down.'],
]
const number = n => n.toLocaleString('en-AU')
const csv = ['Monthly measure,Start,Month 5,Change', ...results.map(([name,a,b]) => [name,a,b,b-a].join(','))].join('\r\n')
const chart = `<section id="results" class="ac-results wrap" aria-labelledby="results-title">
  <div><p class="topic">Sydney · Five months</p>
  <h2 id="results-title">Five months <span class="serif">in figures.</span></h2>
  <p>By month five, the team was taking 65 more calls a month. Installation quote requests more than tripled, and maintenance bookings rose from 6 to 28.</p>
  <a download="sydney-ac-monthly-results.csv" href="data:text/csv;charset=utf-8,${encodeURIComponent(csv)}">Download figures (CSV) ↓</a></div>
  <table aria-label="Monthly figures at the start and in month five"><thead><tr><th scope="col">Monthly measure</th><th scope="col">Start</th><th scope="col">Month 5</th><th scope="col">Change</th></tr></thead>
  <tbody>${results.map(([name,a,b])=>`<tr style="--baseline:${100*a/b}%"><th scope="row">${name}</th><td>${number(a)}</td><td>${number(b)}</td><td>+${number(b-a)}</td></tr>`).join('')}</tbody></table>
  <p class="ac-source">Aurelium Studio reported these monthly figures. Each bar shows the starting count in dark purple and the increase in lilac, scaled to that measure’s total in month five.</p>
</section>`

export const sydney = {
  lang: 'en', kind: 'case', client: true, slug: 'work/sydney-ac-repair',
  title: 'Sydney AC repair case study | From 40 to 105 monthly calls',
  desc: 'How a six-technician Sydney air conditioning team expanded its local search presence and grew monthly calls from 40 to 105 over five months.',
  clientName: 'Jude Mason',
  highlight: '105',
  jump: ['#results', 'See the results'],
  feedback: {
    credit: 'Sydney AC repair · Feedback summarised by Aurelium Studio',
    summary: 'Jude was pleased with the quality of the work and thanked our team.',
    photo: 'sydney-split-system',
  },
  label: 'Sydney AC repair', tag: 'Client case study',
  name: 'From 40 to 105 monthly calls in five months.',
  lead: 'A team of six technicians wanted customers across Sydney to find them for installations and maintenance as well as urgent repairs.',
  alt: 'An outdoor air conditioning unit mounted beside an apartment balcony',
  note: 'Services used on this project',
  overview: chart,
  body: `<section><h2>Project at a glance</h2>
  <dl class="ac-facts">
    <div><dt>Client</dt><dd>Air conditioning company with six technicians serving Sydney and surrounding suburbs</dd></div>
    <div><dt>Duration</dt><dd>Five months, starting before the Australian summer</dd></div>
    <div><dt>Goal</dt><dd>Reach customers beyond the office suburb and bring in more installations and maintenance work alongside repairs</dd></div>
  </dl></section>
  <section><h2>“Do you cover my suburb?”</h2>
  <p>The old website didn’t say which suburbs the team covered. The company appeared in local searches mainly around its office. Someone a short drive away could miss it altogether.</p>
  <p>One page covered installations, split systems and ducted air conditioning. A homeowner planning a new system had to work out which option fitted their home before they could even ask for a quote.</p>
  <p>Summer brought a rush of repair calls. In quieter months, the six technicians had gaps in their schedules. The team wanted more installation enquiries before the heat arrived and more maintenance bookings throughout the year.</p></section>
  <section><h2>Where the team could take on more jobs</h2>
  <p>We compared the months when people searched for repairs, installation and servicing. Then we checked past jobs against travel distances. A suburb with regular customers and a short drive between jobs was a good place to start.</p>
  <p>We reviewed the Google profiles, service pages and ads of 10 nearby competitors. We also noted the questions customers asked on the phone. Together, those findings shaped the order of work.</p>
  <table class="ac-demand"><caption>Local demand and service priorities</caption><thead><tr><th scope="col">Service</th><th scope="col">Demand</th><th scope="col">When</th><th scope="col">Priority</th></tr></thead>
  <tbody>${demand.map(([service,level,season,priority])=>`<tr><th scope="row">${service}</th><td>${level}</td><td>${season}</td><td>${priority}</td></tr>`).join('')}</tbody></table></section>
  <section><h2>The five-month plan</h2>
  <ol class="ac-months">${months.map(([title,text],i)=>`<li><span>Month ${i+1}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol></section>
  <section><h2>Which suburbs earned a page?</h2>
  <p>Our first plan gave every suburb a similar page. We dropped that approach. Changing the suburb name would tell a customer very little about the team’s experience nearby.</p>
  <p>We published a suburb page only where the company had job details and photos from that area. We kept service information consistent across local listings. The suburb checker still let visitors find out whether the team could reach them.</p></section>
  <section><h2>Helping people find a direct answer</h2>
  <p>For local SEO, each service had its own page. Our content team used questions from calls to explain faults and what to ask before installation. The web team put the next step within reach on a phone.</p>
  <p>For generative engine optimisation (GEO), we put a short answer at the top of each page, added structured data and checked monthly whether AI tools mentioned the company in their answers.</p></section>
  <section><h2>How much did summer matter?</h2>
  <p>The <a href="#results">monthly figures</a> show a rise in calls, quote requests and bookings. A quote request is still an enquiry. It doesn’t tell us how many installations went ahead.</p>
  <p>Hot weather brings more repair calls to Sydney. To separate seasonal demand from the effect of the work, we’d compare call logs, website analytics, quote forms and booking records for the same months a year earlier. Without that comparison, we can’t attribute all 65 extra calls to the website or search work.</p></section>
  <section><h2>What would it cost?</h2>
  <p>The quote depends on how many services and suburbs you cover, the condition of your website and how competitive local search is. You can <a href="/pricing">compare our starting prices</a> before sharing your site.</p></section>
  <section class="ac-person"><h2>Who you’ll work with</h2><h3>Hammad Ashraf</h3><p>4 years of experience · Serving Sydney and surrounding suburbs</p>
  <p>Send Hammad your website and the suburbs you cover. Tell him which jobs you’d like to book more often.</p>
  <div><a href="tel:+923107059748">+92 310 7059748</a><a href="https://wa.me/923107059748">WhatsApp</a><a href="https://www.linkedin.com/in/hammad-ashraf-494046256">LinkedIn</a></div></section>`,
}
