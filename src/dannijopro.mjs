// Findings from the supplied audit describe the store at the time of review.
const findings = [
  ['Product recommendations',
    'On a $60 Boston Celtics bucket hat page, the shop suggested a $375 Camo Initial Bag. The hat’s name and description were clear. The next suggestion was harder to explain.',
    'Show another Celtics item first. Give a fan who likes the hat a way to browse the rest of the team’s collection.'],
  ['Collection pages',
    'The Boston Celtics, Sweatshirts and DANNIJO x NBA pages had useful filters for availability and price. A shopper arriving from search went straight from a heading to a grid of products.',
    'Keep the filters. Introduce each range in its own words and explain what makes the pieces distinctive.'],
  ['Store information',
    'The contact and returns pages gave shoppers useful information. The terms page still had blank spaces for contact details.',
    'Ask the store owner to confirm the details, complete the terms page and check it against the contact page.'],
  ['Technical SEO',
    'The homepage used the logo as its main heading. One product page for a 1/WON Knicks bag could not be opened during the review.',
    'Give the homepage a descriptive text heading. Recheck the bag link and its response before deciding whether it needs a fix.'],
]

const overview = `<section id="findings" class="audit-findings wide" aria-labelledby="audit-heading">
  <div><p class="topic">E-commerce SEO audit</p>
    <h2 id="audit-heading">Inside the <span class="serif">report.</span></h2>
    <p>We reviewed DannijoPro’s licensed sportswear store for Peter Kalanda. We looked at how a fan might find a team collection through search, choose a product and decide what to look at next.</p>
    <p>These findings describe the store at the time of the audit.</p>
  </div>
  <div>${findings.map(([title, observation, recommendation], index) => `<details ${index === 0 ? 'open' : ''}>
    <summary><span>0${index+1}</span>${title}</summary>
    <div><p>${observation}</p><p><strong>Recommendation</strong> ${recommendation}</p></div>
  </details>`).join('')}</div>
</section>`

export const dannijopro = {
  lang: 'en', kind: 'case', client: true, slug: 'work/dannijopro-seo-audit',
  title: 'DannijoPro e-commerce SEO audit and competitor analysis',
  desc: 'A website audit for Peter Kalanda examined how fans found DannijoPro products and compared the store with Mitchell & Ness, Pro Standard and Nike.',
  clientName: 'Peter Kalanda',
  label: 'DannijoPro', tag: 'Client case study',
  name: 'What a $60 hat revealed about the store.',
  lead: 'An e-commerce SEO audit and competitor analysis for Peter Kalanda, from the first search to the next product a fan sees.',
  alt: 'Basketball beside the white line on a green and orange court',
  note: 'Services used on this project',
  highlight: 'hat',
  jump: ['#findings', 'Explore the audit'],
  overview,
  feedback: {
    quote: 'The report was great. Thank you for working on a separate summary of the on-page, off-page and technical issues.',
    credit: 'Email, 14 November 2025 · Lightly edited for clarity',
    photo: 'dannijopro-stitching',
  },
  body: `<section><h2>Why buy this jersey here?</h2>
    <p>A fan looking for a vintage jersey has plenty of places to shop. To see how DannijoPro could earn that sale, we compared the store with three brands that each gave shoppers a different reason to choose them.</p>
    <dl class="ac-facts">
      <div><dt>Mitchell &amp; Ness</dt><dd>Its journal connected vintage jerseys to moments in a team’s history.</dd></div>
      <div><dt>Pro Standard</dt><dd>Its collections put licensed headwear and luxury sportswear at the centre of the offer.</dd></div>
      <div><dt>Nike</dt><dd>Performance technology and athlete endorsements gave fans a reason to look at how a piece felt and performed.</dd></div>
    </dl>
    <p>DannijoPro had something unusually specific to show. Its 1/WON bags featured hand stitching, distressed fabric and paint details. We recommended showing how a bag was made, from sketch to final stitch, and linking that story to the collection.</p></section>
    <section><h2>Which page should a fan land on?</h2>
    <p>We mapped six example searches to the kinds of pages that could answer them. Three show how the destination changes as someone gets closer to buying.</p>
    <dl class="ac-facts">
      <div><dt>“How to style a jersey”</dt><dd>A styling guide could show a few outfits and link directly to the pieces shown.</dd></div>
      <div><dt>“Vintage Lakers jersey”</dt><dd>A team collection could explain the designs and let the shopper filter what’s available.</dd></div>
      <div><dt>“Mitchell &amp; Ness Lakers jersey”</dt><dd>Someone who already knows the brand and team needs a matching product page with the details to decide.</dd></div>
    </dl>
    <p>We used the searches to plan content. The examples don’t establish search volumes or rankings.</p></section>
    <section><h2>What Peter received</h2>
    <p>The report brought the website review, competitor comparison and keyword analysis together. We grouped the recommendations into three stages so the team could decide what to tackle first.</p>
    <ol class="ac-months">
      <li><span>01</span><div><h3>Complete the essentials</h3><p>Finish the terms page, make room for customer reviews and explain the partnership behind the store.</p></div></li>
      <li><span>02</span><div><h3>Improve the shopping path</h3><p>Clarify the homepage heading, introduce each collection and make related products relevant to the team a fan is browsing.</p></div></li>
      <li><span>03</span><div><h3>Plan the next six months</h3><p>Build a publishing calendar around styling questions, collaborations and the craft behind the 1/WON pieces. Invite customers to share photos of how they wear them.</p></div></li>
    </ol>
    <p>The project covered research and recommendations. Measuring changes in traffic, orders or sales would require a follow-up after implementation.</p></section>
    <section><h2>Where do shoppers get stuck on your site?</h2>
    <p>Send us a collection page and a product you’d like more people to find. We can start with the search a shopper might use and walk through what happens next.</p>
    <p><a href="/contact?service=seo">Discuss an SEO audit</a> or <a href="/pricing#seo-geo">compare search packages</a>.</p></section>`,
}
