'use client';

import { useState } from 'react';
import { site } from '@/content/site';
import { states } from '@/content/nigeria';
import lgasByState from '@/data/generated/lgas.json';
import {
  allModules,
  freeModules,
  leadSchema,
  memberBands,
  sectorOptions,
  type Intent,
} from '@/lib/lead-schema';

type Status = 'idle' | 'sending' | 'ok' | 'error' | 'unavailable';

const field = 'mt-1 w-full rounded-xl border border-line bg-bg px-3.5 py-3 text-base';
const moduleLabel: Record<string, string> = {
  activities: 'Activities',
  members: 'Members',
  equipment: 'Equipment',
  hazmat: 'HazMat',
  k9: 'K9',
  lost_person: 'Lost Person',
  flood: 'Flood Response',
};

const copy: Record<Intent, { submit: string; sending: string; done: string }> = {
  signup: {
    submit: 'Submit sign-up for review',
    sending: 'Submitting…',
    done: 'Thank you. Your sign-up is in the review queue. A person will review it and email you, either to ask for more information or to send your onboarding invitation. Free access is not active until that review is complete.',
  },
  demo: {
    submit: 'Request a demo',
    sending: 'Sending…',
    done: 'Thank you. We will reply by email to arrange your guided demo.',
  },
  sales: {
    submit: 'Talk to sales',
    sending: 'Sending…',
    done: 'Thank you. Our team will contact you to scope a custom plan.',
  },
};

export function LeadForm({ intent }: { intent: Intent }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stateSel, setStateSel] = useState('');
  const lgaList =
    (lgasByState as Record<string, string[]>)[stateSel.startsWith('FCT') ? 'FCT' : stateSel] ?? [];
  const modules = intent === 'signup' ? freeModules : allModules;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      intent,
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      organisation: String(fd.get('organisation') ?? ''),
      location: String(fd.get('location') ?? ''),
      lga: String(fd.get('lga') ?? ''),
      sector: String(fd.get('sector') ?? ''),
      members: String(fd.get('members') ?? ''),
      modules: fd.getAll('modules').map(String),
      plan: intent === 'signup' ? 'FREE' : intent === 'sales' ? 'CUSTOM' : 'PREMIUM',
      message: String(fd.get('message') ?? ''),
      website: String(fd.get('website') ?? ''),
    };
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
      <p role="status" className="card !border-ok font-medium">
        {copy[intent].done}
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
    <form
      onSubmit={onSubmit}
      noValidate
      className="card space-y-4"
      aria-label={copy[intent].submit}
    >
      <div className="grid gap-4 sm:grid-cols-2">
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
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="font-medium">
            Phone {intent !== 'signup' && <span className="text-muted">(optional)</span>}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+234 803 123 4567"
            autoComplete="tel"
            className={field}
            {...a11y('phone')}
          />
          {err('phone')}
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
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="location" className="font-medium">
            State
          </label>
          <select
            id="location"
            name="location"
            required
            defaultValue=""
            onChange={(e) => setStateSel(e.target.value)}
            className={field}
            {...a11y('location')}
          >
            <option value="" disabled>
              Select
            </option>
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {err('location')}
        </div>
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
            {memberBands.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {err('members')}
        </div>
      </div>
      <div>
        <label htmlFor="lga" className="font-medium">
          Local government area <span className="text-muted">(optional)</span>
        </label>
        <input
          id="lga"
          name="lga"
          list="lga-options"
          autoComplete="off"
          placeholder={stateSel ? 'Start typing' : 'Select a state first'}
          className={field}
        />
        <datalist id="lga-options">
          {lgaList.map((l) => (
            <option key={l} value={l} />
          ))}
        </datalist>
      </div>
      <fieldset>
        <legend className="font-medium">Modules you need</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {modules.map((m) => (
            <label
              key={m}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-soft"
            >
              <input
                type="checkbox"
                name="modules"
                value={m}
                defaultChecked={intent === 'signup'}
                className="accent-[var(--brand)]"
              />
              {moduleLabel[m]}
            </label>
          ))}
        </div>
        {intent === 'signup' && (
          <p className="mt-2 text-xs text-muted">
            The Free plan covers activities, members and equipment. Specialist modules need Premium.
          </p>
        )}
      </fieldset>
      <div>
        <label htmlFor="message" className="font-medium">
          {intent === 'signup' ? 'Tell us about your unit' : 'Message'}{' '}
          <span className="text-muted">(optional)</span>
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
        {status === 'sending' ? copy[intent].sending : copy[intent].submit}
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
        We use your details only to review and reply to this request and do not store them on this
        website. See the{' '}
        <a href="/privacy" className="underline">
          privacy notice
        </a>
        , in line with the Nigeria Data Protection Act 2023.
      </p>
    </form>
  );
}
