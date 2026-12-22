import type { Metadata } from 'next';
import { Legal } from '@/components/Legal';
import type { Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'termos', 'f.terms', 'meta.terms.desc');

export default async function Termos({ params }: Props) {
  return <Legal lang={(await params).lang} prefix="terms" count={7} />;
}
