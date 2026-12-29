# Requirements Document

## Introduction

The CodeBravo.ng marketing website (domain: `codebravo.ng`) presents the CodeBravo.ng platform to prospective customers, evaluators, AI agents and search bots. The platform is a multi-tenant SaaS for operational team management, emergency readiness, incident response, logistics and specialist operations, built for Nigerian emergency services, security agencies, facility managers, schools, estates, NGOs and industrial operators.

The website explains the offering clearly and briefly, shows how to get started, gives an animated overview demo of the features, lists pricing, and converts visitors into prospects. It is a separate repository from the platform backend (`code-bravo-be`) and the application frontend (`fe-code-bravo`). It is hosted on the free Vercel plan.

Source of offering facts: the platform README, `docs/openapi.yaml`, `docs/INTEGRATIONS.md` and the seed plans (FREE ₦0, PREMIUM ₦150,000/month, CUSTOM unpublished).

## Glossary

- **Website**: The static marketing site served at `codebravo.ng`
- **Visitor**: A human using a browser
- **Crawler**: A search-engine bot (Googlebot, Bingbot) or AI/LLM crawler (GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
- **Agent**: An automated AI agent that reads the Website to answer a user's question
- **Platform**: The CodeBravo.ng SaaS application
- **Specialist_Module**: HazMat, K9, Lost Person or Flood add-on
- **Demo_Tour**: The interactive, animated overview of Platform features
- **Lead_Form**: The form where a Visitor requests a demo or access (becomes a Prospect)
- **CWV**: Core Web Vitals (LCP, INP, CLS)

## Requirements

### Requirement 1: Offering Clarity

**User Story:** As a Visitor, I want to understand what CodeBravo.ng does and who it is for within seconds, so that I can decide whether it fits my organisation.

#### Acceptance Criteria

1. THE Website SHALL show, above the fold on the home page, a one-sentence value proposition, a one-sentence description of the audience and two calls to action ("Request a demo", "See how it works").
2. THE Website SHALL present the core offering as sections covering: Workforce, Activities (incidents, exercises, events), Logistics (equipment, supplies, inspections, repairs), Intelligence (reports, analytics), Communications (SMS, email, WhatsApp), and Subscriptions.
3. THE Website SHALL present the four Specialist_Modules (HazMat, K9, Lost Person, Flood), each with a short description and the fact that it is a paid add-on.
4. THE Website SHALL present sector pages or sections for emergency services, security agencies, facility management, schools and estates, NGOs, and industrial/oil and gas.
5. THE Website SHALL state Nigeria-first positioning and NGN pricing.
6. WHEN a section describes a capability, THE Website SHALL limit its copy to a heading and at most two short sentences, with detail available on a dedicated page.

### Requirement 2: How It Works / Getting Started

**User Story:** As a prospective customer, I want to know how to start using the Platform, so that I know the effort and timeline.

#### Acceptance Criteria

1. THE Website SHALL provide a "How it works" page with the sequence: Request a demo → Validation → Onboarding invitation → Create organisation, teams and sites → Invite members → Run first activity.
2. THE Website SHALL explain the Four-Gate Capability Model in plain language (module deployed, feature flag, organisation entitlement, user permission).
3. THE Website SHALL explain multi-tenancy isolation and the customer-approved Support Session model in plain language.
4. THE Website SHALL provide a FAQ with at least 10 questions, including pricing, data location, security, onboarding time, and supported integrations.

### Requirement 3: Interactive Overview Demo

**User Story:** As a Visitor, I want to see the product working without signing up, so that I can judge its value.

#### Acceptance Criteria

1. THE Website SHALL include a Demo_Tour that animates a representative incident lifecycle: incident created → team on call notified → members confirm availability → equipment assigned → attendance and cost recorded → report generated.
2. THE Demo_Tour SHALL allow play, pause, step forward, step back and direct step selection using keyboard and pointer.
3. THE Demo_Tour SHALL use only static, fictional sample data (based on the seeded demo organisation) and SHALL NOT call any Platform API.
4. WHERE the Visitor has `prefers-reduced-motion: reduce`, THE Demo_Tour SHALL show each step as a static state without autoplay.
5. THE Demo_Tour SHALL remain fully usable at 320 px viewport width.
6. THE Website SHALL include an interactive Four-Gate visual where the Visitor toggles each gate and sees whether access is granted.

### Requirement 4: Graphics and Charts

**User Story:** As a Visitor, I want attractive visuals that make the data and architecture easy to grasp.

#### Acceptance Criteria

1. THE Website SHALL include animated, accessible SVG charts on the home page: response-time trend, equipment readiness by category, and attendance cost by activity type (sample data, labelled as illustrative).
2. THE Website SHALL include an architecture diagram showing domains, specialist modules and platform packages.
3. EVERY chart SHALL provide a text alternative (title, description and data table) available to assistive technology and Crawlers.
4. CHARTS SHALL animate on scroll into view once and SHALL render their final state with no animation under `prefers-reduced-motion`.
5. THE Website SHALL use a consistent design system (colour tokens, type scale, spacing) with a dark and a light theme and meet WCAG 2.2 AA contrast.

### Requirement 5: Pricing

**User Story:** As a buyer, I want transparent pricing so that I can budget.

#### Acceptance Criteria

1. THE Website SHALL show plans FREE (₦0, up to 10 members, 1 team, 1 site), PREMIUM (₦150,000 per month, up to 100 members, 10 teams, 20 sites, all specialist modules) and CUSTOM (unlimited, contact sales). THE Website SHALL NOT publish any price or price range for CUSTOM.
2. THE Website SHALL provide a plan comparison table that is a semantic HTML table on all viewports, scrollable horizontally on narrow screens.
3. THE pricing data SHALL be defined once in a typed data module and reused by the UI, JSON-LD and the `llms.txt` file.

### Requirement 6: Lead Capture

**User Story:** As a prospect, I want to request a demo easily.

#### Acceptance Criteria

1. THE Lead_Form SHALL collect name, work email, organisation, sector, approximate member count and an optional message.
2. THE Website SHALL validate the Lead_Form input on the client and again on the server with the same schema.
3. THE Lead_Form endpoint SHALL apply a honeypot field, a per-IP rate limit, an origin check, a request-size limit and SHALL return generic error messages.
4. THE Lead_Form SHALL deliver the lead to a configured destination (email via provider API, with the key held in a server-side environment variable) and SHALL NOT store personal data on the Website.
5. IF the destination is not configured, THEN THE endpoint SHALL respond with a 503 and the page SHALL show a mailto fallback.
6. THE Website SHALL show a short privacy notice next to the Lead_Form describing use of the submitted data, in line with the Nigeria Data Protection Act 2023.

### Requirement 7: Search Optimisation for Humans

**User Story:** As the business, I want to rank for relevant searches.

#### Acceptance Criteria

1. EVERY page SHALL have a unique `<title>` (≤ 60 characters), meta description (≤ 160 characters), canonical URL, one `<h1>`, and a logical heading hierarchy.
2. THE Website SHALL generate `sitemap.xml` and `robots.txt` from the route list.
3. THE Website SHALL provide Open Graph and Twitter card metadata with a generated site-wide social image.
4. THE Website SHALL render all content as static HTML at build time (no client-only content) so that it is indexable without JavaScript.
5. THE Website SHALL target CWV "good" thresholds: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 on mobile.
6. THE Website SHALL set `lang="en-NG"` and use `hreflang` only for languages that exist.

### Requirement 8: Search Optimisation for Agents and Bots

**User Story:** As an AI agent or search bot, I want structured, machine-readable information about the product.

#### Acceptance Criteria

1. THE Website SHALL publish JSON-LD (schema.org) for `Organization`, `WebSite`, `SoftwareApplication` (with `Offer` per plan), `FAQPage` and `BreadcrumbList` where relevant, validated at build time.
2. THE Website SHALL publish `/llms.txt` (concise index) and `/llms-full.txt` (full plain-text description of offerings, pricing, modules and FAQs), generated from the same data modules as the pages.
3. THE Website SHALL expose each content page also as Markdown at the same path with `.md` appended, generated at build time.
4. THE Website SHALL publish `/.well-known/security.txt` and a `/humans.txt`.
5. THE `robots.txt` SHALL explicitly allow Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot and Google-Extended on public content, disallow `/api/`, and reference the sitemap.
6. THE Website SHALL use semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), descriptive link text and `<time>` elements for dates.
7. THE Website SHALL NOT use cloaking: Crawlers and Visitors receive the same content.

