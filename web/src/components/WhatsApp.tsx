'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { WhatsAppIcon } from '@/components/ui';
import type { Page } from '@/lib/site';

type Props = {
  hrefs: { default: string; recrutamento: string; orcamento?: string };
  label: string;
};

export function WhatsApp({ hrefs, label }: Props) {
  const page = (useSelectedLayoutSegment() ?? '') as Page;
  const href =
    page === 'recrutamento'
      ? hrefs.recrutamento
      : page === 'orcamento' && hrefs.orcamento
        ? hrefs.orcamento
        : hrefs.default;

  return (
    <a className="wa" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <WhatsAppIcon size={24} />
    </a>
  );
}
