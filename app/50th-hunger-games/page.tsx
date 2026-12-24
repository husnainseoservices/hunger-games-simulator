import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/layout/PageIntro';
import { getGameById } from '@/data/games';
import { getTributeById } from '@/data/tributes';

export const metadata: Metadata = {
  title: '50th Hunger Games Simulator — Second Quarter Quell',
  description: 'Play the 50th Hunger Games Second Quarter Quell simulator free: double tributes, Haymitch Abernathy and the force-field arena. 24-tribute roster, no download.',
  alternates: { canonical: '/50th-hunger-games' },
  openGraph: { title: '50th Hunger Games Simulator — Play the Second Quell Free', description: 'Twice the tributes, one Haymitch. Simulate the Second Quarter Quell day by day.', url: '/50th-hunger-games' },
};

const CAST_HIGHLIGHTS = [
  { icon: '🥃', title: 'Haymitch Abernathy', text: 'Intelligence 97, survival 88. In canon the young Haymitch won by turning the arena force field into a weapon. In our engine he is the smartest tribute in a 24-strong field — and still an underdog.' },
  { icon: '⚔️', title: 'The Double Career Threat', text: 'Our 50th roster doubles the danger: Cato, Clove, Glimmer, Cashmere, Brutus and Enobaria all hunt the same arena. The bloodbath math is brutal.' },
  { icon: '⚡', title: 'Beetee & Wiress', text: 'Intelligence 99 and 98. In a wilderness arena with force-field boundaries, District 3\'s systems thinkers turn traps and terrain into weapons.' },
  { icon: '🔱', title: 'Finnick, Mags & Annie', text: 'District 4 brings charisma 99 (Finnick), loyalty and survival craft (Mags), and the alliance web that makes the mid-game so hard to predict.' },
  { icon: '🦊', title: 'Foxface, Rue & Thresh', text: 'The stealth end of the field: stealth 99, 98 and strength 97 respectively. Double tributes means double cannons — hiding is a legitimate strategy.' },
  { icon: '🌀', title: 'The Double Arena', text: 'Twice the normal tribute count in a massive wilderness arena: treacherous terrain, scarce resources, extreme weather and a force field that is both wall and weapon. Danger meter 95/100.' },
];

export default function Page() {
  const game = getGameById('50th-hunger-games')!;
  const roster = game.tributes.map(id => getTributeById(id)).filter(Boolean);
  return (
    <PageIntro path="/50th-hunger-games" ctaInHeader
      kicker="🌀 50TH HUNGER GAMES · SECOND QUARTER QUELL"
      title="50th Hunger Games Simulator — Play Free"
      paragraphs={[
        'The Second Quarter Quell doubled the horror: twice the number of tributes from every district — 48 children in canon, in an arena so beautiful it was poison. A young Haymitch Abernathy of District 12 survived it by doing what nobody had done before: using the arena\'s own force field as a weapon, bouncing his final opponent\'s axe back into her head.',
        `Our 50th Edition runs a ${roster.length}-tribute simulator roster built around that Quell — ${roster.map(t => t!.name).join(', ')} — each with eight canon-tuned stats. It is a fan-made field, not the full canon 48: we field the named tributes in our database so every cannon has a face.`,
        'Tap Play the Second Quell and the simulation starts instantly, free in your browser: a double-sized bloodbath, sponsor missions, night events, arena hazards, traps, alliances and betrayals. Canon says Haymitch outsmarts everyone — our arena makes him earn it.',
        'Honest note: this is an unofficial fan-made simulator, not affiliated with Suzanne Collins, Scholastic or Lionsgate. For the canon 50th Games story, see Sunrise on the Reaping.',
      ]}
      stepsTitle="How to Play the Second Quell"
      steps={[
        { icon: '🌀', title: 'Start the Quell', text: `One tap launches the ${roster.length}-tribute double field into the wilderness arena.` },
        { icon: '☠️', title: 'Survive the Beauty', text: 'Extreme weather, hostile terrain and scarce resources — everything pretty is trying to kill you.' },
        { icon: '🧠', title: 'Outsmart the Field', text: 'With double Careers hunting, intelligence and stealth beat brute force more often than usual.' },
        { icon: '👑', title: 'Crown the Victor', text: 'Share the seeded link and challenge a friend to the identical Quell.' },
      ]}
      faqs={[
        { q: 'Where can I play the 50th Hunger Games simulator?', a: 'Right here, free in your browser — tap Play the Second Quell and the simulation starts instantly. No download, no account, no payment. You can also select the 50th Edition inside the full simulator.' },
        { q: 'Who won the 50th Hunger Games in canon?', a: 'Haymitch Abernathy of District 12. He allied with Maysilee Donner, reached the arena edge, and won the final fight by ducking so his opponent\'s thrown axe rebounded off the force field into her own head.' },
        { q: 'What made the 50th Games a Quarter Quell?', a: 'For the Second Quarter Quell, every district had to send twice the usual number of tributes — 48 in total — as a reminder that two rebels died for every Capitol citizen in the Dark Days.' },
        { q: 'Why does the simulator roster have 24 tributes, not 48?', a: `Our edition fields the ${roster.length} named tributes in our database (${roster.map(t => t!.name).join(', ')}) so every tribute has full stats and a profile. It is a fan-made approximation of the double field, labeled as such.` },
      ]}
      cta={[
        { href: '/simulator?game=50th-hunger-games&autostart=1', label: '🌀 PLAY THE SECOND QUELL' },
        { href: '/simulator', label: '⚔️ FULL SIMULATOR' },
        { href: '/75th-hunger-games', label: '🕐 75TH QUARTER QUELL' },
      ]}
    >
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem 3rem' }}>
        <h2 style={{ fontFamily: 'Cinzel, Georgia, serif', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 900, margin: '1rem 0 1.25rem' }}>The Field of the 50th Games</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '0.875rem' }}>
          {CAST_HIGHLIGHTS.map(e => (
            <div key={e.title} style={{ background: '#0d1009', border: '1px solid #1e2818', borderRadius: '10px', padding: '1.1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>{e.icon}</div>
              <h3 style={{ fontSize: '0.95rem', fontFamily: 'Cinzel, Georgia, serif', fontWeight: 700, margin: '0 0 0.4rem' }}>{e.title}</h3>
              <p style={{ fontSize: '0.82rem', color: '#a09880', lineHeight: 1.7, margin: 0 }}>{e.text}</p>
            </div>
          ))}
        </div>
        <p style={{ color: '#a09880', fontSize: '0.9rem', lineHeight: 1.8, marginTop: '1.75rem' }}>
          Continue to the <Link href="/74th-hunger-games" style={{ color: '#d4a017' }}>74th Games</Link> and the{' '}
          <Link href="/75th-hunger-games" style={{ color: '#d4a017' }}>75th Quarter Quell</Link>,
          or check the <Link href="/odds" style={{ color: '#d4a017' }}>victory odds</Link> before you run it.
        </p>
      </section>
    </PageIntro>
  );
}
