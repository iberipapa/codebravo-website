# Design Document

## Overview

A statically generated Next.js (App Router) site deployed on Vercel Hobby. All content comes from typed data modules in `src/content/`. Those modules feed three outputs: the React pages, JSON-LD structured data, and the machine-readable files (`llms.txt`, `llms-full.txt`, per-page Markdown). One source of truth keeps humans, bots and agents consistent (Requirements 5.3, 8.2, 8.3, 8.7).

## Stack

| Concern    | Choice                                                                         | Reason                                                                   |
| ---------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Framework  | Next.js 16, App Router, React 19, TypeScript strict                            | Matches the `fe-code-bravo` app; static generation; metadata API         |
| Styling    | Tailwind CSS 4 with CSS variable design tokens                                 | Small CSS, dark/light themes                                             |
| Animation  | CSS keyframes and CSS scroll-driven animations, small React state for the tour | No animation library, content visible without JS, reduced-motion support |
| Charts     | Hand-written SVG components                                                    | No chart library, small JS, accessible by construction                   |
| Validation | `zod` shared by client form and API route                                      | Same schema both sides (Req 6.2)                                         |
| Tests      | Vitest + Testing Library                                                       | Unit tests for data, SEO output and API route                            |
| Lint       | Biome                                                                          | Matches the backend repo                                                 |
| Fonts      | `next/font` self-hosted (Inter, JetBrains Mono)                                | No third-party requests                                                  |
| Hosting    | Vercel Hobby, domain `codebravo.ng`                                            | Req 11                                                                   |

## Architecture

```mermaid
flowchart LR
  subgraph Content[src/content - typed data]
    O[offerings] --- P[plans] --- F[faq] --- S[sectors] --- D[demo-sample]
  end
  Content --> Pages[App Router pages - static HTML]
  Content --> LD[JSON-LD builders]
  Content --> LLM[llms.txt, llms-full.txt, *.md routes]
  Pages --> Vercel[(Vercel CDN)]
  LD --> Pages
  LLM --> Vercel
  Form[Lead form - client] -->|POST JSON| API[/api/lead - only serverless fn/]
  API -->|server-side key| Mail[Email provider API]
```

## Routes

