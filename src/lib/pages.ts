import { faqs } from '@/content/faq';
import { integrations, languages } from '@/content/nigeria';
import { prospectFlow, prospectSideStates, supportFlow, supportLevels } from '@/content/journeys';
import { modules } from '@/content/modules';
import { offerings } from '@/content/offerings';
import { formatLimit, plans, priceLine } from '@/content/plans';
import { sectors } from '@/content/sectors';
import { site } from '@/content/site';
import { useCases } from '@/content/usecases';
import { facilityLabel, findInstitution, institutionsIn, nearbyByScenario, totals } from '@/data';

export type PageDef = {
  path: string;
  title: string;
  description: string;
  /** Markdown body (without the H1). */
  md: () => string;
};

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
const numbered = (items: string[]) => items.map((i, n) => `${n + 1}. ${i}`).join('\n');

const plansMd = () =>
  plans
    .map(
      (p) =>
        `### ${p.name}\n\n${priceLine(p)}. ${p.summary}\n\n- Members: ${formatLimit(p.limits.members)}\n- Teams: ${formatLimit(p.limits.teams)}\n- Sites: ${formatLimit(p.limits.sites)}\n- Specialist modules: ${p.specialists ? 'included' : 'not included'}\n- How to get access: ${p.access}`,
    )
    .join('\n\n');

const useCaseMd = (u: (typeof useCases)[number]) => {
  const near = nearbyByScenario[u.slug];
  const inst = institutionsIn(u.state);
  const named = u.institution ? findInstitution(u.institution) : undefined;
  return [
    `${u.summary}\n\nPlace: ${u.place}, ${u.lga}, ${u.stateLabel}. Plan: ${u.plan}. Modules: ${u.modules.join(', ')}.`,
    `## Situation\n\n${u.situation}`,
    `## Steps\n\n${numbered(u.steps.map((s) => `**${s.title}**: ${s.detail}`))}`,
    near
      ? `## Nearby medical facilities\n\n${near.totalWithinRadius} mapped facilities within the search radius (${near.hospitals} hospitals, ${near.clinics} clinics, ${near.diagnostic} diagnostic centres). Nearest:\n\n${list(near.items.slice(0, 5).map((i) => `${i.name} (${facilityLabel[i.category] ?? i.category}), ${i.dKm.toFixed(1)} km`))}\n\nData is non-validated. Verify before relying on it in an emergency.`
      : '',
    `## Education context\n\n${u.stateLabel} has ${inst.total} registered tertiary institutions.${named ? ` ${named.name} (${named.category.toLowerCase()}) lists ${named.faculties} faculties or colleges.` : ''}`,
    `## Outcomes\n\n${list(u.outcomes)}`,
    'Sources: GRID3 (CC BY 4.0), OpenStreetMap contributors (ODbL), Nigeria Tertiary Institutions dataset (CC0). The scenario is fictional and the location is approximate.',
  ]
    .filter(Boolean)
    .join('\n\n');
};
const faqMd = () => faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');

const prospectMd = () =>
  `${numbered(prospectFlow.map((s) => `**${s.label}**: ${s.note}`))}\n\nOther outcomes:\n\n${list(prospectSideStates.map((s) => `${s.code}: ${s.note}`))}`;

