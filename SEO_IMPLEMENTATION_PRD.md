# SEO IMPLEMENTATION PRD — CLAVIRO CLEANING (SLOVENIA)
**Document Version:** 1.0  
**Date:** 2026-11-30  
**Target Website:** Claviro Cleaning (`https://www.williamscleaning.si`)  
**Primary Source of Truth:** `B2B_Cleaning_SEO_Social_Media_Slovenia.pdf` (4 pages)  
**Supplementary Implementation Guidance:** Complete Website SEO Implementation PRD (Safety, Technical SEO, UI Preservation & Reporting Rules)

---

## 1. PDF ANALYSIS & EXTRACTION CHECKLIST

### 1.1 Extraction Checklist from Original PDF (`B2B_Cleaning_SEO_Social_Media_Slovenia.pdf`)

| PDF Page & Section | Extracted Content & Requirement | Verified |
|---|---|---|
| **Page 1 — Header & Objective** | Title: *B2B SEO & Social Media Content Plan* — *Slovenia \| Hotel housekeeping · Commercial cleaning · Cleaning subcontracting*. Objective: attract hotels, apartment operators, facility managers and cleaning companies seeking business-to-business services. Note: keyword suggestions are strategic targets, not verified search-volume rankings. | Yes |
| **Page 1 — Section 1: Core Slovenian Keywords** | 6 B2B service categories with 14 exact Slovenian keywords:<br>1. **Hotel cleaning:** `čiščenje hotelov`; `hotelsko čiščenje`; `hotelske sobarice`<br>2. **Housekeeping staff:** `sobarice za hotele`; `zagotavljanje sobaric`; `hotelsko osebje`<br>3. **Subcontracting:** `podizvajalec za čiščenje`; `podizvajalske storitve čiščenja`<br>4. **Commercial cleaning:** `čiščenje poslovnih prostorov`; `profesionalno čiščenje podjetij`<br>5. **Outsourcing:** `zunanje izvajanje čiščenja`; `pogodbeno čiščenje`<br>6. **Tourist accommodation:** `čiščenje apartmajev`; `čiščenje turističnih nastanitev` | Yes |
| **Page 1 — Location Targets** | `Ljubljana, Bled, Kranjska Gora, Bohinj, Koper, Portorož, Piran, Maribor, Celje and Kranj`. Rule: *Target only locations actually served.* | Yes |
| **Pages 1–2 — Section 2: Blog Topics & Focus Keywords** | 20 Slovenian blog titles and 20 focus keywords grouped across 4 categories (5 each):<br>- **Hotel cleaning and housekeeping** (Topics 1–5)<br>- **Cleaning subcontracting** (Topics 6–10)<br>- **Commercial and office cleaning** (Topics 11–15)<br>- **Apartments and tourism** (Topics 16–20) | Yes |
| **Pages 2–3 — Section 3: Social Media Topics** | 12 Slovenian topics for LinkedIn, Facebook and Instagram (Items 01–12). | Yes |
| **Page 3 — Section 4: Location-Based Service Pages** | 8 suggested URLs and primary keywords:<br>- `/ciscenje-hotelov-ljubljana/` (`čiščenje hotelov Ljubljana`)<br>- `/ciscenje-hotelov-bled/` (`čiščenje hotelov Bled`)<br>- `/sobarice-za-hotele/` (`sobarice za hotele`)<br>- `/podizvajalec-za-ciscenje/` (`podizvajalec za čiščenje`)<br>- `/ciscenje-poslovnih-prostorov/` (`čiščenje poslovnih prostorov`)<br>- `/ciscenje-apartmajev-bled/` (`čiščenje apartmajev Bled`)<br>- `/ciscenje-hotelov-portoroz/` (`čiščenje hotelov Portorož`)<br>- `/ciscenje-poslovnih-prostorov-maribor/` (`čiščenje poslovnih prostorov Maribor`) | Yes |
| **Page 3 — Section 5: Four-Week Publishing Schedule** | Weekly schedule for Blog + LinkedIn + Facebook focus across Weeks 1–4 (Hotels, Subcontracting, Commercial, Tourism). | Yes |
| **Page 3 — Section 6: Suggested Hashtags** | 11 Slovenian hashtags: `#ČiščenjeHotelov #HotelskoČiščenje #Sobarice #ČiščenjePoslovnihProstorov #Podizvajalec #ČistilneStoritve #Ljubljana #Bled #Hotelirstvo #TurizemSlovenija #PoslovnoSodelovanje` | Yes |
| **Page 3 — Section 7: B2B Call to Action (Slovenian)** | Heading: `Iščete zanesljivega partnerja za čiščenje?`<br>Body: `Nudimo profesionalne storitve čiščenja hotelov, turističnih nastanitev in poslovnih prostorov ter podizvajalsko sodelovanje s podjetji. Kontaktirajte nas za ponudbo, prilagojeno potrebam vašega podjetja.` | Yes |
| **Page 4 — Implementation Priorities** | 1. Publish service pages for hotel cleaning, subcontracting and Ljubljana commercial cleaning first.<br>2. Support them with weekly articles and LinkedIn posts.<br>3. Avoid consumer-focused phrases such as `čiščenje stanovanj`, `čiščenje hiš` and `čiščenje na domu`.<br>4. Validate keyword volumes and competition before committing advertising budget. | Yes |

### 1.2 Comparison: Original PDF vs. Supplementary PRD vs. Existing Codebase

1. **Location Pages vs. UI Preservation**:
   - *Original PDF* recommends 8 specific location/service URLs and prioritizes hotel cleaning, subcontracting, and Ljubljana commercial cleaning pages first.
   - *Supplementary PRD* states: "Do not change the existing website's UI, navigation/header, footer design, layout... Do not blindly create all these pages. First inspect whether similar pages exist, whether routing supports them, and whether the business serves the location."
   - *Codebase Fact & Resolution*: Currently, none of the 8 URLs exist, `/storitve` houses all 6 services via client-side hash state (`#slug`), and `sitemap.xml` points to 6 `/service/:slug` routes that merely redirect (`<ServiceRedirect />` -> `/services#slug`). Meanwhile, `frontend/src/data/services.js` explicitly confirms service coverage across **all 10** PDF locations (`Ljubljana, Bled, Kranjska Gora, Bohinj, Koper, Portorož, Piran, Maribor, Celje, Kranj`). Therefore, creating the 8 unique, non-duplicated B2B service/location pages using the existing design system (`PageBanner`, `SectionHeading`, `CTASection`, `Button`, `SEO`, Tailwind CSS theme tokens) and linking to them via contextual in-prose `<Link>` anchors and `#seo-static-content` / `sitemap.xml` satisfies BOTH documents without modifying the Header Navbar, Footer design, or any existing page's layout!
2. **Blog Publishing vs. Existing Architecture**:
   - *Original PDF* specifies 20 blog topics and a 4-week blog publishing schedule.
   - *Supplementary PRD* explicitly cautions: "Do not publish automatically if the website does not have an existing blog or CMS... Do not publish automatically without approval... Clearly distinguish drafts from published content."
   - *Codebase Fact & Resolution*: The website uses a static JS array (`frontend/src/data/blogPosts.js` with 3 summary cards) and has **no CMS** and **no single-article `/blog/:slug` view** (`BlogCard.jsx` links back to `/blog`). Therefore, we will NOT alter the live `/blog` UI or auto-publish articles; instead, we will prepare full, high-quality Slovenian article drafts (Weeks 1–4 full drafts + structured editorial briefs/outlines for all 20 PDF topics) in `content-drafts/BLOG_CONTENT_DRAFTS_SI.md`, ready for user review and approval.
