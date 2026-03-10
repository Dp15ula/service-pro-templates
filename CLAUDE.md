# Service Pro Templates — Coding Agent Context

## Project Overview
Reusable, professional website templates for service-industry businesses (excavating, landscaping, pool installation, etc.). These templates are designed to plug directly into the **bizScAIle** platform — an AI-powered SaaS that generates customized websites for small businesses. The AI Website Generator in bizScAIle will customize these templates per client.

## Tech Stack (aligned with bizScAIle)
- **Next.js 15** — App Router, RSC (React Server Components)
- **TypeScript** — all code, strict mode
- **Tailwind CSS v4** — utility-first styling with CSS custom properties for theming
- **React 19** — functional components only, no class components
- **No external UI libraries** — custom components, no shadcn/MUI/Chakra (keep templates lightweight)

## Template Structure (per business)
```
templates/{business-type}/
  page.tsx              # Main page component (Next.js App Router)
  components/
    Hero.tsx            # Hero section with CTA
    Navigation.tsx      # Sticky nav with mobile hamburger
    TrustBar.tsx        # Stats/numbers section
    Services.tsx        # Services grid with cards
    About.tsx           # About / Why Choose Us
    Process.tsx         # 4-step process timeline
    Gallery.tsx         # Before/After gallery
    Testimonials.tsx    # Customer reviews with stars
    ServiceArea.tsx     # Areas served
    ContactForm.tsx     # Contact form with validation
    Footer.tsx          # Footer with links/hours/social
  theme.ts              # CSS custom properties & color config (easy swap per client)
  config.ts             # Business-specific data (name, phone, services, testimonials, areas)
  README.md             # Template docs (how to customize, design references)
```

### Config Pattern (critical for bizScAIle integration)
Each template MUST separate data from presentation:
- **config.ts** — exports all business-specific content (company name, phone, services list, testimonials, service areas, hours, tagline). The bizScAIle AI will generate this file per client.
- **theme.ts** — exports color scheme, font choices. AI customizes per brand.
- **Components** — read from config/theme, never hardcode business details.

Example config.ts:
```typescript
export const businessConfig = {
  name: "Golden Arm Excavating",
  tagline: "Built on Strength. Grounded in Quality.",
  phone: "(412) 555-0123",
  email: "info@goldenarmexcavating.com",
  address: "Bridgeville, PA 15017",
  services: [
    { title: "Site Preparation", description: "...", icon: "🏗️" },
    // ...
  ],
  testimonials: [...],
  serviceAreas: [...],
  hours: { weekdays: "7AM - 6PM", saturday: "8AM - 4PM", sunday: "Closed" },
  stats: { yearsInBusiness: 15, projectsCompleted: 500, googleRating: 4.9 },
};
```

## Design Standards — Premium Quality (Dribbble / Land-book Level)

### Design Research (MANDATORY before building)
Before writing any code, use web_search to find 2-3 design references:
- Search Dribbble: `site:dribbble.com {industry} website design`
- Search Land-book: `site:land-book.com {industry} service`
- Search Awwwards: `site:awwwards.com {industry}`
- Use web_fetch to study the top results and extract design patterns
- Document the references in the template's README.md

### Visual Design Principles (inspired by award-winning service sites)
- **Hero section**: Full-viewport height, dramatic gradient or image overlay, large headline (48-72px), subtext + prominent CTA button with hover animation
- **Whitespace**: Generous padding (80-120px section spacing), let content breathe
- **Typography**: System font stack with clear hierarchy — use font-weight and size, not font variety. Headings: bold 700, body: regular 400
- **Cards**: Subtle box-shadow (`0 4px 20px rgba(0,0,0,0.08)`), rounded corners (12-16px), hover lift effect with transition
- **Gradient accents**: Use subtle gradients on CTAs and hero overlays (e.g., `linear-gradient(135deg, var(--primary), var(--secondary))`)
- **Micro-interactions**: CSS transitions on hover states (0.3s ease), button scale on hover, card lift effects
- **Stats bar**: Include a "by the numbers" section (years in business, projects completed, etc.) with large bold numbers
- **Trust signals**: Badges/icons for licensed, insured, bonded, BBB, Google rating
- **Before/After**: Include a before/after gallery section (CSS grid with overlay labels)
- **Process section**: Numbered steps showing how to work with the company (1. Call → 2. Quote → 3. Schedule → 4. Done)
- **Sticky header**: Transparent on hero, solid on scroll (CSS only using scroll-based class toggle in JS)

### Layout Patterns
- **Mobile-first** responsive (375px → 768px → 1440px)
- **CSS Grid** for service cards (auto-fill, minmax(300px, 1fr))
- **Flexbox** for nav, footer, inline elements
- Max content width: 1200px centered
- Hero: full-width, content centered
- Alternating sections: white bg → light gray bg → white bg (visual rhythm)

### Technical Requirements
- Fast loading — no external dependencies, no CDN fonts (use system fonts)
- Accessibility: semantic HTML, ARIA labels, contrast ratios ≥ 4.5:1
- Color scheme: customizable via CSS custom properties
- Smooth scroll behavior via CSS (`scroll-behavior: smooth`)
- Intersection Observer for scroll-triggered fade-in animations
- CSS-only hamburger menu for mobile

### Sections (REQUIRED — in this order)
1. **Sticky Navigation** — logo + links + CTA button (phone number)
2. **Hero** — full-height, gradient overlay, headline + subtext + CTA
3. **Trust Bar** — stats/numbers (years, projects, rating)
4. **Services Grid** — icon + title + description cards with hover effects
5. **About / Why Choose Us** — split layout (text + image placeholder)
6. **Process** — 4-step numbered timeline
7. **Before/After Gallery** — CSS grid with labeled image placeholders
8. **Testimonials** — carousel or grid with star ratings
9. **Service Area Map** — text listing of areas served
10. **Contact Form** — name, phone, email, service dropdown, message + CTA
11. **Footer** — logo, links, hours, phone, license info, social icons

## Conventions
- BEM naming for CSS classes
- All colors/fonts defined as CSS custom properties at :root
- No inline styles
- Form action points to "#" (placeholder)
- Image placeholders use gradient blocks with icon overlays (not boring solid colors)
- Each template includes a README.md with:
  - Design references used
  - Customization guide (colors, copy, images)
  - Screenshot placeholder locations
