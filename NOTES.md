# Build notes

## Version 2 design, 2 December 2026

The first design was rejected as too plain. Version 2 rebuilds every page around Brand Gravity. Copy, content files, switches and honesty rules are unchanged.

- **Hero field.** A real time WebGL shader of molten gold that bends towards the cursor. Drifts on its own on phones. Low internal resolution, pauses off screen and in background tabs. A still frame under reduced motion. A CSS gradient if WebGL is missing.
- **Intro.** STRATEGY. STORY. SCALE. in about 1.5 seconds, once per visit, with a Skip button. Never shown with reduced motion.
- **Scroll stories.** Headlines rise line by line. The manifesto lights up word by word. Strategy, Story and Scale slide sideways as full screen panels on desktop and stack on phones.
- **Work.** Code drawn animated covers per case that tilt towards the pointer, with a View cursor. A real screenshot replaces the cover the moment `image` is set on a case.
- **Operating System.** An orbit you can click, arrow through, or let turn.
- **Contact.** One question per screen, progress bar, Enter to continue, number keys pick answers. Same Netlify Forms post as before.
- **Everywhere.** Custom cursor on desktop, page transitions, client name marquee, masthead that hides while reading.
- **Fallbacks.** Without JavaScript every word is visible and the form posts natively. With reduced motion nothing moves and nothing is hidden. If the motion script fails to load within 3.5 seconds, the page shows everything anyway.
- **Libraries.** GSAP 3.15.1 with ScrollTrigger, about 48 KB compressed. Fonts self hosted: Fraunces, Inter Tight, JetBrains Mono. No smooth scroll library, so scrolling stays native.
- **Reversed logo now in use.** The dark masthead needs a light logo. `public/brand/wordmarkReversed.png` is your logo recoloured to ivory, nothing redrawn. Approve it or send a master.
- **No client screenshots yet.** My workspace can't reach outside websites, so I couldn't capture your clients' live sites. Send screenshots and they drop straight in.


## What's built

20 public pages, fully static, a contact form on Netlify Forms, a Journal wired to Sanity, and a Sanity Studio.

| Route | Page |
| --- | --- |
| / | Home: five element hero, selected work, three pillars, the loop, founder, closing call |
| /work | Work index, client work and related ventures |
| /work/parishi, /work/boosterwater, /work/nestdevelopers, /work/gayatriai | Case studies |
| /capabilities | Three pillars |
| /capabilities/strategy, content, video, social, influencers, pr, performance, seo, youtube | Capability pages, six questions each |
| /system | The Veroma Operating System |
| /journal, /journal/[essay] | Journal from Sanity. Empty state until essays exist |
| /about | Why Veroma exists, philosophy, founder, company facts |
| /contact | Qualifying form |
| /robots.txt, /sitemap-index.xml, 404 | Technical |

Built but switched off: /work/rocketreels, /work/cinekorn, /capabilities/reputation, /capabilities/web, /capabilities/aeo.

Old URLs redirect permanently: /impact.html, /system.html, /assistance.html, /journal.html, /journey.html, /veroma-homepage.html. /index.html simply shows the new homepage.

## Files

| Area | Files |
| --- | --- |
| Config | `astro.config.mjs`, `netlify.toml`, `public/_redirects`, `vercel.json`, `tsconfig.json`, `package.json`, `.env.example`, `.gitignore` |
| Settings | `src/config/site.ts` |
| Content | `src/content/cases.ts`, `capabilities.ts`, `system.ts` |
| Helpers | `src/lib/sanity.ts`, `schema.ts`, `text.ts`, `assets.ts` |
| Layout and components | `src/layouts/Base.astro`, `src/components/Masthead.astro`, `Footer.astro`, `Field.astro`, `PageHero.astro`, `Split.astro`, `Marquee.astro`, `Manifesto.astro`, `PillarArt.astro`, `CaseCover.astro`, `WorkCard.astro`, `Orbit.astro`, `Faq.astro`, `Closing.astro`, `Placeholder.astro` |
| Motion | `src/scripts/motion.ts` (intro, cursor, reveals, scroll stories, orbit), `src/scripts/field.ts` (the gold field shader) |
| Pages | `src/pages/` as listed above |
| Styles | `src/styles/global.css` |
| Brand assets | `public/brand/wordmark.png`, `public/brand/wordmarkReversed.png` (awaiting approval, in use), `public/favicon32.png`, `appleTouchIcon.png`, `icon512.png`, `public/og/default.png` |
| Studio | `studio/sanity.config.ts`, `sanity.cli.ts`, `schemaTypes/essay.ts`, `schemaTypes/index.ts`, `package.json` |

## Decisions I made, and why

