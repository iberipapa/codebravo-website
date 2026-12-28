import { site } from '@/content/site';
import { plans, formatNgn, formatLimit } from '@/content/plans';
import { offerings } from '@/content/offerings';
import { modules } from '@/content/modules';
import { sectors } from '@/content/sectors';
import { faqs } from '@/content/faq';
import { demoSteps } from '@/content/demo-sample';
import { gateOrder } from '@/lib/gates';

export type PageDef = {
  path: string;
  title: string;
  description: string;
  /** Markdown body (without the H1). */
  md: () => string;
};

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

const plansMd = () =>
  plans
    .map(
      (p) =>
        `### ${p.name}\n\n${formatNgn(p.priceNgn)} ${p.period === 'MONTH' ? 'per month' : 'per year'}${p.code === 'CUSTOM' ? ' (from)' : ''}. ${p.summary}\n\n- Members: ${formatLimit(p.limits.members)}\n- Teams: ${formatLimit(p.limits.teams)}\n- Sites: ${formatLimit(p.limits.sites)}\n- Specialist modules: ${p.specialists ? 'included' : 'not included'}`,
    )
    .join('\n\n');

const faqMd = () => faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');

export const pages: PageDef[] = [
  {
    path: '/',
    title: 'CodeBravo.ng | Operations platform for Nigerian teams',
    description:
      'Manage teams, incidents, equipment and specialist operations in one platform built for Nigerian emergency, security and facility teams. Free plan available.',
    md: () =>
      `${site.description}\n\n## What you get\n\n${offerings.map((o) => `- **${o.title}**: ${o.summary}`).join('\n')}\n\n## Specialist modules\n\n${modules.map((m) => `- **${m.title}**: ${m.summary}`).join('\n')}\n\n## Pricing\n\n${plansMd()}`,
  },
  {
    path: '/features',
    title: 'Features | CodeBravo.ng',
    description:
      'Workforce, activities, logistics, intelligence, communications and subscriptions in one platform for operational teams.',
    md: () =>
      offerings.map((o) => `## ${o.title}\n\n${o.summary}\n\n${list(o.bullets)}`).join('\n\n'),
  },
  {
    path: '/modules',
    title: 'Specialist modules | CodeBravo.ng',
    description:
      'HazMat, K9, Lost Person and Flood Response modules. Paid add-ons that attach to your incident records.',
    md: () =>
      modules.map((m) => `## ${m.title}\n\n${m.summary}\n\n${list(m.capabilities)}`).join('\n\n'),
  },
  ...sectors.map(
    (s): PageDef => ({
      path: `/solutions/${s.slug}`,
      title: `${s.title} | CodeBravo.ng`,
      description: `${s.headline} See how ${s.title.toLowerCase()} teams use CodeBravo.ng.`.slice(
        0,
        160,
      ),
      md: () => `${s.headline}\n\n## Typical uses\n\n${list(s.useCases)}`,
    }),
  ),
  {
    path: '/how-it-works',
    title: 'How it works | CodeBravo.ng',
    description:
      'From demo request to your first logged incident. See onboarding steps, the four-gate access model and how support access stays under your control.',
    md: () =>
      `## Getting started\n\n1. Request a demo\n2. We validate your organisation\n3. You receive a secure onboarding invitation\n4. Create your organisation, teams and sites\n5. Invite members\n6. Run your first activity\n\n## Four-gate access model\n\nAccess is granted only when all four gates pass.\n\n${gateOrder.map((g, i) => `${i + 1}. **${g.label}**: ${g.hint}`).join('\n')}\n\n## Tenant isolation\n\nEvery record belongs to one organisation. Isolation is enforced in the application and in the database with row-level security.\n\n## Support sessions\n\nCodeBravo staff cannot see your operational data unless you approve a time-limited support session. Staff cannot approve their own requests, and every action is logged.`,
  },
  {
    path: '/demo',
    title: 'Interactive demo | CodeBravo.ng',
    description:
      'Step through an incident from first alert to final report with a short interactive tour. No sign-up needed.',
    md: () =>
      `Steps in the demo tour (sample data, no sign-up):\n\n${demoSteps.map((s, i) => `${i + 1}. **${s.title}**: ${s.caption}`).join('\n')}`,
  },
  {
    path: '/pricing',
    title: 'Pricing | CodeBravo.ng',
    description:
      'Free, Premium (?150,000 per month) and Custom plans, priced in naira. Compare limits and specialist modules.',
    md: plansMd,
  },
  {
    path: '/security',
    title: 'Security | CodeBravo.ng',
    description:
      'Tenant isolation, approved support sessions, audit logging and a four-gate access model protect your operational data.',
    md: () =>
      `${list([
        'Every record is tied to one organisation, enforced in the application and by row-level security in PostgreSQL',
        'Platform staff access customer data only through time-limited sessions that the customer approves',
        'All support actions are audited (endpoint, method, entity, IP address, user agent)',
        'Authentication through Auth0 using signed tokens',
        'Four-gate capability checks on every gated request',
        'Idempotency keys protect against duplicate writes',
      ])}\n\nReport a vulnerability: see ${site.url}/.well-known/security.txt`,
  },
  {
    path: '/faq',
    title: 'FAQ | CodeBravo.ng',
    description:
      'Answers on pricing, onboarding, data separation, support access, payments and mobile use.',
    md: faqMd,
  },
  {
    path: '/contact',
    title: 'Request a demo | CodeBravo.ng',
    description: 'Tell us about your team and we will arrange a guided demo of CodeBravo.ng.',
    md: () => `Request a demo at ${site.url}/contact or email ${site.email}.`,
  },
  {
    path: '/privacy',
    title: 'Privacy notice | CodeBravo.ng',
    description:
      'How this website handles the details you submit. Aligned with the Nigeria Data Protection Act 2023.',
    md: () =>
      'This website sets no tracking cookies. When you submit the demo form we use your details only to reply to your request, and we do not store them on this website.',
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