| Path                                                                      | Purpose                                                                                                             |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/`                                                                       | Hero, audience, feature overview, Demo_Tour teaser, charts, modules, pricing teaser, FAQ teaser, CTA                |
| `/features`                                                               | Domains in detail (workforce, activities, logistics, intelligence, communications, subscriptions)                   |
| `/modules`                                                                | HazMat, K9, Lost Person, Flood                                                                                      |
| `/solutions/[sector]`                                                     | One page per sector (statically generated via `generateStaticParams`)                                               |
| `/how-it-works`                                                           | Onboarding steps, Four-Gate explorer, multi-tenancy, support sessions                                               |
| `/demo`                                                                   | Full Demo_Tour                                                                                                      |
| `/pricing`                                                                | Plans and comparison table                                                                                          |
| `/security`                                                               | Security and data-protection statement                                                                              |
| `/faq`                                                                    | FAQ                                                                                                                 |
| `/contact`                                                                | Lead_Form                                                                                                           |
| `/privacy`, `/terms`                                                      | Legal pages                                                                                                         |
| `/api/lead`                                                               | POST only; the sole serverless function                                                                             |
| `/llms.txt`, `/llms-full.txt`, `/<path>.md`                               | Machine-readable output (static route handlers). One rewrite `/:path+.md` to `/md/:path+` serves the Markdown twins |
| `/sitemap.xml`, `/robots.txt`, `/humans.txt`, `/.well-known/security.txt` | Generated                                                                                                           |
| `/opengraph-image`                                                        | Generated social image per route using `ImageResponse`                                                              |

## Components

- **Layout**: `Header` (sticky, mobile drawer using a `<dialog>`-based menu with focus trap), `Footer`, `SkipLink`, `ThemeToggle` (CSS variables, `prefers-color-scheme` default, stored in `localStorage`).
- **Hero**: Animated incident "radar" SVG (pulsing pings over a stylised Lagos map outline, CSS animation only).
- **DemoTour**: State machine `{step, playing}` with six steps. Each step renders a scene component (Incident, Notify, Availability, Equipment, Cost, Report). Controls: play/pause, prev/next, step dots. Autoplay interval 3.5 s, paused on hover/focus and when off screen (IntersectionObserver). Reduced motion: no autoplay, no transitions.
- **FourGateExplorer**: Four toggle switches (`role="switch"`) and a result badge. Pure function `evaluateGates(state) → {granted, firstFailedGate}` shared with tests.
- **Charts**: `LineChart`, `BarChart`, `DonutChart`, each takes typed data, draws SVG with `pathLength` stroke animation driven by CSS `animation-timeline: view()` where supported (final state otherwise), provides `<title>`, `<desc>` and a visually hidden `<table>`.
- **ArchitectureDiagram**: SVG layered diagram (apps → domains/specialists → platform) generated from `content/architecture.ts`; nodes are focusable with tooltips.
- **PricingTable**: Semantic `<table>` with `scope` attributes, wrapped in a scroll container with `tabindex="0"` and an accessible label.
- **LeadForm**: Client component; uses `zod` schema from `src/lib/lead-schema.ts`, honeypot field hidden with CSS and `aria-hidden`, `fetch('/api/lead')`, status region with `aria-live="polite"`.
- **JsonLd**: Server component that serialises builder output with `<` escaped as `\u003c`.

## Design System

- Tokens in `globals.css`: `--bg`, `--fg`, `--muted`, `--brand` (signal orange `#F97316`), `--brand-2` (deep navy `#0B1B33`), `--ok`, `--warn`, `--danger`, radius and spacing scale. Both themes checked at ≥ 4.5:1 for text and ≥ 3:1 for UI.
- Type scale fluid with `clamp()`. Max content width 72 rem.
- Motion tokens: durations 150/300/600 ms, one easing curve. A `@media (prefers-reduced-motion: reduce)` override disables all animation and the tour does not autoplay.
- Imagery is SVG only, so there are no image downloads and no layout shift.

## Data Model (`src/content`)

```ts
type Plan = {
  code: 'FREE' | 'PREMIUM' | 'CUSTOM';
  name: string;
  priceNgn: number;
  period: 'MONTH' | 'YEAR';
  limits: { members: number | null; teams: number | null; sites: number | null };
  modules: string[];
  cta: string;
};
type Offering = { slug: string; title: string; summary: string; bullets: string[]; icon: IconName };
type Module = {
  slug: 'hazmat' | 'k9' | 'lost-person' | 'flood';
  title: string;
  summary: string;
  addOn: true;
};
type Sector = { slug: string; title: string; headline: string; useCases: string[] };
type Faq = { q: string; a: string };
```

Plan limits mirror the backend seed (`FREE`: 10/1/1; `PREMIUM`: 100/10/20; `CUSTOM`: unlimited, `null`).

## Search and Agent Optimisation

- `metadata` helper `buildMetadata({title, description, path})` enforces length limits (throws at build time if title > 60 or description > 160) and sets canonical, Open Graph and Twitter.
- JSON-LD builders in `src/lib/jsonld.ts` return plain objects; a unit test validates required fields and that plan prices equal `plans.ts`.
- `llms.txt` follows the llmstxt.org layout: H1, blockquote summary, sections of links to `.md` pages. `llms-full.txt` concatenates all page Markdown.
- `.md` output is produced from the same content modules by `src/lib/markdown.ts`, not by converting HTML.
- `robots.ts` lists named bots with `allow: '/'` and `disallow: '/api/'` and points to the sitemap.
- Pages are fully server-rendered; client components only add interaction, so content exists without JavaScript.

## Security Design

