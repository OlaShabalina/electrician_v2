import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Service } from '../data/services';
import { servicePath } from '../data/services';

/** Plain service row: icon, title (link) and one plain-English sentence. */
export default function ServiceCard({ s, text }: { s: Service; text?: string }) {
  const Icon = s.icon;
  return (
    <Link to={servicePath(s)} className="group flex h-full gap-4 rounded-xl border border-steel-300 bg-white p-6 hover:border-ink">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-mist text-ink"><Icon className="h-6 w-6" aria-hidden /></span>
      <span className="flex-1">
        <span className="flex items-center justify-between gap-2 text-xl font-bold text-ink group-hover:underline">{s.title}<ChevronRight className="h-5 w-5 shrink-0" aria-hidden /></span>
        <span className="mt-1 block text-lg text-charcoal">{text ?? s.summary}</span>
      </span>
    </Link>
  );
}