3. **Social Media Topics**:
   - Both documents agree: prepare all 12 Slovenian drafts + 4-week schedule + hashtags + B2B CTA in `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` without touching or posting to live Facebook/Instagram/LinkedIn accounts.
4. **URL Trailing-Slash Convention**:
   - *Original PDF* displays `/ciscenje-hotelov-ljubljana/` (trailing slash), whereas the existing site (`sitemap.xml`, `index.html`, `Navbar.jsx`, `SEO.jsx`) uses non-trailing-slash paths (`/o-nas`, `/storitve`, `/pogosta-vprasanja`, `/blog`, `/kontakt`).
   - *Resolution*: React Router v6 matches both `/slug` and `/slug/` to `<Route path="/slug" />`. To keep one consistent canonical convention across `sitemap.xml`, `canonical`, `og:url`, and internal links (and prevent duplicate indexing), all canonical URLs for subpages will omit the trailing slash (e.g., `https://www.williamscleaning.si/ciscenje-hotelov-ljubljana`), while React Router will still resolve trailing-slash visits cleanly and emit the canonical tag pointing to the non-trailing-slash URL.

---

## 2. EXISTING WEBSITE AUDIT

### 2.1 Tech Stack, Routing & Architecture
- **Frontend:** React `18.3.1`, Vite `5.4.11`, React Router DOM `6.28.0`, Tailwind CSS `3.4.17`, `lucide-react`, `react-google-recaptcha`.
- **Backend:** Core PHP 8.x + PHPMailer (`backend/routes/api.php`, `backend/controllers/InquiryController.php`, `backend/config/mail.php`), untouched.
- **Hosting / Rewrites:** `frontend/public/.htaccess` (Hostinger Apache 301 non-www -> `www.williamscleaning.si`, SPA rewrite to `/index.html`, caching) and `vercel.json` (SPA rewrite to `/index.html`).
- **Existing Routes (`frontend/src/App.jsx`):**
  - `/` -> `<Home />`
  - `/o-nas` -> `<About />`
  - `/storitve` -> `<Services />`
  - `/services` -> `<Services />` (duplicate route)
  - `/service/:slug`, `/storitve/:slug` -> `<ServiceRedirect />` (redirects to `/services#${slug}`)
  - `/pogosta-vprasanja` -> `<FAQ />`
  - `/blog` -> `<Blog />`
  - `/kontakt` -> `<Contact />`
  - `*` -> `<NotFound />`

### 2.2 Verified Contact Information & Destinations (Must Remain Unchanged)
- **Company / Brand Name:** `Claviro Cleaning` (schema alternateName: `Claviro Čiščenje Storitve`; official domain: `https://www.williamscleaning.si`)
- **Street Address:** `Kotnikova ulica 28, 1000 Ljubljana, Slovenija` (Geo: `46.0569, 14.5165`)
- **Phone 1:** `+386 69 803 622` (`tel:+38669803622`)
- **Phone 2:** `040 791 618` (`tel:040791618` / `+38640791618`)
- **WhatsApp:** `https://wa.me/38669803622`
- **Email & Form Recipient:** `info.willamscleaning@gmail.com` (`mailto:info.willamscleaning@gmail.com` and `backend/config/mail.php`)
- **Form API Endpoint:** `${VITE_BACKEND_URL}/api/inquiry/send` (fallback `http://localhost:5000/api/inquiry/send`) in `frontend/src/components/ContactForm/ContactForm.jsx`
- **Social Channels:**
  - Facebook: `https://www.facebook.com/Williams.Cleanings`
  - Instagram: `https://www.instagram.com/williams.cleaners.slovenia?rpxt=YnB3Zm1vcm1rOXpk`

### 2.3 Verified Service Locations in Existing Codebase (`frontend/src/data/services.js`)
Every target location in the PDF is already explicitly documented in `services.js`:
- `Ljubljana`, `Bled`, `Kranjska Gora`, `Bohinj`, `Koper`, `Portorož`, `Piran`, `Maribor`, `Celje`, `Kranj` (plus `Novo mesto`, `Velenje`, `Izola`).

### 2.4 Critical SEO Problems Identified

| Category | Current Defect Found in Codebase | Severity |
|---|---|---|
| **Broken OG/Twitter & Schema Image URLs** | `frontend/index.html` (lines 22, 32, 43) and `SEO.jsx` (line 14) reference `https://www.williamscleaning.si/images/bannerLP1.png`, which **does not exist** (assets are `.webp`, and `frontend/public/og-image.jpg` [2848×1504] exists unused). `index.html` line 42 references `https://www.williamscleaning.si/images/main_logo.svg`, which **does not exist** (`logo.png` and `header_logo.webp` exist). | High |
| **Redirecting URLs in `sitemap.xml`** | `frontend/public/sitemap.xml` includes 6 `/service/<slug>` URLs that execute client-side `<ServiceRedirect />` to `/services#<slug>` while `Services.jsx` sets canonical `/storitve`. Fragment URLs are not separately indexable and redirecting URLs do not belong in a sitemap. | High |
| **Duplicate & Misaligned Internal Service Links** | `ServiceCard.jsx` links to `/services#${slug}`, `Footer.jsx` links to `/service/${slug}`, `Navbar.jsx` links to `/storitve`, and `App.jsx` `ServiceRedirect` redirects to `/services#${slug}` while `Services.jsx` canonicalizes to `/storitve`. | Medium |
| **Consumer-Focused Copy Violations in `About.jsx`** | `About.jsx` contains residential/consumer phrasing explicitly prohibited by the PDF (`stanovanjskih` [line 115], `osvežitev vašega doma` [line 119], `Osvežitev domov in stanovanj` [line 125], and unrelated `oskrbo vrtov in urejanje okolice` [lines 28, 32, 119, 133]). | High |
| **Missing Core B2B Keywords** | Exact core target keywords missing or near-absent across page titles, headings, and content: `hotelske sobarice`, `sobarice za hotele`, `zagotavljanje sobaric`, `podizvajalec za čiščenje`, `podizvajalske storitve čiščenja`, `čiščenje poslovnih prostorov`, `profesionalno čiščenje podjetij`, `zunanje izvajanje čiščenja`, `pogodbeno čiščenje`, `čiščenje apartmajev`, `čiščenje turističnih nastanitev`. | High |
| **Missing Dedicated B2B Service/Location Pages** | None of the 8 PDF-recommended URLs (`/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-bled`, `/sobarice-za-hotele`, `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-apartmajev-bled`, `/ciscenje-hotelov-portoroz`, `/ciscenje-poslovnih-prostorov-maribor`) exist yet. | High |
| **Heading Hierarchy & HTML Semantics Bugs** | - `Services.jsx` has **two `<h1>` tags** (`PageBanner` `<h1>Storitve</h1>` + line 86 `<h1>{activeService.title}</h1>`), skips `<h2>` in `<aside>` (`<h3>` -> `<h4>`), and wraps left content in `<main>` inside `App.jsx`'s `<main>` (invalid nested `<main>`).<br>- `Contact.jsx` info-card grid uses `<h3>` without a preceding `<h2>`. | High |
| **404 Route Missing `noindex`** | `NotFound` in `App.jsx` renders no `<SEO>` component, inheriting previous page metadata and `index, follow` robots directive. | Medium |
| **Missing Page-Level JSON-LD Schemas** | Only `index.html` (`LocalBusiness`/`CleaningService`) and `FAQ.jsx` (`FAQPage`) emit structured data; `Home`, `About`, `Services`, `Blog`, `Contact`, and new service pages lack `BreadcrumbList`, `Service`, `Organization`, `WebSite`, `ContactPage`, or `Blog` schemas. | Medium |
| **Duplicate Logo Alt Text** | `Navbar.jsx` and `Footer.jsx` use the exact same `alt` string (`Claviro Cleaning — Vrhunske storitve čiščenja in hotelskega gospodinjstva`), and HeroCarousel slide `alt` attributes repeat the heading rather than describing the image content. | Low |

