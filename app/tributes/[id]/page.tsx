import type { Metadata } from 'next';
import { tributes, getTributeById } from '@/data/tributes';
import TributeContent from './TributeContent';

export function generateStaticParams() {
  return tributes.map(t => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = getTributeById(id);
  if (!t) return { title: 'Tribute Not Found' };
  const title = `${t.name}${t.nickname ? ` "${t.nickname}"` : ''} — District ${t.districtNumber} Tribute`;
  const desc = `${t.name} from District ${t.districtNumber}. ${t.background} tribute, weapon: ${t.weapon}. Training score ${t.trainingScore}/12. Full stats, bio, and victory odds in the Hunger Games Simulator.`;
  return {
    title,
    description: desc.length > 160 ? desc.slice(0, 157).replace(/\s+\S*$/, '') + '…' : desc,
    alternates: { canonical: `/tributes/${t.id}` },
    openGraph: { title, description: desc.length > 160 ? desc.slice(0, 157).replace(/\s+\S*$/, '') + '…' : desc, type: 'profile' },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = getTributeById(id);
  const schema = t ? {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hungergamessimulators.com/' },
      { '@type': 'ListItem', position: 2, name: 'Tributes', item: 'https://hungergamessimulators.com/tributes' },
      { '@type': 'ListItem', position: 3, name: t.name, item: `https://hungergamessimulators.com/tributes/${t.id}` },
    ],
  } : null;
  return (<>{schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}<TributeContent params={params} /></>);
}
