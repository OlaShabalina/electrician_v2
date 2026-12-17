import { Link } from 'react-router-dom';
import { Star, ChevronDown, Search, Check, Phone, Mail, Clock, MapPin, MessageSquare, CalendarCheck, FileText, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { business } from '../config/business';
import { testimonials, hasRealTestimonials } from '../data/testimonials';
import { northSuburbs, eastSuburbs, suburbs, suburbPath, type Suburb } from '../data/suburbs';
import type { FAQ } from '../data/services';
import { ButtonLink, CallButton, Container, SectionHeading, cx } from './ui';

export function CTASection({ title = 'Need an Electrician in Melbourne?', text = 'Call us for a friendly chat about your job, or ask for a free quote.' }: { title?: string; text?: string }) {
  return (
    <section className="bg-mist py-16 sm:py-20">
      <Container className="text-center">
        <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-tight text-ink">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-xl">{text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <CallButton big />
          <ButtonLink to="/contact" variant="secondary" className="min-h-[64px]">Request a quote</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export function FAQList({ faqs, className }: { faqs: FAQ[]; className?: string }) {
  return (
    <div className={cx('divide-y divide-steel-300 border-y border-steel-300', className)}>
      {faqs.map((f) => (
        <details key={f.q} className="group [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-semibold text-ink">
            {f.q}
            <ChevronDown className="h-6 w-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="pb-6 text-lg leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function SuburbLink({ s }: { s: Suburb }) {
  return (
    <li>
      <Link to={suburbPath(s)} className="flex min-h-[48px] items-center gap-2 text-lg text-charcoal hover:text-ink hover:underline">
        <MapPin className="h-4 w-4 shrink-0 text-ink" aria-hidden />
        {s.name}
      </Link>
    </li>
  );
}

/** Two plain lists of suburbs. Pass `names` to show a shorter selection. */
export function SuburbGrid({ names }: { dark?: boolean; names?: { north: string[]; east: string[] } }) {
  const pick = (list: Suburb[], n?: string[]) => (n ? n.map((x) => list.find((s) => s.name === x)).filter((s): s is Suburb => Boolean(s)) : list);
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {[
        { title: 'Northern Suburbs', list: pick(northSuburbs, names?.north) },
        { title: 'Eastern Suburbs', list: pick(eastSuburbs, names?.east) },
      ].map((g) => (
        <div key={g.title} className="rounded-xl border border-steel-300 bg-white p-6 sm:p-8">
          <h3 className="text-2xl font-bold text-ink">{g.title}</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {g.list.map((s) => <SuburbLink key={s.slug} s={s} />)}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Suburb lookup used on the Service Areas page. */
export function AreaChecker() {
  const [q, setQ] = useState('');
  const match = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return null;
    return suburbs.filter((s) => s.name.toLowerCase().startsWith(t)).slice(0, 4);
  }, [q]);
  return (
    <div className="rounded-xl border-2 border-ink bg-white p-6 sm:p-8">
      <label htmlFor="area-check" className="text-2xl font-bold text-ink">Do we cover your suburb?</label>
      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-steel-500" aria-hidden />
        <input id="area-check" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type your suburb" autoComplete="address-level2" className="field pl-12" />
      </div>
      <div aria-live="polite" className="mt-4 min-h-[56px] text-lg">
        {match && match.length > 0 && (
          <ul className="space-y-2">
            {match.map((s) => (
              <li key={s.slug} className="flex flex-wrap items-center gap-2">
                <Check className="h-5 w-5 text-green-700" aria-hidden />
                <span>Yes, we service <strong>{s.name}</strong>.</span>
              </li>
            ))}
          </ul>
        )}
        {match && match.length === 0 && <p>Not sure if we service your suburb? Give us a call on <a className="font-bold text-ink underline" href={`tel:${business.phone.href}`}>{business.phone.display}</a>.</p>}
        {!match && <p className="text-steel-600">Start typing to check.</p>}
      </div>
    </div>
  );
}

/**
 * Shows up to three genuine reviews. While only placeholder reviews exist, it shows a
 * simple "what to expect" section instead, so no invented testimonials are ever displayed.
 * The points below describe how the business works — edit them to match yours.
 */
export function Testimonials() {
  if (hasRealTestimonials) {
    const real = testimonials.filter((t) => !t.placeholder).slice(0, 3);
    return (
      <section className="bg-white py-16 sm:py-20" aria-labelledby="reviews-h">
        <Container>
          <SectionHeading title={<span id="reviews-h">What Our Customers Say</span>} />
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {real.map((t, i) => (
              <li key={i}>
                <figure className="h-full rounded-xl border border-steel-300 bg-white p-7">
                  <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} className={cx('h-5 w-5', k < t.rating ? 'fill-volt text-volt' : 'text-steel-400')} aria-hidden />)}
                  </div>
                  <blockquote className="mt-4 text-lg leading-relaxed">“{t.text}”</blockquote>
                  <figcaption className="mt-5 text-lg font-bold text-ink">{t.name}, {t.suburb}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    );
  }
  const points = [
    { icon: CalendarCheck, t: 'We turn up when we say', b: 'We agree a time with you and let you know if anything changes.' },
    { icon: MessageSquare, t: 'Plain-English advice', b: 'We explain the problem and your options clearly, without jargon.' },
    { icon: FileText, t: 'Price agreed first', b: 'You’ll know the cost before any work starts.' },
    { icon: Sparkles, t: 'Tidy and respectful', b: 'We look after your home and clean up when we’re finished.' },
  ];
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="expect-h">
      <Container>
        <SectionHeading title={<span id="expect-h">What You Can Expect</span>} />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {points.map(({ icon: Icon, t, b }) => (
            <li key={t} className="flex gap-4 rounded-xl border border-steel-300 p-6">
              <Icon className="mt-1 h-7 w-7 shrink-0 text-ink" aria-hidden />
              <div><h3 className="text-xl font-bold text-ink">{t}</h3><p className="mt-1 text-lg">{b}</p></div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Phone, email, area and hours — used on the homepage and contact page. */
export function ContactDetails() {
  return (
    <ul className="space-y-6 text-lg">
      <li className="flex gap-4">
        <Phone className="mt-1 h-7 w-7 shrink-0 text-ink" aria-hidden />
        <div><p className="font-bold text-ink">Phone</p><a href={`tel:${business.phone.href}`} className="text-3xl font-bold text-ink underline decoration-volt decoration-[3px]">{business.phone.display}</a></div>
      </li>
      <li className="flex gap-4">
        <Mail className="mt-1 h-7 w-7 shrink-0 text-ink" aria-hidden />
        <div><p className="font-bold text-ink">Email</p><a href={`mailto:${business.email}`} className="break-all underline">{business.email}</a></div>
      </li>
      <li className="flex gap-4">
        <MapPin className="mt-1 h-7 w-7 shrink-0 text-ink" aria-hidden />
        <div><p className="font-bold text-ink">Service area</p><p>Melbourne’s Northern &amp; Eastern Suburbs</p></div>
      </li>
      <li className="flex gap-4">
        <Clock className="mt-1 h-7 w-7 shrink-0 text-ink" aria-hidden />
        <div>
          <p className="font-bold text-ink">Business hours</p>
          {business.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>)}
        </div>
      </li>
    </ul>
  );
}