---

## 3. SEO IMPLEMENTATION PLAN

Implementation follows the PDF's priority sequence while strictly honoring zero visual/UI modification:

1. **Priority 1 — Main B2B Service & Location Pages + Core Service Optimization:**
   - Optimize existing `Home`, `Services`, `About`, `FAQ`, `Blog`, `Contact` metadata, headings, and B2B Slovenian copy (removing consumer phrases in `About.jsx` without altering card heights or layout).
   - Build and publish the 8 dedicated B2B service/location pages from PDF Section 4 using a shared data-driven template (`B2BServicePage`) constructed strictly from existing UI components (`PageBanner`, `SectionHeading`, `CTASection`, `Button`, `SEO`, Tailwind CSS tokens), prioritizing hotel cleaning, housekeeping staff (`sobarice za hotele`), subcontracting (`podizvajalec za čiščenje`), and Ljubljana commercial cleaning (`čiščenje poslovnih prostorov`) first in internal linking and sitemap priority.
2. **Priority 2 — Technical SEO Fixes:**
   - Enhance `SEO.jsx` (synchronous `useLayoutEffect`, `robots` support, `og:image:alt`, `twitter:url`, `og-image.jpg` default, `@graph` JSON-LD support).
   - Fix `index.html` (`og:image`, `twitter:image`, JSON-LD `image` & `logo`, expanded `Organization` + `LocalBusiness`/`CleaningService` + `WebSite` with verified `areaServed` cities, and enriched `#seo-static-content` crawler fallback with links to all 14 indexable URLs).
   - Fix heading hierarchy and nested `<main>` on `Services.jsx`, add `sr-only` `<h2>` in `Contact.jsx`, add `noindex, follow` on `NotFound`, fix canonical redirects in `Footer.jsx`, `ServiceCard.jsx`, and `App.jsx` (`ServiceRedirect`), and update `sitemap.xml` and `robots.txt`.
   - Optimize image `alt` texts in `HeroCarousel.jsx`, `Footer.jsx`, and `services.js`.
   - Add contextual internal `<Link>` anchors within existing prose paragraphs across `Home.jsx`, `About.jsx`, `FAQ.jsx`, and `Services.jsx` (zero layout change).
3. **Priority 3 — Location Pages Coverage & Verification:**
   - Ensure all 8 PDF location/service URLs target only verified served Slovenian locations (`Ljubljana`, `Bled`, `Portorož`, `Maribor`, plus regional cross-mentions of `Kranjska Gora`, `Bohinj`, `Koper`, `Piran`, `Celje`, `Kranj` matching `services.js`), with genuinely distinct, non-duplicated B2B content per page.
4. **Priority 4 — Blog Content Preparation (Drafts Only):**
   - Prepare 4 full-length Slovenian B2B blog articles for the 4-week schedule + comprehensive outlines and focus keyword plans for all 20 PDF blog topics in `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` (not auto-published to live `/blog` UI without approval).
5. **Priority 5 — Social Media Content Preparation (Drafts Only):**
   - Prepare 12 Slovenian social media post drafts mapped to LinkedIn, Facebook, and Instagram, following the 4-week schedule, using the 11 PDF hashtags and B2B CTA in `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` (not published to social accounts).

---

## 4. KEYWORD MAPPING (COMPLETE PDF MATRIX)

| PDF Service Category | Core Slovenian Keywords (Exact) | Primary Target URL(s) | Supporting Pages & Anchors |
|---|---|---|---|
| **Hotel cleaning** | `čiščenje hotelov`, `hotelsko čiščenje`, `hotelske sobarice` | `/`, `/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-bled`, `/ciscenje-hotelov-portoroz`, `/storitve` | `Home.jsx`, `index.html`, `services.js` (`hotel-housekeeping`), `FAQ.jsx` |
| **Housekeeping staff** | `sobarice za hotele`, `zagotavljanje sobaric`, `hotelsko osebje` | `/sobarice-za-hotele`, `/storitve`, `/o-nas` | `services.js` (`hotel-housekeeping`, `seasonal-housekeeping`), `Home.jsx`, `FAQ.jsx` |
| **Subcontracting** | `podizvajalec za čiščenje`, `podizvajalske storitve čiščenja` | `/podizvajalec-za-ciscenje`, `/storitve` | `services.js` (`flexible-subcontracting`), `Home.jsx`, `blogPosts.js` |
| **Commercial cleaning** | `čiščenje poslovnih prostorov`, `profesionalno čiščenje podjetij` | `/ciscenje-poslovnih-prostorov`, `/ciscenje-poslovnih-prostorov-maribor`, `/storitve` | `services.js` (`business-and-office-cleaning`), `Home.jsx`, `About.jsx`, `Contact.jsx` |
| **Outsourcing** | `zunanje izvajanje čiščenja`, `pogodbeno čiščenje` | `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/o-nas` | `Home.jsx`, `services.js`, `FAQ.jsx`, `Blog.jsx` |
| **Tourist accommodation** | `čiščenje apartmajev`, `čiščenje turističnih nastanitev` | `/ciscenje-apartmajev-bled`, `/ciscenje-hotelov-portoroz`, `/storitve` | `services.js` (`temporary-support`, `seasonal-housekeeping`), `Home.jsx`, `About.jsx` |
| **Negative / Excluded Consumer Keywords** | *AVOID:* `čiščenje stanovanj`, `čiščenje hiš`, `čiščenje na domu`, `osvežitev vašega doma` | **Excluded site-wide** | Removed from `About.jsx` and excluded from all metadata, alt tags, and new copy |

**Verified Location Targets Mapped:**  
- **Primary Dedicated Pages:** `Ljubljana`, `Bled`, `Portorož`, `Maribor`  
- **Verified Regional/Contextual Mentions (from `services.js`):** `Kranjska Gora`, `Bohinj`, `Koper`, `Piran`, `Celje`, `Kranj`

---

## 5. PAGE-LEVEL SEO PLAN (EXISTING & NEW PAGES)

### 5.1 Existing Pages

