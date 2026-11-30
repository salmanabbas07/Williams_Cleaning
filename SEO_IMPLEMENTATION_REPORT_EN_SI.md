# SEO IMPLEMENTATION REPORT (ENGLISH & SLOVENIAN)
# POROČILO O IZVEDBI SEO OPTIMIZACIJE (ANGLEŠKO IN SLOVENSKO)

**Project / Projekt:** Claviro Cleaning — Slovenia (`https://www.williamscleaning.si`)  
**Git Branch / Git veja:** `seo/b2b-slovenia-implementation` (branched from `main`)  
**Date / Datum:** 2026-11-30  
**Related Documents / Povezani dokumenti:**
- [SEO_IMPLEMENTATION_PRD.md](SEO_IMPLEMENTATION_PRD.md)
- [content-drafts/BLOG_CONTENT_DRAFTS_SI.md](content-drafts/BLOG_CONTENT_DRAFTS_SI.md)
- [content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md](content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md)

---

# PART 1: ENGLISH REPORT

## A. Summary & PDF Analysis

### 1. What Was Inspected
- **Attached Strategy PDF (`B2B_Cleaning_SEO_Social_Media_Slovenia.pdf`, 4 pages):** Reviewed all 4 pages covering core B2B Slovenian keywords (6 service categories, 14 keywords), 10 Slovenian target locations, 20 blog titles & focus keywords (Categories A–D), 12 social media topics, 8 location-based service URLs, 4-week publishing schedule, 11 hashtags, Slovenian B2B CTA, and Page 4 implementation priorities & negative keyword rules.
- **Complete Website Repository (`frontend/`, `backend/`, `vercel.json`, `package.json`):** Inspected React 18 / Vite 5 SPA routing (`App.jsx`), metadata helper (`SEO.jsx`), static HTML (`index.html`), `sitemap.xml`, `robots.txt`, `.htaccess`, all page views (`Home`, `About`, `Services`, `FAQ`, `Blog`, `Contact`), components (`Navbar`, `Footer`, `HeroCarousel`, `PageBanner`, `ServiceCard`, `BlogCard`, `CTASection`, `ContactForm`), data modules (`services.js`, `blogPosts.js`, `processSteps.js`, `testimonials.js`), CSS files, public image assets, and PHP backend (`backend/config/config.php`, `backend/config/mail.php`).

### 2. SEO Problems Found in Existing Website
1. **Broken Asset URLs in OG/Twitter/Schema (`404`):** `frontend/index.html` and `SEO.jsx` referenced non-existent `bannerLP1.png` and `images/main_logo.svg`, while `frontend/public/og-image.jpg` (2848×1504) and `frontend/public/logo.png` existed on disk unused.
2. **Redirecting URLs in `sitemap.xml`:** `sitemap.xml` listed 6 `/service/<slug>` URLs that triggered client-side `<ServiceRedirect />` redirects to `/services#<slug>`, while `Services.jsx` canonicalized to `/storitve`.
3. **Duplicate & Inconsistent Service URLs:** `ServiceCard.jsx` linked to `/services#slug` and `Footer.jsx` linked to `/service/slug` instead of canonical `/storitve#slug`.
4. **Prohibited Consumer Cleaning Terms in `About.jsx`:** `About.jsx` contained `stanovanjskih`, `osvežitev vašega doma`, `Osvežitev domov in stanovanj`, and unrelated garden maintenance copy (`oskrbo vrtov in urejanje okolice`), conflicting with the PDF's strict B2B-only rule.
5. **Missing Core B2B Keywords & Dedicated Landing Pages:** Core PDF terms (`hotelske sobarice`, `sobarice za hotele`, `zagotavljanje sobaric`, `podizvajalec za čiščenje`, `podizvajalske storitve čiščenja`, `čiščenje poslovnih prostorov`, `profesionalno čiščenje podjetij`, `zunanje izvajanje čiščenja`, `pogodbeno čiščenje`, `čiščenje apartmajev`, `čiščenje turističnih nastanitev`) and all 8 recommended location/service URLs were missing or absent from page metadata and headings.
6. **Heading Hierarchy & HTML Semantics Bugs:** `Services.jsx` rendered two `<h1>` tags (`PageBanner` `<h1>Storitve</h1>` + `<h1>{activeService.title}</h1>`), nested a `<main>` inside `App.jsx`'s `<main>`, and skipped heading levels (`<h3>` -> `<h4>`) in the sidebar. `Contact.jsx` used `<h3>` in contact cards without a preceding `<h2>`.
7. **404 Route Indexing Risk:** `NotFound` in `App.jsx` had no `<SEO>` component with `noindex, follow`.
8. **Duplicate Logo Alt Text & Generic Hero Alts:** `Navbar.jsx` and `Footer.jsx` shared identical logo alt text; `HeroCarousel.jsx` reused slide titles instead of descriptive visual alt text.

