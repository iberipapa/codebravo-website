export const site = {
  name: 'CodeBravo.ng',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://codebravo.ng').replace(/\/$/, ''),
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.codebravo.ng',
  tagline: 'Run every operation, from first alert to final report.',
  description:
    'CodeBravo.ng is a multi-tenant platform for operational team management, emergency readiness, incident response, logistics and specialist operations, built for Nigerian organisations.',
  email: 'hello@codebravo.ng',
  locale: 'en-NG',
} as const;

export type NavItem = { href: string; label: string };

export const nav: NavItem[] = [
  { href: '/features', label: 'Features' },
  { href: '/modules', label: 'Modules' },
  { href: '/solutions/emergency-services', label: 'Solutions' },
  { href: '/use-cases', label: 'Use cases' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/pricing', label: 'Pricing' },
];