| Page URL | Proposed SEO Title (`<title>`) | Proposed Meta Description | Primary Keyword | Secondary Keywords | H1 Recommendation | H2 Recommendations | Internal Linking Recommendations |
|---|---|---|---|---|---|---|---|
| `/` | `Claviro Cleaning \| Čiščenje hotelov in poslovnih prostorov v Sloveniji` | `Claviro Cleaning zagotavlja profesionalno čiščenje hotelov, sobarice za hotele, podizvajalske storitve čiščenja in čiščenje poslovnih prostorov po vsej Sloveniji.` | `čiščenje hotelov` | `hotelsko čiščenje`, `čiščenje poslovnih prostorov`, `sobarice za hotele`, `podizvajalec za čiščenje` | Keep existing visual H1 (`Profesionalno čiščenje za podjetja in hotele`) | Preserve existing H2s (`Dobrodošli pri Claviro Cleaning...`, `Prilagojene rešitve za vsak objekt`, `Zakaj izbrati naše storitve?`, `Poslanstvo podjetja...`, `Kaj o naših storitvah pravijo hotelski partnerji`, `Aktualne novice in strokovni nasveti`, `Potrebujete zanesljivo ekipo za vaše prostore?`) | Contextual in-prose `<Link>` anchors to `/ciscenje-hotelov-ljubljana`, `/sobarice-za-hotele`, `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/storitve`, `/kontakt` |
| `/o-nas` | `O nas \| Claviro Cleaning — Hotelsko čiščenje in zunanje izvajanje čiščenja` | `Spoznajte Claviro Cleaning — strokovnega partnerja za hotelsko čiščenje, zagotavljanje sobaric, pogodbeno čiščenje poslovnih prostorov in turističnih nastanitev.` | `zunanje izvajanje čiščenja` | `profesionalno čiščenje podjetij`, `hotelsko osebje`, `pogodbeno čiščenje`, `čiščenje turističnih nastanitev` | Keep `O nas` | Keep existing 4 H2s; replace consumer bullets/text with B2B hospitality & commercial equivalents (`Čiščenje apartmajev in turističnih nastanitev`, `Redno vzdrževanje in globinsko čiščenje`) | Link in prose to `/storitve`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-apartmajev-bled`, `/podizvajalec-za-ciscenje`, `/kontakt` |
| `/storitve` | `Storitve \| Čiščenje hotelov, sobarice in poslovno čiščenje — Claviro Cleaning` | `Profesionalne B2B storitve: čiščenje hotelov, sobarice za hotele, podizvajalec za čiščenje, čiščenje poslovnih prostorov in turističnih nastanitev po Sloveniji.` | `hotelsko čiščenje` | `čiščenje poslovnih prostorov`, `podizvajalske storitve čiščenja`, `zagotavljanje sobaric`, `čiščenje apartmajev` | Keep `Storitve` in `PageBanner`; demote `{activeService.title}` from `<h1>` to `<h2>` (identical classes) | `<h2>` `{activeService.title}` + `<h2>` `Vse storitve`; demote subsections to `<h3>` | Update `ServiceCard` to `/storitve#slug`; link `services.js` prose/coverage notes to `/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-bled`, `/sobarice-za-hotele`, `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-apartmajev-bled`, `/ciscenje-hotelov-portoroz`, `/ciscenje-poslovnih-prostorov-maribor` |
| `/pogosta-vprasanja` | `Pogosta vprašanja \| Čiščenje hotelov in poslovno čiščenje — Claviro Cleaning` | `Odgovori na vprašanja o čiščenju hotelov, zagotavljanju sobaric, podizvajalcu za čiščenje in pogodbenem čiščenju poslovnih prostorov v Sloveniji.` | `zagotavljanje sobaric` | `čiščenje hotelov`, `pogodbeno čiščenje`, `čiščenje poslovnih prostorov`, `podizvajalec za čiščenje` | Keep `Pogosta vprašanja` | Keep `Imate vprašanja? Tukaj so odgovori.` & CTA `<h2>`; enrich FAQ answer wording gently with `podizvajanje` / `sobarice` / `Ljubljana, Bled, Portorož, Maribor` | Contextual links in FAQ answers to `/storitve`, `/sobarice-za-hotele`, `/ciscenje-poslovnih-prostorov`, `/podizvajalec-za-ciscenje`, `/kontakt` |
| `/blog` | `Blog in nasveti \| Hotelsko čiščenje, podizvajanje in poslovni prostori` | `Strokovni članki Claviro Cleaning o čiščenju hotelov, organizaciji sobaric v sezoni, podizvajalcih za čiščenje in vzdrževanju poslovnih ter turističnih objektov.` | `hotelsko čiščenje` | `podizvajalske storitve čiščenja`, `sobarice za hotele`, `čiščenje poslovnih prostorov` | Keep `Blog in novice` | Keep `Aktualne novice in strokovne objave` & CTA `<h2>` | Keep existing 3 cards; ensure `BlogPosting` / `Blog` schema & link to `/storitve` and `/kontakt` |
| `/kontakt` | `Kontakt Ljubljana \| Povpraševanje za čiščenje hotelov in podjetij — Claviro` | `Kontaktirajte Claviro Cleaning (Kotnikova ulica 28, 1000 Ljubljana) za čiščenje hotelov, poslovnih prostorov, sobarice ali podizvajalsko sodelovanje: +386 69 803 622.` | `čiščenje poslovnih prostorov` | `čiščenje hotelov`, `podizvajalec za čiščenje`, `Ljubljana` | Keep `Kontakt` | Add `<h2 className="sr-only">Kontaktni podatki podjetja</h2>` above info cards; keep `Pošljite nam vaše povpraševanje` (`<h2>`) | Preserve all verified contact info, form fields, endpoint, WhatsApp, and phones untouched |

### 5.2 Proposed Location & Service Pages (PDF Section 4)

