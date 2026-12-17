import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { business } from '../config/business';
import Logo from './Logo';
import { Container, cx } from './ui';

export const navItems = [
  { to: '/services', label: 'Services' },
  { to: '/service-areas', label: 'Service Areas' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-steel-300 bg-white">
      <Container className="flex min-h-[88px] items-center justify-between gap-4 py-3">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {navItems.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  className={({ isActive }) =>
                    cx('rounded-md px-4 py-2 text-lg font-semibold', isActive ? 'text-ink underline decoration-volt decoration-[3px] underline-offset-8' : 'text-charcoal hover:text-ink hover:underline')
                  }
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`tel:${business.phone.href}`} className="hidden min-h-[60px] items-center gap-3 rounded-lg bg-ink px-6 text-white hover:bg-ink-dark lg:flex">
          <Phone className="h-6 w-6 text-volt" aria-hidden />
          <span className="leading-tight">
            <span className="block text-base font-semibold uppercase">Call now</span>
            <span className="block text-xl font-bold">{business.phone.display}</span>
          </span>
        </a>
        <div className="flex items-center gap-2 lg:hidden">
          <a href={`tel:${business.phone.href}`} className="flex min-h-[56px] items-center gap-2 rounded-lg bg-ink px-4 text-lg font-bold text-white" aria-label={`Call ${business.phone.display}`}>
            <Phone className="h-5 w-5 text-volt" aria-hidden /> Call
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex min-h-[56px] items-center gap-2 rounded-lg border-2 border-ink px-3 text-lg font-bold text-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-steel-300 bg-white lg:hidden">
          <Container className="pb-6 pt-2">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-steel-300">
                {[{ to: '/', label: 'Home' }, ...navItems].map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="block py-4 text-xl font-semibold text-ink">{n.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <a href={`tel:${business.phone.href}`} className="mt-4 flex min-h-[64px] items-center justify-center gap-3 rounded-lg bg-ink text-xl font-bold text-white">
              <Phone className="h-6 w-6 text-volt" aria-hidden /> Call {business.phone.display}
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
