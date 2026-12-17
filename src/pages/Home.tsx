import { BadgeCheck, Smile, Building2, MapPin, Check } from 'lucide-react';
import Seo from '../components/Seo';
import ServiceCard from '../components/ServiceCard';
import QuoteForm from '../components/QuoteForm';
import { SuburbGrid, Testimonials, ContactDetails } from '../components/Sections';
import { ButtonLink, CallButton, Container, Img, PlaceholderTag, SectionHeading } from '../components/ui';
import { business } from '../config/business';
import { images } from '../config/images';
import { homeServiceIds } from '../lib/visible';
import { serviceById } from '../data/services';
import { homeSuburbs } from '../data/suburbs';
import { electricianSchema } from '../lib/schema';

const why = [
  { icon: BadgeCheck, title: 'Professional Electrical Services', body: 'Licensed electricians doing safe, tidy work to Australian standards.' },
  { icon: Smile, title: 'Reliable and Friendly Service', body: 'We turn up when we say, explain things clearly and treat your home with respect.' },
  { icon: Building2, title: 'Residential & Commercial', body: 'From a single light switch at home to work for local businesses.' },
  { icon: MapPin, title: 'Melbourne North & East', body: 'Local electricians working across the Northern and Eastern Suburbs.' },
];

/** Plain-English one-liners for the homepage list. */
const plain: Record<string, string> = {
  repairs: 'Lights or power points not working, or a switch that keeps tripping? We find the fault and fix it.',
  lighting: 'New lights, LED downlights, outdoor and garden lights, installed neatly.',
  powerpoints: 'Extra power points where you need them, so you can stop using power boards.',
  switchboards: 'Replace an old fuse box with a modern switchboard and safety switches.',
  'ceiling-fans': 'New or replacement ceiling fans to keep you cool in summer.',
  'smoke-alarms': 'Hardwired smoke alarms installed, replaced and tested.',
  residential: 'All kinds of electrical work for houses, units and townhouses.',
  commercial: 'Electrical work for shops, offices and other businesses.',
};

export default function Home() {
  return (
    <>
      <Seo
        title={`Electrician Melbourne | Northern & Eastern Suburbs | ${business.name}`}
        description="Friendly, licensed local electricians for homes and businesses across Melbourne’s Northern and Eastern Suburbs. Repairs, lighting, power points, switchboards and smoke alarms. Call today."
        path="/"
        schema={[electricianSchema()]}
      />

      {/* HERO */}
      <section className="bg-white py-8 sm:py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="text-[clamp(2.3rem,5.5vw,3.6rem)] font-bold leading-[1.1] text-ink">Need a Reliable Electrician in Melbourne?</h1>
            <p className="mt-5 text-xl leading-relaxed sm:text-2xl">
              Friendly, professional electrical services for homes and businesses across Melbourne’s Northern and Eastern Suburbs.
            </p>
            <p className="mt-5 flex items-start gap-3 rounded-lg bg-volt-soft px-4 py-3 text-lg font-semibold text-ink">
              <Check className="mt-0.5 h-6 w-6 shrink-0" aria-hidden />
              Quality workmanship. Honest service. Local electricians you can trust.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <CallButton big label={`CALL NOW: ${business.phone.display}`} />
              <ButtonLink to="/contact" variant="secondary" className="min-h-[64px] whitespace-nowrap uppercase">Request a quote</ButtonLink>
            </div>
          </div>
          <figure className="relative overflow-hidden rounded-xl border border-steel-300 bg-mist">
            <Img k="heroHome" eager className="aspect-[4/3]" />
            {images.heroHome.placeholder && (
              <figcaption className="absolute bottom-3 left-3"><PlaceholderTag>Placeholder: replace with a photo of your team</PlaceholderTag></figcaption>
            )}
          </figure>
        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <SectionHeading title="Why Choose Us?" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-xl bg-white p-6">
                <Icon className="h-9 w-9 text-ink" aria-hidden />
                <h3 className="mt-4 text-xl font-bold text-ink">{title}</h3>
                <p className="mt-2 text-lg">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading title="Our Electrical Services" intro="Here are the jobs we’re asked to help with most. Not sure what you need? Just call and describe the problem." />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {homeServiceIds.map((id) => {
              const s = serviceById(id)!;
              return <li key={id}><ServiceCard s={s} text={plain[id]} /></li>;
            })}
          </ul>
          <p className="mt-8 text-lg"><ButtonLink to="/services" variant="secondary">See all our services</ButtonLink></p>
        </Container>
      </section>

      {/* SERVICE AREAS */}
      <section className="bg-mist py-16 sm:py-20">
        <Container>
          <SectionHeading title="Servicing Melbourne’s Northern & Eastern Suburbs" />
          <div className="mt-10"><SuburbGrid names={homeSuburbs} /></div>
          <div className="mt-10 flex flex-col items-start gap-4 rounded-xl bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="text-2xl font-bold text-ink">Not sure if we service your suburb? Give us a call.</p>
            <CallButton big label="CALL NOW" className="w-full sm:w-auto" />
          </div>
        </Container>
      </section>

      <Testimonials />

      {/* CONTACT */}
      <section id="contact" className="bg-mist py-16 sm:py-20">
        <Container>
          <SectionHeading title="Need an Electrician? Get in Touch." />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <ContactDetails />
            <QuoteForm />
          </div>
        </Container>
      </section>
    </>
  );
}
