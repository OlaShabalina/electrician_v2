import { Link } from 'react-router-dom';
import { Check, Phone, ChevronRight } from 'lucide-react';
import Seo from '../components/Seo';
import { PageHero } from '../components/Chrome';
import { CTASection, FAQList, SuburbGrid } from '../components/Sections';
import { ButtonLink, CallButton, Container, SectionHeading } from '../components/ui';
import { business } from '../config/business';
import { detailServices, serviceById, servicePath, type Service, type ServiceDetail as SD } from '../data/services';
import { homeSuburbs } from '../data/suburbs';
import { faqSchema, serviceSchema } from '../lib/schema';

export default function ServiceDetail({ service }: { service: Service & { detail: SD } }) {
  const d = service.detail;
  const path = servicePath(service);
  const others = detailServices.filter((s) => s.id !== service.id);
  return (
    <>
      <Seo title={d.seoTitle} description={d.metaDescription} path={path} schema={[serviceSchema(service.title, d.metaDescription, path), faqSchema(d.faqs)]} />
      <PageHero title={d.h1} intro={service.summary} crumbs={[{ name: 'Services', path: '/services' }, { name: service.title, path }]}>
        <CallButton />
        <ButtonLink to={`/contact?service=${encodeURIComponent(service.title)}`} variant="secondary">Request a quote</ButtonLink>
      </PageHero>

      <section className="bg-white py-14 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_340px]">
          <article className="prose-site max-w-3xl">
            {d.intro.map((p, i) => <p key={i} className={i === 0 ? '!text-xl' : ''}>{p}</p>)}
            {d.sections.map((sec) => (
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
                {sec.points && <ul>{sec.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
              </section>
            ))}
            <h2>Common problems we fix</h2>
            <ul className="!list-none !pl-0">
              {d.problems.map((p) => (
                <li key={p.title} className="!mb-4"><strong className="text-ink">{p.title}.</strong> {p.body}</li>
              ))}
            </ul>
            <h2>Benefits</h2>
            <ul className="!list-none !pl-0">
              {service.benefits.map((b) => <li key={b} className="flex gap-3"><Check className="mt-1 h-6 w-6 shrink-0 text-ink" aria-hidden />{b}</li>)}
            </ul>
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border-2 border-ink bg-white p-7">
              <h2 className="text-2xl font-bold text-ink">Talk to an electrician</h2>
              <p className="mt-2 text-lg">Call us and describe the problem. We’re happy to help.</p>
              <a href={`tel:${business.phone.href}`} className="mt-5 flex items-center gap-3 text-3xl font-bold text-ink underline decoration-volt decoration-[3px]">
                <Phone className="h-7 w-7" aria-hidden /> {business.phone.display}
              </a>
              <ul className="mt-5 space-y-1 border-t border-steel-300 pt-4 text-lg">
                {business.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}
              </ul>
            </div>
            <nav aria-label="Other services" className="mt-8">
              <h2 className="text-xl font-bold text-ink">Other services</h2>
              <ul className="mt-2">
                {others.map((o) => (
                  <li key={o.id}><Link to={servicePath(o)} className="flex min-h-[48px] items-center justify-between text-lg text-ink underline">{o.title} <ChevronRight className="h-5 w-5" aria-hidden /></Link></li>
                ))}
              </ul>
            </nav>
          </aside>
        </Container>
      </section>

      <section className="bg-mist py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading title="Common questions" />
          <FAQList faqs={d.faqs} />
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <Container>
          <SectionHeading title={`${service.title} across Melbourne’s north and east`} />
          <div className="mt-8"><SuburbGrid names={homeSuburbs} /></div>
          <p className="mt-6 text-lg">
            Related:{' '}
            {service.related.map((r, k) => { const rs = serviceById(r); return rs ? <span key={r}>{k > 0 && ' · '}<Link className="text-ink underline" to={servicePath(rs)}>{rs.title}</Link></span> : null; })}
            {' · '}<Link className="text-ink underline" to="/service-areas">All service areas</Link>
          </p>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
