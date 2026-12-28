import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GET, POST } from '@/app/api/lead/route';

const valid = {
  intent: 'signup',
  phone: '+2348031234567',
  location: 'Lagos',
  name: 'Ada Obi',
  email: 'ada@example.org',
  organisation: 'Example Agency',
  sector: 'Emergency services',
  members: '11-100',
};

let n = 0;
const req = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://codebravo.ng/api/lead', {
    method: 'POST',
    headers: {
      origin: 'https://codebravo.ng',
      host: 'codebravo.ng',
      'content-type': 'application/json',
      'x-real-ip': `10.0.0.${++n}`,
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });

describe('POST /api/lead', () => {
  beforeEach(() => {
    vi.stubEnv('LEAD_EMAIL_API_KEY', 'k');
    vi.stubEnv('LEAD_TO_EMAIL', 'to@example.org');
    vi.stubEnv('LEAD_FROM_EMAIL', 'from@example.org');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('rejects other methods', async () => {
    expect((await GET()).status).toBe(405);
  });
  it('rejects a foreign origin', async () => {
    expect((await POST(req(valid, { origin: 'https://evil.example' }))).status).toBe(403);
  });
  it('rejects missing origin', async () => {
    const r = new Request('https://codebravo.ng/api/lead', {
      method: 'POST',
      body: '{}',
      headers: { 'content-type': 'application/json' },
    });
    expect((await POST(r)).status).toBe(403);
  });
  it('rejects non-JSON content type', async () => {
    expect((await POST(req(valid, { 'content-type': 'text/plain' }))).status).toBe(415);
  });
  it('rejects oversize bodies', async () => {
    expect((await POST(req({ ...valid, message: 'x'.repeat(5000) }))).status).toBe(413);
  });
  it('rejects invalid input with a generic message', async () => {
    const res = await POST(req({ ...valid, email: 'bad' }));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Invalid request' });
  });
  it('drops honeypot submissions without sending', async () => {
    const f = vi.fn();
    vi.stubGlobal('fetch', f);
    const res = await POST(req({ ...valid, website: 'spam' }));
    expect(res.status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });
  it('returns 503 when delivery is not configured', async () => {
    vi.stubEnv('LEAD_EMAIL_API_KEY', '');
    expect((await POST(req(valid))).status).toBe(503);
  });
  it('delivers a valid lead', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', f);
    const res = await POST(req(valid));
    expect(res.status).toBe(200);
    expect(f).toHaveBeenCalledOnce();
  });
  it('rate limits by IP', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', f);
    const h = { 'x-real-ip': '203.0.113.9' };
    const codes: number[] = [];
    for (let i = 0; i < 7; i++) codes.push((await POST(req(valid, h))).status);
    expect(codes.slice(0, 5).every((c) => c === 200)).toBe(true);
    expect(codes[6]).toBe(429);
  });
});
