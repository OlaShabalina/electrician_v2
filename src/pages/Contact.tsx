import Seo from '../components/Seo';
import { PageHero } from '../components/Chrome';
import QuoteForm from '../components/QuoteForm';
import { ContactDetails } from '../components/Sections';
import { Container } from '../components/ui';
import { business } from '../config/business';
import { electricianSchema } from '../lib/schema';

export default function Contact() {
  return (
    <>
      <Seo title="Contact Us | Request a Call Back" description={`Contact ${business.name}, local electricians for Melbourne’s Northern and Eastern Suburbs. Call ${business.phone.display} or request a call back.`} path="/contact" schema={[electricianSchema()]} />
      <PageHero title="Need an Electrician? Get in Touch." intro="The quickest way to reach us is by phone. Or leave your details and we’ll call you back." crumbs={[{ name: 'Contact', path: '/contact' }]} />
      <section className="bg-white py-14 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <ContactDetails />
            {business.emergency.offered && <p className="mt-8 rounded-lg bg-mist p-5 text-lg"><strong className="text-ink">Urgent problem?</strong> {business.emergency.availability}.</p>}
            {business.mapEmbedUrl && (
              <div className="mt-8 aspect-[4/3] overflow-hidden rounded-xl border border-steel-300">
                <iframe title={`Map of ${business.name} service area`} src={business.mapEmbedUrl} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            )}
          </div>
          <QuoteForm />
        </Container>
      </section>
    </>
  );
}