### 3. What Was Implemented
- Created and verified `SEO_IMPLEMENTATION_PRD.md` before editing website source files, and branched safely to `seo/b2b-slovenia-implementation`.
- Fixed `SEO.jsx` (synchronous `useLayoutEffect`, `og-image.jpg` default, `robots`, `ogImageAlt`, `twitter:url`, `@graph` JSON-LD support) and `frontend/index.html` (fixed `og-image.jpg` and `logo.png`, expanded `@graph` JSON-LD with verified `Organization`, `LocalBusiness`/`CleaningService`, `WebSite`, and verified `areaServed` locations, and updated `#seo-static-content` with B2B keywords and links to all 14 public URLs).
- Created the 8 verified B2B service & location pages via `frontend/src/data/b2bLandingPages.js` and `frontend/src/pages/B2BService/B2BService.jsx` using the existing UI components and theme (`PageBanner`, `CTASection`, `Button`, `SEO`, Tailwind CSS theme tokens).
- Updated `App.jsx`, `Home.jsx`, `About.jsx`, `Services.jsx`, `FAQ.jsx`, `Blog.jsx`, `Contact.jsx`, `HeroCarousel.jsx`, `ServiceCard.jsx`, `Footer.jsx`, `services.js`, and `sitemap.xml` with B2B keywords, fixed heading hierarchy, `BreadcrumbList`/`Service`/`AboutPage`/`CollectionPage`/`ContactPage`/`FAQPage` schemas, `noindex` 404 protection, descriptive alt texts, and contextual internal links — preserving 100% of existing visual design, CSS, Navbar, Footer layout, and contact details.
- Prepared all 20 blog topics (full Slovenian drafts for Weeks 1–4 + 20 editorial outlines) in `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` and all 12 Slovenian social media post drafts (with 4-week schedule, 11 hashtags, and B2B CTA) in `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md`.

### 4. What Was Not Implemented & Why
- **Live Blog Post Publishing on `/blog`:** The website has no CMS or individual `/blog/:slug` route (`BlogCard.jsx` links back to `/blog`), and the PRD prohibits auto-publishing without approval. All 20 topics (including 4 complete Week 1–4 articles) are saved as drafts in `content-drafts/BLOG_CONTENT_DRAFTS_SI.md`.
- **Social Media Posting:** Per PRD Section 9, no social media accounts were accessed or modified, and no posts were published automatically; all 12 drafts await user approval in `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md`.
- **Server-Side Rendering / Next.js Migration:** Prohibited by PRD Section 6.11. React 18 + Vite 5 SPA architecture was preserved using `SEO.jsx` (`useLayoutEffect`) + `index.html` `#seo-static-content`. Note that direct non-JS HTTP requests to inner URLs still receive `dist/index.html` before client hydration; Googlebot executes JS rendering to read route-specific tags.
- **Keyword Search-Volume Validation / Paid Ad Changes:** Out of scope for code implementation; noted in PDF Page 4 for marketing execution.

---

## B. Exact File-by-File Changes

