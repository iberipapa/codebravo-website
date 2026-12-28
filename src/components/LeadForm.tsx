'use client';

import { useState } from 'react';
import { leadSchema, sectorOptions } from '@/lib/lead-schema';
import { site } from '@/content/site';

type Status = 'idle' | 'sending' | 'ok' | 'error' | 'unavailable';

const field = 'mt-1 w-full rounded-lg border border-line bg-bg px-3 py-3 text-base';

export function LeadForm({ plan }: { plan?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<
      string,
      string
    >;
    if (!raw.plan) delete raw.plan;
    const parsed = leadSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      setStatus(res.ok ? 'ok' : res.status === 503 ? 'unavailable' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'ok') {
    return (
      <p role="status" className="card font-semibold text-ok">
        Thank you. We will reply by email within two working days.
      </p>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <span id={`${k}-err`} className="mt-1 block text-sm text-danger">
        {errors[k]}
      </span>
    ) : null;
  const a11y = (k: string) => ({
    'aria-invalid': !!errors[k],
    'aria-describedby': errors[k] ? `${k}-err` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-4" aria-label="Request a demo">
      <input type="hidden" name="plan" value={plan ?? ''} />
      <div>
        <label htmlFor="name" className="font-medium">
          Full name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          className={field}
          {...a11y('name')}
        />
        {err('name')}
      </div>
      <div>
        <label htmlFor="email" className="font-medium">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={field}
          {...a11y('email')}
        />
        {err('email')}
      </div>
      <div>
        <label htmlFor="organisation" className="font-medium">
          Organisation
        </label>
        <input
          id="organisation"
          name="organisation"
          autoComplete="organization"
          required
          className={field}
          {...a11y('organisation')}
        />
        {err('organisation')}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sector" className="font-medium">
            Sector
          </label>
          <select
            id="sector"
            name="sector"
            required
            defaultValue=""
            className={field}
            {...a11y('sector')}
          >
            <option value="" disabled>
              Select
            </option>
            {sectorOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {err('sector')}
        </div>
        <div>
          <label htmlFor="members" className="font-medium">
            Team size
          </label>
          <select
            id="members"
            name="members"
            required
            defaultValue=""
            className={field}
            {...a11y('members')}
          >
            <option value="" disabled>
              Select
            </option>
            {['1-10', '11-100', '101-500', '500+'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {err('members')}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="font-medium">
          Message <span className="text-muted">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={4} maxLength={1000} className={field} />
      </div>
      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label>
          Leave empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" className="btn btn-primary w-full" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request a demo'}
      </button>
      <div aria-live="polite">
        {status === 'error' && (
          <p className="text-danger">Something went wrong. Please try again.</p>
        )}
        {status === 'unavailable' && (
          <p className="text-danger">
            The form is unavailable right now. Email us at{' '}
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
      <p className="text-xs text-muted">
        We use your details only to reply to this request and do not store them on this website. See
        the{' '}
        <a href="/privacy" className="underline">
          privacy notice
        </a>
        , in line with the Nigeria Data Protection Act 2023.
      </p>
    </form>
  );
}
