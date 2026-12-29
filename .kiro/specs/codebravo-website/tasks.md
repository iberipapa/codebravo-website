# Implementation Plan

- [x] 1. Project scaffold
  - Next.js 16 + TypeScript strict + Tailwind 4 + Biome + Vitest, pnpm, `.nvmrc`, `.gitignore`, `.env.example`
  - _Requirements: 11.3, 11.4_

- [x] 2. Content data modules
  - `offerings`, `plans`, `modules`, `sectors`, `faq`, `demo-sample`, `architecture`, `site`
  - _Requirements: 1.2–1.5, 2.4, 5.1, 5.3_

- [x] 3. Design system and layout
  - Tokens, themes, fonts, header with mobile menu, footer, skip link, theme toggle
  - _Requirements: 4.5, 10.1, 10.2, 10.4, 10.5_

- [x] 4. SEO and agent plumbing
  - `buildMetadata`, JSON-LD builders, `sitemap`, `robots`, `llms.txt`, `llms-full.txt`, `.md` routes, `humans.txt`, `security.txt`, OG image
  - [x]* 4.1 Unit tests for metadata limits, JSON-LD, markdown
  - _Requirements: 7.1–7.4, 8.1–8.7_

- [x] 5. Visual components
  - Hero radar, `LineChart`, `BarChart`, `DonutChart`, `ArchitectureDiagram`, with text alternatives and reduced-motion handling
  - _Requirements: 4.1–4.4_

- [x] 6. Interactive demos
  - `DemoTour` (six steps, controls, autoplay rules), `FourGateExplorer` + `evaluateGates`
  - [x]* 6.1 Unit test for `evaluateGates`
  - _Requirements: 3.1–3.6, 2.2_

- [x] 7. Pages
  - Home, features, modules, solutions/[sector], how-it-works, demo, pricing, security, faq, contact, privacy, terms
  - _Requirements: 1, 2, 5, 7.1_

- [x] 8. Lead capture
  - Shared zod schema, `LeadForm`, `/api/lead` with origin check, honeypot, size limit, rate limit, provider call, 503 fallback
  - [x]* 8.1 API route tests
  - _Requirements: 6.1–6.6, 9.3_

- [x] 9. Security hardening
  - Security headers and CSP in `next.config.ts`, www redirect, `rel` on external links
  - _Requirements: 9.1, 9.2, 9.4, 9.7, 9.8_

- [x] 10. CI and repository security
  - `ci.yml` (lint, typecheck, test, build, audit), CodeQL, gitleaks, Dependabot
  - _Requirements: 9.5, 11.4_

- [x] 11. Documentation and deployment
  - README with env vars, DNS records for `codebravo.ng`, Vercel steps
  - _Requirements: 11.1–11.3_

- [x] 12. Verification
  - Typecheck, lint, tests, production build; check JS budget and head tags on every route
  - _Requirements: 7.5, 10.3_

- [x] 13. Redesign: Nigerian palette and flag, seed-based animations, richer content, sign-up flow, module pages, integrations page
  - _Requirements: 12, 13_

- [x] 14. Open data sync, use cases, coverage explorer, nearby facilities plot, attribution
  - _Requirements: 14_

- [x] 15. Remove internal-facing content (architecture, API, gate checks, status codes)
  - _Requirements: 15_

- [x] 16. Commit and push to `iberipapa/codebravo-website`
