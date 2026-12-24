import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/layout/PageIntro';
import { getGameById } from '@/data/games';
import { getTributeById } from '@/data/tributes';

export const metadata: Metadata = {
  title: '74th Hunger Games Simulator — Katniss, Peeta & the Career Pack',
  description: 'Play the 74th Hunger Games simulator free: Katniss, Peeta, Cato, Clove, Rue, Thresh and Foxface in the forest arena with tracker jackers and Gamemaker fire. No download.',
  alternates: { canonical: '/74th-hunger-games' },
  openGraph: { title: '74th Hunger Games Simulator — Play Free', description: 'The Games that started it all, simulated day by day. Katniss vs the Career pack in the forest arena.', url: '/74th-hunger-games' },
};

const CAST_HIGHLIGHTS = [
  { icon: '🏹', title: 'Katniss Everdeen', text: 'The Girl on Fire. Weapon skill 98 and survival 97 in our engine — the forest arena is her home turf, and the tracker jackers are a weapon she knows how to aim.' },
  { icon: '🍞', title: 'Peeta Mellark', text: 'Charisma 96, alliance loyalty 98. Peeta rarely wins the bloodbath; he wins sponsors, allies and the long game — if the Careers let him live that long.' },
  { icon: '⚔️', title: 'Cato & Clove', text: 'The Career pack core. Cato (strength 98) is the arena\'s blunt instrument; Clove (weapon skill 97, agility 91) is its scalpel. Together they hunt; apart, they can be picked off.' },
  { icon: '🐦', title: 'Rue & Thresh', text: 'District 11\'s extremes: Rue (stealth 98, agility 97) vanishes into the canopy while Thresh (strength 97) holds the wheat field alone and lets the Careers come to him.' },
  { icon: '🦊', title: 'Foxface', text: 'Intelligence 98, stealth 99, weapon skill 55. Foxface never fights — she steals, hides and outlasts. The engine\'s purest test of whether brains beat blades.' },
  { icon: '🌲', title: 'The Forest Arena', text: 'Dense temperate forest, a central lake, tracker jacker nests and a Gamemaker fire trap that drives tributes together when the action slows. Danger meter 92/100.' },
];

export default function Page() {
  const game = getGameById('74th-hunger-games')!;
  const roster = game.tributes.map(id => getTributeById(id)).filter(Boolean);
  return (
    <PageIntro path="/74th-hunger-games" ctaInHeader
      kicker="🏹 74TH HUNGER GAMES · THE GAME THAT STARTED IT ALL"
      title="74th Hunger Games Simulator — Play Free"
      paragraphs={[
        'The 74th Hunger Games changed Panem forever. Katniss Everdeen volunteered for her sister, Peeta Mellark played the star-crossed lover for the cameras, and the Career pack — Cato, Clove, Glimmer and Marvel — hunted the forest arena until the alliance math turned against them. It ended with poisonous berries and a Capitol forced to crown two victors.',
        `Our 74th Edition fields the ${roster.length} named tributes from that arena — ${roster.map(t => t!.name).join(', ')} — each with eight canon-tuned stats. Katniss owns the trees, Foxface owns the shadows, and the Gamemaker fire trap owns everyone who camps too long.`,
        'Tap Play the 74th Games and the simulation starts instantly, free in your browser: Cornucopia bloodbath, sponsor missions, night events, arena hazards, alliances, betrayals and a final showdown. Canon says the berries win — our arena frequently disagrees.',
        'Honest note: this is an unofficial fan-made simulator, not affiliated with Suzanne Collins, Scholastic or Lionsgate.',
      ]}
      stepsTitle="How to Play the 74th Games"
      steps={[
        { icon: '🏹', title: 'Start the 74th Games', text: 'One tap launches Katniss, Peeta and the Career pack into the forest arena.' },
        { icon: '🔥', title: 'Survive the Gamemakers', text: 'Tracker jackers, fireballs and muttations punish anyone who hides too well.' },
        { icon: '🤝', title: 'Watch the Alliances', text: 'Career pack, Katniss–Rue, Katniss–Peeta: loyalty stats decide who betrays whom.' },
        { icon: '👑', title: 'Crown the Victor', text: 'One victor — or two, if the berries come out. Share the seeded link to replay the identical Games.' },
      ]}
      faqs={[
        { q: 'Where can I play the 74th Hunger Games simulator?', a: 'Right here, free in your browser — tap Play the 74th Games and the simulation starts instantly. No download, no account, no payment. You can also pick the 74th Edition inside the full simulator.' },
        { q: 'Who won the 74th Hunger Games in canon?', a: 'Katniss Everdeen and Peeta Mellark, both of District 12 — the first joint victors in Games history, after Katniss threatened a double suicide with nightlock berries rather than kill Peeta.' },
        { q: 'Which tributes are in the 74th Edition roster?', a: `The ${roster.length} named arena tributes in our database: ${roster.map(t => t!.name).join(', ')}. Each carries eight stats, a weapon and a strategy on their profile page.` },
        { q: 'Can Rue or Foxface win the simulation?', a: 'Yes. Rue\'s stealth 98 and Foxface\'s intelligence 98 make both genuine dark horses — they lose straight fights to Careers but outlast them when arena events and betrayals thin the pack.' },
      ]}
      cta={[
        { href: '/simulator?game=74th-hunger-games&autostart=1', label: '🏹 PLAY THE 74TH GAMES' },
        { href: '/simulator', label: '⚔️ FULL SIMULATOR' },
        { href: '/75th-hunger-games', label: '🕐 75TH QUARTER QUELL' },
      ]}
    >
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem 3rem' }}>
        <h2 style={{ fontFamily: 'Cinzel, Georgia, serif', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 900, margin: '1rem 0 1.25rem' }}>The Cast of the 74th Games</h2>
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
          Next chapter: the victors return in the <Link href="/75th-hunger-games" style={{ color: '#d4a017' }}>75th Quarter Quell</Link>,
          or go back to where Haymitch won the <Link href="/50th-hunger-games" style={{ color: '#d4a017' }}>50th Games</Link>.
          Check the <Link href="/odds" style={{ color: '#d4a017' }}>victory odds</Link> before you run it.
        </p>
      </section>
    </PageIntro>
  );
}