| File Path | Previous State | Change Made | Reason |
|---|---|---|---|
| `SEO_IMPLEMENTATION_PRD.md` | Did not exist | Created complete 13-section implementation PRD verified against original PDF and codebase | Required Stage 2 & 3 deliverable before code edits |
| `frontend/index.html` | Referenced non-existent `bannerLP1.png` & `main_logo.svg`; basic LocalBusiness JSON-LD; `#seo-static-content` lacked B2B location links & full B2B terms | Fixed `og:image`/`twitter:image`/`image` -> `og-image.jpg` (2848×1504), `logo` -> `logo.png`; added `@graph` (`Organization`, `LocalBusiness`/`CleaningService` with verified `areaServed`, `WebSite`); updated `<title>`, `<meta name="description">`, and `#seo-static-content` links to all 14 URLs | Fix broken metadata assets, enrich schema and no-JS crawler discovery |
| `frontend/src/components/SEO/SEO.jsx` | Used `useEffect` and broken `bannerLP1.png` default; lacked `robots`, `ogImageAlt`, `twitter:url` | Switched to `useLayoutEffect`; updated default `ogImage` -> `og-image.jpg`; added `robots` and `ogImageAlt` props; normalized trailing-slash canonical handling | Fix broken OG defaults across routes, enable `noindex` on 404, faster head updates |
| `frontend/public/sitemap.xml` | Contained 6 redirecting `/service/*` URLs and lacked B2B location pages | Removed 6 redirecting `/service/*` entries; added 8 canonical B2B service/location pages; updated `lastmod` to `2026-11-30` | Ensure sitemap contains only canonical, 200-OK indexable URLs |
| `frontend/src/data/services.js` | Lacked `imageAlt` per service; partial B2B keyword coverage | Added descriptive Slovenian `imageAlt` per service; refined copy with exact B2B terms (`čiščenje hotelov`, `podizvajalec za čiščenje`, `čiščenje poslovnih prostorov`, `čiščenje apartmajev`, `zunanje izvajanje čiščenja`, `pogodbeno čiščenje`) keeping card length identical | Align service data & image alts with PDF B2B strategy without layout shift |
| `frontend/src/data/b2bLandingPages.js` | Did not exist | Created verified Slovenian B2B dataset for all 8 PDF URLs (`/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-bled`, `/sobarice-za-hotele`, `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-apartmajev-bled`, `/ciscenje-hotelov-portoroz`, `/ciscenje-poslovnih-prostorov-maribor`) | Provide unique, non-duplicated content for Priority 1 & Location pages |
| `frontend/src/pages/B2BService/B2BService.jsx` | Did not exist | Created reusable B2B page template using existing `PageBanner`, `CTASection`, `Button`, `SEO`, Tailwind `#F8F4EB`/`#0A5463` theme + `Service`/`BreadcrumbList`/`FAQPage` JSON-LD | Render all 8 PDF B2B pages in exact existing UI design system |
| `frontend/src/App.jsx` | Registered 6 base routes + redirects to `/services#slug`; `NotFound` had no `<SEO>` | Added lazy-loaded routes for all 8 B2B pages; updated `ServiceRedirect` to `/storitve#${slug}`; added `<SEO robots="noindex, follow">` to `NotFound` | Expose new canonical routes, fix redirect target, prevent 404 indexing |
| `frontend/src/pages/Home/Home.jsx` | Generic title/description; no `schemaJson`; plain prose without internal links to location pages | Updated `<SEO>` title, description, and `WebPage`+`BreadcrumbList` JSON-LD; updated `about_image.webp` alt; added contextual `<Link>` anchors in existing paragraphs | Priority 1 B2B keyword & internal linking optimization without visual change |
| `frontend/src/pages/About/About.jsx` | Contained consumer/garden phrases (`stanovanjskih`, `osvežitev vašega doma`, `Osvežitev domov in stanovanj`, `oskrbo vrtov`) | Updated `<SEO>` title, description, `AboutPage`+`BreadcrumbList` schema; replaced consumer/garden text with B2B equivalents of matching length; added contextual `<Link>` anchors | Remove PDF-prohibited consumer copy & improve B2B internal linking |
| `frontend/src/pages/Services/Services.jsx` | Contained 2 `<h1>` tags, nested `<main>`, skipped sidebar heading (`h3`->`h4`), generic alt | Updated `<SEO>` title, description, `Service`+`BreadcrumbList` schema; changed second `<h1>`->`<h2>`, section `<h2>`->`<h3>`, sidebar `<h3>`->`<h2>`/`<h4>`->`<h3>`, nested `<main>`->`<div>`; used `activeService.imageAlt`; added contextual links in sidebar note | Fix critical heading/HTML semantic defects & enrich B2B SEO |
| `frontend/src/pages/FAQ/FAQ.jsx` | Basic FAQ answers & `FAQPage` schema only | Updated `<SEO>` title, description, `@graph` (`FAQPage`+`BreadcrumbList`); enriched 3 FAQ answers with B2B terms and verified served cities | Align FAQ metadata & answers with PDF B2B targets and locations |
| `frontend/src/pages/Blog/Blog.jsx` | Generic title/description; no `schemaJson` | Updated `<SEO>` title, description, `CollectionPage`+`BreadcrumbList` JSON-LD | Optimize `/blog` head metadata and structured data |
| `frontend/src/pages/Contact/Contact.jsx` | Skipped `<h2>` before `<h3>` info cards; no `schemaJson` | Updated `<SEO>` title, description, `ContactPage`+`BreadcrumbList` schema; added `<h2 className="sr-only">` above contact cards (all contact data untouched) | Fix heading hierarchy and Ljubljana B2B contact SEO safely |
| `frontend/src/components/HeroCarousel/HeroCarousel.jsx` | Used `alt={slide.title}` duplicating headings | Added descriptive visual `imageAlt` per slide reflecting real photography | Improve Image SEO with accurate, unique alt attributes |
| `frontend/src/components/Footer/Footer.jsx` | Identical logo `alt` to Navbar; 5 service links pointed to redirecting `/service/*` | Differentiated footer logo `alt`; pointed 5 service links directly to `/storitve#*` | Remove duplicate logo alt text and internal redirect hops |
| `frontend/src/components/ServiceCard/ServiceCard.jsx` | Linked cards to `/services#${serviceSlug}` | Updated `targetUrl` to canonical `/storitve#${serviceSlug}` | Align internal links to canonical `/storitve` route |
| `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` | Did not exist | Created Week 1–4 full Slovenian B2B blog articles + structured briefs for all 20 PDF topics | Deliver Priority 4 blog plan safely as drafts |
| `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` | Did not exist | Created all 12 Slovenian social media drafts + 4-week schedule + 11 hashtags + B2B CTA | Deliver Priority 5 social plan strictly as unposted drafts |
| `SEO_IMPLEMENTATION_REPORT_EN_SI.md` | Did not exist | Created this bilingual English & Slovenian implementation report | Stage 6 final documentation deliverable |

---

## C. Page-by-Page SEO Report

