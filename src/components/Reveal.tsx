import type { ReactNode } from 'react';

/** Previously animated content into view. The simplified design shows everything
 *  immediately (no motion), so this is now a plain wrapper kept for compatibility. */
export default function Reveal({ children, className, as: As = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'section' | 'article' }) {
  return <As className={className}>{children}</As>;
}
