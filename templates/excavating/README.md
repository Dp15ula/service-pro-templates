# Template: Excavating — Golden Arm Excavating
**Service Pro Templates · bizScAIle Platform**

---

## Overview

A production-quality, fully responsive website template for an **excavating and earthwork contractor** business. Built for the bizScAIle AI Website Generator — designed so the AI can swap out the business config (name, phone, services, colors, testimonials, areas) while keeping the layout and design intact.

**Demo Business:** Golden Arm Excavating · Bridgeville, PA  
**Tagline:** Built on Strength. Grounded in Quality.

---

## Design References

Researched award-winning contractor and trade service websites before building:

1. **Dribbble — Excavation/Construction Site Designs**
   - Heavy machinery/earth-tones palettes (deep navy + gold) for authority and trust
   - Full-viewport hero with diagonal accent panels (inspired by heavy construction brands)
   - Large counter stats in dark bars create instant authority signals

2. **Land-book — Service Industry Templates**
   - Alternating white/gray section rhythm for visual breathing room
   - Card-hover micro-interactions with border-top accent reveals
   - Split-panel "About" layouts (image + content) seen across premium service sites

3. **Awwwards — Construction / Trades**
   - Floating stat badges anchored to hero section (used in premium SaaS + service sites)
   - Numbered process timelines with connector lines
   - Fixed floating CTA phone button for mobile (industry standard conversion tool)

