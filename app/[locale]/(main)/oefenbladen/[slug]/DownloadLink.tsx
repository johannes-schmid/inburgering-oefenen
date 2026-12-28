'use client';

import type { ReactNode } from 'react';
import { track } from '@/lib/analytics';

/** Een gewone downloadlink — geen account, geen e-mailadres — die alleen de klik meldt. */
export default function DownloadLink({ slug, filename, place, className, children, label }: {
  slug: string;
  filename: string;
  place: 'button' | 'cover';
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <a
      href={`/oefenbladen/${slug}.pdf`}
      download={filename}
      className={className}
      aria-label={label}
      onClick={() => track('practice_sheet_download', { sheet: slug, place })}
    >
      {children}
    </a>
  );
}
