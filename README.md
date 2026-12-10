# veromamedia.com

The Veroma Media Co. website. Built from the Brand Foundation, which is the source of truth for every word, colour and rule here.

Astro with TypeScript. A fully static site: every page is plain HTML. No JavaScript framework ships to visitors. Journal essays come from Sanity at build time. The contact form runs on Netlify Forms.

## Two ways to put it live on Netlify

### A. Drag and drop, no build needed

Use `veroma-site-live.zip`. It's already built.

1. Unzip it. You get a folder with `index.html` at its top level.
2. Go to app.netlify.com, Sites, Add new site, Deploy manually.
3. Drag that folder onto the page. Netlify publishes it in under a minute.
4. Site configuration, Forms: click Enable form detection. Then drag the folder in again once, so Netlify sees the form.
5. Forms, Form notifications: add an email notification to the inbox that should receive enquiries.

Only drag the folder that has `index.html` directly inside it. Dragging the source project, or a folder that wraps another folder, gives the "page not found" error.

### B. From GitHub, rebuilds automatically

Use the source project, `veroma-site-source.zip`.

1. Put the project in a GitHub repository.
2. Netlify, Add new site, Import an existing project, pick the repository.
3. Netlify reads `netlify.toml`: build command `npm run build`, publish folder `dist`. Leave those as they are.
4. Deploy. Then do steps 4 and 5 from route A for the form.

Route B is the one the Journal needs, because every new essay triggers a rebuild.

### Your domain

The domain currently points at Vercel. When the Netlify version looks right on its netlify.app address:

1. Netlify, Domain management, Add a domain, enter veromamedia.com.
2. Netlify shows the DNS records it needs. Change the A record and the www record at your domain registrar to those exact values.
3. Leave the MX records alone, so email keeps working.
4. Netlify issues the security certificate on its own once DNS has moved. Allow a few hours.

Keep the Vercel project for a few weeks as a fallback.

## Run it locally

Needs Node 20 or newer.

```
npm install
npm run dev
```

Open http://localhost:4321. To see labelled placeholders for missing assets and unpublished content, create a `.env` file containing `PREVIEW_PLACEHOLDERS=true`. Visitors never see them: production builds leave them out.

`npm run build` writes the finished site to `dist`.

## Where things live

| What | File |
| --- | --- |
| Settings, switches, contact details, offices, form options | `src/config/site.ts` |
| Case studies, metrics, publish switches | `src/content/cases.ts` |
| Capability pages, pillars | `src/content/capabilities.ts` |
| The Operating System steps and questions | `src/content/system.ts` |
| Page layouts | `src/pages` |
| Shared pieces: masthead, footer, gold field, marquee, covers, orbit | `src/components` |
| Motion: intro, cursor, scroll stories, orbit, the shader | `src/scripts` |
| Design system tokens and styles | `src/styles/global.css` |
| Old URL redirects | `public/_redirects` for Netlify, `vercel.json` for Vercel |
| Netlify build settings | `netlify.toml` |
| Journal Studio | `studio/` |

## Turning things on

Every unconfirmed item ships switched off. Each is one change, then a rebuild.

| To publish | Change |
| --- | --- |
| Rocket Reels or Cinekorn case | In `cases.ts`, confirm the `disclosure` line, then set `publish: true` |
| A verified metric | In `cases.ts`, fill `period`, `baseline`, `end`, `source`, then set `verified: true` |
| Case problem or approach | Add `problem` or `approach` to the case |
| A client site screenshot | Put the file in `src/assets/cases/` and set `image` on the case. It replaces the animated cover and sits in a browser frame |
| Client logos | Send SVGs with permission. The marquee shows names until then |
| Reputation, Websites or AEO page | In `capabilities.ts`, set `publish: true` |
| Founder portrait | Put the file in `src/assets/` and set `founder.portrait` in `site.ts` |
| Delhi or Dubai | Add to `offices` in `site.ts` |
| Budget field on the form | Fill `contactForm.budgetRanges` in `site.ts` |
| A reply time promise | Fill `contactForm.replyPromise` in `site.ts` |
| A new reversed logo | Replace `public/brand/wordmarkReversed.png`, same size or larger |
| Social profiles | Fill `social` in `site.ts` |

## Environment variables

Set these in Netlify, Site configuration, Environment variables. Route B only.

| Name | What it is | Where it comes from |
| --- | --- | --- |
| `PUBLIC_SITE_URL` | `https://veromamedia.com` | Already the default |
| `SANITY_PROJECT_ID` | The Sanity project for the Journal | sanity.io/manage, after creating the project |
| `SANITY_DATASET` | Usually `production` | Sanity |

The form needs no keys. Netlify Forms stores each enquiry in the dashboard and emails it to you. If form detection is off, the form says it couldn't send and gives the email address. It never claims a message arrived when it didn't.

## The Journal

1. Create a free project at sanity.io/manage. Note the project ID.
2. In `studio/`, run `npm install`, then `SANITY_STUDIO_PROJECT_ID=yourid npx sanity deploy`. The Studio goes live at veroma.sanity.studio.
3. Add `SANITY_PROJECT_ID` to Netlify.
4. Netlify, Site configuration, Build hooks: create one. In Sanity, API, Webhooks, add that hook address for create, update and delete on `essay`. Each publish then rebuilds the site.

The Studio rejects em dashes, en dashes, semicolons and hyphens in titles, excerpts and body text, so every essay follows the house rules. Essay addresses join words without hyphens, also by house rule. Edit the slug field to shorten one.

## On Vercel instead

The same static build runs on Vercel: import the repository, framework Astro, output `dist`. `vercel.json` handles clean addresses and redirects. Netlify Forms won't work there, so the form would need a mail service connected first.

## House rules for anyone editing

No em dashes, en dashes, hyphens or semicolons in any copy. Veroma Media Co. on first mention on every page, Veroma after. One italic accent word per page, written as `*word*` in content files. No metric goes live until the client has verified it. The full rules are in the Brand Foundation.
