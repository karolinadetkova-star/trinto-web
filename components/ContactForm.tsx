'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow } from './ui';
import { t } from '@/lib/content';
import { pageUrl, type Locale } from '@/lib/i18n';

// Set NEXT_PUBLIC_FORM_ENDPOINT to a form service URL (Formspree, Basin, a Cloud Function…) to send messages.
// Without it the form still checks its fields, then says it is not connected and offers the email address.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? '';

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'offline';

/** The call request form, as in the V0 site: name, email, company, need, message, consent and a honeypot. */
export default function ContactForm({ locale }: { locale: Locale }) {
  const c = t(locale);
  const f = c.pages.contact;
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [need, setNeed] = useState('');

  // "?need=infrastructure" (from an infrastructure button) preselects what the visitor needs.
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('need');
    if (v && f.needs.some((n) => n.value === v)) setNeed(v);
  }, [f.needs]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = form.current;
    if (!el || status === 'sending') return;
    const data = new FormData(el);
    if (data.get('website')) { setStatus('sent'); return; } // a bot filled the hidden field
    if (!ENDPOINT) { setStatus('offline'); return; }
    setStatus('sending');
    try {
      data.append('language', locale);
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      el.reset();
      setNeed('');
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const msg = status === 'sent' ? f.sent : status === 'failed' ? f.failed : status === 'offline' ? f.offline : '';
  const mail = <a href={`mailto:${c.brand.email}`}>{c.brand.email}</a>;

  return (
    <form ref={form} className="form card" onSubmit={submit} noValidate={false}>
      <div className="form-row">
        <label className="field">
          <span>{f.fields.name}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="field">
          <span>{f.fields.email}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span>{f.fields.company} <small>({f.optional})</small></span>
          <input name="company" type="text" autoComplete="organization" />
        </label>
        <label className="field">
          <span>{f.fields.need}</span>
          <select name="need" value={need} onChange={(e) => setNeed(e.target.value)} required>
            <option value="" disabled>—</option>
            {f.needs.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
          </select>
        </label>
      </div>
      <label className="field">
        <span>{f.fields.message}</span>
        <textarea name="message" rows={6} placeholder={f.placeholder} required />
      </label>

      {/* Honeypot: hidden from people, often filled by bots. */}
      <div className="hp" aria-hidden="true">
        <label>Website <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="consent">
        <input name="consent" type="checkbox" required />
        <span>{f.fields.consent} <a href={pageUrl(locale, 'privacy')}>{c.footer.links.privacy.toLowerCase()}</a>.</span>
      </label>

      <div className="form-end">
        <button type="submit" className="btn btn-fill" disabled={status === 'sending'}>
          {status === 'sending' ? f.sending : f.submit} <Arrow />
        </button>
        <p className={`form-msg${status === 'sent' ? ' ok' : ''}`} role="status" aria-live="polite">
          {msg}{status === 'failed' || status === 'offline' ? <> {mail}.</> : null}
        </p>
      </div>
    </form>
  );
}
