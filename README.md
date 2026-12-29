# codebravo-website

Marketing website for [CodeBravo.ng](https://codebravo.ng). Static Next.js site hosted on the Vercel Hobby (free) plan.

Spec: [`.kiro/specs/codebravo-website`](.kiro/specs/codebravo-website) (requirements, design, tasks).

## What is in the site

- Home, features, four module pages, six sector pages, how it works, demo, pricing, free sign-up, contact, integrations, security, FAQ, privacy and terms.
- Nigerian identity: flag-green palette, flag marks, tricolour stripe, naira pricing, Nigerian states and languages. Demo data comes from the platform's demo seed.
- Free plan is sign-up then human review (prospect lifecycle: new, under review, validated, onboarding, live). Premium is a demo request, Custom is a sales enquiry.
- Animated incident demo tour, four-gate access explorer, SVG charts and architecture diagram. Motion respects `prefers-reduced-motion`.
- Machine-readable output from the same content modules: JSON-LD, `sitemap.xml`, `robots.txt`, `/llms.txt`, `/llms-full.txt`, and a Markdown twin of every page (for example `/pricing.md`).
- One serverless function: `POST /api/lead` (sign-up, demo and sales forms, distinguished by an intent field).

## Develop

```bash
pnpm install
cp .env.example .env.local
pnpm dev            # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

Requires Node 22 and pnpm 9.

## Open data

pnpm sync:data refreshes src/data/generated/ from the open Nigeria tertiary institutions dataset (CC0), the N-Health facility directory (GRID3 CC BY 4.0, OpenStreetMap ODbL) and the Nigeria states and LGA service. The generated files are committed, so normal builds need no network. If the states service is down, the script keeps the previous copy or derives LGAs from facility records. Keep the attribution on the use-case and coverage pages.

## Content

Edit files in `src/content/`. Pages, JSON-LD, `llms.txt` and the `.md` pages read from them, so one change updates all outputs. Plan prices and limits must match the platform seed (`FREE` 10/1/1, `PREMIUM` ₦150,000 per month 100/10/20, `CUSTOM` from ₦2,400,000 per year, unlimited). Page titles must be 60 characters or fewer and descriptions 160 or fewer, or the build fails.

## Environment variables

| Name                   | Where                | Purpose                                      |
| ---------------------- | -------------------- | -------------------------------------------- |
| `LEAD_EMAIL_API_KEY`   | Vercel (server only) | Resend API key used to deliver demo requests |
| `LEAD_TO_EMAIL`        | Vercel (server only) | Inbox that receives requests                 |
| `LEAD_FROM_EMAIL`      | Vercel (server only) | Verified sender address                      |
| `NEXT_PUBLIC_SITE_URL` | Vercel               | Defaults to `https://codebravo.ng`           |
| `NEXT_PUBLIC_APP_URL`  | Vercel               | Sign-in link target                          |

If the lead variables are missing, the form returns 503 and shows a mailto fallback.

## Deploy on Vercel (free plan)

1. Import `iberipapa/codebravo-website` in Vercel. Framework preset: Next.js. No build overrides.
2. Add the environment variables above for Production.
3. Add the domains `codebravo.ng` and `www.codebravo.ng` under Settings > Domains. Set `codebravo.ng` as primary; `www` redirects to it.
4. At your DNS provider: `A codebravo.ng 76.76.21.21` and `CNAME www cname.vercel-dns.com` (or the values Vercel shows).
5. Verify the sender domain in Resend (SPF and DKIM) so lead emails are delivered.
6. Update `public/.well-known/security.txt` `Expires` before it lapses (set to 2027-12-01).

## Security notes

- Headers (CSP, HSTS, frame, referrer, permissions, COOP) are set in `next.config.ts`.
- CSP allows inline scripts (`'unsafe-inline'`) because Next.js emits inline bootstrap scripts on static pages and nonces would force dynamic rendering. There are no third-party scripts, no user-generated content, and JSON-LD is escaped. Revisit if the site moves to dynamic rendering.
- The lead endpoint checks origin, content type, body size (4 KB), honeypot and a per-IP limit (5 per 10 minutes). The limit is held in memory per function instance, so it is best-effort on serverless. Add an Upstash Redis limiter if abuse appears.
- No personal data is stored. No cookies are set. The theme choice is kept in `localStorage`.
- CI runs lint, typecheck, tests, build, `pnpm audit`, CodeQL and gitleaks. Dependabot is enabled.
