import { Link } from 'react-router-dom';
import { Phone, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { business } from '../config/business';
import { breadcrumbSchema } from '../lib/schema';
import { Container } from './ui';

/** Slim notice shown while business.placeholderMode is true. */
export function PlaceholderNotice() {
  if (!business.placeholderMode) return null;
  return (
    <div className="bg-volt px-4 py-2 text-center text-base font-semibold text-ink">
      Template preview: business details are placeholders. Edit src/config/business.ts.
    </div>
  );
}

/** Fixed bottom bar on mobile. Calling is the most prominent action. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.6fr_1fr] gap-2 border-t border-steel-300 bg-white p-2.5 lg:hidden" style={{ paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}>
      <a href={`tel:${business.phone.href}`} className="flex min-h-[60px] items-center justify-center gap-2 rounded-lg bg-ink text-lg font-bold text-white">
        <Phone className="h-6 w-6 text-volt" aria-hidden /> CALL NOW
      </a>
      <Link to="/contact" className="flex min-h-[60px] items-center justify-center rounded-lg border-2 border-ink px-2 text-center text-base font-bold leading-tight text-ink">
        REQUEST A QUOTE
      </Link>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[]; light?: boolean }) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(all))}</script>
      </Helmet>
      <nav aria-label="Breadcrumb" className="text-steel-600">
        <ol className="flex flex-wrap items-center gap-1.5 text-base">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-4 w-4" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-charcoal">{it.name}</span>
              ) : (
                <Link to={it.path} className="underline hover:text-ink">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Simple light page heading for inner pages (the image prop is accepted but not shown). */
export function PageHero({ title, intro, crumbs, children }: { title: string; intro?: React.ReactNode; crumbs: { name: string; path: string }[]; image?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="border-b border-steel-300 bg-mist py-10 sm:py-14">
      <Container>
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-5 max-w-4xl text-[clamp(2.1rem,5vw,3.2rem)] font-bold leading-tight text-ink">{title}</h1>
        {intro && <p className="mt-4 max-w-3xl text-xl leading-relaxed text-charcoal">{intro}</p>}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {children ?? (
            <a href={`tel:${business.phone.href}`} className="inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-lg bg-ink px-7 text-lg font-bold text-white hover:bg-ink-dark">
              <Phone className="h-5 w-5 text-volt" aria-hidden /> Call now: {business.phone.display}
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