| Page URL | Previous Title | New Title | Previous Description | New Description |
|---|---|---|---|---|
| `/` | `Claviro Cleaning \| Hotelsko gospodinjstvo in čiščenje` | `Claviro Cleaning \| Čiščenje hotelov in poslovnih prostorov v Sloveniji` | `Claviro Cleaning ponuja profesionalno hotelsko gospodinjstvo, zanesljive ekipe za čiščenje hotelov ter vrhunsko poslovno čiščenje po vsej Sloveniji.` | `Claviro Cleaning zagotavlja profesionalno čiščenje hotelov, sobarice za hotele, podizvajalske storitve čiščenja in čiščenje poslovnih prostorov po vsej Sloveniji.` |
| `/o-nas` | `O nas \| Claviro Cleaning strokovno hotelsko čiščenje` | `O nas \| Claviro Cleaning — Hotelsko čiščenje in zunanje izvajanje čiščenja` | `Spoznajte Claviro Cleaning — vaš zanesljiv partner za profesionalno hotelsko gospodinjstvo, poslovno čiščenje in vzdrževanje objektov po Sloveniji.` | `Spoznajte Claviro Cleaning — strokovnega partnerja za hotelsko čiščenje, zagotavljanje sobaric, pogodbeno čiščenje poslovnih prostorov in turističnih nastanitev.` |
| `/storitve` | `Storitve čiščenja \| Claviro Cleaning hotelsko gospodinjstvo` | `Storitve \| Čiščenje hotelov, sobarice in poslovno čiščenje — Claviro Cleaning` | `Celovite storitve čiščenja: hotelsko gospodinjstvo, sezonske ekipe, poslovno in pisarniško čiščenje ter globinsko vzdrževanje objektov po vsej Sloveniji.` | `Profesionalne B2B storitve: čiščenje hotelov, sobarice za hotele, podizvajalec za čiščenje, čiščenje poslovnih prostorov in turističnih nastanitev po Sloveniji.` |
| `/pogosta-vprasanja` | `Pogosta vprašanja \| Claviro Cleaning čiščenje` | `Pogosta vprašanja \| Čiščenje hotelov in poslovno čiščenje — Claviro` | `Poiščite odgovore na pogosta vprašanja o hotelskem gospodinjstvu, odzivnem času, standardih kakovosti in najemu ekip za čiščenje pri Claviro Cleaning.` | `Odgovori na vprašanja o čiščenju hotelov, zagotavljanju sobaric, podizvajalcu za čiščenje in pogodbenem čiščenju poslovnih prostorov v Sloveniji.` |
| `/blog` | `Blog in novice \| Claviro Cleaning hotelsko čiščenje` | `Blog in nasveti \| Hotelsko čiščenje, podizvajanje in poslovni prostori` | `Preberite strokovne članke in nasvete o hotelskem gospodinjstvu, optimizaciji čiščenja, higienskih standardih in učinkovitem vodenju ekip v turizmu.` | `Strokovni članki Claviro Cleaning o čiščenju hotelov, organizaciji sobaric v sezoni, podizvajalcih za čiščenje in vzdrževanju poslovnih ter turističnih objektov.` |
| `/kontakt` | `Kontakt \| Claviro Cleaning čiščenje Ljubljana` | `Kontakt Ljubljana \| Povpraševanje za čiščenje hotelov in podjetij — Claviro` | `Stopite v stik s Claviro Cleaning za ponudbo hotelskega gospodinjstva in poslovnega čiščenja: +386 69 803 622, Kotnikova ulica 28, 1000 Ljubljana.` | `Kontaktirajte Claviro Cleaning (Kotnikova ulica 28, 1000 Ljubljana) za čiščenje hotelov, poslovnih prostorov, sobarice ali podizvajalsko sodelovanje: +386 69 803 622.` |
| `/ciscenje-hotelov-ljubljana` | *(New page)* | `Čiščenje hotelov Ljubljana \| Hotelske sobarice in gospodinjstvo — Claviro` | *(New page)* | `Profesionalno čiščenje hotelov v Ljubljani. Usposobljene hotelske sobarice, dnevna priprava sob, menjava perila in stalen nadzor kakovosti za mestne in poslovne hotele.` |
| `/ciscenje-hotelov-bled` | *(New page)* | `Čiščenje hotelov Bled \| Sezonsko hotelsko čiščenje in ekipe — Claviro` | *(New page)* | `Zanesljivo čiščenje hotelov na Bledu, v Bohinju in Kranjski Gori. Sezonske in stalne ekipe za hotelsko gospodinjstvo, priprava sob in stalen nadzor kakovosti.` |
| `/sobarice-za-hotele` | *(New page)* | `Sobarice za hotele \| Zagotavljanje sobaric in hotelsko osebje — Claviro` | *(New page)* | `Zanesljivo zagotavljanje sobaric za hotele po vsej Sloveniji. Usposobljene hotelske sobarice, nadzorniki nadstropij in hitra zamenjava kadra za nemoteno delovanje.` |
| `/podizvajalec-za-ciscenje` | *(New page)* | `Podizvajalec za čiščenje \| B2B podizvajalske storitve čiščenja — Claviro` | *(New page)* | `Zanesljiv podizvajalec za čiščenje v Sloveniji. Podizvajalske storitve čiščenja, zunanje izvajanje čiščenja in pogodbeno čiščenje za čistilna podjetja, hotele in objekte.` |
| `/ciscenje-poslovnih-prostorov` | *(New page)* | `Čiščenje poslovnih prostorov \| Profesionalno čiščenje podjetij — Claviro` | *(New page)* | `Redno in pogodbeno čiščenje poslovnih prostorov v Ljubljani ter po Sloveniji. Profesionalno čiščenje podjetij, pisarn, sejnih sob in sanitarij izven delovnega časa.` |
| `/ciscenje-apartmajev-bled` | *(New page)* | `Čiščenje apartmajev Bled \| Čiščenje turističnih nastanitev — Claviro` | *(New page)* | `Profesionalno čiščenje apartmajev na Bledu, v Bohinju in Kranjski Gori za upravljavce turističnih nastanitev. Hitra in natančna priprava enot med menjavami gostov.` |
| `/ciscenje-hotelov-portoroz` | *(New page)* | `Čiščenje hotelov Portorož \| Hotelsko čiščenje na Obali — Claviro` | *(New page)* | `Strokovno čiščenje hotelov v Portorožu, Piranu in Kopru. Sezonske ekipe, hotelske sobarice ter čiščenje apartmajev in letovišč na slovenski Obali.` |
| `/ciscenje-poslovnih-prostorov-maribor` | *(New page)* | `Čiščenje poslovnih prostorov Maribor \| Podjetja in pisarne — Claviro` | *(New page)* | `Redno pogodbeno čiščenje poslovnih prostorov v Mariboru, Celju in na Štajerskem. Profesionalno čiščenje pisarn, prodajnih salonov in poslovnih stavb izven delovnega časa.` |

