import { z } from 'zod';
import { states } from '@/content/nigeria';

export const sectorOptions = [
  'Emergency services',
  'Security agency',
  'Facility management',
  'School or estate',
  'NGO or volunteer unit',
  'Oil, gas or industrial',
  'Other',
] as const;

export const memberBands = ['1-10', '11-100', '101-500', '500+'] as const;

export const freeModules = ['activities', 'members', 'equipment'] as const;
export const allModules = [...freeModules, 'hazmat', 'k9', 'lost_person', 'flood'] as const;

export const intents = ['signup', 'demo', 'sales'] as const;
export type Intent = (typeof intents)[number];

const clean = (s: string) => s.replace(/[\r\n\u2028\u2029]+/g, ' ').trim();
const text = (min: number, max: number, msg: string) =>
  z.string().transform(clean).pipe(z.string().min(min, msg).max(max));

export const leadSchema = z
  .object({
    intent: z.enum(intents),
    name: text(2, 100, 'Enter your name'),
    email: z.string().transform(clean).pipe(z.email('Enter a valid email').max(200)),
    phone: z
      .string()
      .transform(clean)
      .pipe(z.string().max(20))
      .refine((v) => v === '' || /^\+?[0-9 ()-]{7,20}$/.test(v), 'Enter a valid phone number')
      .default(''),
    organisation: text(2, 150, 'Enter your organisation'),
    location: z.enum(states, 'Select your state'),
    lga: z.string().transform(clean).pipe(z.string().max(80)).optional().default(''),
    sector: z.enum(sectorOptions, 'Select your sector'),
    members: z.enum(memberBands, 'Select your team size'),
    modules: z.array(z.enum(allModules)).max(7).default([]),
    plan: z.enum(['FREE', 'PREMIUM', 'CUSTOM']).optional(),
    message: z.string().max(1000).optional().default(''),
    // Honeypot: must stay empty.
    website: z.string().max(0).optional().default(''),
  })
  .strict()
  .superRefine((v, ctx) => {
    if (v.intent === 'signup' && v.phone === '') {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'A phone number helps us review your request',
      });
    }
  });

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