| Target URL | Proposed SEO Title | Proposed Meta Description | Primary Keyword | Secondary Keywords | H1 Recommendation | H2 Recommendations | Internal Linking |
|---|---|---|---|---|---|---|---|
| `/ciscenje-hotelov-ljubljana` | `Čiščenje hotelov Ljubljana \| Hotelske sobarice in gospodinjstvo — Claviro` | `Profesionalno čiščenje hotelov v Ljubljani. Usposobljene hotelske sobarice, dnevna priprava sob, menjava perila in nadzor kakovosti za mestne in poslovne hotele.` | `čiščenje hotelov Ljubljana` | `čiščenje hotelov`, `hotelsko čiščenje`, `hotelske sobarice`, `zunanje izvajanje čiščenja` | `Čiščenje hotelov Ljubljana` | `Celovito hotelsko čiščenje v prestolnici`, `Kaj vključuje čiščenje hotelov v Ljubljani`, `Zakaj hoteli v Ljubljani izberejo Claviro Cleaning`, `Sorodne B2B storitve čiščenja` | `/sobarice-za-hotele`, `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-hotelov-bled`, `/kontakt` |
| `/ciscenje-hotelov-bled` | `Čiščenje hotelov Bled \| Sezonsko hotelsko čiščenje in ekipe — Claviro` | `Zanesljivo čiščenje hotelov na Bledu, v Bohinju in Kranjski Gori. Sezonske in stalne ekipe za hotelsko gospodinjstvo z nadzorom kakovosti.` | `čiščenje hotelov Bled` | `hotelsko čiščenje`, `sobarice za hotele`, `čiščenje turističnih nastanitev` | `Čiščenje hotelov Bled` | `Hotelsko čiščenje na Bledu in na Gorenjskem`, `Sezonska podpora ob visoki zasedenosti`, `Kaj zagotavljamo hotelom na Bledu`, `Sorodne storitve za turizem` | `/ciscenje-apartmajev-bled`, `/sobarice-za-hotele`, `/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-portoroz`, `/kontakt` |
| `/sobarice-za-hotele` | `Sobarice za hotele \| Zagotavljanje sobaric in hotelsko osebje — Claviro` | `Zagotavljanje sobaric za hotele po vsej Sloveniji. Usposobljene hotelske sobarice, nadzorniki nadstropij in hitra zamenjava kadra brez stroškov zaposlovanja.` | `sobarice za hotele` | `zagotavljanje sobaric`, `hotelsko osebje`, `hotelske sobarice`, `zunanje izvajanje čiščenja` | `Sobarice za hotele` | `Zanesljivo zagotavljanje sobaric in hotelskega osebja`, `5-stopenjski izbor in usposabljanje sobaric`, `Katere kadrovske profile zagotavljamo`, `Sorodne storitve za hotelirstvo` | `/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-bled`, `/podizvajalec-za-ciscenje`, `/storitve#hotel-housekeeping`, `/kontakt` |
| `/podizvajalec-za-ciscenje` | `Podizvajalec za čiščenje \| B2B podizvajalske storitve čiščenja — Claviro` | `Zanesljiv podizvajalec za čiščenje v Sloveniji. Podizvajalske storitve čiščenja za čistilna podjetja, hotele in upravljavce poslovnih ter turističnih objektov.` | `podizvajalec za čiščenje` | `podizvajalske storitve čiščenja`, `zunanje izvajanje čiščenja`, `pogodbeno čiščenje` | `Podizvajalec za čiščenje` | `Partnersko sodelovanje s čistilnimi podjetji in hotelirji`, `Prednosti podizvajalskih storitev čiščenja`, `Operativna pokritost po vsej Sloveniji`, `Sorodne B2B storitve` | `/sobarice-za-hotele`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-hotelov-ljubljana`, `/storitve#flexible-subcontracting`, `/kontakt` |
| `/ciscenje-poslovnih-prostorov` | `Čiščenje poslovnih prostorov \| Profesionalno čiščenje podjetij — Claviro` | `Redno in pogodbeno čiščenje poslovnih prostorov v Ljubljani in po Sloveniji. Profesionalno čiščenje pisarn, sejnih sob in poslovnih stavb izven delovnega časa.` | `čiščenje poslovnih prostorov` | `profesionalno čiščenje podjetij`, `pogodbeno čiščenje`, `zunanje izvajanje čiščenja` | `Čiščenje poslovnih prostorov` | `Profesionalno čiščenje podjetij v Ljubljani in po Sloveniji`, `Kaj obsega pogodbeno čiščenje pisarn`, `Zakaj izbrati zunanje izvajanje čiščenja`, `Sorodne storitve za podjetja` | `/ciscenje-poslovnih-prostorov-maribor`, `/podizvajalec-za-ciscenje`, `/ciscenje-hotelov-ljubljana`, `/storitve#business-and-office-cleaning`, `/kontakt` |
| `/ciscenje-apartmajev-bled` | `Čiščenje apartmajev Bled \| Čiščenje turističnih nastanitev — Claviro` | `Profesionalno čiščenje apartmajev na Bledu, v Bohinju in Kranjski Gori za upravljavce turističnih nastanitev. Hitra priprava enot med menjavami gostov.` | `čiščenje apartmajev Bled` | `čiščenje apartmajev`, `čiščenje turističnih nastanitev`, `zunanje izvajanje čiščenja` | `Čiščenje apartmajev Bled` | `Storitve čiščenja za upravljavce apartmajev in nastanitev`, `Priprava enot ob menjavi gostov in sezonska podpora`, `Pokritost na Bledu in na Gorenjskem`, `Sorodne storitve` | `/ciscenje-hotelov-bled`, `/ciscenje-hotelov-portoroz`, `/sobarice-za-hotele`, `/storitve#temporary-housekeeping-support`, `/kontakt` |
| `/ciscenje-hotelov-portoroz` | `Čiščenje hotelov Portorož \| Hotelsko čiščenje na Obali — Claviro` | `Strokovno čiščenje hotelov v Portorožu, Piranu in Kopru. Sezonske ekipe, hotelske sobarice in čiščenje apartmajev ter letovišč na slovenski Obali.` | `čiščenje hotelov Portorož` | `čiščenje hotelov`, `hotelske sobarice`, `čiščenje turističnih nastanitev` | `Čiščenje hotelov Portorož` | `Hotelsko čiščenje za obmorske hotele in letovišča`, `Pripravljenost na poletno turistično sezono na Obali`, `Kje na Obali izvajamo storitve`, `Sorodne storitve` | `/sobarice-za-hotele`, `/ciscenje-hotelov-bled`, `/ciscenje-apartmajev-bled`, `/podizvajalec-za-ciscenje`, `/kontakt` |
| `/ciscenje-poslovnih-prostorov-maribor` | `Čiščenje poslovnih prostorov Maribor \| Podjetja in pisarne — Claviro` | `Redno pogodbeno čiščenje poslovnih prostorov v Mariboru, Celju in na Štajerskem. Zanesljive ekipe za pisarne, salone in poslovne stavbe.` | `čiščenje poslovnih prostorov Maribor` | `čiščenje poslovnih prostorov`, `profesionalno čiščenje podjetij`, `pogodbeno čiščenje` | `Čiščenje poslovnih prostorov Maribor` | `Pogodbeno čiščenje pisarn in poslovnih objektov v Mariboru`, `Prilagodljiv urnik vzdrževanja za štajerska podjetja`, `Storitve v Mariboru, Celju in regiji`, `Sorodne poslovne storitve` | `/ciscenje-poslovnih-prostorov`, `/podizvajalec-za-ciscenje`, `/ciscenje-hotelov-ljubljana`, `/storitve#business-and-office-cleaning`, `/kontakt` |

---

## 6. LOCATION-BASED PAGES ASSESSMENT

Checking all 5 PRD Section 7 preconditions across all 8 PDF URLs:
1. **Do similar pages already exist?** No — `/storitve` is a single tabbed view; `/service/:slug` redirects to `/services#slug`.
2. **Does routing support them?** Yes — React Router v6 `BrowserRouter` + Apache `.htaccess` + `vercel.json` fallback.
3. **Does the business actually serve these locations?** Yes — confirmed in `frontend/src/data/services.js` (`Ljubljana, Bled, Kranjska Gora, Bohinj, Koper, Portorož, Piran, Maribor, Celje, Kranj`).
4. **Is there unique, accurate, non-fabricated content?** Yes — each route is differentiated by target segment (city business hotels vs. alpine seasonal hotels vs. coastal resorts vs. B2B subcontracting partners vs. Ljubljana/Maribor offices vs. multi-unit apartment operators), strictly adhering to verified `services.js` service scopes, `processSteps.js` 5-step vetting, and verified contact info.
5. **Visual/UI Consistency:** Every page reuses `PageBanner`, `SectionHeading`, `CTASection`, `Button`, and the exact Tailwind `#F5EEDC` / `#F8F4EB` / `#0A5463` / `#168B9F` card styling of `Services.jsx` and `About.jsx`, keeping the Navbar and Footer completely unchanged.

---

## 7. BLOG CONTENT PLAN (ALL 20 PDF TOPICS)

Because the site currently lacks a CMS or `/blog/:slug` article views, the following 20 Slovenian topics from the PDF are prepared in `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` (Weeks 1–4 as complete, publication-ready Slovenian articles; remaining 16 as detailed B2B article briefs/outlines) and marked strictly as **DRAFTS (Not Auto-Published)**:

### A. Hotel Cleaning and Housekeeping
1. **Čiščenje hotelov v Sloveniji: zanesljiv partner za hotelske nastanitve** — Focus: `čiščenje hotelov Slovenija` *(Week 1 Priority Draft — Full Article)*
2. **Zunanje izvajanje hotelskega čiščenja: prednosti za hotelirje** — Focus: `zunanje izvajanje čiščenja hotelov`
3. **Sobarice za hotele: kako zagotoviti dovolj osebja v turistični sezoni?** — Focus: `sobarice za hotele`
4. **Profesionalno čiščenje hotelskih sob v Ljubljani in na Bledu** — Focus: `čiščenje hotelskih sob Ljubljana Bled`
5. **Hotelsko čiščenje med visoko sezono: kako organizirati dodatne ekipe?** — Focus: `hotelsko čiščenje sezona`