---

## D. Contact Information Verification

Verified via `git diff main` across `backend/`, `ContactForm.jsx`, `Navbar.jsx`, `Footer.jsx`, and `Contact.jsx` (and automated grep across all source files):

| Contact Element | Before Implementation | After Implementation | Status |
|---|---|---|---|
| **Email & Form Recipient** | `info.willamscleaning@gmail.com` (`backend/config/mail.php`, `Contact.jsx`, `Navbar.jsx`, `Footer.jsx`, `index.html`) | `info.willamscleaning@gmail.com` | **Unchanged** |
| **Primary Phone** | `+386 69 803 622` (`tel:+38669803622`) | `+386 69 803 622` (`tel:+38669803622`) | **Unchanged** |
| **Secondary Phone** | `040 791 618` (`tel:040791618` / `+38640791618`) | `040 791 618` (`tel:040791618` / `+38640791618`) | **Unchanged** |
| **WhatsApp Link** | `https://wa.me/38669803622` | `https://wa.me/38669803622` | **Unchanged** |
| **Street Address** | `Kotnikova ulica 28, 1000 Ljubljana, Slovenija` | `Kotnikova ulica 28, 1000 Ljubljana, Slovenija` | **Unchanged** |
| **Social Links** | Facebook (`Williams.Cleanings`), Instagram (`williams.cleaners.slovenia`) | Identical | **Unchanged** |
| **Contact Form & API** | `ContactForm.jsx` -> `${VITE_BACKEND_URL}/api/inquiry/send` + `backend/*` | Zero lines modified in `ContactForm.jsx` and `backend/*` | **Unchanged** |

---

## E. Technical SEO Checklist

| SEO Element | Status | Verified Details |
|---|---|---|
| **Title tags** | **Completed** | Unique Slovenian B2B `<title>` verified on all 14 indexable routes + 404 page |
| **Meta descriptions** | **Completed** | Unique Slovenian B2B meta descriptions verified on all 14 indexable routes + 404 page |
| **H1 headings** | **Completed** | Fixed double `<h1>` on `/storitve`; verified `h1Count === 1` on all 14 routes + `/services` + `/service/hotel-housekeeping` + 404 |
| **Canonical URLs** | **Completed** | Explicit canonical matching `sitemap.xml` on all 14 routes; `/services` and `/service/*` canonicalize to `/storitve` |
| **Sitemap.xml** | **Completed** | Valid XML verified via PowerShell `[xml]`; 14 canonical URLs (`/` + 5 base + 8 B2B pages); removed 6 redirecting `/service/*` URLs |
| **Robots.txt** | **Already correct** | `Allow: /` and `Sitemap: https://www.williamscleaning.si/sitemap.xml` verified in `frontend/public/robots.txt`; 404 route sets `noindex, follow` |
| **Open Graph** | **Completed** | Fixed broken `bannerLP1.png` -> `og-image.jpg` (2848×1504); verified `og:title`, `og:description`, `og:url`, `og:image`, `twitter:card` on all routes |
| **Structured data** | **Completed** | Valid JSON-LD (`JSON.parse` passed on all routes): `Organization`, `LocalBusiness`/`CleaningService`, `WebSite`, `WebPage`, `AboutPage`, `Service`, `FAQPage`, `CollectionPage`, `ContactPage`, `BreadcrumbList` |
| **Image alt text** | **Completed** | Unique descriptive Slovenian alts added to HeroCarousel slides, Footer logo, `services.js`, and all 8 `b2bLandingPages.js` images; 0 broken images |
| **Internal links** | **Completed** | Contextual links added within prose on `Home`, `About`, `Services`, and cross-linked across all 8 B2B pages + `#seo-static-content` |
| **Mobile responsiveness** | **Already correct** | Preserved existing Tailwind/CSS responsive layout; verified with `390×844` mobile screenshots |
| **Build status** | **Completed** | Root `npm run build` (`vite build`) exited with code `0` (`✓ built in 14.79s`, 2016 modules transformed) |

---

## F. Visual Verification & Testing Results

- **Before vs. After Screenshots (`1440×900` desktop & `390×844` mobile):** Inspected `/`, `/o-nas`, `/storitve`, `/pogosta-vprasanja`, `/blog`, and `/kontakt` before and after implementation using headless Microsoft Edge against the production `dist/` bundle, plus `/ciscenje-hotelov-ljubljana`, `/podizvajalec-za-ciscenje`, and `/ciscenje-poslovnih-prostorov`.
- **Visual Comparison Result:** Header, Navbar, colors (`#F5EEDC`, `#F8F4EB`, `#0A5463`, `#168B9F`, `#123B50`), typography (`Plus Jakarta Sans`), spacing, buttons, hero carousel, cards, and footer remain visually unchanged on all existing pages.
- **Runtime CDP Verification:** Navigated all 14 routes via Edge CDP (`check_console_and_imgs.mjs`); observed **0 JS exceptions / console errors**, **0 broken images** (`imgsBroken: []` across all routes), and **`h1Count === 1`** on every route.
- **Asset Verification:** Verified all 25 referenced image/meta/sitemap/favicon files exist inside `frontend/dist/`.
- **Negative Keyword Check:** Verified 0 occurrences of `čiščenje stanovanj`, `čiščenje hiš`, `čiščenje na domu`, `stanovanjskih`, `osvežitev vašega doma`, `osvežitev domov`, `bannerLP1.png`, or `main_logo.svg` in `frontend/src` and `frontend/index.html`.
- **Note on Contact Form Live Email Test:** Backend PHP files and `ContactForm.jsx` had 0 diffs (`git diff main` empty); live SMTP dispatch was not triggered during this frontend SEO verification run.

