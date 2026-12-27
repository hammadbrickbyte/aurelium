// Condensed from writer briefs ABL-017 to ABL-020 in the client's editorial plan.
const islandGuides = [
  ['Island day trips', 'How much of the day will I actually spend on the island?',
    'Compare departure points, crossing times and the last ferry back. Show how waiting to board can eat into time ashore, especially for families bringing a car.'],
  ['Magnetic Island', 'Should I take my car from Townsville?',
    'Compare the passenger and vehicle ferries. For someone travelling on foot, explain how to get around after landing. That can change which ticket makes sense.'],
  ['Bruny Island', 'How much time should I leave for the drive back?',
    'Walk drivers through boarding at Kettering. Separate the published sailing times from the less predictable wait in the vehicle queue on the return trip.'],
  ['Fitzroy Island', 'Do I need a day ticket or an overnight transfer?',
    'Compare what each ticket from Cairns includes. Ask the writer to check luggage rules, the check-in point and the return sailing with the operator.'],
]

export const aussie = {
  lang: 'en', kind: 'case', client: true, slug: 'work/aussie-bucket-list',
  title: 'Aussie Bucket List travel content strategy and SEO research',
  desc: 'How we planned 48 Australian travel guides for Samantha Porter, with a closer look at four briefs about island day trips and ferry crossings.',
  clientName: 'Samantha Porter',
  label: 'Aussie Bucket List', tag: 'Client case study',
  name: '48 travel briefs, one question at a time.',
  lead: 'We mapped out 12 main guides and 36 follow-up articles for Samantha Porter. Each brief starts with a decision a traveller needs to make.',
  alt: 'Boats floating off the forested shore of Fitzroy Island in Queensland',
  note: 'Services used on this project',
  highlight: 'question',
  jump: ['#islands', 'Explore the briefs'],
  overview: `<section id="islands" class="audit-findings wide" aria-labelledby="islands-title">
    <div><p class="topic">Inside the content plan</p>
      <h2 id="islands-title">Can we get there <span class="serif">and back in a day?</span></h2>
      <p>When we searched for Australian island day trips, many results sold a tour to one island. They were useful once you’d chosen a destination. What if you were still deciding where to go?</p>
      <p>We wrote four connected briefs for Aussie Bucket List. Open each one to see the question we gave the writer.</p>
    </div>
    <div>${islandGuides.map(([title, question, instructions], i) => `<details ${i === 0 ? 'open' : ''}>
      <summary><span>0${i + 1}</span>${title}</summary>
      <div><p><strong>${question}</strong>${instructions}</p></div>
    </details>`).join('')}</div>
  </section>`,
  feedback: {
    quote: 'I really enjoyed working on this.',
    credit: 'Aussie Bucket List · Travel content strategy',
    photo: 'bruny-island',
  },
  body: `<section><h2>How we divided up 48 stories</h2>
    <p>Samantha Porter needed an editorial plan for Aussie Bucket List. We organised the work around 12 broad guides, each with three more specific assignments. That gave writers a clear place to answer each question.</p>
    <p>Take hot springs. The national guide helps readers choose a style of bathing. The Victoria brief compares private and shared pools. The New South Wales brief looks at artesian pools, while the Northern Territory brief asks when a spring is open and worth the detour.</p>
    <p>For each of the 48 briefs, we recorded a competing search result, outlined the sections and listed facts the writer would need to check. A bathing guide calls for current access and safety rules. A ferry guide needs the last departure and the right terminal.</p></section>
    <section><h2>Why keep a question with zero searches?</h2>
    <p>The Australian keyword data put “magnetic island ferry” at an estimated 14,800 monthly searches. The much longer phrase “Magnetic Island car ferry versus passenger ferry” came back at zero.</p>
    <p>That comparison still matters to anyone driving to Townsville. We kept it inside the ferry guide, where it helps the reader choose a ticket.</p>
    <dl class="ac-facts">
      <div><dt>819 entries</dt><dd>Had a positive monthly search estimate for Australia.</dd></div>
      <div><dt>621 entries</dt><dd>Showed zero estimated searches. We kept these as context for writers and questions to consider.</dd></div>
    </dl>
    <p>The 1,440 entries include phrases shared across briefs. We assigned each search target to one main page so that two writers wouldn’t set out to answer the same question. Ubersuggest estimated the search volumes. We used them to plan coverage.</p></section>
    <section><h2>What Samantha received</h2>
    <p>We put the briefs, research and publishing calendar in one workbook. The proposed schedule runs from 16 November 2026 to 5 March 2027.</p>
    <p>The linking plan shows where a reader could move from a broad comparison to a specific trip and back again. It also identifies 34 opportunities to link to existing pages on Aussie Bucket List.</p>
    <p>The handover covered planning and research. Publication, readership and bookings would need to be measured separately.</p></section>
    <section><h2>Which questions belong on the same page?</h2>
    <p>Send us two articles that seem to cover the same ground. We’ll look at what readers want to decide and where each answer belongs.</p>
    <p><a href="/contact?service=content-creation">Discuss a content plan</a> or <a href="/pricing#content">see content pricing</a>.</p></section>`,
}
