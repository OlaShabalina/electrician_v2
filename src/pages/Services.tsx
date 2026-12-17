import { Link } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import Seo from '../components/Seo';
import { PageHero } from '../components/Chrome';
import { CTASection } from '../components/Sections';
import { ButtonLink, CallButton, Container, cx } from '../components/ui';
import { visibleServices } from '../lib/visible';
import { servicePath } from '../data/services';
import { serviceSchema } from '../lib/schema';

export default function Services() {
  const list = visibleServices();
  return (
    <>
      <Seo
        title="Electrical Services Melbourne | Residential & Commercial Electrician"
        description="Electrical services across Melbourne’s north and east: repairs, lighting, power points, switchboards, smoke alarms, ceiling fans, EV chargers and more. Call for a free quote."
        path="/services"
        schema={list.map((s) => serviceSchema(s.title, s.summary, servicePath(s)))}
      />
      <PageHero
        title="Our Electrical Services"
        intro="Licensed electricians for homes and businesses across Melbourne’s Northern and Eastern Suburbs. If you can’t see your job here, just give us a call."
        crumbs={[{ name: 'Services', path: '/services' }]}
      />

      <section className="bg-white py-12 sm:py-16">
        <Container>
          {/* Simple list of links to each service on this page */}
          <nav aria-label="Services on this page" className="rounded-xl bg-mist p-6">
            <h2 className="text-xl font-bold text-ink">Jump to a service</h2>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((s) => (
                <li key={s.id}><Link to={`/services#${s.id}`} preventScrollReset className="flex min-h-[48px] items-center gap-2 text-lg text-ink underline">{s.title}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 divide-y divide-steel-300">
            {list.map((s) => {
              const Icon = s.icon;
              return (
                <section key={s.id} id={s.id} className="scroll-mt-32 py-10" aria-labelledby={`${s.id}-h`}>
                  <div className="flex items-start gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-mist text-ink"><Icon className="h-7 w-7" aria-hidden /></span>
                    <div className="max-w-3xl">
                      <h2 id={`${s.id}-h`} className="text-3xl font-bold text-ink">{s.title}</h2>
                      <p className="mt-3 text-lg leading-relaxed">{s.description}</p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                        {s.includes.map((x) => <li key={x} className="flex gap-2 text-lg"><Check className="mt-1 h-5 w-5 shrink-0 text-ink" aria-hidden />{x}</li>)}
                      </ul>
                      <div className={cx('mt-6 flex flex-col gap-3 sm:flex-row sm:items-center')}>
                        <CallButton label="Call us about this" />
                        <ButtonLink to={`/contact?service=${encodeURIComponent(s.title)}`} variant="secondary">Request a quote</ButtonLink>
                        {s.detail && (
                          <Link to={servicePath(s)} className="inline-flex min-h-[48px] items-center gap-1 text-lg font-semibold text-ink underline">
                            More about {s.title.toLowerCase()} <ChevronRight className="h-5 w-5" aria-hidden />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