---

## G. Content Status

| Content Type | Created / Prepared | Published on Live Website? | Location |
|---|---|---|---|
| **Existing Pages Optimized** | 6 (`/`, `/o-nas`, `/storitve`, `/pogosta-vprasanja`, `/blog`, `/kontakt`) | **Yes (Live in `frontend/src`)** | `frontend/src/pages/*` |
| **B2B Location & Service Pages** | 8 (`/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-bled`, `/sobarice-za-hotele`, `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-apartmajev-bled`, `/ciscenje-hotelov-portoroz`, `/ciscenje-poslovnih-prostorov-maribor`) | **Yes (Live routes + `sitemap.xml`)** | `frontend/src/data/b2bLandingPages.js`, `frontend/src/pages/B2BService/B2BService.jsx` |
| **Blog Articles (Week 1–4 Full + 20 Topic Outlines)** | 4 full drafts + 16 structured briefs (20 total) | **No — Draft Only (Awaiting Approval)** | `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` |
| **Social Media Drafts (12 Topics + 4-Week Plan)** | 12 Slovenian drafts + schedule + 11 hashtags + B2B CTA | **No — Draft Only (Awaiting Approval)** | `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` |

---

## H. Final Result & Pending Tasks

- All technical, on-page, structural, schema, canonical, sitemap, and B2B location/service page requirements from `B2B_Cleaning_SEO_Social_Media_Slovenia.pdf` and `SEO_IMPLEMENTATION_PRD.md` have been safely implemented without altering the UI, CSS, contact details, or backend.
- **Pending User Decisions / Next Steps:**
  1. Review and approve the 4-week blog drafts in `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` (and confirm if individual `/blog/:slug` article views should be added in a future phase).
  2. Review and approve the 12 social media drafts in `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` before publishing on LinkedIn, Facebook, or Instagram.
  3. Deploy the updated `frontend/dist` build and submit `https://www.williamscleaning.si/sitemap.xml` in Google Search Console.

---
---

# 2. DEL: POROČILO V SLOVENŠČINI

## 1. Povzetek in analiza PDF dokumenta

### Pregledana vsebina
- **Priloženi PDF dokument (`B2B_Cleaning_SEO_Social_Media_Slovenia.pdf`, 4 strani):** Pregledan v celoti — 6 skupin osrednjih B2B ključnih besed (14 izrazov), 10 ciljnih lokacij v Sloveniji, 20 naslovov in fokusnih ključnih besed za blog, 12 tem za družbena omrežja, 8 priporočenih URL-jev lokacijskih/storitvenih strani, 4-tedenski urnik objav, 11 hashtagov, B2B poziv k dejanju ter prednostne naloge in izključene fraze za fizične osebe.
- **Obstoječa spletna stran in zaledni sistem (`frontend/`, `backend/`):** Pregledani React 18 / Vite 5 usmerjevalnik (`App.jsx`), komponenta `SEO.jsx`, `index.html`, `sitemap.xml`, `robots.txt`, `.htaccess`, `vercel.json`, vse strani, komponente, podatkovne datoteke (`services.js`, `blogPosts.js`, `processSteps.js`, `testimonials.js`), CSS slogi, slike v `frontend/public/` ter PHP zaledje (`backend/config/mail.php`, `backend/config/config.php`).

### Ugotovljene SEO pomanjkljivosti pred posegom
1. **Neobstoječe slike v metapodatkih (`404`):** `index.html` in `SEO.jsx` sta kazala na neobstoječi datoteki `bannerLP1.png` in `images/main_logo.svg`, čeprav sta v `frontend/public/` že obstajali `og-image.jpg` (2848×1504) in `logo.png`.
2. **Preusmeritveni URL-ji v `sitemap.xml`:** `sitemap.xml` je vseboval 6 URL-jev `/service/*`, ki so se na strani odjemalca preusmerjali na `/services#slug`, medtem ko je stran `/storitve` uporabljala kanonični URL `/storitve`.
3. **Potrošniški izrazi na strani `O nas`:** `About.jsx` je vseboval fraze, ki jih PDF prepoveduje (`stanovanjskih`, `osvežitev vašega doma`, `Osvežitev domov in stanovanj` ter oskrba vrtov).
4. **Manjkajoče B2B ključne besede in namenske strani:** Manjkale so ključne fraze (`sobarice za hotele`, `zagotavljanje sobaric`, `podizvajalec za čiščenje`, `podizvajalske storitve čiščenja`, `čiščenje poslovnih prostorov`, `zunanje izvajanje čiščenja`, `pogodbeno čiščenje`, `čiščenje apartmajev`, `čiščenje turističnih nastanitev`) in vseh 8 predlaganih B2B strani.
5. **Napake v hierarhiji naslovov (`H1`–`H4`) in semantiki HTML:** Stran `/storitve` (`Services.jsx`) je vsebovala dva elementa `<h1>`, gnezdeno oznako `<main>` znotraj `<main>` in preskočeno raven naslovov v stranski vrstici; stran `/kontakt` je uporabljala `<h3>` brez predhodnega `<h2>`; stran 404 ni imela direktive `noindex, follow`.

