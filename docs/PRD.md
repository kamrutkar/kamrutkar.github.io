# PRD — Komal Amrutkar · Frontend Developer Portfolio

| | |
|---|---|
| **Owner** | Komal Amrutkar |
| **Status** | v1 — Draft |
| **Date** | 2026-12-13 |
| **Stack** | Next.js (App Router) · React · TypeScript · Tailwind CSS |

---

## 1. Summary

A personal portfolio website that positions Komal Amrutkar as a **Frontend / UI Engineer** with 7+ years of
experience spanning UI/UX engineering, data-driven interfaces and enterprise application support. The site
should feel modern, sleek and fast, and should itself act as proof of frontend craft (motion, polish,
accessibility, performance).

## 2. Goals

| # | Goal | Measure |
|---|------|---------|
| G1 | Communicate "frontend developer" identity within 5 seconds of landing | Hero headline + role + core stack visible above the fold |
| G2 | Show a credible, chronological career story | Experience timeline with all 5 roles |
| G3 | Make it easy for recruiters / hiring managers to reach out | Contact CTA visible in hero, nav and footer; one-click email |
| G4 | Demonstrate frontend quality | Lighthouse ≥ 95 in Performance, Accessibility, Best Practices, SEO |
| G5 | Easy to keep current | All content lives in one typed data file (`src/data/profile.ts`) |

### Non-goals (v1)
- Blog / CMS integration
- Backend, database or authentication
- Contact form with server-side email delivery (v1 uses `mailto:`)
- Multi-language support

## 3. Audience

1. **Recruiters** — skim in < 60 s: role, years, stack, location, contact.
2. **Hiring managers / engineers** — want depth: what was built, with which tools, and how.
3. **Peers / network** — LinkedIn visitors.

## 4. Content (source: employee information sheet)

> **Privacy rule:** the source document contains sensitive data (SSN, I‑94, visa, DOB, home address,
> phone numbers, salary, supervisor contacts). **None of it is published.** Only name, role, employers,
> dates (month/year), duties, skills and degrees are used.

### 4.1 Identity
- **Name:** Komal Amrutkar
- **Title:** Frontend Developer · UI/UX Engineer
- **Location:** New Jersey / New York area, USA
- **Experience:** 7+ years (since 2016)

### 4.2 Experience (reverse chronological)

| Period | Company | Role | Frontend-relevant highlights |
|---|---|---|---|
| Jan 2025 – Present | Ninth Wave, Inc. (SaaS, New York) | UI/UX Engineer | Builds reusable React / TypeScript UI; owns wireframes, mockups and interface design files; gathers UI/UX requirements with PMs and engineers; enforces design standards; design, code and product reviews |
| Oct 2022 – Dec 2024 | Veracity Software Inc. (client: UBS) | Software Developer | React + TypeScript + Broadridge components for advisory workflows; high-volume AG Grid portfolio views; Redux-Saga / redux-persist / redux-state-sync state |
| May 2022 – Aug 2022 | Populus Media, Inc. (Healthcare AdTech) | Software Development Intern | Built UIs and backend for a Keyword Analytics solution; custom Kibana widgets; migrated widgets into an internal web platform |
| Dec 2017 – Oct 2019 | BMC Software (Enterprise SaaS) | Associate Technical Support Analyst II | Owned debugging of complex frontend issues in BMC Remedy SRM & MyIT (forms, service catalog, UI behavior); workflow customization recommendations |
| Sep 2016 – Dec 2017 | Nityo Infotech (client: BMC Software) | Software Developer Intern | Root-cause analysis and frontend fixes in Remedy SRM / MyIT; roles & permissions configuration |

### 4.3 Education
- **M.S., Information Systems Technology — Internet & Web Page Design**, Wilmington University (2020 – 2022)
- **B.E., Information Technology**, Savitribai Phule Pune University (2011 – 2015)

