import { ShieldCheck, Sparkles, MessageSquare, Users } from 'lucide-react';
import Seo from '../components/Seo';
import { PageHero } from '../components/Chrome';
import { CTASection } from '../components/Sections';
import { ButtonLink, CallButton, Container, Img, PlaceholderTag, SectionHeading } from '../components/ui';
import { business } from '../config/business';
import { images } from '../config/images';
import { electricianSchema } from '../lib/schema';

const values = [
  { icon: ShieldCheck, t: 'Safety first', b: 'Every job is tested before we leave. If we notice a safety problem, we’ll tell you about it.' },
  { icon: Sparkles, t: 'Careful, quality work', b: 'Neat, tidy work that’s done properly the first time.' },
  { icon: MessageSquare, t: 'Honest and clear', b: 'We explain things in plain English and agree the price before we start.' },
  { icon: Users, t: 'Respect for your home', b: 'We look after your home as if it were our own and clean up when we’re done.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Local Melbourne Electricians"
        description={`About ${business.name}, a licensed local electrical contractor serving homes and businesses across Melbourne’s Northern and Eastern Suburbs.`}
        path="/about"
        schema={[electricianSchema()]}
      />
      <PageHero title="About Us" intro="Local electricians looking after homes, families and businesses across Melbourne’s Northern and Eastern Suburbs." crumbs={[{ name: 'About Us', path: '/about' }]} />

      <section className="bg-white py-14 sm:py-16">
        <Container className="grid items-start gap-10 lg:grid-cols-2">
          <div className="prose-site">
            {/* PLACEHOLDER — replace with your own story. Only include experience, qualifications or awards you can verify. */}
            <h2 className="!mt-0">Who we are</h2>
            <p>We’re a team of licensed electricians who believe electrical work should be safe, tidy and stress-free. We help with everything from a light that won’t turn on to new switchboards and smoke alarms.</p>
            <p>Many of our customers are homeowners, families and retirees who simply want a reliable electrician they can trust to do the job properly. You’ll always get a clear explanation, a fair price agreed before we start, and work done properly.</p>
            <p className="rounded-lg border-2 border-dashed border-steel-400 bg-mist p-4">Placeholder: add your own story here: who you are, how you work, and what makes your business different.</p>
            <p><strong>{business.licence.label}</strong> {business.licence.number} · <strong>ABN</strong> {business.abn}</p>
          </div>
          <figure className="relative overflow-hidden rounded-xl border border-steel-300">
            <Img k="aboutHome" className="aspect-[4/3]" />
            {images.aboutHome.placeholder && <figcaption className="absolute bottom-3 left-3"><PlaceholderTag>Placeholder: replace with a photo of your team</PlaceholderTag></figcaption>}
          </figure>
        </Container>
      </section>

      <section className="bg-mist py-14 sm:py-16">
        <Container>
          <SectionHeading title="How we work" />
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {values.map(({ icon: Icon, t, b }) => (
              <li key={t} className="flex gap-4 rounded-xl bg-white p-7">
                <Icon className="mt-1 h-8 w-8 shrink-0 text-ink" aria-hidden />
                <div><h3 className="text-2xl font-bold text-ink">{t}</h3><p className="mt-2 text-lg">{b}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CallButton big />
            <ButtonLink to="/contact" variant="secondary" className="min-h-[64px]">Talk to our team</ButtonLink>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