export const pages: PageDef[] = [
  {
    path: '/',
    title: 'CodeBravo.ng | Operations platform for Nigerian teams',
    description:
      'Run incidents, rosters, equipment and specialist operations in one platform built in Nigeria. Priced in naira. Sign up free or book a demo.',
    md: () =>
      `${site.description}\n\n## What you get\n\n${offerings.map((o) => `- **${o.title}**: ${o.summary}`).join('\n')}\n\n## Specialist modules\n\n${modules.map((m) => `- **${m.title}**: ${m.summary}`).join('\n')}\n\n## Pricing\n\n${plansMd()}`,
  },
  {
    path: '/features',
    title: 'Features | CodeBravo.ng',
    description:
      'Workforce, activities, logistics, intelligence, team operations, communications and access control in one platform for operational teams.',
    md: () =>
      offerings
        .map((o) => `## ${o.title}\n\n${o.summary}\n\n${o.detail}\n\n${list(o.bullets)}`)
        .join('\n\n'),
  },
  {
    path: '/modules',
    title: 'Specialist modules | CodeBravo.ng',
    description:
      'HazMat, K9, Lost Person and Flood Response modules. They attach to your incident records and are included in Premium and Custom plans.',
    md: () =>
      modules
        .map((m) => `## ${m.title}\n\n${m.tagline} ${m.summary}\n\n${list(m.capabilities)}`)
        .join('\n\n'),
  },
  ...modules.map(
    (m): PageDef => ({
      path: `/modules/${m.slug}`,
      title: `${m.title} module | CodeBravo.ng`,
      description: `${m.tagline} ${m.summary}`.slice(0, 160),
      md: () =>
        `${m.summary}\n\n## Capabilities\n\n${list(m.capabilities)}\n\n## Workflow\n\n${numbered(m.workflow)}\n\n${m.sample}\n\nThe module opens for organisations whose plan includes it and for users who are permitted.`,
    }),
  ),
  ...sectors.map(
    (s): PageDef => ({
      path: `/solutions/${s.slug}`,
      title: `${s.title} | CodeBravo.ng`,
      description: `${s.headline} How ${s.title.toLowerCase()} teams use CodeBravo.ng.`.slice(
        0,
        160,
      ),
      md: () =>
        `${s.headline}\n\n${s.problem}\n\n## Typical uses\n\n${list(s.useCases)}\n\n## Example: ${s.scenario.title}\n\n${numbered(s.scenario.steps)}`,
    }),
  ),
  {
    path: '/use-cases',
    title: 'Use cases | CodeBravo.ng',
    description:
      'Six realistic Nigerian scenarios, from a campus drill in Lagos to a missing person search in Zaria, using real place data and nearby hospitals.',
    md: () =>
      useCases
        .map(
          (u) =>
            `## ${u.title}\n\n${u.place}, ${u.stateLabel}. ${u.summary}\n\nRead more: ${site.url}/use-cases/${u.slug}`,
        )
        .join('\n\n'),
  },
  ...useCases.map(
    (u): PageDef => ({
      path: `/use-cases/${u.slug}`,
      title: `${u.title} | CodeBravo.ng`,
      description: `${u.summary} ${u.place}.`.slice(0, 160),
      md: () => useCaseMd(u),
    }),
  ),
  {
    path: '/coverage',
    title: 'Nigeria coverage | CodeBravo.ng',
    description: `Explore ${totals.states} states, local government areas, ${totals.institutions} tertiary institutions and tens of thousands of health facilities in our location data.`,
    md: () =>
      `Location data covers ${totals.states} states and the FCT, ${totals.institutions} tertiary institutions and ${totals.facilities.toLocaleString('en-NG')} listed health facilities.\n\nSources: GRID3 (CC BY 4.0), OpenStreetMap contributors (ODbL), Nigeria Tertiary Institutions dataset (CC0). Data is non-validated; verify before relying on it in an emergency.`,
  },
  {
    path: '/how-it-works',
    title: 'How it works | CodeBravo.ng',
    description:
      'See how sign-up review works, how access is checked, how support sessions stay under your control and what happens during an incident.',
    md: () =>
      `## Getting started\n\nEvery sign-up is reviewed by a person before anything is provisioned.\n\n${prospectMd()}\n\n## Your data stays separate\n\nEvery organisation is isolated from every other.\n\n## Support sessions\n\n${numbered(supportFlow.map((s) => `**${s.label}**: ${s.note}`))}\n\nAccess levels:\n\n${list(supportLevels.map((l) => `${l.code}: ${l.note}`))}`,
  },
  {
    path: '/demo',
    title: 'Interactive demo | CodeBravo.ng',
    description:
      'Follow a building collapse from alert to report: callout, attendance, equipment, response time, cost and report. No sign-up needed.',
    md: () =>
      'Interactive demo using sample data from a demo organisation.\n\n1. Incident logged\n2. Team called out\n3. Attendance confirmed\n4. Equipment assigned\n5. Response clock\n6. Cost recorded\n7. Closed and reported',
  },
  {
    path: '/pricing',
    title: 'Pricing | CodeBravo.ng',
    description:
      'Free for small units after review, Premium at ₦150,000 per month, and Custom plans quoted individually. Compare limits and modules.',
    md: plansMd,
  },
  {
    path: '/signup',
    title: 'Sign up for Free | CodeBravo.ng',
    description:
      'Submit your unit for the Free plan. A person reviews every request, then sends your onboarding invitation. Free access is not self-serve.',
    md: () =>
      `Sign up at ${site.url}/signup. Free access is reviewed and provisioned by a person.\n\n${prospectMd()}`,
  },
  {
    path: '/integrations',
    title: 'Integrations | CodeBravo.ng',
    description:
      'Paystack and Flutterwave billing, SMS, email and WhatsApp providers, ArcGIS location services and Auth0 sign-in.',
    md: () =>
      integrations.map((g) => `## ${g.group}\n\n${g.note}\n\n${list(g.items)}`).join('\n\n'),
  },
  {
    path: '/security',
    title: 'Security | CodeBravo.ng',
    description:
      'Separate organisations, approved support sessions, audit logging and controlled access to specialist features protect your operational data.',
    md: () =>
      `${list([
        'Every organisation is isolated from every other',
        'Platform staff access customer data only through time-limited sessions that the customer approves',
        'Support actions are logged with what was done, when and from where',
        'Sign-in through Auth0 with signed tokens',
        'No duplicate records after a dropped connection',
      ])}\n\nReport a vulnerability: see ${site.url}/.well-known/security.txt`,
  },
  {
    path: '/faq',
    title: 'FAQ | CodeBravo.ng',
    description:
      'Answers on sign-up review, pricing, data separation, support access, payments, reports and mobile use.',
    md: faqMd,
  },
  {
    path: '/contact',
    title: 'Request a demo | CodeBravo.ng',
    description:
      'Tell us about your team and we will arrange a guided demo of CodeBravo.ng, or scope a custom plan.',
    md: () =>
      `Request a demo at ${site.url}/contact or email ${site.email}. Languages in the reference data: ${languages.join(', ')}.`,
  },
  {
    path: '/privacy',
    title: 'Privacy notice | CodeBravo.ng',
    description:
      'How this website handles the details you submit. Aligned with the Nigeria Data Protection Act 2023.',
    md: () =>
      'This website sets no tracking cookies. When you submit a form we use your details only to review and reply to your request, and we do not store them on this website.',
  },
  {
    path: '/terms',
    title: 'Website terms | CodeBravo.ng',
    description: 'Terms for using the CodeBravo.ng marketing website.',
    md: () =>
      'The content on this website is provided for information. Product terms are agreed in your subscription agreement. Sample data and charts are illustrative.',
  },
];

export const findPage = (path: string) => pages.find((p) => p.path === path);

export function pageMarkdown(p: PageDef): string {
  return `# ${p.title.replace(/ \| CodeBravo\.ng.*$/, '')}\n\n> ${p.description}\n\nSource: ${site.url}${p.path === '/' ? '' : p.path}\n\n${p.md()}\n`;
}

export const mdUrl = (path: string) => `${site.url}${path === '/' ? '/index' : path}.md`;
