export type Plan = {
  code: 'FREE' | 'PREMIUM' | 'CUSTOM';
  name: string;
  /** null means the plan is quoted individually and no price is shown. */
  priceNgn: number | null;
  summary: string;
  limits: { members: number | null; teams: number | null; sites: number | null };
  specialists: boolean;
  highlights: string[];
  access: string;
  cta: { label: string; href: string };
};

// Mirrors the platform seed plans (FREE, PREMIUM, CUSTOM). Single source for UI, JSON-LD and llms.txt.
export const plans: Plan[] = [
  {
    code: 'FREE',
    name: 'Free',
    priceNgn: 0,
    summary: 'Basic access for small volunteer units.',
    limits: { members: 10, teams: 1, sites: 1 },
    specialists: false,
    highlights: [
      'Activities: incidents, exercises, events',
      'Members and availability',
      'Equipment register',
    ],
    access: 'Sign up, then a person reviews and sets up your access.',
    cta: { label: 'Sign up for Free', href: '/signup' },
  },
  {
    code: 'PREMIUM',
    name: 'Premium',
    priceNgn: 150000,
    summary: 'Full platform access for professional agencies.',
    limits: { members: 100, teams: 10, sites: 20 },
    specialists: true,
    highlights: [
      'Everything in Free',
      'HazMat, K9, Lost Person and Flood modules',
      'Analytics, reports and documents',
    ],
    access: 'Book a demo. We confirm your plan, then send an onboarding invitation.',
    cta: { label: 'Request a demo', href: '/contact?plan=PREMIUM' },
  },
  {
    code: 'CUSTOM',
    name: 'Custom / Enterprise',
    priceNgn: null,
    summary: 'Tailored plan for large organisations with custom requirements.',
    limits: { members: null, teams: null, sites: null },
    specialists: true,
    highlights: [
      'Unlimited members, teams and sites',
      'All modules',
      'Custom onboarding and terms',
    ],
    access: 'Talk to sales. We scope the plan with you.',
    cta: { label: 'Talk to sales', href: '/contact?plan=CUSTOM' },
  },
];

export const formatNgn = (n: number) => (n === 0 ? '₦0' : `₦${n.toLocaleString('en-NG')}`);
export const formatLimit = (n: number | null) => (n === null ? 'Unlimited' : String(n));

/** Human-readable price line. Custom plans never show a number. */
export const priceLine = (p: Plan) =>
  p.priceNgn === null
    ? 'Custom pricing'
    : p.priceNgn === 0
      ? '₦0'
      : `${formatNgn(p.priceNgn)} per month`;
