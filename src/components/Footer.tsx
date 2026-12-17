import { Link } from 'react-router-dom';
import { business } from '../config/business';
import { homeServiceIds } from '../lib/visible';
import { serviceById, servicePath } from '../data/services';
import { homeSuburbs, suburbPath, suburbByName } from '../data/suburbs';

/** Minimal footer: name, phone, email, services, service areas, privacy. */
export default function Footer() {
  const year = new Date().getFullYear();
  const link = 'hover:underline';
  return (
    <footer className="bg-ink pb-32 pt-14 text-white lg:pb-10">
      <div className="mx-auto w-full max-w-site px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-2xl font-bold">{business.name}</p>
            <p className="mt-2 text-lg">Local electricians for Melbourne’s Northern &amp; Eastern Suburbs.</p>
            <a href={`tel:${business.phone.href}`} className="mt-6 block text-3xl font-bold text-volt hover:underline">{business.phone.display}</a>
            <a href={`mailto:${business.email}`} className="mt-2 block text-lg hover:underline">{business.email}</a>
          </div>
          <div>
            <h2 className="text-xl font-bold !text-white">Services</h2>
            <ul className="mt-4 space-y-2 text-lg">
              {homeServiceIds.map((id) => {
                const s = serviceById(id)!;
                return <li key={id}><Link className={link} to={servicePath(s)}>{s.title}</Link></li>;
              })}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold !text-white">Service areas</h2>
            {(['north', 'east'] as const).map((r) => (
              <p key={r} className="mt-4 text-lg">
                <span className="font-semibold">{r === 'north' ? 'North:' : 'East:'} </span>
                {homeSuburbs[r].map((n, i) => {
                  const s = suburbByName(n)!;
                  return <span key={n}>{i > 0 && ', '}<Link className={link} to={suburbPath(s)}>{n}</Link></span>;
                })}
              </p>
            ))}
            <p className="mt-4 text-lg"><Link className="underline" to="/service-areas">All service areas</Link></p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/20 pt-6 text-base md:flex-row md:justify-between">
          <p>© {year} {business.legalName} · ABN {business.abn} · {business.licence.label} {business.licence.number}</p>
          <p className="flex gap-5">
            <Link className="underline" to="/privacy-policy">Privacy Policy</Link>
            <Link className="underline" to="/terms">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