### Kaj je bilo izvedeno
- Pripravljen in preverjen dokument `SEO_IMPLEMENTATION_PRD.md` pred spreminjanjem izvorne kode; vzpostavljena ločena Git veja `seo/b2b-slovenia-implementation`.
- Popravljeni metapodatki in strukturirani podatki v `SEO.jsx` ter `frontend/index.html` (pravilni povezavi na `og-image.jpg` in `logo.png`, razširjena shema `@graph`: `Organization`, `LocalBusiness`/`CleaningService` s potrjenimi lokacijami `areaServed`, `WebSite`, ter posodobljena rezervna vsebina `#seo-static-content` s povezavami na vseh 14 javnih URL-jev).
- Ustvarjenih vseh 8 namenskih B2B storitvenih in lokacijskih strani (`frontend/src/data/b2bLandingPages.js`, `frontend/src/pages/B2BService/B2BService.jsx`) z uporabo obstoječega oblikovnega sistema brez sprememb navigacije, noge ali vizualnega videza obstoječih strani.
- Posodobljene vse obstoječe strani (`Home`, `About`, `Services`, `FAQ`, `Blog`, `Contact`), komponente (`HeroCarousel`, `Footer`, `ServiceCard`), `services.js`, `App.jsx` (vključno z `noindex, follow` za 404) in `sitemap.xml` (odstranjeni preusmeritveni `/service/*` URL-ji, dodanih 8 novih kanoničnih B2B URL-jev).
- Pripravljeni osnutki za 4-tedenski blog načrt (4 celotni članki + 16 uredniških struktur za vseh 20 tem) v `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` ter 12 osnutkov objav za LinkedIn, Facebook in Instagram v `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md`.

---

## 2. Podroben pregled spremenjenih datotek

| Pot do datoteke | Prejšnje stanje | Narejena sprememba | Razlog |
|---|---|---|---|
| `SEO_IMPLEMENTATION_PRD.md` | Ni obstajala | Ustvarjen celovit 13-delni PRD načrt | Zahtevani 2. in 3. korak pred urejanjem kode |
| `frontend/index.html` | Neveljavni povezavi `bannerLP1.png` in `main_logo.svg` | Popravljeno na `og-image.jpg` in `logo.png`, razširjen JSON-LD `@graph`, posodobljeni naslov, opis in `#seo-static-content` | Odprava napak 404 v metapodatkih in boljša indeksacija za B2B |
| `frontend/src/components/SEO/SEO.jsx` | `useEffect`, neveljavna privzeta slika `bannerLP1.png` | `useLayoutEffect`, privzeta slika `og-image.jpg`, dodana podpora za `robots` in `ogImageAlt` | Pravilni OG/Twitter podatki in `noindex` na 404 |
| `frontend/public/sitemap.xml` | 6 preusmeritvenih URL-jev `/service/*` | Odstranjeni `/service/*`, dodanih 8 kanoničnih B2B strani, posodobljen `lastmod` | Veljaven zemljevid spletnega mesta brez preusmeritev |
| `frontend/src/data/services.js` | Brez atributa `imageAlt`; nepopolne B2B fraze | Dodani opisi `imageAlt` in naravne B2B ključne besede brez spreminjanja velikosti kartic | Skladnost storitev s PDF B2B strategijo |
| `frontend/src/data/b2bLandingPages.js` | Ni obstajala | Dodana unikatna vsebina za vseh 8 PDF URL-jev | Preprečevanje podvajanja vsebine na lokacijskih straneh |
| `frontend/src/pages/B2BService/B2BService.jsx` | Ni obstajala | Nova predloga z obstoječimi komponentami in shemo `Service` + `FAQPage` + `BreadcrumbList` | Enoten obstoječi UI na vseh 8 novih straneh |
| `frontend/src/App.jsx` | 6 osnovnih poti; preusmeritev na `/services`; 404 brez `noindex` | Dodanih 8 B2B poti; preusmeritev na `/storitve#slug`; dodan `<SEO robots="noindex, follow">` za 404 | Pravilno usmerjanje in indeksacija |
| `frontend/src/pages/Home/Home.jsx` | Osnovni metapodatki brez notranjih povezav do lokacij | Posodobljeni SEO naslov, opis, shema `WebPage`+`BreadcrumbList`, `alt` slike in kontekstualne povezave v besedilu | Prioriteta 1 B2B optimizacije brez sprememb dizajna |
| `frontend/src/pages/About/About.jsx` | Vseboval fraze za fizične osebe (`stanovanjskih`, `osvežitev vašega doma`, vrtovi) | Zamenjano s sorazmerno dolgimi B2B frazami + dodani shema in kontekstualne povezave | Odprava prepovedanih potrošniških fraz |
| `frontend/src/pages/Services/Services.jsx` | Dva `<h1>`, gnezden `<main>`, preskočeni `h` nivoji | Odpravljen dvojni `<h1>` (`<h2>`), popravljena hierarhija `h2`/`h3`, odstranjen gnezden `<main>`, dodani schema in `imageAlt` | Popolna semantična in SEO pravilnost |
| `frontend/src/pages/FAQ/FAQ.jsx` | Osnovni odgovori brez lokacij/podizvajanja | Obogateni metapodatki, B2B odgovori in kombinirana shema `FAQPage`+`BreadcrumbList` | Povečana relevantnost za B2B poizvedbe |
| `frontend/src/pages/Blog/Blog.jsx` | Osnovni naslov in opis | Posodobljeni B2B metapodatki ter shema `CollectionPage`+`BreadcrumbList` | Boljša vidnost strani `/blog` |
| `frontend/src/pages/Contact/Contact.jsx` | Manjkajoč `<h2>` nad karticami | Dodana `sr-only` `<h2>` oznaka, `ContactPage`+`BreadcrumbList` shema, kontaktni podatki nedotaknjeni | Semantična pravilnost ob popolni zaščiti kontaktov |
| `frontend/src/components/HeroCarousel/HeroCarousel.jsx` | `alt` enak naslovu prosojnice | Dodani opisni slovenski `imageAlt` atributi za vsako fotografijo | Kakovostnejši slikovni SEO |
| `frontend/src/components/Footer/Footer.jsx` | Podvojen `alt` logotipa; povezave na `/service/*` | Razlikovan `alt` logotipa; povezave neposredno na `/storitve#*` | Brez notranjih preusmeritev in podvojenih `alt` opisov |
| `frontend/src/components/ServiceCard/ServiceCard.jsx` | Povezave na `/services#*` | Posodobljeno na kanonični `/storitve#*` | Enotna kanonična struktura povezav |
| `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` | Ni obstajala | 4 celotni članki (1.–4. teden) + 16 osnutkov za vseh 20 PDF tem | Pripravljeno za potrditev pred objavo |
| `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` | Ni obstajala | 12 slovenskih osnutkov + urnik + hashtagi + B2B CTA | Pripravljeno brez samodejnega objavljanja |