### B. Cleaning Subcontracting
6. **Podizvajalec za čiščenje v Sloveniji: sodelovanje s čistilnimi podjetji** — Focus: `podizvajalec za čiščenje Slovenija` *(Week 2 Priority Draft — Full Article)*
7. **Iščete zanesljivega podizvajalca za čiščenje v Ljubljani?** — Focus: `podizvajalec čiščenje Ljubljana`
8. **Podizvajalske storitve čiščenja za hotele in poslovne objekte** — Focus: `podizvajalske storitve čiščenja`
9. **Kako lahko čistilna podjetja povečajo zmogljivosti s podizvajalci?** — Focus: `podizvajalci za čistilna podjetja`
10. **Pogodbeno čiščenje za podjetja: fleksibilno poslovno sodelovanje** — Focus: `pogodbeno čiščenje podjetij`

### C. Commercial and Office Cleaning
11. **Čiščenje poslovnih prostorov v Ljubljani: storitve za podjetja** — Focus: `čiščenje poslovnih prostorov Ljubljana` *(Week 3 Priority Draft — Full Article)*
12. **Redno čiščenje pisarn: kaj vključuje pogodbeno sodelovanje?** — Focus: `redno čiščenje pisarn`
13. **Profesionalno čiščenje poslovnih objektov v Sloveniji** — Focus: `profesionalno čiščenje poslovnih objektov`
14. **Zunanje čiščenje ali lastno čistilno osebje: kaj izbrati?** — Focus: `zunanje izvajanje čiščenja podjetij`
15. **Čiščenje poslovnih prostorov v Celju in Mariboru** — Focus: `čiščenje poslovnih prostorov Celje Maribor`

### D. Apartments and Tourism
16. **Čiščenje apartmajev na Bledu: storitve za upravljavce nastanitev** — Focus: `čiščenje apartmajev Bled` *(Week 4 Priority Draft — Full Article)*
17. **Menjava gostov in čiščenje turističnih apartmajev** — Focus: `čiščenje apartmajev menjava gostov`
18. **Čiščenje turističnih nastanitev v Kranjski Gori in Bohinju** — Focus: `čiščenje turističnih nastanitev`
19. **Profesionalno čiščenje apartmajskih kompleksov na Obali** — Focus: `čiščenje apartmajev Portorož`
20. **Zakaj upravljavci več apartmajev potrebujejo zunanjega izvajalca čiščenja?** — Focus: `čiščenje apartmajev za podjetja`

---

## 8. SOCIAL MEDIA CONTENT PLAN (12 TOPICS, SCHEDULE, HASHTAGS & CTA)

All 12 Slovenian social media drafts (formatted for LinkedIn, Facebook, and Instagram) will be prepared in `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` **strictly as drafts for approval** (zero live publishing or account access):

- **12 PDF Topics Included:**
  1. Iščete zanesljivega partnerja za čiščenje hotelov?
  2. Potrebujete dodatne sobarice za vaš hotel?
  3. Podizvajalske storitve čiščenja v Ljubljani
  4. Čiščenje hotelskih sob na Bledu in v okolici
  5. Kako zagotoviti čiste sobe med visoko turistično sezono?
  6. Čiščenje apartmajev za upravljavce turističnih nastanitev
  7. Zakaj podjetja izberejo zunanjega izvajalca čiščenja?
  8. Potrebujete dodatno čistilno ekipo za vaš projekt?
  9. Profesionalno čiščenje poslovnih prostorov v Ljubljani
  10. Hotelsko čiščenje: organizacija dela in standardi kakovosti
  11. Sodelovanje s čistilnimi podjetji kot podizvajalec
  12. Čiščenje turističnih nastanitev v Portorožu in Piranu
- **Four-Week Publishing Schedule (from PDF):**
  - **Week 1 – Hotels:** Blog: *Čiščenje hotelov v Ljubljani* | LinkedIn: *sobarice* | Facebook: *Bled hotels*
  - **Week 2 – Subcontracting:** Blog: *Podizvajalec za čiščenje v Sloveniji* | LinkedIn: *cleaning partners* | Facebook: *extra teams*
  - **Week 3 – Commercial:** Blog: *Čiščenje poslovnih prostorov Ljubljana* | LinkedIn: *outsourcing* | Facebook: *contract cleaning*
  - **Week 4 – Tourism:** Blog: *Čiščenje apartmajev Bled* | LinkedIn: *tourist accommodation* | Facebook: *apartment managers*
- **Suggested Hashtags:** `#ČiščenjeHotelov #HotelskoČiščenje #Sobarice #ČiščenjePoslovnihProstorov #Podizvajalec #ČistilneStoritve #Ljubljana #Bled #Hotelirstvo #TurizemSlovenija #PoslovnoSodelovanje`
- **Verified Slovenian B2B CTA:**
  > **Iščete zanesljivega partnerja za čiščenje?**  
  > Nudimo profesionalne storitve čiščenja hotelov, turističnih nastanitev in poslovnih prostorov ter podizvajalsko sodelovanje s podjetji. Kontaktirajte nas za ponudbo, prilagojeno potrebam vašega podjetja.
- **Compliance Constraints:** No invented testimonials, client names, or unverified numerical metrics; use verified Claviro Cleaning contact channels (`+386 69 803 622`, `040 791 618`, `info.willamscleaning@gmail.com`, `https://www.williamscleaning.si/kontakt`).

---

## 9. TECHNICAL SEO PLAN

1. **Title & Meta Description Management (`SEO.jsx` & `index.html`):**
   - Switch `SEO.jsx` from `useEffect` to `useLayoutEffect` for faster synchronous `<head>` updates during client-side routing.
   - Add `robots` prop (`default: 'index, follow'`, `'noindex, follow'` for 404).
   - Add `ogImageAlt` prop and `twitter:url` / `og:image:width` / `og:image:height` consistency when using default `https://www.williamscleaning.si/og-image.jpg` (2848×1504).
   - Support `@graph` JSON-LD schemas natively via `schemaJson`.
2. **Heading Structure & Semantic HTML Fixes:**
   - `Services.jsx`: Demote `{activeService.title}` `<h1>` to `<h2>` (preserving exact Tailwind font/size classes), demote section `<h2>`s to `<h3>`, promote sidebar `<h3>` (`Vse storitve`) to `<h2>` and `<h4>` (`Potrebujete hotelsko osebje?`) to `<h3>`, and replace nested `<main>` with `<div>`.
   - `Contact.jsx`: Add `<h2 className="sr-only">Kontaktni podatki podjetja</h2>` above the 4 contact cards so `<h3>` headings do not skip `<h2>`.
3. **Image Alt Text:**
   - Fix `HeroCarousel.jsx` to use descriptive `imageAlt` per slide reflecting the actual visual scenes (office floor mopping, hotel bed preparation, Ljubljana glass facade cleaning).
   - Differentiate `Footer.jsx` logo `alt` from `Navbar.jsx` logo `alt`.
   - Add dedicated descriptive `imageAlt` attributes per service in `services.js`.