### Requirement 9: Security

**User Story:** As the operator of a platform that handles emergency and security data, I want a website that does not weaken our security posture.

#### Acceptance Criteria

1. THE Website SHALL send these headers on all responses: `Content-Security-Policy` (no `unsafe-eval`; nonce or hash-based script allow-list), `Strict-Transport-Security` (2 years, includeSubDomains, preload), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (deny camera, microphone, geolocation, payment), `X-Frame-Options: DENY` and `frame-ancestors 'none'`, and `Cross-Origin-Opener-Policy: same-origin`.
2. THE Website SHALL load no third-party scripts at runtime other than a privacy-respecting analytics script on an allow-list; fonts and images SHALL be self-hosted.
3. THE Website SHALL contain no secrets in client bundles, and server secrets SHALL be read only from Vercel environment variables.
4. THE Website SHALL redirect `www.codebravo.ng` and HTTP to `https://codebravo.ng`.
5. THE repository SHALL run dependency audit, secret scanning and CodeQL in CI, and Dependabot SHALL be enabled.
6. THE Website SHALL NOT expose any internal API URL, tenant ID, or real customer data; the demo data SHALL be fictional.
7. THE Website SHALL NOT ship the "Sign in" action as an embedded login form; it SHALL link to the application's hosted sign-in.
8. EXTERNAL links opening a new context SHALL use `rel="noopener noreferrer"`.

