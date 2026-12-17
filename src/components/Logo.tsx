import { Link } from 'react-router-dom';
import { business } from '../config/business';
import { cx } from './ui';

/** Simple text logo from the business name. To use an image logo instead:
 *  <img src={asset('images/logo.svg')} alt={business.name} className="h-12 w-auto" /> */
export default function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cx('flex items-center gap-3', className)} aria-label={`${business.name} — home`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ink">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path d="M13.5 2 5 13.5h6L9.5 22 19 10h-6l.5-8z" fill="#F2C94C" />
        </svg>
      </span>
      <span className={cx('text-lg font-bold leading-tight sm:text-xl', light ? 'text-white' : 'text-ink')}>
        <span className="sm:hidden">{business.shortName}</span>
        <span className="hidden sm:inline">{business.name}</span>
        <span className={cx('hidden text-base font-normal sm:block', light ? 'text-white' : 'text-steel-600')}>Local Melbourne Electricians</span>
      </span>
    </Link>
  );
}
