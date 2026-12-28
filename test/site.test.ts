import { describe, expect, it } from 'vitest';
import { plans } from '@/content/plans';
import { faqs } from '@/content/faq';
import { evaluateGates } from '@/lib/gates';
import { faqLd, softwareLd } from '@/lib/jsonld';
import { assertSeoLimits, MAX_DESCRIPTION, MAX_TITLE } from '@/lib/metadata';
import { pageMarkdown, pages } from '@/lib/pages';
import { leadSchema } from '@/lib/lead-schema';
import { createRateLimiter } from '@/lib/rate-limit';

describe('evaluateGates', () => {
  const all = { deployed: true, flagEnabled: true, entitled: true, permitted: true };
  it('grants only when all four gates pass', () => {
    expect(evaluateGates(all)).toEqual({ granted: true, firstFailed: null });
  });
  it.each(['deployed', 'flagEnabled', 'entitled', 'permitted'] as const)(
    'denies when %s fails',
    (k) => {
      const r = evaluateGates({ ...all, [k]: false });
      expect(r.granted).toBe(false);
      expect(r.firstFailed).toBe(k);
    },
  );
});

describe('pages and SEO', () => {
  it('has unique paths and titles within limits', () => {
    expect(new Set(pages.map((p) => p.path)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    for (const p of pages) {
      expect(p.title.length).toBeLessThanOrEqual(MAX_TITLE);
      expect(p.description.length).toBeLessThanOrEqual(MAX_DESCRIPTION);
    }
  });
  it('rejects over-long metadata', () => {
    expect(() => assertSeoLimits('x'.repeat(61), 'ok')).toThrow();
    expect(() => assertSeoLimits('ok', 'x'.repeat(161))).toThrow();
  });
  it('renders markdown with a single H1', () => {
    for (const p of pages) expect(pageMarkdown(p).match(/^# /gm)?.length).toBe(1);
  });
});

describe('structured data', () => {
  it('uses plan prices from the single data module', () => {
    const offers = softwareLd().offers as { price?: number; priceCurrency?: string }[];
    expect(offers.map((o) => o.price ?? null)).toEqual(plans.map((p) => p.priceNgn));
    expect(
      offers.filter((o) => o.price !== undefined).every((o) => o.priceCurrency === 'NGN'),
    ).toBe(true);
  });
  it('lists every FAQ', () => {
    expect(faqLd().mainEntity).toHaveLength(faqs.length);
    expect(faqs.length).toBeGreaterThanOrEqual(10);
  });
  it('matches the platform plan limits', () => {
    const by = Object.fromEntries(plans.map((p) => [p.code, p]));
    expect(by.FREE?.limits).toEqual({ members: 10, teams: 1, sites: 1 });
    expect(by.PREMIUM?.priceNgn).toBe(150000);
    expect(by.PREMIUM?.limits).toEqual({ members: 100, teams: 10, sites: 20 });
    expect(by.CUSTOM?.priceNgn).toBeNull();
    expect(by.CUSTOM?.limits).toEqual({ members: null, teams: null, sites: null });
  });
});

const pageOf = (path: string) => {
  const p = pages.find((x) => x.path === path);
  if (!p) throw new Error(path);
  return p;
};

describe('no custom price anywhere', () => {
  it('never publishes a number for the custom plan', () => {
    const text = pages.map((p) => pageMarkdown(p)).join('\n');
    expect(text).not.toMatch(/2,400,000|2400000/);
    expect(text).toContain('Custom pricing');
  });
  it('renders the naira sign', () => {
    expect(pageMarkdown(pageOf('/pricing'))).toContain('\u20A6150,000');
  });
  it('describes free access as reviewed by a person', () => {
    const signup = pageMarkdown(pageOf('/signup'));
    expect(signup).toMatch(/person/i);
    expect(signup).toMatch(/not self-serve/i);
  });
});

describe('leadSchema', () => {
  const valid = {
    intent: 'signup',
    name: 'Ada Obi',
    phone: '+2348031234567',
    location: 'Lagos',
    email: 'ada@example.org',
    organisation: 'Example Agency',
    sector: 'Emergency services',
    members: '11-100',
  };
  it('accepts valid input', () => expect(leadSchema.safeParse(valid).success).toBe(true));
  it('rejects bad email, unknown fields and filled honeypot', () => {
    expect(leadSchema.safeParse({ ...valid, email: 'nope' }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, extra: 1 }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, website: 'spam' }).success).toBe(false);
  });
  it('requires a phone number for free sign-ups only', () => {
    expect(leadSchema.safeParse({ ...valid, phone: '' }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, intent: 'demo', phone: '' }).success).toBe(true);
  });
  it('strips line breaks to block header injection', () => {
    const r = leadSchema.parse({ ...valid, name: 'Ada\r\nBcc: x@y.z' });
    expect(r.name).not.toMatch(/[\r\n]/);
  });
});

describe('rate limiter', () => {
  it('blocks after the limit and resets after the window', () => {
    const l = createRateLimiter(2, 1000);
    expect(l.allow('a', 0)).toBe(true);
    expect(l.allow('a', 1)).toBe(true);
    expect(l.allow('a', 2)).toBe(false);
    expect(l.allow('b', 2)).toBe(true);
    expect(l.allow('a', 1001)).toBe(true);
  });
});