### Requirement 10: Mobile and Accessibility

**User Story:** As a Visitor on a phone in a low-bandwidth area, I want the site to load fast and be usable.

#### Acceptance Criteria

1. THE Website SHALL be responsive from 320 px to 2560 px, mobile-first, with touch targets ≥ 44 px.
2. THE Website SHALL provide a mobile navigation menu operable by keyboard and screen reader.
3. THE home page SHALL transfer ≤ 250 KB of JavaScript (gzip) and ≤ 1 MB total on first load.
4. THE Website SHALL meet WCAG 2.2 AA: visible focus, skip link, alt text, labelled form controls, no information conveyed by colour alone.
5. THE Website SHALL honour `prefers-color-scheme` and `prefers-reduced-motion`.

### Requirement 11: Hosting and Delivery

**User Story:** As the operator, I want zero hosting cost and a repeatable deployment.

#### Acceptance Criteria

1. THE Website SHALL deploy to the Vercel Hobby (free) plan using only features available on that plan, with `codebravo.ng` as the production domain.
2. THE Website SHALL prefer static generation; the only serverless function SHALL be the Lead_Form endpoint.
3. THE repository SHALL provide a README with local development, environment variables, DNS records for `codebravo.ng`, and deployment steps.
4. THE CI SHALL run lint, typecheck, unit tests and build on every pull request.

### Requirement 12: Nigerian Identity and Visual Quality

**User Story:** As a Nigerian buyer, I want the site to feel local and professional.

#### Acceptance Criteria

1. THE Website SHALL use the Nigerian flag green (#008751) and white as its brand palette, the Nigerian flag as an inline SVG, a green-white-green stripe in header and footer, and render the naira sign (₦) correctly in all fonts.
2. THE Website SHALL use a dark hero with grid and glow effects, glass cards, bento layouts and consistent motion, in both colour themes.
3. THE Website SHALL base demo animations, charts and sample responses on the platform's seed data and real response shapes (dashboard metrics, analytics, report queue, idempotent retry, tenant isolation, error envelope, four-gate error codes).
4. THE Website SHALL show the mobile menu button only below the large breakpoint.

### Requirement 13: Free Plan Access

**User Story:** As the business, I want every Free sign-up reviewed by a person before provisioning.

#### Acceptance Criteria

1. THE Free plan CTA SHALL lead to a sign-up form, not a demo request, and SHALL state that access is reviewed and provisioned by a person.
2. THE sign-up form SHALL collect name, email, phone, organisation, state, sector, team size and requested modules, mirroring the platform's prospect record.
3. THE Website SHALL show the prospect lifecycle (new, under review, awaiting information, validated, onboarding, converted, with rejected and cancelled outcomes).
4. THE Lead endpoint SHALL label submissions as sign-up, demo or sales so staff can triage them.

### Requirement 14: Open Data and Realistic Use Cases

**User Story:** As a visitor, I want realistic Nigerian scenarios so that I can picture the platform in my own setting.

#### Acceptance Criteria

1. THE Website SHALL provide at least six use cases, each tied to a named Nigerian location with state and local government area, and each showing the nearest hospitals, clinics and diagnostic centres by distance on an interactive plot.
2. THE Website SHALL source facility data from the GRID3 and OpenStreetMap derived N-Health facility directory, tertiary institution data from the open Nigeria Tertiary Institutions dataset, and states and LGAs from the public Nigeria states and LGA service.
3. THE data SHALL be fetched only at build or sync time by `scripts/sync-data.mjs` over HTTPS from fixed hosts, written as small derived JSON files, and never fetched from the browser.
4. IF the states and LGA service is unavailable, THEN THE sync SHALL keep the previous copy or fall back to embedded capitals with LGAs derived from facility records, and SHALL record that fallback in the data metadata.
5. THE Website SHALL show the required attribution (GRID3 CC BY 4.0, OpenStreetMap contributors ODbL, CC0 dataset) and a note that the data is non-validated and the scenarios are fictional.
6. THE Website SHALL provide a coverage explorer by state, and the sign-up form SHALL offer state and local government area fields.

### Requirement 15: Buyer-Relevant Content Only

**User Story:** As a buyer, I want content about outcomes, not platform internals.

#### Acceptance Criteria

1. THE Website SHALL NOT show internal architecture (application entry points, platform services, domain packages), API paths, error codes, status codes, idempotency or gate-check details.
2. THE Website SHALL describe security and access control in plain language.