- **Hero holds five elements only.** The foundation's CTA table also listed a See the work link in the hero. That conflicts with the five element rule, so See the work sits at the top of the next section.
- **Parishi Capital is described as a venture capital firm in Surat.** Public records (PitchBook, ANI coverage from Aug 2025) say so. The old site called it a wealth and family office business. Confirm.
- **Case scope uses only what the old homepage and Impact page agreed on.** Where they disagreed, the overlapping claim stays and the rest waits for you.
- **About no longer says Veroma runs brands of its own.** The foundation allows that line only once the related ventures are confirmed.
- **The homepage founder quote is your own words,** from the voice paragraph you wrote in this project.
- **Journal essay addresses join words without hyphens,** per the URL rule. Readable enough, and editable per essay.
- **The build fails if Sanity is unreachable.** The host then keeps the last good version live instead of publishing an empty Journal.
- **28 Nov: moved to a fully static build for Netlify.** The first zip was source code set up for Vercel, so Netlify had nothing to serve. The form now uses Netlify Forms, which needs no keys.

## Still needed from you

### Approvals

- [ ] Rocket Reels: the exact relationship, in one sentence. Its case stays off until then.
- [ ] Cinekorn: approve the disclosure line in `cases.ts`.
- [ ] Reversed logo, now used in the dark masthead. Approve it, or send an ivory master.
- [ ] Master horizontal lockup, Logo 1 or Logo 2. Used later for decks and share images.
- [ ] Reputation and Websites: confirm Veroma sells them on their own.
- [ ] AI wording, for the AEO page.
- [ ] Email and CRM: your edit in the foundation is still a pending suggestion. Accept it, or tell me to drop the line.
- [ ] Budget ranges and a reply time for the form.
- [ ] Delhi and Dubai: operating or not.
- [ ] Which credential names may appear: Amazon India, Amazon Prime India, Urban Ladder, M3M, DLF, Sattva, Inorbit, BigMuscles, Sopariwala, Novara, Tata CLiQ Luxury, Adani.

### Assets

- [ ] Transparent SVG masters of the five logo files.
- [ ] Client logos, SVG, with written permission.
- [ ] Founder portrait.
- [ ] Screenshots of each client's live site, 1600px wide or more. They replace the animated covers in the browser frames.
- [ ] Search Console Pages export, to redirect old Wix URLs.

### Facts

- [ ] The claims table in the foundation. No metric shows until a row is verified.
- [ ] The business problem and approach for each case.
- [ ] Gayatri AI: one accurate line on what the company does. I only had your old screenshot.
- [ ] Founder background: years in marketing, where, and earlier work with dates.
- [ ] Confirm hello@veromamedia.com still receives mail, and the registered office address and CIN in the footer.

### Accounts and keys

- [ ] Sanity project ID.
- [ ] In Netlify: enable form detection, and add the email address enquiries go to.

## QA record

Version 2, 2 December 2026, tested on the built site:

- All 20 pages return 200 and every internal link resolves. Axe core, WCAG 2.1 A and AA plus best practice: zero violations on every page.
- No horizontal overflow at 360, 390, 768, 1024 and 1440 wide.
- No dashes, hyphens or semicolons in visible copy. One H1 per page. At most one accent per headline. Veroma Media Co. is the first mention on every page. Only flag: the deliberate rankings FAQ.
- Contact flow on desktop and phone: blocks empty and invalid answers, Enter and Back work, answers move on by themselves, success shows only after the server accepts, submission arrives in Netlify Forms format.
- Phone menu opens, closes on Escape, and its links work.
- No JavaScript: nothing hidden on any page. Reduced motion: no intro, panels stacked, nothing hidden.
- Netlify's local server: pages 200, old addresses redirect, unknown addresses show the 404.
- Type check: zero errors.
- Not tested: real devices and real GPUs. The screen recordings come from a workspace with no graphics card, so the hero plays smoother on a real phone or laptop than in the films.

Version 1, 27 November 2026:

- All 20 public pages return 200. Every internal link resolves. Crawled from the homepage.
- No horizontal overflow at 360, 390, 768 and 1440 wide.
- No em dashes, en dashes, hyphens or semicolons in visible copy, titles, descriptions, alt text or structured data text.
- No banned words or phrases. One deliberate exception: the SEO question "Can you guarantee first page rankings?", which the page answers no.
- One H1 per page. At most one italic accent word per page. Veroma Media Co. is the first mention on every page.
- Titles 62 characters or fewer. Descriptions 120 to 165 characters.
- Accessibility: axe core, WCAG 2.1 A and AA plus best practice, zero violations on every page.
- Keyboard: first Tab reaches Skip to content, focus rings visible, mobile menu opens and closes.
- Reduced motion: every section visible, no movement.
- Contact form: empty submit shows seven field errors and focuses the first. Any failed submission tells the visitor to email instead. It never claims success unless Netlify accepts the message.
- Journal: empty state renders. The rich text renderer was tested with headings, lists, links, quotes and unsafe text, which it escapes.
- Placeholders: present in local preview, absent from the production build.
- Type check: zero errors, zero warnings. Sanity Studio builds.

- Served through Netlify's own local server: all 20 pages return 200, every old address redirects, unknown addresses show the 404 page.

Not tested:

- A real form submission on Netlify. Needs your live site with form detection on.
- Live Sanity essays and the publish webhook. Needs your project.
- Real devices. Checked in Chromium only, at phone, tablet and desktop widths.
- Page speed on a real network. Nothing has been measured, so no speed claim is made.