4. **Canonical URLs:**
   - Explicit `canonical` prop on every route (`Home`, `About`, `Services`, `FAQ`, `Blog`, `Contact`, and all 8 B2B location/service pages) matching `sitemap.xml` exactly (`https://www.williamscleaning.si` + non-trailing-slash path, `/` for home).
   - Ensure `/services` renders with canonical `https://www.williamscleaning.si/storitve`.
   - Update `ServiceCard.jsx` and `Footer.jsx` links from `/services#...` and `/service/...` to `/storitve#...` to eliminate unnecessary redirects.
5. **`sitemap.xml` & `robots.txt`:**
   - Remove the 6 redirecting `/service/*` URLs from `frontend/public/sitemap.xml`.
   - Keep the 6 core routes (`/`, `/o-nas`, `/storitve`, `/pogosta-vprasanja`, `/blog`, `/kontakt`) and add the 8 canonical B2B service/location pages (`/ciscenje-hotelov-ljubljana`, `/ciscenje-hotelov-bled`, `/sobarice-za-hotele`, `/podizvajalec-za-ciscenje`, `/ciscenje-poslovnih-prostorov`, `/ciscenje-apartmajev-bled`, `/ciscenje-hotelov-portoroz`, `/ciscenje-poslovnih-prostorov-maribor`) with `lastmod: 2026-11-30`.
   - Verify `frontend/public/robots.txt` allows `/` and references `https://www.williamscleaning.si/sitemap.xml`.
6. **Structured Data (JSON-LD):**
   - `index.html`: Replace broken `bannerLP1.png` and `main_logo.svg` with verified `https://www.williamscleaning.si/og-image.jpg` and `https://www.williamscleaning.si/logo.png`; emit `@graph` containing `Organization`, `["LocalBusiness", "CleaningService"]` (with verified `areaServed` list of Slovenia + all 10 served cities from `services.js`, NO fabricated ratings/hours), and `WebSite`.
   - Inner pages: Emit `BreadcrumbList` + page-specific `WebPage` / `AboutPage` / `Service` (with `areaServed`) / `FAQPage` / `CollectionPage` / `ContactPage`.
7. **React / Vite Crawlability (`index.html` `#seo-static-content`):**
   - Keep `#seo-static-content` inside `<div id="root">` (zero visual impact once React mounts; zero new dependencies; avoids Apache `DirectorySlash` 301 issues from physical subdirectories).
   - Update `#seo-static-content` copy to incorporate all PDF B2B core keywords, remove any stale references, and add semantic `<nav>` links to all 8 new B2B service/location pages alongside the 6 core routes so non-JS crawlers discover every route immediately from `/`.
   - *Known SPA Limitation Documented:* Because Vite compiles a client-rendered SPA without SSR, direct raw HTTP fetches to inner routes (e.g., `curl /o-nas`) return `dist/index.html` prior to JS hydration; Googlebot executes Wave 2 JS rendering via `SEO.jsx` to read per-route `<title>`, `<meta>`, `<link rel="canonical">`, and JSON-LD.

---

## 10. FILE-LEVEL IMPLEMENTATION PLAN

| File Path | Action | Exact Changes | Reason |
|---|---|---|---|
| `frontend/index.html` | Modify | Fix `og:image`, `twitter:image` -> `og-image.jpg`; fix JSON-LD `logo` -> `logo.png` & `image` -> `og-image.jpg`; expand schema `@graph` (`Organization`, `LocalBusiness`/`CleaningService` with verified `areaServed`, `WebSite`); optimize `<title>`, `<meta description>`, and `#seo-static-content` with B2B keywords & links to all 14 public URLs | Fix 404 meta/schema images, enrich homepage & crawler fallback SEO without altering React UI |
| `frontend/src/components/SEO/SEO.jsx` | Modify | Fix default `ogImage` -> `og-image.jpg`; switch to `useLayoutEffect`; add `robots` & `ogImageAlt` support; update `og:image:alt` & `twitter:url` | Prevent broken OG image across routes, enable `noindex` on 404, faster head sync |
| `frontend/src/data/services.js` | Modify | Add descriptive `imageAlt` per service; enrich B2B keywords naturally (`čiščenje hotelov`, `sobarice za hotele`, `podizvajalec za čiščenje`, `čiščenje poslovnih prostorov`, `čiščenje apartmajev`, `zunanje izvajanje čiščenja`, `pogodbeno čiščenje`) without lengthening card layouts | Align core service data and image alts with PDF B2B strategy |
| `frontend/src/data/b2bLandingPages.js` | Create | Author unique, verified Slovenian B2B data for the 8 PDF service/location pages (`ciscenje-hotelov-ljubljana`, `ciscenje-hotelov-bled`, `sobarice-za-hotele`, `podizvajalec-za-ciscenje`, `ciscenje-poslovnih-prostorov`, `ciscenje-apartmajev-bled`, `ciscenje-hotelov-portoroz`, `ciscenje-poslovnih-prostorov-maribor`) | Provide non-duplicated, factual Slovenian B2B copy, metadata, FAQs, and JSON-LD specs |
| `frontend/src/pages/B2BService/B2BService.jsx` | Create | Create reusable page template using existing `PageBanner`, `SectionHeading`, `CTASection`, `Button`, `SEO`, and existing Tailwind `#F8F4EB`/`#0A5463`/`#168B9F` tokens + `Service` & `BreadcrumbList` JSON-LD + internal cross-links | Render the 8 PDF location/service pages seamlessly in the exact existing UI design system |
| `frontend/src/App.jsx` | Modify | Register the 8 B2B routes (supporting React Router matching cleanly); update `ServiceRedirect` to `/storitve#${slug}`; add `<SEO robots="noindex, follow">` to `NotFound` | Expose indexable B2B routes, eliminate redirect to non-canonical `/services`, prevent 404 indexing |
| `frontend/src/pages/Home/Home.jsx` | Modify | Update `<SEO>` title, description, and `schemaJson`; add subtle contextual internal `<Link>` anchors on existing prose phrases to priority B2B pages; keep layout/design 100% identical | Priority 1 keyword & internal link optimization without visual changes |
| `frontend/src/components/HeroCarousel/HeroCarousel.jsx` | Modify | Add descriptive `imageAlt` per slide reflecting the real image content; preserve exact visual titles, buttons, contact info, and CSS | Accurate, non-repetitive Image SEO |
| `frontend/src/pages/About/About.jsx` | Modify | Update `<SEO>` title, description, and `schemaJson`; replace consumer/garden phrases (`stanovanjskih`, `osvežitev vašega doma`, `Osvežitev domov in stanovanj`, `oskrbo vrtov`) with B2B hospitality/commercial cleaning wording of identical visual length; add contextual `<Link>` anchors | Remove PDF-prohibited consumer terms and add B2B internal links with zero visual shift |
| `frontend/src/pages/Services/Services.jsx` | Modify | Update `<SEO>` title, description, and `Service` + `BreadcrumbList` JSON-LD; fix double `<h1>` (`{activeService.title}` -> `<h2>`), heading hierarchy (`h2`->`h3`, sidebar `h3`->`h2`, `h4`->`h3`), nested `<main>` -> `<div>`, and `activeService.imageAlt`; add contextual internal links | Fix HTML semantics/heading bugs and optimize main Services route |
| `frontend/src/pages/FAQ/FAQ.jsx` | Modify | Update `<SEO>` title, description, and combined `FAQPage` + `BreadcrumbList` JSON-LD; gently enrich FAQ answers with B2B keywords & contextual internal links | Strengthen B2B semantic relevance and internal linking without altering UI |
| `frontend/src/pages/Blog/Blog.jsx` | Modify | Update `<SEO>` title, description, and `CollectionPage` + `BreadcrumbList` JSON-LD | Optimize `/blog` head metadata and structured data without auto-publishing drafts |
| `frontend/src/pages/Contact/Contact.jsx` | Modify | Update `<SEO>` title, description, and `ContactPage` + `BreadcrumbList` JSON-LD; add `<h2 className="sr-only">` above contact info cards; leave all contact info, links, WhatsApp, and `ContactForm` completely untouched | Fix heading skip and strengthen Ljubljana B2B contact metadata safely |
| `frontend/src/components/Footer/Footer.jsx` | Modify | Update the 5 service links from `/service/<slug>` to `/storitve#<slug>` (zero visual change); differentiate footer logo `alt` from Navbar logo `alt` | Eliminate internal redirect hops and duplicate logo alt text |
| `frontend/src/components/ServiceCard/ServiceCard.jsx` | Modify | Update `targetUrl` from `/services#${serviceSlug}` to `/storitve#${serviceSlug}` | Point service cards directly to canonical `/storitve` route |
| `frontend/public/sitemap.xml` | Modify | Replace 6 redirecting `/service/*` URLs with the 8 canonical B2B service/location URLs; update `lastmod` to `2026-11-30` | Ensure valid, canonical, 200-OK indexable sitemap URLs only |
| `content-drafts/BLOG_CONTENT_DRAFTS_SI.md` | Create | Full Slovenian drafts for Weeks 1–4 + structured outlines/focus keywords for all 20 PDF blog topics | Deliver PDF Priority 4 blog plan cleanly without altering live site UI |
| `content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md` | Create | All 12 Slovenian social media drafts (LinkedIn, Facebook, Instagram) + 4-week schedule + hashtags + B2B CTA | Deliver PDF Priority 5 social plan strictly as unposted drafts |
| `SEO_IMPLEMENTATION_REPORT_EN_SI.md` | Create | Final bilingual English + Slovenian report covering Sections A–H / 1–10 | Complete documentation & audit trail |