### 4.4 Skills (grouped)
- **Languages:** JavaScript (ES6+), TypeScript, HTML5, CSS3/SCSS, SQL
- **Frameworks:** React, Next.js, Node.js, Express, Redux, React Query
- **UI/UX:** Wireframing, mockups, interface design systems, design reviews, responsive design, accessibility
- **Data & Visualization:** Elasticsearch, Kibana, dashboards, data visualization
- **Practices:** Agile, CI/CD, AWS cloud development, code reviews, technical documentation

### 4.5 Featured work (case-study cards, derived from real roles)
1. **SaaS UI Component Library** — Ninth Wave (React, TypeScript, reusable components, design standards)
2. **Keyword Analytics & Taxonomy Explorer** — Populus Media (Elasticsearch-powered search UI, custom Kibana widgets)
3. **Advisory Portfolio Management** — UBS via Veracity (React, AG Grid, Redux-Saga)
4. **Enterprise Service Catalog UI fixes** — BMC (Remedy SRM / MyIT forms & catalog)

*Each card: title, context, problem, what I built, stack tags. Links to live demos to be added by owner.*

## 5. Information architecture

Single-page site with anchored sections + sticky nav:

1. **Hero** — name, role, one-line value prop, primary CTA (Contact), secondary CTA (View work), animated gradient backdrop
2. **About** — short bio + quick stats (years, companies, degree)
3. **Skills** — grouped chip grid
4. **Experience** — vertical timeline, expandable highlights
5. **Featured Work** — case-study cards with stack tags
6. **Education**
7. **Contact** — email CTA + LinkedIn link
8. **Footer**

## 6. UX & visual design

- **Theme:** dark-first, near-black background (`#0a0a0f`) with a violet → cyan accent gradient; light-mode toggle.
- **Typography:** Geist Sans (body/headings), Geist Mono (labels, dates, tags).
- **Layout:** max width ~1100px, generous whitespace, 8px spacing grid, glass-style cards with subtle borders.
- **Motion:** fade/slide-in on scroll (IntersectionObserver), hover lift on cards, cursor-follow glow in hero.
  Respect `prefers-reduced-motion`.
- **Responsive:** mobile-first; nav collapses to a menu < 768px.

## 7. Functional requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| F1 | Sticky header with section links and active-section highlight | P0 |
| F2 | Smooth scroll to sections | P0 |
| F3 | Dark / light theme toggle, persisted to `localStorage`, defaults to system | P1 |
| F4 | Scroll-reveal animations, disabled under reduced motion | P1 |
| F5 | Experience timeline renders from data file | P0 |
| F6 | Contact: `mailto:` CTA + copy-email button with toast feedback | P0 |
| F7 | Mobile menu | P0 |
| F8 | SEO metadata, Open Graph tags, favicon | P1 |
| F9 | Downloadable résumé link (`/resume.pdf`, owner supplies file) | P2 |

## 8. Non-functional requirements

- **Performance:** static generation (SSG), no client JS beyond small interactive islands; LCP < 2.0 s.
- **Accessibility:** WCAG 2.1 AA — semantic landmarks, keyboard nav, visible focus, contrast ≥ 4.5:1.
- **Maintainability:** typed content in one file; components small and reusable.
- **Hosting:** deployable to Vercel (zero config) or any static host via `next build`.

## 9. Tech architecture

```
src/
  app/
    layout.tsx        # fonts, metadata, theme script
    page.tsx          # composes sections
    globals.css       # Tailwind + design tokens
  components/
    Nav.tsx  Hero.tsx  About.tsx  Skills.tsx
    Experience.tsx  Projects.tsx  Education.tsx  Contact.tsx  Footer.tsx
    Reveal.tsx  ThemeToggle.tsx  SectionHeading.tsx
  data/
    profile.ts        # single source of truth for content
```

## 10. Milestones

1. PRD sign-off
2. Scaffold + design tokens
3. Sections built from data
4. Motion, theme, responsiveness polish
5. Lighthouse / a11y pass → deploy

## 11. Open questions for owner

- ~~LinkedIn and GitHub URLs?~~ LinkedIn added; no GitHub (by choice).
- Which email to show publicly (personal vs. a dedicated portfolio address)?
- Any personal / side projects with live links to add to Featured Work?
- Résumé PDF to attach?
- Professional headshot (optional)?
