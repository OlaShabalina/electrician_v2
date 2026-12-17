import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import type { ReactNode, ComponentProps } from 'react';
import { business } from '../config/business';
import { images, type ImageKey } from '../config/images';
import { asset } from '../lib/asset';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-site px-5 sm:px-8', className)}>{children}</div>;
}

/**
 * Buttons are large (min 56px tall, 18px+ text) for easy tapping.
 * primary = navy (main actions) · secondary = white with navy border · light = for navy backgrounds.
 * 'volt', 'dark', 'outline-dark', 'outline-light' are kept as aliases for older call sites.
 */
type BtnVariant = 'primary' | 'secondary' | 'light' | 'volt' | 'dark' | 'outline-light' | 'outline-dark' | 'ghost-light';
const btnBase =
  'inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-lg px-7 py-3 text-lg font-bold transition-colors duration-150';
const primary = 'bg-ink text-white hover:bg-ink-dark';
const secondary = 'border-2 border-ink bg-white text-ink hover:bg-mist';
const light = 'border-2 border-white bg-white text-ink hover:bg-volt-soft';
const btnVariants: Record<BtnVariant, string> = {
  primary,
  secondary,
  light,
  volt: primary,
  dark: primary,
  'outline-dark': secondary,
  'outline-light': 'border-2 border-white text-white hover:bg-white/10',
  'ghost-light': 'text-white underline px-2',
};

export function ButtonLink({ to, variant = 'primary', className, children, arrow }: { to: string; variant?: BtnVariant; className?: string; children: ReactNode; arrow?: boolean }) {
  return (
    <Link to={to} className={cx(btnBase, btnVariants[variant], className)}>
      {children}
      {arrow && <ArrowRight className="h-5 w-5" aria-hidden />}
    </Link>
  );
}

/** Click-to-call button. Shows "Call now" plus the number by default. */
export function CallButton({ variant = 'primary', className, label, big }: { variant?: BtnVariant; className?: string; label?: string; big?: boolean }) {
  return (
    <a href={`tel:${business.phone.href}`} className={cx(btnBase, 'whitespace-nowrap', btnVariants[variant], big && 'min-h-[64px] px-6 text-xl sm:px-8', className)}>
      <Phone className={big ? 'h-6 w-6' : 'h-5 w-5'} aria-hidden />
      {label ?? `Call now: ${business.phone.display}`}
    </a>
  );
}

/** Small section label — intentionally not rendered in the simplified design (kept for API compatibility). */
export function Label(_props: { children: ReactNode; light?: boolean }) {
  return null;
}

export function SectionHeading({ title, intro, light, center, as: As = 'h2' }: { label?: string; title: ReactNode; intro?: ReactNode; light?: boolean; center?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <div className={cx('max-w-3xl', center && 'mx-auto text-center')}>
      <As className={cx('text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-tight', light ? '!text-white' : 'text-ink')}>{title}</As>
      {intro && <p className={cx('mt-4 text-xl leading-relaxed', light ? 'text-white' : 'text-charcoal')}>{intro}</p>}
    </div>
  );
}

export function Img({ k, className, eager, sizes, ...rest }: { k: ImageKey; className?: string; eager?: boolean; sizes?: string } & Omit<ComponentProps<'img'>, 'src' | 'alt'>) {
  const im = images[k];
  return (
    <img
      src={asset(im.src)}
      alt={im.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      width={1600}
      height={1000}
      sizes={sizes}
      className={cx('h-full w-full object-cover', className)}
      {...rest}
    />
  );
}

export function PlaceholderTag({ children = 'Sample — replace before launch' }: { children?: ReactNode }) {
  return <span className="inline-flex items-center rounded bg-volt px-2.5 py-1 text-base font-semibold text-ink">{children}</span>;
}
