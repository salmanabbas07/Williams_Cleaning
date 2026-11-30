<div align="center">

<img src=".github/assets/hero-banner.svg" alt="Claviro Cleaning — B2B Hotel Housekeeping, Commercial Cleaning & Subcontracting Platform in Slovenia" width="100%" />

<br />

[![React](https://img.shields.io/badge/Frontend-React%2018.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Bundler-Vite%205.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%203-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PHP](https://img.shields.io/badge/Backend-Core%20PHP%208.x-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net/)
[![PHPMailer](https://img.shields.io/badge/Mailer-PHPMailer%206.9-10B981?style=for-the-badge&logo=gmail&logoColor=white)](https://github.com/PHPMailer/PHPMailer)
[![reCAPTCHA](https://img.shields.io/badge/Security-reCAPTCHA%20v2-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://www.google.com/recaptcha)
[![SEO](https://img.shields.io/badge/Technical%20SEO-14%20Canonical%20Routes-0A5463?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.williamscleaning.si/sitemap.xml)
[![Deployment](https://img.shields.io/badge/Deploy-Hostinger%20%7C%20Vercel-123B50?style=for-the-badge&logo=vercel&logoColor=white)](https://www.williamscleaning.si)

<p align="center">
  <b>Vrhunske B2B storitve čiščenja hotelov, zagotavljanja sobaric, podizvajanja in poslovnega čiščenja po vsej Sloveniji</b><br/>
  Production-ready full-stack web platform for <b>Claviro Cleaning</b> (<code>williamscleaning.si</code>)
</p>

[Overview](#-overview) •
[Architecture](#-system-architecture) •
[B2B SEO & Routes](#-b2b-seo-architecture--slovenian-routes) •
[Project Structure](#-project-structure) •
[Quick Start](#-quick-start-guide) •
[Deployment](#-deployment-guide) •
[API Reference](#-api-endpoints) •
[Security](#-security--environment)

</div>

---

## 📌 Overview

**Claviro Cleaning** (`williamscleaning.si`) is a full-stack Slovenian B2B web platform engineered for **hotel housekeeping**, **seasonal housekeeping staffing**, **B2B cleaning subcontracting**, **commercial & office cleaning**, and **tourist apartment management** across Slovenia.

> [!TIP]
> **Zero-Server-Dependency Backend:** The inquiry API runs natively on **Core PHP 8.x** with pre-bundled **PHPMailer** — no Node.js runtime or Composer CLI required on shared hosting (Hostinger Apache), while the frontend builds into an ultra-fast **React 18 + Vite 5** bundle ready for Apache or Vercel.

### ✨ Key Capabilities

| Pillar | Highlights |
| :--- | :--- |
| 🎨 **Brand & UI** | Tailored Slovenian B2B experience in `#F5EEDC` / `#0A5463` / `#168B9F` / `#C5A46D`, smooth hero & partner review carousels, WCAG-conscious contrasts, and responsive mobile drawer navigation. |
| 🔍 **B2B Technical SEO** | 14 canonical indexable URLs (6 core + 8 regional/service B2B landing pages), `@graph` JSON-LD (`Organization`, `LocalBusiness`/`CleaningService`, `Service`, `FAQPage`, `BreadcrumbList`), dynamic Open Graph & Twitter Cards, zero-flash crawler HTML (`#seo-static-content`), and strict 404 `noindex, follow`. |
| 🛡️ **Protected Inquiry Flow** | Client + server validation, **Google reCAPTCHA v2** human verification, file-locked IP rate limiting (`5 requests / 15 min`), XSS & header-injection sanitization, and `10KB` payload caps. |
| ⚡ **Production Performance** | Route-level `React.lazy` code splitting, manual vendor/icon chunking, responsive `-mobile.webp` / `-desktop.webp` hero LCP preloading, non-blocking Google Fonts, and 1-year immutable `.htaccess` caching. |

---

## 🧠 System Architecture

```mermaid
flowchart LR
    A[B2B Visitor / Search Crawler] -->|HTTPS + SPA Rewrite| B[React 18 + Vite 5 SPA]
    B -->|Dynamic Head Tags + JSON-LD| C[SEO Engine: 14 Canonical Routes]
    B -->|Form Submit + reCAPTCHA Token| D[Core PHP 8.x REST API]
    D --> E[RateLimiter: IP File Locks]
    D --> F[Validator + XSS Sanitizer]
    D --> G[Google reCAPTCHA v2 Verify]
    D --> H[PHPMailer 6.9 over Gmail SSL/TLS]
    H -->|HTML + Plain-Text Email| I[Business Inbox]
```

---

## 🎯 B2B SEO Architecture & Slovenian Routes

All public URLs follow a strict canonical structure (`https://www.williamscleaning.si/...`) verified across [sitemap.xml](frontend/public/sitemap.xml) and [robots.txt](frontend/public/robots.txt), serving confirmed Slovenian locations (**Ljubljana, Bled, Kranjska Gora, Bohinj, Koper, Portorož, Piran, Maribor, Celje, Kranj**).

### Core Website Routes
- `/` — Homepage (`Claviro Cleaning | Čiščenje hotelov in poslovnih prostorov`)
- `/o-nas` — Company Overview & 5-Step Staff Vetting System (`AboutPage` + `BreadcrumbList`)
- `/storitve` — Interactive B2B Services Hub (`Service` + `BreadcrumbList`)
- `/pogosta-vprasanja` — B2B Frequently Asked Questions (`FAQPage` + `BreadcrumbList`)
- `/blog` — Industry Insights & Articles Hub (`CollectionPage` + `BreadcrumbList`)
- `/kontakt` — Ljubljana HQ Contact Cards, WhatsApp & Validated Inquiry Form (`ContactPage`)

### Dedicated B2B Service & Regional Landing Pages
| Route | Target B2B Keyword | Primary Focus |
| :--- | :--- | :--- |
| `/ciscenje-hotelov-ljubljana` | `čiščenje hotelov Ljubljana` | City, congress & business hotel housekeeping in Ljubljana |
| `/sobarice-za-hotele` | `sobarice za hotele` | Room attendants, floor supervisors & 5-step vetted hotel staff |
| `/podizvajalec-za-ciscenje` | `podizvajalec za čiščenje` | B2B subcontracting & outsourcing partnerships across Slovenia |
| `/ciscenje-poslovnih-prostorov` | `čiščenje poslovnih prostorov` | Contractual commercial & after-hours office cleaning |
| `/ciscenje-hotelov-bled` | `čiščenje hotelov Bled` | Resort & seasonal hotel housekeeping in Bled, Bohinj & Kranjska Gora |
| `/ciscenje-apartmajev-bled` | `čiščenje apartmajev Bled` | Guest-turnover apartment cleaning for accommodation operators |
| `/ciscenje-hotelov-portoroz` | `čiščenje hotelov Portorož` | Coastal hotels & seasonal resorts in Portorož, Piran & Koper |
| `/ciscenje-poslovnih-prostorov-maribor` | `čiščenje poslovnih prostorov Maribor` | Contractual commercial & office cleaning in Maribor & Celje |

<details>
<summary><b>📄 Related SEO Documentation & Content Drafts in This Repository</b></summary>

- [SEO_IMPLEMENTATION_PRD.md](SEO_IMPLEMENTATION_PRD.md) — Complete 13-section SEO implementation specification & PDF audit checklist.
- [SEO_IMPLEMENTATION_REPORT_EN_SI.md](SEO_IMPLEMENTATION_REPORT_EN_SI.md) — Bilingual English & Slovenian technical implementation report.
- [frontend/update_today.pdf](frontend/update_today.pdf) — Printable A4 executive summary for management (EN & SL).
- [content-drafts/BLOG_CONTENT_DRAFTS_SI.md](content-drafts/BLOG_CONTENT_DRAFTS_SI.md) — 4 full Week 1–4 Slovenian B2B blog articles + 20 editorial outlines *(drafts awaiting approval)*.
- [content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md](content-drafts/SOCIAL_MEDIA_DRAFTS_SI.md) — 12 Slovenian LinkedIn/Facebook/Instagram drafts, 4-week schedule & hashtags *(drafts awaiting approval)*.

</details>

---

## 📁 Project Structure

```text
cleanup/
├── .github/assets/                   # Animated SVG header & footer assets for README
├── content-drafts/                   # Approved-pending Slovenian blog & social drafts (.md)
├── SEO_IMPLEMENTATION_PRD.md         # Master SEO implementation PRD
├── SEO_IMPLEMENTATION_REPORT_EN_SI.md# Bilingual English & Slovenian SEO audit report
├── vercel.json                       # Vercel SPA rewrite configuration
├── package.json                      # Root build script (`npm run build`)
│
├── frontend/                         # React 18 + Vite 5 + Tailwind CSS 3 Application
│   ├── public/
│   │   ├── .htaccess                 # Apache canonical www redirect, SPA fallback & caching
│   │   ├── images/                   # Optimized WebP brand & responsive hero images
│   │   ├── og-image.jpg              # Branded Open Graph social preview (2848×1504)
│   │   ├── logo.png / favicon.*      # Brand icons & Apple touch icon
│   │   ├── robots.txt                # Search crawler directives
│   │   └── sitemap.xml               # Canonical XML sitemap (14 public routes)
│   ├── src/
│   │   ├── components/               # Navbar, Footer, HeroCarousel, SEO, ContactForm, etc.
│   │   ├── data/                     # services.js, b2bLandingPages.js, blogPosts.js, etc.
│   │   ├── pages/                    # Home, About, Services, B2BService, FAQ, Blog, Contact
│   │   ├── App.jsx                   # Lazy-loaded React Router v6 routes + 404 noindex
│   │   ├── index.css                 # Centralized CSS tokens (--website-bg) & Tailwind
│   │   └── main.jsx                  # React DOM entry point
│   ├── index.html                    # Head metadata, @graph JSON-LD & crawler fallback
│   ├── vite.config.js                # Vite build & manual chunking configuration
│   └── update_today.pdf              # Printable bilingual executive SEO report
│
└── backend/                          # Core PHP 8.x REST API Service (No Composer needed)
    ├── config/                       # .env loader, CORS, rate-limit & SMTP config
    ├── controllers/                  # InquiryController.php (reCAPTCHA + email dispatch)
    ├── helpers/                      # RateLimiter.php, Response.php, Validator.php
    ├── routes/api.php                # API router (GET /, GET /api/health, POST /api/inquiry/send)
    ├── services/EmailService.php     # HTML + Plain-Text inquiry email builder
    ├── storage/cache/                # IP-based rate-limit cache files
    └── vendor/                       # Bundled PHPMailer v6.9 + PSR-4 autoloader
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** `v18+` (tested on `v22.x`)
- **PHP** `v8.0+` (XAMPP, Laragon, or standalone PHP CLI)

### 1. Start the PHP Backend API
```bash
cd backend
cp .env.example .env
# Update backend/.env with your Gmail SMTP App Password and RECAPTCHA_SECRET_KEY
php -S localhost:5000 index.php
```
Verify backend health at `http://localhost:5000/api/health`.

### 2. Start the React + Vite Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Set VITE_BACKEND_URL=http://localhost:5000 and VITE_RECAPTCHA_SITE_KEY
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build
From the project root:
```bash
npm run build
```
Generates the optimized bundle inside `frontend/dist/`.

---

## 📧 Gmail SMTP & reCAPTCHA Setup

<details>
<summary><b>Click to expand Gmail App Password & Google reCAPTCHA v2 setup steps</b></summary>

1. **Gmail App Password (`SMTP_PASS`):**
   - Enable **2-Step Verification** on your Google Account (`myaccount.google.com/security`).
   - Open **App passwords**, generate a password for `Claviro Cleaning Website`, remove spaces, and set it as `SMTP_PASS` in `backend/.env`.
2. **Google reCAPTCHA v2:**
   - Register your domain (`williamscleaning.si`, `www.williamscleaning.si`, `localhost`) in the Google reCAPTCHA Admin Console using **reCAPTCHA v2 ("I'm not a robot" Checkbox)**.
   - Set the **Site Key** as `VITE_RECAPTCHA_SITE_KEY` in `frontend/.env`.
   - Set the **Secret Key** as `RECAPTCHA_SECRET_KEY` in `backend/.env`.

</details>

---

## 🌐 Deployment Guide

### Option A: Hostinger (Apache / LiteSpeed Shared Hosting)
1. Upload `backend/` to `public_html/backend/` (or an `api.` subdomain), configure `backend/.env` with `APP_ENV=production` and `FRONTEND_URL=https://williamscleaning.si,https://www.williamscleaning.si`, and ensure `backend/storage/cache/` is writable (`0755` / `0775`).
2. Set `VITE_BACKEND_URL=https://www.williamscleaning.si/backend` (or subdomain URL) and `VITE_RECAPTCHA_SITE_KEY` in `frontend/.env`, then run `npm run build`.
3. Upload the contents of `frontend/dist/` directly into `public_html/` (including `.htaccess` for 301 `www` canonicalization, SPA routing, and 1-year static asset caching).

### Option B: Vercel (Frontend) + External PHP Host (Backend)
- `vercel.json` is pre-configured with `buildCommand`, `outputDirectory: "frontend/dist"`, and SPA `rewrites`.
- Add `VITE_BACKEND_URL` and `VITE_RECAPTCHA_SITE_KEY` in Vercel Project Environment Variables.

---

## 🧪 API Endpoints

All endpoints return `Content-Type: application/json`.

| Method | Route | Purpose |
| :--- | :--- | :--- |
| `GET` | `/` | Service welcome status & endpoint discovery |
| `GET` | `/api/health` | Uptime & health status (`status: "UP"`) |
| `POST` | `/api/inquiry/send` *(alias `/api/inquiry`)* | Validates contact fields + reCAPTCHA token, enforces IP rate limits, sends SMTP inquiry email |

<details>
<summary><b>📦 Sample Request & Response Payloads (<code>POST /api/inquiry/send</code>)</b></summary>

#### Request Body
```json
{
  "name": "Janez Novak",
  "email": "janez.novak@hotel.si",
  "phone": "+386 69 803 622",
  "subject": "hotel-housekeeping",
  "message": "Pozdravljeni, zanimamo se za celovito čiščenje hotelskih sob v glavni sezoni.",
  "captchaToken": "<google_recaptcha_v2_token>"
}
```

#### Success Response (`200 OK`)
```json
{
  "success": true,
  "message": "Your inquiry has been sent successfully."
}
```

#### Rate Limit Exceeded (`429 Too Many Requests`)
```json
{
  "success": false,
  "message": "Prejeli smo preveč povpraševanj iz vašega naslova. Prosimo, poskusite znova čez 15 minut (Too many requests, please try again later)."
}
```

</details>

---

## 🔐 Security & Environment

### Security Protections Built In
- **CORS Allowlist:** Only origins defined in `FRONTEND_URL` are permitted; preflight `OPTIONS` handled cleanly.
- **Dual Rate Limiting:** Global API cap (`100 req / 15 min`) and strict inquiry cap (`5 req / 15 min` per IP) stored via file locks in `backend/storage/cache/`.
- **reCAPTCHA v2 Verification:** Server-side verification against Google `siteverify` API.
- **Sanitization & Guards:** XSS/HTML escaping, email header injection (`\r`, `\n`) blocking, `10KB` payload guard, and `.htaccess` protection blocking public access to `.env` & `.git`.

### Environment Reference
| Scope | Variable | Example / Default |
| :--- | :--- | :--- |
| **Backend** (`backend/.env`) | `APP_ENV` | `production` |
| **Backend** (`backend/.env`) | `FRONTEND_URL` | `https://williamscleaning.si,https://www.williamscleaning.si` |
| **Backend** (`backend/.env`) | `SMTP_HOST` / `SMTP_PORT` | `smtp.gmail.com` / `465` |
| **Backend** (`backend/.env`) | `SMTP_USER` / `SMTP_PASS` | Gmail address / 16-char Google App Password |
| **Backend** (`backend/.env`) | `RECEIVER_EMAIL` | `info.willamscleaning@gmail.com` |
| **Backend** (`backend/.env`) | `RECAPTCHA_SECRET_KEY` | Google reCAPTCHA v2 server secret key |
| **Frontend** (`frontend/.env`) | `VITE_BACKEND_URL` | `https://www.williamscleaning.si/backend` |
| **Frontend** (`frontend/.env`) | `VITE_RECAPTCHA_SITE_KEY` | Google reCAPTCHA v2 client site key |

---

## ❓ Troubleshooting

<details>
<summary><b>1. Direct page refresh returns 404 on Apache / Hostinger</b></summary>

Ensure `frontend/public/.htaccess` was copied into `frontend/dist/.htaccess` and uploaded to `public_html/`. It rewrites non-file SPA routes cleanly to `/index.html`.
</details>

<details>
<summary><b>2. CORS error when submitting the contact form</b></summary>

Confirm `FRONTEND_URL` in `backend/.env` matches the exact browser origin (protocol + `www` / non-`www`), e.g.:
```ini
FRONTEND_URL=https://williamscleaning.si,https://www.williamscleaning.si
```
</details>

<details>
<summary><b>3. "SMTP Error: Could not authenticate"</b></summary>

Gmail blocks standard passwords for SMTP. Turn on **2-Step Verification**, create a **Google App Password**, remove spaces, and set it as `SMTP_PASS` in `backend/.env`.
</details>

---

## 📞 Support & Official Contacts

- 🏢 **Brand:** Claviro Cleaning (`www.williamscleaning.si`)
- 📍 **Address:** Kotnikova ulica 28, 1000 Ljubljana, Slovenija
- 📞 **Phone:** `+386 69 803 622` | `040 791 618`
- 📧 **Email:** [info.willamscleaning@gmail.com](mailto:info.willamscleaning@gmail.com)

<img src=".github/assets/footer-wave.svg" alt="Claviro Cleaning Footer Wave" width="100%" />

<div align="center">
  <sub>Built with precision for <b>Claviro Cleaning</b> &bull; Slovenia B2B Cleaning &amp; Hospitality Platform</sub>
</div>