- **Headers** set in `next.config.ts` `headers()` for all routes (list in Req 9.1). CSP: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests`. Next.js emits inline bootstrap scripts on static pages and has no built-in hash generation, while nonces would force dynamic rendering and lose CDN caching. `script-src` therefore allows `'unsafe-inline'`. Mitigations: no third-party scripts, no user-generated content, escaped JSON-LD, `object-src 'none'`, `base-uri 'self'`. Revisit if the site becomes dynamic.
- **Lead endpoint**: `runtime = 'nodejs'`; accepts only `POST` with `application/json` and ≤ 4 KB body; checks `Origin`/`Host` equals the site origin; honeypot non-empty returns 200 and drops the request silently; parses with zod `strict()`; per-IP token bucket (5 per 10 min) held in memory per function instance as a best-effort control (free plan has no shared store; optional Upstash Redis REST adapter behind env vars); sanitises header-injection characters before sending; calls the email provider with `fetch` and a 5 s timeout; logs only a request ID and outcome, never the payload.
- **Secrets**: `LEAD_EMAIL_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` only in Vercel env; `.env.example` has placeholders; `.gitignore` excludes `.env*`.
- **Supply chain**: pinned lockfile, `pnpm audit` in CI, Dependabot, CodeQL, gitleaks workflow.
- **Redirects** in `next.config.ts`: `www` host → apex; Vercel handles HTTP → HTTPS.
- **Privacy**: no cookies except theme preference in `localStorage`. Analytics (optional) is Vercel Web Analytics, which is cookieless; the CSP allow-list is extended only when enabled.

## Performance Budget

Static HTML, SVG-only imagery, self-hosted fonts with `display: swap`, route-level code splitting, `DemoTour` and charts loaded with `next/dynamic` when near the viewport. Budget: ≤ 250 KB gzip JS on `/`, ≤ 1 MB total. Checked with `next build` output and a Lighthouse CI step (mobile preset).

## Testing Strategy

- Unit: `evaluateGates`, `buildMetadata` length rules, JSON-LD builders, markdown generator, plan data invariants, lead schema.
- API: `/api/lead` rejects wrong method, wrong origin, oversize body, invalid input, honeypot; returns 503 when unconfigured; success path with mocked `fetch`.
- Build checks: every route has a unique title and description, `sitemap.xml` lists all routes, no `.env` values in `.next/static`.
- Accessibility: `eslint-plugin-jsx-a11y` rules through Biome a11y rules; manual keyboard pass for DemoTour and menu.

## Repository Layout

```
codebravo-website/
├── .github/workflows/{ci,codeql,secrets}.yml, dependabot.yml
├── .kiro/specs/codebravo-website/{requirements,design,tasks}.md
├── public/{favicon.svg, .well-known/security.txt, humans.txt}
├── src/
│   ├── app/            routes, layout, sitemap, robots, api/lead
│   ├── components/     layout, hero, demo, charts, forms, ui
│   ├── content/        offerings, plans, modules, sectors, faq, demo-sample, architecture
│   └── lib/            metadata, jsonld, markdown, lead-schema, gates, rate-limit, site
├── test/
├── next.config.ts, tsconfig.json, biome.json, vitest.config.ts, vercel.json
└── README.md
```

## Open Data Pipeline

`scripts/sync-data.mjs` (run with `pnpm sync:data`) downloads three open sources and writes derived JSON to `src/data/generated/`: `institutions.json` (753 institutions), `facilities.json` (counts per state and the nearest facilities around each scenario centre, computed with the haversine distance), `locations.json` (states, capitals, zones, LGAs), `lgas.json` (small file for the sign-up form) and `meta.json` (sources, licences, status). Scenario centres live in `scripts/scenario-centres.json`. The generated files are committed, so builds do not depend on the network.

The tertiary institutions API is self-hosted only, so the script reads its CC0 CSV files from GitHub. N-Health has no public proximity API, so the script reads its published facility file and does the proximity search itself.

Use cases are defined in `src/content/usecases.ts` and rendered at `/use-cases/[slug]` with a client `NearbyMap` (square-root radial scale, scaled to the 80th percentile distance). `/coverage` renders a per-state explorer.

## Content Scope

Public pages describe outcomes. Technical internals (architecture diagrams, API responses, gate checks, status codes) are not shown.
