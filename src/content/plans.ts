export type Plan = {
  code: 'FREE' | 'PREMIUM' | 'CUSTOM';
  name: string;
  priceNgn: number;
  period: 'MONTH' | 'YEAR';
  priceNote: string;
  summary: string;
  limits: { members: number | null; teams: number | null; sites: number | null };
  specialists: boolean;
  highlights: string[];
  cta: { label: string; href: string };
};

// Mirrors the platform seed plans (FREE, PREMIUM, CUSTOM). Single source for UI, JSON-LD and llms.txt.
export const plans: Plan[] = [
  {
    code: 'FREE',
    name: 'Free',
    priceNgn: 0,
    period: 'MONTH',
    priceNote: 'Free forever',
    summary: 'Basic access for small volunteer units.',
    limits: { members: 10, teams: 1, sites: 1 },
    specialists: false,
    highlights: ['Activities', 'Members', 'Equipment'],
    cta: { label: 'Start free', href: '/contact?plan=FREE' },
  },
  {
    code: 'PREMIUM',
    name: 'Premium',
    priceNgn: 150000,
    period: 'MONTH',
    priceNote: 'per month',
    summary: 'Full platform access for professional agencies.',
    limits: { members: 100, teams: 10, sites: 20 },
    specialists: true,
    highlights: [
      'Everything in Free',
      'HazMat, K9, Lost Person and Flood modules',
      'Analytics and documents',
    ],
    cta: { label: 'Request a demo', href: '/contact?plan=PREMIUM' },
  },
  {
    code: 'CUSTOM',
    name: 'Custom / Enterprise',
    priceNgn: 2400000,
    period: 'YEAR',
    priceNote: 'from, per year',
    summary: 'Tailored plan for large organisations with custom requirements.',
    limits: { members: null, teams: null, sites: null },
    specialists: true,
    highlights: ['Unlimited members, teams and sites', 'All modules', 'Custom onboarding'],
    cta: { label: 'Talk to sales', href: '/contact?plan=CUSTOM' },
  },
];

export const formatNgn = (n: number) => (n === 0 ? '?0' : `?${n.toLocaleString('en-NG')}`);
export const formatLimit = (n: number | null) => (n === null ? 'Unlimited' : String(n));
