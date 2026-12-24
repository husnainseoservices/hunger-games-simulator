import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageIntro from '@/components/layout/PageIntro';
import { districts } from '@/data/districts';
import { tributes, calculateVictoryOdds } from '@/data/tributes';

const STAT_LABELS: [keyof typeof tributes[number]['stats'], string][] = [
  ['strength', 'Strength'], ['agility', 'Agility'], ['survival', 'Survival'],
  ['intelligence', 'Intelligence'], ['charisma', 'Charisma'], ['stealth', 'Stealth'],
  ['weaponSkill', 'Weapon Skill'], ['allianceLoyalty', 'Alliance Loyalty'],
];

function getDistrict(slug: string) {
  return districts.find(d => d.id === slug);
}

export function generateStaticParams() {
  return districts.map(d => ({ district: d.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ district: string }> }): Promise<Metadata> {
  const { district: slug } = await params;
  const d = getDistrict(slug);
  if (!d) return { title: 'District Not Found' };
  const roster = tributes.filter(t => t.districtNumber === d.number);
  const title = `${d.name} — ${d.industry} Tributes, Stats & Odds`;
  const description = `${d.name} (${d.industry.toLowerCase()}) in the Hunger Games simulator: ${roster.map(t => t.name).join(', ')}. Average stats, model victory odds and tribute profiles.`.slice(0, 160);
  return {
    title,
    description,
    alternates: { canonical: `/districts/${d.id}` },
    openGraph: { title, description, url: `/districts/${d.id}` },
  };
}

export default async function Page({ params }: { params: Promise<{ district: string }> }) {
  const { district: slug } = await params;
  const d = getDistrict(slug);
  if (!d) notFound();
  const roster = tributes
    .filter(t => t.districtNumber === d.number)
    .sort((a, b) => calculateVictoryOdds(b, tributes) - calculateVictoryOdds(a, tributes));
  const avg = (key: keyof typeof tributes[number]['stats']) =>
    roster.length ? Math.round(roster.reduce((s, t) => s + t.stats[key], 0) / roster.length) : 0;
  const districtOdds = Math.round(roster.reduce((s, t) => s + calculateVictoryOdds(t, tributes), 0) * 10) / 10;
  const strongest = STAT_LABELS.map(([k, label]) => ({ label, value: avg(k) })).sort((a, b) => b.value - a.value)[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hungergamessimulators.com/' },
      { '@type': 'ListItem', position: 2, name: 'Districts of Panem', item: 'https://hungergamessimulators.com/districts' },
      { '@type': 'ListItem', position: 3, name: d.name, item: `https://hungergamessimulators.com/districts/${d.id}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageIntro
        kicker={`🏛️ ${d.name.toUpperCase()} · ${d.industry.toUpperCase()}`}
        title={`${d.name}: ${d.theme}`}
        paragraphs={[
          d.description,
          `${d.name} is Panem's ${d.industry.toLowerCase()} district, located in ${d.location.toLowerCase()}. In our simulator database it fields ${roster.length} tribute${roster.length === 1 ? '' : 's'} — ${roster.map(t => t.name).join(', ')} — with an average ${strongest.label.toLowerCase()} rating of ${strongest.value}/100, its strongest collective stat. District training score: ${d.trainingScore}/10. Wealth level ${d.wealthLevel}/100, Capitol loyalty ${d.loyaltyToCapitol}/100, and ${d.pastWinners} past victor${d.pastWinners === 1 ? '' : 's'} in the district record.`,
          `Combined, ${d.name}'s tributes hold an estimated ${districtOdds}% share of victory odds across the full ${tributes.length}-tribute roster. That figure is a model estimate from our eight-stat engine (strength, agility, survival, intelligence, charisma, stealth, weapon skill, alliance loyalty), not a canon statistic — run the simulator and the arena will happily prove it wrong.`,
        ]}
        stepsTitle={`How ${d.name} Wins`}
        steps={[
          { icon: '📊', title: 'Check the Odds', text: `See where each ${d.name} tribute ranks in the victory odds calculator before you commit to a run.` },
          { icon: '⚔️', title: 'Run the Simulator', text: `Drop ${roster[0]?.name ?? 'its tributes'} into a full Games and watch the day-by-day log.` },
          { icon: '👤', title: 'Read the Profiles', text: 'Every tribute below links to a full stat profile with weapon, strategy and training score.' },
          { icon: '🏛️', title: 'Compare Districts', text: 'Browse all 13 districts to see how industry and wealth shape arena performance.' },
        ]}
        faqs={[
          { q: `What industry is ${d.name} known for?`, a: `${d.name} produces ${d.industry.toLowerCase()} for the Capitol and is located in ${d.location.toLowerCase()}. ${d.description}` },
          { q: `Who are the ${d.name} tributes in the simulator?`, a: `Our database fields ${roster.length} ${d.name} tribute${roster.length === 1 ? '' : 's'}: ${roster.map(t => `${t.name} (${t.background.toLowerCase()}, training score ${t.trainingScore}/12)`).join('; ')}.` },
          { q: `What are ${d.name}'s chances of winning?`, a: `Combined model estimate: ${districtOdds}% of total victory odds across the ${tributes.length}-tribute roster, computed from the same weighted eight-stat formula as our odds calculator. It is an estimate, not a guarantee — individual runs vary widely.` },
        ]}
        cta={[
          { href: '/simulator', label: '⚔️ RUN SIMULATOR' },
          { href: '/odds', label: '📊 VICTORY ODDS' },
          { href: '/districts', label: '🏛️ ALL DISTRICTS' },
        ]}
      >
        <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem 1rem' }}>
          <h2 style={{ fontFamily: 'Cinzel, Georgia, serif', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 900, margin: '1rem 0 1.25rem' }}>
            {d.name} Tributes &amp; Average Stats
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '0.875rem', marginBottom: '1.5rem' }}>
            {roster.map(t => (
              <div key={t.id} style={{ background: '#0d1009', border: '1px solid #1e2818', borderRadius: '10px', padding: '1.1rem' }}>
                <h3 style={{ fontSize: '0.95rem', fontFamily: 'Cinzel, Georgia, serif', fontWeight: 700, margin: '0 0 0.4rem' }}>
                  <Link href={`/tributes/${t.id}`} style={{ color: '#d4a017', textDecoration: 'none' }}>{t.name}</Link>
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#a09880', lineHeight: 1.7, margin: '0 0 0.5rem' }}>{t.bio}</p>
                <p style={{ fontSize: '0.78rem', color: '#a09880', margin: 0 }}>
                  {t.background} · Weapon: {t.weapon} · Training {t.trainingScore}/12 · Model odds {calculateVictoryOdds(t, tributes)}%
                </p>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: '0.875rem' }}>
            {STAT_LABELS.map(([key, label]) => (
              <div key={key} style={{ background: '#0d1009', border: '1px solid #1e2818', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '1.4rem', fontFamily: 'Cinzel, Georgia, serif', fontWeight: 900, color: '#d4a017', margin: '0 0 0.25rem' }}>{avg(key)}</p>
                <p style={{ fontSize: '0.75rem', color: '#a09880', margin: 0 }}>Avg {label}</p>
              </div>
            ))}
          </div>
          <p style={{ color: '#a09880', fontSize: '0.9rem', lineHeight: 1.8, marginTop: '1.75rem' }}>
            Compare {d.name} against the other twelve in the{' '}
            <Link href="/districts" style={{ color: '#d4a017' }}>districts guide</Link>, check individual rankings in the{' '}
            <Link href="/odds" style={{ color: '#d4a017' }}>victory odds calculator</Link>, or settle it in the arena with the{' '}
            <Link href="/simulator" style={{ color: '#d4a017' }}>full simulator</Link>.
          </p>
        </section>
      </PageIntro>
    </>
  );
}
