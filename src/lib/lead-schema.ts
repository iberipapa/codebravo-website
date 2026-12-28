import { z } from 'zod';

export const sectorOptions = [
  'Emergency services',
  'Security agency',
  'Facility management',
  'School or estate',
  'NGO or volunteer unit',
  'Oil, gas or industrial',
  'Other',
] as const;

const clean = (s: string) => s.replace(/[\r\n\u2028\u2029]+/g, ' ').trim();

export const leadSchema = z
  .object({
    name: z.string().transform(clean).pipe(z.string().min(2, 'Enter your name').max(100)),
    email: z.string().transform(clean).pipe(z.email('Enter a valid email').max(200)),
    organisation: z
      .string()
      .transform(clean)
      .pipe(z.string().min(2, 'Enter your organisation').max(150)),
    sector: z.enum(sectorOptions),
    members: z.enum(['1-10', '11-100', '101-500', '500+']),
    plan: z.enum(['FREE', 'PREMIUM', 'CUSTOM']).optional(),
    message: z.string().max(1000).optional().default(''),
    // Honeypot: must stay empty.
    website: z.string().max(0).optional().default(''),
  })
  .strict();

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
