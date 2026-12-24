import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import PageIntro from '@/components/layout/PageIntro';
import { getGameById } from '@/data/games';
import { getTributeById } from '@/data/tributes';

export const metadata: Metadata = pageMetadata("75th Hunger Games Simulator \u2014 Quarter Quell Clock Arena", "Play the 75th Hunger Games Quarter Quell simulator free: victors reaped into the clockwork arena \u2014 Finnick, Johanna, Beetee, Enobaria, Katniss and Peeta. No download.", "/75th-hunger-games");

const CAST_HIGHLIGHTS = [
  { icon: '🔱', title: 'Finnick Odair', text: 'The Golden Victor: charisma 99, agility 95, weapon skill 97 with trident and net. On paper the most complete tribute in the clock arena — and Mags\' protector.' },
  { icon: '🪓', title: 'Johanna Mason', text: 'Weapon skill 93, intelligence 92, alliance loyalty 62. Johanna plays weak until she doesn\'t. The jabberjay hour was written for her.' },
  { icon: '⚡', title: 'Beetee & Wiress', text: 'Intelligence 99 and 98 — the two smartest tributes in the database. Wiress reads the clock; Beetee weaponizes the lightning tree. Tick, tock.' },
  { icon: '🦷', title: 'Enobaria & Brutus', text: 'The Career victors. Enobaria (strength 90, weapon skill 92) famously tore out a throat with her teeth; Brutus volunteered for the Quell. Loyalty is not their stat.' },
  { icon: '🏹', title: 'Katniss & Peeta', text: 'The star-crossed victors, reaped again a year after the berries. Every other alliance in the arena forms around — or against — District 12.' },
  { icon: '🕐', title: 'The Clockwork Arena', text: 'A tropical island split into 12 hourly hazard zones: poison fog, blood rain, monkey mutts, jabberjays, tidal wave, lightning. Danger meter 98/100 — our deadliest arena.' },
];

export default function Page() {
  const game = getGameById('quarter-quell-75th')!;
  const roster = game.tributes.map(id => getTributeById(id)).filter(Boolean);
  return (
    <PageIntro path="/75th-hunger-games" ctaInHeader
      kicker="🕐 75TH HUNGER GAMES · THIRD QUARTER QUELL"
      title="75th Hunger Games Simulator — Play Free"
      paragraphs={[
        'The Third Quarter Quell rewrote the rules: the tributes were reaped from the existing pool of victors. Katniss and Peeta went back in a year after the berries, alongside Finnick, Johanna, Beetee, Wiress, Mags, Enobaria, Brutus and Cashmere — the most dangerous field ever assembled, dropped into a clockwork arena where a different hazard fires every hour.',
        `Our 75th Edition fields the ${roster.length} named victors from that arena — ${roster.map(t => t!.name).join(', ')} — each with eight canon-tuned stats. The rebel alliance (Finnick, Mags, Johanna, Beetee, Wiress) carries the highest alliance loyalty in the database; the Career victors carry the lowest. That tension decides the Games.`,
        'Tap Play the Quarter Quell and the simulation starts instantly, free in your browser: bloodbath at the Cornucopia island, sponsor missions, night events, hourly arena hazards, traps and betrayals. Canon ends with the arena destroyed — our runs usually end with a victor instead.',
        'Honest note: this is an unofficial fan-made simulator, not affiliated with Suzanne Collins, Scholastic or Lionsgate.',
      ]}
      stepsTitle="How to Play the Quarter Quell"
      steps={[
        { icon: '🕐', title: 'Start the Quell', text: 'One tap drops the victors into the clockwork arena. The Cornucopia sits on an island — swimming is mandatory.' },
        { icon: '🌫️', title: 'Beat the Clock', text: 'Poison fog, blood rain and jabberjays rotate hourly. Position is survival.' },
        { icon: '🤝', title: 'Hold the Alliance', text: 'The rebel web only works if loyalty holds. Watch who breaks first.' },
        { icon: '👑', title: 'Crown the Victor', text: 'Share the seeded link and challenge a friend to survive the identical clock.' },
      ]}
      faqs={[
        { q: 'Where can I play the 75th Hunger Games simulator?', a: 'Right here, free in your browser — tap Play the Quarter Quell and the simulation starts instantly. No download, no account, no payment. You can also select the 75th Edition inside the full simulator.' },
        { q: 'What made the 75th Games a Quarter Quell?', a: 'Every 25 years the Capitol adds a twist. For the Third Quarter Quell, tributes were reaped from the existing pool of victors — a reminder that even the strongest cannot overcome the Capitol. It backfired: the victors rebelled and destroyed the arena.' },
        { q: 'Who won the 75th Hunger Games in canon?', a: 'Nobody — the Games were never finished. Beetee\'s plan and Katniss\'s arrow broke the force field, the arena was destroyed, and the surviving tributes were extracted by the rebellion or captured by the Capitol.' },
        { q: 'Which tributes are in the 75th Edition roster?', a: `The ${roster.length} named victors in our database: ${roster.map(t => t!.name).join(', ')}. Each carries eight stats, a weapon and a strategy on their profile page.` },
      ]}
      cta={[
        { href: '/simulator?game=quarter-quell-75th&autostart=1', label: '🕐 PLAY THE QUARTER QUELL' },
        { href: '/simulator', label: '⚔️ FULL SIMULATOR' },
        { href: '/74th-hunger-games', label: '🏹 74TH GAMES' },
      ]}
    >
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem 3rem' }}>
        <h2 style={{ fontFamily: 'Cinzel, Georgia, serif', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 900, margin: '1rem 0 1.25rem' }}>The Victors of the 75th Games</h2>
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
          Start from the beginning with the <Link href="/74th-hunger-games" style={{ color: '#d4a017' }}>74th Games</Link>,
          or see the previous Quell in the <Link href="/50th-hunger-games" style={{ color: '#d4a017' }}>50th Games</Link>.
          Check the <Link href="/odds" style={{ color: '#d4a017' }}>victory odds</Link> before you run it.
        </p>
      </section>
    </PageIntro>
  );
}
