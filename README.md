# Aadya Beauty Parlour & Makeover — Business Website

A responsive, single-page business website built from scratch for a local beauty salon in Thane West, India.

**Live Demo:** https://aadya-beauty-center-makeover.netlify.app/

---

## What I Built

A complete business website for a real client — a beauty salon run by Vaishali Patil. The site serves as a digital brochure: services, price catalogue, portfolio, reviews, and contact — with a mobile-first design and no backend or framework.

Built entirely with **vanilla HTML, CSS, and JavaScript**. No build tools, no npm, no frameworks.

---

## Technical Highlights

### Architecture
- **Single-page, static site** — no backend, no database, no build step
- **3 code files** (`index.html`, `style.css`, `script.js`) — deployable as-is
- **Zero dependencies** — no npm packages, no CDN libraries, no external JS frameworks

### CSS
- **CSS custom properties** (`:root` variables) for theming — colors, shadows, radii, fonts defined once
- **CSS Grid + Flexbox** — responsive layouts without media query overload
- **Mobile-first breakpoints** at 768px and 420px
- **`<details>` / `<summary>`** for native accordions — no JS needed for expand/collapse
- **Custom animations**: scroll reveal, hero entrance stagger, header shrink-on-scroll, WhatsApp pulse
- **`prefers-reduced-motion`** support for accessibility

### JavaScript (vanilla, ~150 lines)
- **Smooth scroll** with sticky-header offset on nav clicks
- **Active nav highlighting** via `scroll` + `offsetTop`
- **Scroll reveal** using `IntersectionObserver` (unobserve after fire — efficient)
- **Counter animation** via `requestAnimationFrame` + ease-out curve
- **Auto slideshow** — `setInterval` + `transform: translateX()`, pauses on hover, touch swipe support
- **Live search filter** for the 13-category price list
- **Auto-added reveal classes** — JS injects animation classes so HTML stays clean

### SVG
- **Radial hub-and-spoke coverage diagram** — hand-coded SVG with `viewBox`, `<line>`, `<circle>`, `<text>`
- **Animated line drawing** using `stroke-dasharray` + `stroke-dashoffset` transitions
- **Sequential node appearance** via CSS `animation-delay` stagger

### SEO & Semantics
- Semantic HTML (`<header>`, `<nav>`, `<section>`, `<footer>`, `<details>`)
- Meta description, viewport, favicon, Open Graph-ready structure
- Descriptive `alt` text on all images

---

## Notable Engineering Decisions

**Why no framework?** — The site is static with no dynamic data. React/Vue would add a build step, bundle size, and complexity for zero benefit. Vanilla HTML/CSS/JS keeps it fast, simple, and deployable by drag-and-drop.

**Why `<details>` for accordions?** — Native HTML accordions work without JavaScript, are keyboard-accessible, screen-reader-friendly, and support multiple-open by default. Building a custom accordion in JS would be more code for less accessibility.

**Why fixed-height slideshow with `object-fit: contain`?** — Earlier I tried adaptive height (JS calculating container height per image). It caused cropping bugs and layout shift. Fixed height + `object-fit: contain` shows the full image always — no crop, no jump, simpler code.

**Why CSS variables?** — The client (my mom) may want color changes. All brand colors live in `:root` — change one value, the whole site updates. No find-and-replace across the stylesheet.

**Why no backend?** — The business doesn't need user accounts, payments, or dynamic content. A static site is faster, cheaper (free hosting), more secure, and easier to maintain. The price list, reviews, and services are hardcoded in HTML — editing one file is simpler than building an admin panel.

---

## What I Learned

- Building for a **real client** (my mom's business) — not a tutorial project
- **Deployment workflow**: local edit → drag folder to Netlify → live in 10 seconds
- **Debugging in DevTools**: computed styles, console diagnostics, `IntersectionObserver` behavior
- **SVG as a design tool** — not just images, but interactive diagrams
- **Client communication**: phased delivery, feedback loop, 2-minute edit cycles
- **Consent & privacy**: client photos excluded from the public repo (see note below)

---

## Project Stats

| Metric | Value |
|---|---|
| Code files | 3 (`index.html`, `style.css`, `script.js`) |
| Lines of CSS (cleaned) | ~1,200 |
| JavaScript | ~150 lines, zero dependencies |
| Frameworks | None |
| Backend | None |
| Build tools | None |
| Hosting | Netlify (free tier, HTTPS) |
| Live sections | 13 (hero, stats, about, certifications, services, slideshow, reviews, word-of-mouth, home-service, prices, FAQ, booking, contact) |
| Price categories | 13, with 100+ line items |
| Photos in slideshow | 12 |

---

## Local Setup

```bash
git clone https://github.com/varunpatil-tech/aadya-beauty-center---makeovers-website.git
cd aadya-beauty-center---makeovers-website
# Open index.html in a browser — or use Live Server in VS Code