**Design Decisions:**
- Gold (#D4A017) chosen as primary — communicates quality, durability, premium craftsmanship
- Dark secondary (#2C3E50) gives the site weight and seriousness expected from a heavy contractor
- Orange accent (#E67E22) used for urgency CTAs (emergency contact, process highlights)
- Grid pattern overlays on hero give industrial depth without needing real photography

---

## File Structure

```
templates/excavating/
├── index.html          # Main page (all sections, semantic HTML5)
├── css/
│   └── style.css       # Complete stylesheet — CSS custom properties for theming
├── js/
│   └── main.js         # Interactive features — pure JS, no dependencies
└── README.md           # This file
```

---

## Sections Included

| # | Section | Notes |
|---|---------|-------|
| 1 | **Sticky Navigation** | Transparent on hero → solid dark on scroll. Mobile hamburger. |
| 2 | **Hero** | Full-viewport, animated eyebrow, headline, dual CTA, trust items, floating badges |
| 3 | **Trust Bar** | 4 animated counters (years, projects, rating, licensed) |
| 4 | **Services Grid** | 10 service cards with hover animations, icon, desc, CTA link |
| 5 | **About** | Split layout: image block with experience badge + feature list + trust badges |
| 6 | **Process** | 4-step numbered timeline with connector line |
| 7 | **Gallery** | 5-item grid with before/after labels, hover overlays, lightbox |
| 8 | **Testimonials** | 6 reviews (star ratings, featured card, overall rating banner) |
| 9 | **Service Area** | Map placeholder + county/city listing with pill tags |
| 10 | **CTA Banner** | Full-width gold gradient with dual action buttons |
| 11 | **Contact Form** | Validated form: name, phone, email, service dropdown, address, message |
| 12 | **Footer** | Logo, services list, company links, hours, license info, social icons |
| 13 | **Float Call Button** | Sticky mobile phone CTA (appears after hero scroll) |

---

## Customization Guide

### Colors (in `css/style.css` `:root`)

```css
--primary:    #D4A017;  /* Brand gold — swap for any brand color */
--secondary:  #2C3E50;  /* Dark blue-gray — headings, nav background */
--accent:     #E67E22;  /* Orange — urgency CTAs, emergency contact */
```

### Business Data (in `index.html`)

Search & replace these placeholders when customizing per client:

| Placeholder | Replace With |
|-------------|-------------|
| `Golden Arm Excavating` | Client company name |
| `Bridgeville, PA` | Client city/state |
| `Built on Strength. Grounded in Quality.` | Client tagline |
| `(412) 555-0123` | Client phone number |
| `+14125550123` | Client phone (tel: href, E.164 format) |
| `info@goldenarmexcavating.com` | Client email |
| `Est. 2006` | Client founding year |
| `18+` / `18` | Years in business |
| `800+` | Projects completed |
| `127` | Review count |
| `PA-087342` | License number |
| `Bridgeville, PA 15017` | Full address |

### Service Cards

Add/remove/edit `<article class="service-card">` elements inside `.services__grid`.
Each card needs: `.service-card__icon` (emoji), `.service-card__title`, `.service-card__desc`, `.service-card__link`.

### Testimonials

Edit `<article class="testimonial-card">` elements.
Add `class="testimonial-card--featured"` to highlight one (renders with dark background).

### Service Area Cities

Edit the `.service-area__county` blocks. Each county gets a `.service-area__county-name` and a set of `.service-area__city` pill tags.

### Images

All image placeholders use gradient blocks with emoji icons. Replace with real `<img>` tags:

```html
<!-- Replace the .about__img-main div with: -->
<img src="images/crew-on-site.jpg" alt="Golden Arm Excavating crew" 
     class="about__img-main" style="object-fit:cover;" />
```

Recommended image slots:
- `images/hero-bg.jpg` — Hero background (1920×1080+, dark overlay applied via CSS)
- `images/about-crew.jpg` — About section (800×600)
- `images/gallery-*.jpg` — Gallery items (5 images, 800×600 each)

### Schema.org (SEO)

Update the JSON-LD block in `<head>` with real business data before going live:
- `name`, `telephone`, `email`, `url`
- `address` (full postal address)
- `geo` (latitude/longitude)
- `openingHoursSpecification`
- `aggregateRating` (pull from actual Google review data)

---

## JavaScript Features

All in `js/main.js` — zero dependencies, vanilla JS only.

| Feature | How It Works |
|---------|-------------|
| Sticky nav | Scroll listener adds `.scrolled` class at 60px |
| Mobile menu | Hamburger toggles `.open` on `.nav__mobile`, locks body scroll |
| Scroll reveal | `IntersectionObserver` on `.fade-in`, `.fade-in-left`, `.fade-in-right` |
| Counter animation | `IntersectionObserver` triggers eased number increment on `[data-count]` |
| Form validation | Real-time `blur` validation + submission feedback (simulated) |
| Gallery lightbox | Click-to-expand overlay for gallery items |
| Testimonial carousel | Mobile swipe (touchstart/touchend) with dot nav auto-advance |
| Float call button | Appears after 50% hero scroll, hides near contact section |
| Active nav highlight | `IntersectionObserver` on sections updates nav link colors |
| Smooth scroll | `scrollIntoView` with nav height offset on anchor clicks |

---

## Accessibility

- Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- All images have descriptive `alt` attributes
- Decorative elements marked `aria-hidden="true"`
- `aria-label` on nav, buttons, form elements
- `aria-required="true"` on required form fields
- Form errors announced to screen readers
- `role="list"` / `role="listitem"` for non-`<ul>` lists
- Contrast ratios: all text ≥ 4.5:1 against backgrounds
- Focus styles preserved (browser defaults — augment with `:focus-visible` for production)
- `prefers-reduced-motion` — consider adding `@media (prefers-reduced-motion: reduce)` to disable animations for users who prefer it

---

## Performance Notes

- **Zero external dependencies** — no CDN fonts, no jQuery, no icon libraries
- System font stack loads instantly
- CSS custom properties enable runtime theming without extra JS
- IntersectionObserver defers animations until elements are in view
- Gradient image placeholders are CSS-only (0 HTTP requests)
- Total asset size (no real images): ~130KB unminified, ~50KB minified+gzipped

**Production optimizations before launch:**
1. Minify `style.css` and `main.js`
2. Add real photography (WebP format, lazy loading)
3. Add `loading="lazy"` to below-fold images
4. Enable gzip/Brotli on server
5. Add `Cache-Control` headers for static assets

---

## bizScAIle AI Integration Notes

When the AI generates a new client site from this template:

1. **Config values** (name, phone, tagline, services) → Global search & replace in `index.html`
2. **Colors** → Update 3 CSS custom property values in `:root`
3. **Services list** → Add/remove `<article class="service-card">` elements
4. **Testimonials** → Replace with AI-generated or real reviews from client intake
5. **Service area** → Update county/city lists from client's coverage zone input
6. **Stats** → Pull from client intake form (years in business, project count)
7. **Schema.org** → Auto-populate from client business profile data

This template is designed so all customization points are clearly marked and localized — no hunting through deeply nested component logic.

---

*Template authored: 2026-03-10 · Service Pro Templates v1.0 · bizScAIle Platform*
