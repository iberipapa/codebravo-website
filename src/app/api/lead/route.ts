import { site } from '@/content/site';
import { leadSchema } from '@/lib/lead-schema';
import { createRateLimiter } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY = 4096;
const limiter = createRateLimiter(5, 10 * 60 * 1000);

const json = (body: unknown, status: number, extra?: HeadersInit) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store', ...extra } });

function allowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  const host = req.headers.get('host');
  if (origin === site.url) return true;
  // Same-origin requests (Vercel preview deployments).
  if (host && origin === `https://${host}`) return true;
  return process.env.NODE_ENV !== 'production' && origin === `http://${host}`;
}

export async function POST(req: Request) {
  if (!allowedOrigin(req)) return json({ error: 'Request rejected' }, 403);
  if (!req.headers.get('content-type')?.includes('application/json')) {
    return json({ error: 'Request rejected' }, 415);
  }

  const ip =
    req.headers.get('x-real-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';
  if (!limiter.allow(ip))
    return json({ error: 'Too many requests' }, 429, { 'retry-after': '600' });

  const text = await req.text();
  if (text.length > MAX_BODY) return json({ error: 'Request rejected' }, 413);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: 'Invalid request' }, 400);
  }

  // Honeypot: pretend success, deliver nothing.
  if (
    typeof body === 'object' &&
    body &&
    typeof (body as Record<string, unknown>).website === 'string' &&
    (body as Record<string, string>).website !== ''
  ) {
    return json({ ok: true }, 200);
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Invalid request' }, 400);

  const apiKey = process.env.LEAD_EMAIL_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!apiKey || !to || !from) return json({ error: 'Unavailable' }, 503);

  const l = parsed.data;
  const label = {
    signup: 'Free plan sign-up (needs review)',
    demo: 'Demo request',
    sales: 'Sales enquiry',
  }[l.intent];
  const lines = [
    `Type: ${label}`,
    `Name: ${l.name}`,
    `Email: ${l.email}`,
    `Phone: ${l.phone || 'n/a'}`,
    `Organisation: ${l.organisation}`,
    `State: ${l.location}`,
    `Sector: ${l.sector}`,
    `Team size: ${l.members}`,
    `Requested plan: ${l.plan ?? 'n/a'}`,
    `Requested modules: ${l.modules.join(', ') || 'n/a'}`,
    '',
    l.message,
  ].join('\n');
  const id = crypto.randomUUID();
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: l.email,
        subject: `${label}: ${l.organisation}`.slice(0, 150),
        text: lines,
      }),
      signal: AbortSignal.timeout(5000),
    });
    console.info(JSON.stringify({ event: 'lead', id, delivered: res.ok }));
    if (!res.ok) return json({ error: 'Delivery failed' }, 502);
    return json({ ok: true }, 200);
  } catch {
    console.info(JSON.stringify({ event: 'lead', id, delivered: false }));
    return json({ error: 'Delivery failed' }, 502);
  }
}

export function GET() {
  return json({ error: 'Method not allowed' }, 405, { allow: 'POST' });
}
