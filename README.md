# Aurelium Studio

The rebuilt marketing site uses server-rendered HTML, local fonts, responsive video and a small Node.js contact service. The 510 pages cover 85 routes in each of six languages, including three client case studies and 40 guides per language. The public website is separate from the original private client workspace.

## Run locally

Use Node.js 24 LTS or a newer supported Node.js version. The site has no package dependencies. From this directory run `npm start` and open http://localhost:3000/. Set `PORT` to select a different port.

- `npm test` checks page metadata, internal links, public file references, video byte ranges, invalid form handling and database writes. It uses a temporary test database with outgoing notifications disabled.
- `npm run dev` watches server modules for changes.
- `npm run build` writes the static public pages, sitemap and assets to `dist`. Static hosting still needs the Node endpoint at `/api/contact`. The simplest complete deployment runs `npm start` directly.
- `npm run --silent leads` prints saved enquiries as JSON to an authorised terminal. Keep this output private.

## Offline review

Open `index.html` from the extracted GitHub download in a modern browser. Keep `assets/` alongside it. This preview runs locally. Its form saves a project brief on the viewer’s device. Run `node offline.mjs --folder` to refresh the preview after changing source files.

Run `npm run preview-file` from this folder with FFmpeg available to export a single-file preview. Open the resulting `Aurelium-Cinematic.html` in a browser. This portable version compresses the footage and photos, embeds the public pages and fonts, and lets reviewers download an enquiry as a text file. The online contact and scheduling buttons use the existing external sites and need connectivity. Use the Node server to handle enquiries. The offline file is for review only.

## Missing pages

For the offline preview, open `index.html#/404` or `index.html#/fr/404`. Any unknown route beginning with `#/` also shows the error page. The Node server uses the language prefix of the requested URL and returns HTTP 404. Unknown language prefixes use English. These documents are excluded from the sitemap.

The static build includes `dist/404.html` and one local error document per language, such as `dist/fr/404.html`. Configure the host to serve the closest matching error document with status 404 for missing pages. Serve the contents of `dist/` at the domain root and keep the source, database and environment files outside the public directory. For contact form processing, use the Node service described above.

## Launch

1. Run the Node server behind an HTTPS reverse proxy with a persistent, backed-up directory for SQLite. Point `DATA_DIRECTORY` at a private writable directory outside the site's public files. It defaults to `private` beside the server. Keep this directory out of source control and web hosting roots.
2. Keep the existing authenticated workspace running. The Login link points to https://auth.aureliumstudio.com/internal/login. Route this path and the workspace’s supporting assets and API routes to the existing application, or change the footer link to its dedicated host. The new form uses its own storage and a different request schema from the old contact endpoint.
3. The booking links already point to https://cal.com/aureliumstudio/30min. A booking is confirmed by Cal.com. To get CRM or email notifications from form submissions, optionally configure `ENQUIRY_WEBHOOK` on the server with a trusted HTTPS automation URL that accepts JSON. The request includes id, name, email, company, service, project and page. A notification failure is logged with the saved record ID. The database remains the source of truth. No outside recipient is configured in this package.
4. Confirm the site's business claims, project permissions, privacy language, retention schedule and localised text before publishing. The English home and service pages use new sales copy. The 240 guide pages and translated material draw from the existing public site. The imagery is illustrative. Keep the distinction between client feedback, attributed summaries, measured outcomes and suggested changes.
5. Check the old URL list, homepage, booking route, forms, canonical URLs, redirects and backing up the leads database on the actual production host. Enable HTTPS, request limits and spam filtering at the proxy. Only set `PUBLIC_SITE=1` once the domain is ready to index. Without this flag the Node server sends an X-Robots-Tag noindex header. For a static staging host, set that header in the hosting platform too.
6. After launch, submit `/sitemap.xml` to Search Console. Compare qualified enquiries, booked calls and organic landing page clicks against the same period before launch. No advertising or analytics tags are included. Confirm tracking and consent requirements before adding any.

## Edit the site

- `src/copy.mjs` holds the core service pitches, service descriptions and translated navigation labels.
- `src/motion.mjs` builds the hand-drawn headings, scroll cue, article covers and photographic layouts.
- `src/pricing.mjs` contains the nine packages, payment terms and contact form summaries. Prices are in US dollars.
- `src/policies.mjs` contains the notices and preference controls. No analytics or advertising tag is installed. Verify the operator details, applicable law, storage periods, hosting logs and any enabled webhook with the site owner before production use.
- `src/local.mjs` and `src/specialties.mjs` supply localised case studies, policies, navigation labels and specialist services.
- `src/pages.mjs` contains the page templates, metadata, forms and page assembly.
- `src/stories.mjs` contains the homepage, menus, portfolio and scroll chapters. `src/client-work.mjs` connects each service to relevant client work and feedback. `src/aussie.mjs` covers a 48-brief editorial plan for Aussie Bucket List. `src/dannijopro.mjs` presents an audit and an edited excerpt from client feedback. The monthly figures in `src/sydney.mjs` were supplied in the project brief. No independent audit or year-on-year figures were provided.
- `tests/source-paths.json` lists the retained original URLs. The test suite checks these paths against the built page list and checks internal page destinations. Traffic and enquiries after launch must be measured separately.
- `content/*.json` contains route-specific content. Treat it as trusted editorial source because article bodies contain HTML.
- `assets/site.css` and `assets/site.js` control layout, transitions, filters, the film and form.
- `assets/trailer.mp4` is the silent homepage loop. The opening montage uses the lighter preview.mp4 on small screens. Background videos stop when out of view. In the film dialog, click the video or use the keyboard to control playback. See CREDITS.md for media sources.
- `server.mjs` handles public routes, video range requests and form storage. Restart after changing templates or content.

## Scope

The preview does not change DNS, hosting, production analytics, calendars, existing lead records or account access. The original private workspace, authentication and AI assistant are outside the new public marketing application. The old journal index redirects to the new Insights library.

## Enquiry flow

The contact page offers the full form. The homepage and other pages guide visitors through one question at a time, with an editable review before submission. The referring source is optional and stored with the project notes. The Node server validates and saves submissions. Static previews only download a brief locally.
