# Go Between

Fast, pure-HTML Astro static site for [gobetween.au](https://gobetween.au). Built for Cloudflare Pages and AI search discoverability.

Go Between is a regional NSW plain-English business partner for experienced business owners and organisations. Contact: [hello@gobetween.au](mailto:hello@gobetween.au).

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npx astro check
npm run preview
```

## Cloudflare Pages setup

1. Connect this repository to Cloudflare Pages.
2. Set the build command to `npm run build`.
3. Set the build output directory to `dist`.
4. Use Node.js 22 if you can choose a version.
5. Deploy. Cloudflare Pages will also publish the serverless routes in `functions/api/`.

No Grok Build / Cursor app publish step is required. This site is meant to be hosted on Cloudflare Pages.

### Optional environment variables

Forms work without these. If none are set, the site asks the visitor to email `hello@gobetween.au` instead.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends Searchlight Report and newsletter submissions to `hello@gobetween.au` through Resend. The sending domain must be verified in Resend. |
| `RESEND_FROM` | Optional From address. Defaults to `Go Between <hello@gobetween.au>`. |
| `ENQUIRY_WEBHOOK_URL` | Optional webhook for Searchlight Report registrations if you are not using Resend. |
| `NEWSLETTER_WEBHOOK_URL` | Optional webhook for newsletter sign-ups. Falls back to `ENQUIRY_WEBHOOK_URL` if unset. |

Add these in the Cloudflare Pages project under **Settings → Environment variables**. Redeploy after saving them.

## Site map

- `/` — Home, with the free Searchlight Report, sample report preview, The Round-up, and The AI Guide
- `/searchlight` — Searchlight Report registration page
- `/sample-report` — Illustrative sample Searchlight Report for a fictional Cedarbend clinic, with a downloadable PDF
- `/just-show-up` and `/snapshot` — Redirect to `/searchlight`
- `/get-found` — Get Found in 2027: website refresh, pricing, and questions worth asking any provider
- `/how-we-work` — Redirect to `/get-found`
- `/guide` — The AI Guide, with a direct PDF download
- `/round-up` — The Round-up newsletter page
- `/contact` — Contact page with email, social links, and an enquiry form
- `/privacy` — Plain-English Privacy Policy
- `/articles` and `/articles/[slug]` — Markdown articles
- `/guides/Youve_Seen_Every_Big_Shift.pdf` — Lead-magnet PDF
- `/guides/Youve_Seen_Every_Big_Shift_draft.pdf` — Redirects to the current guide PDF

## Publishing a new article

Add a Markdown file in `src/content/articles/`. Required frontmatter:

```md
---
title: Article title
description: One or two plain-English sentences.
pubDate: 2026-12-23
---
```

The articles index and sitemap pick it up on the next build.

## Editing the copy

Open this repository in [Pages CMS](https://app.pagescms.org). The editor reads `.pages.yml` and shows friendly sections for Home & Letter, Get Found, The AI Guide, The Round-up, Searchlight Report, Sample Searchlight Report, Contact, Privacy, and Site Settings.

The homepage letter lives in the Markdown body of `src/content/pages/home.md`, so paragraphs, the five questions, and the Round-up teaser can be edited, added, removed, or reordered in the rich-text editor. Homepage sections can also be shown or hidden with the `show_hero_cartoon`, `show_searchlight_form`, `show_newsletter_section`, and `show_guide_section` switches.

The editable files are:

- `src/content/pages/home.md`
- `src/content/pages/get-found.md`
- `src/content/pages/guide.md`
- `src/content/pages/round-up.md`
- `src/content/pages/searchlight.md`
- `src/content/pages/sample-report.md`
- `src/content/pages/contact.md`
- `src/content/pages/privacy.md`
- `src/content/site.yml`
- `src/content/articles/` for the articles

## Brand and content

- Colour tokens (Go Between 1B dark letter): `src/styles/tokens.css`
- Homepage letter sits in a warm cream card; other sections use boxed cards. The dry-brush frame is reserved for the homepage Mustard Lady hero.
- Editable page copy: `src/content/pages/`
- Business details and form labels: `src/content/site.yml`
- Logo and cartoons: `public/images/`
- Security headers: `public/_headers`
- Guide PDF: `public/guides/Youve_Seen_Every_Big_Shift.pdf`

Australian English throughout. Pricing on the Get Found page is labelled as introductory AUD pricing.

## AI search files

- `public/robots.txt` allows standard search bots and AI crawlers, and points to `https://gobetween.au/sitemap-index.xml`
- JSON-LD for Organization / ProfessionalService on every page, FAQPage on Home, and Article on each post
- Canonical URLs use `https://gobetween.au`