**Explicitly Untouched Files:** `backend/*`, `ContactForm.jsx`, `Navbar.jsx`, `CTASection.jsx`, `PageBanner.jsx`, `SectionHeading.jsx`, `Button.jsx`, `BlogCard.jsx`, `ReviewCarousel.jsx`, `TestimonialCard.jsx`, `ImagePlaceholder.jsx`, `testimonials.js`, `processSteps.js`, `blogPosts.js`, all `.css` files, `tailwind.config.js`, `.htaccess`, `vercel.json`, `package.json`.

---

## 11. RISK ASSESSMENT & MITIGATION

| Risk | Impact | Mitigation |
|---|---|---|
| **Visual UI Regression** | Unintended layout shift, height change, font or color alteration on existing pages | Zero CSS modifications; zero layout/component restructuring; replacement copy in `About.jsx` matched to same character length; capture & compare before/after desktop & mobile screenshots via headless Edge. |
| **Broken Contact Form / Contact Details** | Lost B2B leads or altered phone/email/WhatsApp/reCAPTCHA | Do not touch `backend/*`, `ContactForm.jsx`, phone numbers (`+386 69 803 622`, `040 791 618`), email (`info.willamscleaning@gmail.com`), WhatsApp link, or social URLs; verify via explicit diff/grep check before and after. |
| **Duplicate Content Across Location Pages** | Search engines filtering out thin or cloned city pages | Write distinct B2B use cases, regional hotel/office context, specific service inclusions, and tailored FAQ items per city/service; keep `index` only on substantive pages. |
| **Trailing-Slash / Canonical Conflict** | Split indexing between `/slug` and `/slug/` | Enforce explicit non-trailing-slash `canonical` matching `sitemap.xml` on every route, while allowing React Router v6 to resolve both `/slug` and `/slug/` cleanly; avoid subdirectories in `dist/` that could trigger Apache `DirectorySlash` 301s. |
| **Unverified Claims or Fake Metrics** | Violation of E-E-A-T and PRD accuracy rules | Zero invented credentials, opening hours, ratings, testimonials, or unconfirmed cities; use only facts present in `services.js`, `processSteps.js`, `Contact.jsx`, and `index.html`. |
| **Auto-Publishing Unapproved Content** | Live site polluted with unreviewed blog cards or unauthorized social posts | Keep all 20 blog topics and 12 social posts in `content-drafts/*.md` as clearly labeled drafts; leave `blogPosts.js` and social accounts untouched. |

---

## 12. TESTING PLAN

1. **Git Safety Branch:** Create and switch to a dedicated SEO branch (`git checkout -b seo/b2b-slovenia-implementation`) before modifying any tracked files (preserving untracked `frontend/public/og-image.jpg`).
2. **Baseline Screenshots (Before):** Serve current production build locally (`npm run build` + `vite preview`) and capture desktop (`1440×900`) and mobile (`390×844`) screenshots of `/`, `/o-nas`, `/storitve`, `/pogosta-vprasanja`, `/blog`, `/kontakt`.
3. **Post-Edit Build & Validation:**
   - Run `npm run build` inside `frontend/` (and root `npm run build`) to confirm zero Vite/Rollup errors.
   - Verify no broken image references (`og-image.jpg`, `logo.png`, all `.webp` files exist in `frontend/public/`).
   - Serve built `dist/` locally and test all 14 routes + `/services` + `/service/hotel-housekeeping` redirect + `/unknown-404` route in headless Chromium/Edge.
   - Inspect rendered DOM `<head>` (`title`, `meta[name="description"]`, `meta[name="robots"]`, `link[rel="canonical"]`, `og:*`, `twitter:*`, `script[type="application/ld+json"]`), `<h1>` count (= 1 per route), heading order, broken links, and browser console errors.
   - Verify `sitemap.xml` XML validity and URL consistency, plus `robots.txt`.
   - Verify all phone, email, WhatsApp, social, and form endpoint (`ContactForm.jsx` + `backend/*`) strings are 100% identical pre vs. post.
4. **Visual Comparison (After):** Capture after-screenshots at exact same viewports (`1440×900` & `390×844`) across all 6 existing pages plus representative new B2B pages and visually inspect every pair to verify zero UI/layout/theme drift.

---

## 13. FINAL REPORTING PLAN

Deliver `SEO_IMPLEMENTATION_REPORT_EN_SI.md` in **both English and Slovenian**, containing:
- **A / 1. Summary & PDF Analysis:** Inspected assets, issues discovered, implemented improvements, deferred draft items (and why).
- **B / 2–3. Exact File-by-File Changes Table:** `File Path | Previous State | Change Made | Reason` covering every created/modified file accurately.
- **C / 4. Page-by-Page SEO Table:** `Page URL | Previous Title | New Title | Previous Description | New Description` with exact observed values.
- **D / 5–7. Contact Verification & Keyword Implementation:** Pre/post verification of emails, phones, WhatsApp, form recipients, and keyword placement map.
- **E / 6. Technical SEO Checklist:** Actual status (`Completed`, `Already correct`, `Not applicable`, `Not completed`) for all 12 items.
- **F / 8. Visual Verification:** Before-and-after screenshot comparison summary confirming preserved UI, theme, colors, typography, and responsiveness.
- **G / 9. Content & Testing Status:** Clear separation between live optimized/created pages vs. unposted blog/social drafts, plus exact build, DOM, console, and link validation outputs.
- **H / 10. Final Result & Pending Tasks:** Clear summary and next steps requiring user approval (e.g., approving blog/social drafts, setting up Google Search Console / indexing).