---

## 3. Potrditev kontaktnih podatkov in funkcionalnosti
- **E-pošta in prejemnik obrazca:** `info.willamscleaning@gmail.com` (**nespremenjeno**).
- **Telefonski številki:** `+386 69 803 622` in `040 791 618` (**nespremenjeno**).
- **WhatsApp:** `https://wa.me/38669803622` (**nespremenjeno**).
- **Naslov:** `Kotnikova ulica 28, 1000 Ljubljana, Slovenija` (**nespremenjeno**).
- **Družbena omrežja:** Facebook (`Williams.Cleanings`) in Instagram (`williams.cleaners.slovenia`) (**nespremenjeno**).
- **Obrazec in zaledje (`ContactForm.jsx` in `backend/*`):** Preverjeno z `git diff main` — **0 spremenjenih vrstic**.

---

## 4. Tehnični SEO pregled in rezultati testiranja

| Področje | Status | Rezultat preverjanja |
|---|---|---|
| **Naslovi strani (`<title>`)** | **Dokončano** | Unikatni slovenski B2B naslovi na vseh 14 indeksiranih poteh in 404 |
| **Meta opisi** | **Dokončano** | Unikatni B2B opisi na vseh 14 indeksiranih poteh in 404 |
| **Hierarhija H1/H2/H3** | **Dokončano** | Točno `1` primarni `<h1>` na vsaki od 14 preverjenih poti |
| **Kanonični URL-ji** | **Dokončano** | Ujemanje s `sitemap.xml` na vseh poteh |
| **Sitemap.xml in Robots.txt** | **Dokončano** | Veljaven XML s 14 kanoničnimi URL-ji; `robots.txt` dovoljuje indeksiranje |
| **Open Graph & Twitter** | **Dokončano** | Odpravljena napaka slike; `og-image.jpg` preverjeno obstaja v `dist/` |
| **Strukturirani podatki (JSON-LD)** | **Dokončano** | Vsi JSON-LD bloki uspešno razčlenjeni z `JSON.parse()` brez napak |
| **Alt opisi slik** | **Dokončano** | 0 pokvarjenih slik (`imgsBroken: []`) na vseh 14 straneh |
| **Gradnja (`npm run build`)** | **Dokončano** | Uspešna produkcijska gradnja Vite (`exit code 0`, `✓ built in 14.79s`) |
| **Konzolne napake (Runtime)** | **Dokončano** | 0 JavaScript napak v konzoli na vseh 14 poteh prek Edge CDP |
| **Vizualna primerjava (UI/UX)** | **Ohranjeno v celoti** | Posnetki zaslona pred in po posegu (`1440×900` in `390×844`) potrjujejo identičen dizajn, barve, pisave, glavo in nogo |

---

## 5. Stanje vsebin in nadaljnji koraki
- **Objavljene / posodobljene strani v kodi:** 6 obstoječih strani + 8 novih B2B lokacijskih/storitvenih strani.
- **Pripravljeni osnutki (NI objavljeno brez odobritve):**
  - [content-drafts/BLOG_CONTENT_DRAFTS_SI.md](content-drafts/BLOG_CONTENT_DRAFTS_SI.md) — 4 celotni članki (1.–4. teden) in načrt vseh 20 tem.
  - [content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md](content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md) — vseh 12 osnutkov objav za LinkedIn, Facebook in Instagram s 4-tedenskim urnikom, 11 hashtagi in B2B CTA.
- **Priporočeni naslednji koraki:** Pregled in odobritev blog ter družbenih osnutkov, objava posodobljene produkcijske mape `frontend/dist` na strežnik ter prijava `https://www.williamscleaning.si/sitemap.xml` v Google Search Console.
