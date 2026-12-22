import type { Metadata } from 'next';
import { Legal } from '@/components/Legal';
import type { Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/site';

type Props = { params: Promise<{ lang: Lang }> };

export const generateMetadata = async ({ params }: Props): Promise<Metadata> =>
  pageMeta((await params).lang, 'privacidade', 'f.priv', 'meta.privacy.desc');

export default async function Privacidade({ params }: Props) {
  return <Legal lang={(await params).lang} prefix="priv" count={9} />;
}
