import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CircleAlert, CircleCheck, Loader2, Phone, Mail } from 'lucide-react';
import { business, formConfigured } from '../config/business';
import { cx } from './ui';

/**
 * Simple call-back request: four fields only.
 * Sends multipart/form-data to business.form.endpoint (Formspree, Web3Forms, your own API…).
 * While no endpoint is set it says so clearly and never pretends the request was sent.
 */
type Values = { name: string; phone: string; suburb: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-configured';

const empty: Values = { name: '', phone: '', suburb: '', message: '' };
const AU_PHONE = /^(?:\+?61|0)[2-478]\d{8}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!AU_PHONE.test(v.phone.replace(/[\s()-]/g, ''))) e.phone = 'Please check your phone number, for example 0400 000 000.';
  if (v.suburb.trim().length < 2) e.suburb = 'Please enter your suburb.';
  if (v.message.trim().length < 3) e.message = 'Please tell us briefly what you need help with.';
  return e;
}

export default function QuoteForm({ title = 'Request a call back' }: { title?: string; compact?: boolean }) {
  const [params] = useSearchParams();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef(Date.now());
  const statusRef = useRef<HTMLDivElement>(null);

  // Prefill from links such as /contact?service=Lighting%20Installation&suburb=Preston
  useEffect(() => {
    const service = params.get('service');
    const suburb = params.get('suburb');
    setValues((v) => ({ ...v, suburb: suburb ?? v.suburb, message: service && !v.message ? `${service}: ` : v.message }));
  }, [params]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    // Spam protection: hidden honeypot field + minimum time on page.
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement | null)?.value;
    if (honeypot || Date.now() - startedAt.current < 3000) {
      setStatus('error');
      return;
    }
    if (!formConfigured) {
      setStatus('not-configured');
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }
    setStatus('sending');
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([k, v]) => fd.append(k, v));
      Object.entries(business.form.extraFields).forEach(([k, v]) => fd.append(k, v));
      fd.append('_subject', `Call-back request — ${values.name} — ${values.suburb}`);
      const res = await fetch(business.form.endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      setValues(empty);
      form.reset();
    } catch {
      setStatus('error');
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const lbl = 'mb-2 block text-lg font-bold text-ink';
  const err = (k: keyof Values) =>
    errors[k] ? <p id={`${k}-err`} className="mt-2 flex items-center gap-2 text-lg text-red-700"><CircleAlert className="h-5 w-5 shrink-0" aria-hidden />{errors[k]}</p> : null;
  const a11y = (k: keyof Values) => ({ id: `f-${k}`, name: k, 'aria-invalid': Boolean(errors[k]) || undefined, 'aria-describedby': errors[k] ? `${k}-err` : undefined });

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-xl border-2 border-green-700 bg-white p-8 text-center outline-none">
        <CircleCheck className="mx-auto h-14 w-14 text-green-700" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold text-ink">Thank you. We’ve received your request.</h3>
        <p className="mt-3 text-lg">We’ll call you back as soon as we can. If it’s urgent, please call {business.phone.display}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border border-steel-300 bg-white p-6 sm:p-8" aria-labelledby="quote-form-title">
      <h2 id="quote-form-title" className="text-2xl font-bold text-ink">{title}</h2>
      <p className="mt-2 text-lg">Leave your details and we’ll call you back.</p>
      {!formConfigured && (
        <p className="mt-4 rounded-lg bg-volt-soft p-4 text-lg" role="note">
          <strong>Note:</strong> this online form isn’t set up yet. Please call {business.phone.display} for now. (Site owner: add a form endpoint in src/config/business.ts.)
        </p>
      )}

      <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {status === 'not-configured' && (
          <div className="mt-5 rounded-lg border-2 border-red-700 bg-red-50 p-5 text-lg" role="alert">
            <p className="font-bold">Sorry, your request has not been sent. The online form isn’t set up yet.</p>
            <p className="mt-2">Please call or email us instead:</p>
            <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              <a className="inline-flex items-center gap-2 font-bold text-ink underline" href={`tel:${business.phone.href}`}><Phone className="h-5 w-5" aria-hidden />{business.phone.display}</a>
              <a className="inline-flex items-center gap-2 font-bold text-ink underline" href={`mailto:${business.email}?subject=${encodeURIComponent('Call-back request')}&body=${encodeURIComponent(`Name: ${values.name}\nPhone: ${values.phone}\nSuburb: ${values.suburb}\n\n${values.message}`)}`}><Mail className="h-5 w-5" aria-hidden />Email us</a>
            </p>
          </div>
        )}
        {status === 'error' && (
          <div className="mt-5 rounded-lg border-2 border-red-700 bg-red-50 p-5 text-lg" role="alert">
            Sorry, something went wrong and your request wasn’t sent. Please call us on {business.phone.display}.
          </div>
        )}
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="f-name" className={lbl}>Your name</label>
          <input {...a11y('name')} value={values.name} onChange={set('name')} autoComplete="name" className={cx('field', errors.name && 'field-error')} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="f-phone" className={lbl}>Phone number</label>
          <input {...a11y('phone')} type="tel" inputMode="tel" value={values.phone} onChange={set('phone')} autoComplete="tel" className={cx('field', errors.phone && 'field-error')} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor="f-suburb" className={lbl}>Suburb</label>
          <input {...a11y('suburb')} value={values.suburb} onChange={set('suburb')} autoComplete="address-level2" className={cx('field', errors.suburb && 'field-error')} />
          {err('suburb')}
        </div>
        <div>
          <label htmlFor="f-message" className={lbl}>What do you need help with?</label>
          <textarea {...a11y('message')} rows={4} value={values.message} onChange={set('message')} placeholder="For example: a power point has stopped working" className={cx('field resize-y', errors.message && 'field-error')} />
          {err('message')}
        </div>
        {/* Honeypot: hidden from people, often filled in by spam bots */}
        <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden>
          <label>Company website<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </div>

      <button type="submit" disabled={status === 'sending'} className="mt-7 inline-flex min-h-[64px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-6 text-xl font-bold uppercase text-white hover:bg-ink-dark disabled:opacity-60">
        {status === 'sending' ? <><Loader2 className="h-6 w-6 animate-spin" aria-hidden /> Sending…</> : 'Request a call back'}
      </button>
      <p className="mt-4 text-center text-base">Prefer to talk? Call <a href={`tel:${business.phone.href}`} className="font-bold text-ink underline">{business.phone.display}</a>. We only use your details to reply. <Link to="/privacy-policy" className="underline">Privacy Policy</Link></p>
    </form>
  );
}
