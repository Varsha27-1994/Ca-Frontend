# CA Website — Phase-wise Frontend Plan

Mixed design from:
- [Pradip B. Gandhi & Co.](https://www.caahmedabad.com/)
- [Neeraj Bhagat & Co.](https://neerajbhagat.com/)
- [Goyal Mangal & Co.](https://www.cagmc.com/)

**Firm:** Bansal & Co. · **Location:** Delhi · **Font:** Poppins (site-wide)

---

## Phase 0 — Setup ✅
## Phase 1 — Header, Navbar & Hero ✅
## Phase 2 — About & Intro ✅
## Phase 3 — Services Grid ✅
## Phase 4 — Stats, Team & Why Choose Us ✅
## Phase 5 — Testimonials & Gallery ✅

## Phase 6 — Publications, News & Blog ✅
- `BlogSection.jsx`, `Newsletter.jsx`, `data/blogs.js`

## Career Section ✅
- `CareerSection.jsx` (job listings)

## Phase 7 — Contact & WhatsApp ✅
- `ContactSection.jsx` (Call Now / Schedule / Message + captcha + map)
- `WhatsAppModal.jsx`

## Phase 8 — Footer & Legal Pages ✅
- `Footer.jsx`
- `/privacy`, `/terms`, `/disclaimer`

## Phase 9 — SEO Polish ✅
- Open Graph meta tags
- JSON-LD LocalBusiness / AccountingService
- Lazy-loaded gallery/blog images

## Phase 10 — Optional (not built)
International Desk pages, i18n, dark mode, backend form API, dynamic service detail routes

---

### Run
```bash
npm run dev
```

### Customize
- `src/data/siteConfig.js` — firm name, phone, email, address
- `src/data/navigation.js` — menu
- `src/data/blogs.js` — blogs, publications, careers
