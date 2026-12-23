import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/layout/PageIntro';

export const metadata: Metadata = {
  title: '10th Hunger Games Simulator — Ballad of Songbirds & Snakes Cast',
  description: 'Play the 10th Hunger Games simulator free in your browser. Full Ballad of Songbirds & Snakes cast: Lucy Gray Baird, Jessup, Coral, Reaper Ash, Lamina and all 24 tributes in the Capitol amphitheater. No download, no signup.',
  alternates: { canonical: '/10th-hunger-games' },
  keywords: ['10th hunger games simulator', 'ballad of songbirds and snakes simulator', 'lucy gray simulator', '10th hunger games', 'hunger games simulator lucy gray'],
};

const CAST_HIGHLIGHTS = [
  { icon: '🐦', title: 'Lucy Gray Baird', text: 'The Covey songbird of District 12. Low strength, unmatched charisma — in our engine she wins the way she won in canon: sponsors, stealth and snakes, not swordplay.' },
  { icon: '🔱', title: 'Coral & Mizzen', text: 'District 4\'s hunting pack. Coral is the deadliest fighter in this arena on paper, and Mizzen\'s loyalty makes the pair a two-tribute problem for everyone else.' },
  { icon: '🪓', title: 'Lamina & Treech', text: 'District 7\'s beam-walkers. The amphitheater\'s high crossbars are their home turf — agility and axe skill that punish anyone fighting on the ground.' },
  { icon: '⚰️', title: 'Reaper Ash & Dill', text: 'District 11\'s protector and the sick young girl he shielded. The strongest alliance loyalty in the Games — and the pairing most likely to break your heart.' },
  { icon: '🐍', title: 'The Rainbow Snakes', text: 'Dr. Gaul\'s mutts wait above the arena floor. Arena events in this edition include snake releases, tunnel collapses and poisoned water.' },
  { icon: '🏟️', title: 'The Capitol Amphitheater', text: 'No Cornucopia horn, no wilderness. A bombed stadium, rubble tunnels and a weapons pile — the rawest arena in Games history.' },
];

export default function Page() {
  return (
    <>
      <PageIntro ctaInHeader
        kicker="🐦 10TH HUNGER GAMES · BALLAD OF SONGBIRDS & SNAKES"
        title="10th Hunger Games Simulator — Play Free"
        paragraphs={[
          'Before Katniss, before the Quarter Quells, there was Lucy Gray Baird. The 10th Hunger Games were held in a bombed-out Capitol amphitheater — no Cornucopia horn, no lush wilderness, just rubble, tunnels torn open by rebel bombs, and twenty-four children the Capitol barely bothered to feed. It was also the first Games with mentors, the first with sponsor gifts, and the Games that made a young Coriolanus Snow.',
          'Our 10th Edition loads the full Ballad of Songbirds & Snakes cast — all 24 tributes from Velvereen and Facet of District 1 to Lucy Gray and Jessup Diggs of District 12 — each with eight stats tuned to canon. Coral hunts like Coral. Lamina owns the high beams. Wovey hides. Reaper Ash protects Dill. And Lucy Gray charms the cameras while the cannons fall silent around her.',
          'Tap Play the 10th Games below and the simulation starts instantly, free in your browser with no download and no signup. The engine runs day by day: bloodbath, sponsor missions, night events, Gamemaker arena events, traps, alliances, betrayals and a final showdown. Prefer control? Open the full simulator, pick the 10th Edition yourself, add custom events, and share your exact run with a seeded link.',
          'Honest note: this is an unofficial fan-made simulator. It is not affiliated with Suzanne Collins, Scholastic or Lionsgate. Every run is different — canon says the songbird wins, but our arena has buried Lucy Gray more than once.',
        ]}
        stepsTitle="How to Play the 10th Games"
        steps={[
          { icon: '🐦', title: 'Start the 10th Games', text: 'One tap launches the full 24-tribute Ballad cast in the Capitol amphitheater.' },
          { icon: '🏟️', title: 'Survive the Ruins', text: 'Tunnels, rubble and rainbow snakes. Arena events hunt alongside the other tributes.' },
          { icon: '🎁', title: 'Win the Sponsors', text: 'The first sponsor gifts in Games history — charisma finally matters as much as strength.' },
          { icon: '👑', title: 'Crown the Victor', text: 'One victor walks out. Share the seeded link and challenge a friend to the identical Games.' },
        ]}
        faqs={[
          { q: 'Where can I play the 10th Hunger Games simulator?', a: 'Right here, free in your browser — tap Play the 10th Games on this page and the simulation starts instantly. No download, no account and no payment. You can also open the full simulator and select the 10th Hunger Games — Ballad of Songbirds & Snakes from the game editions list.' },
          { q: 'Which tributes are in the 10th Games cast?', a: 'All 24 canon tributes: Velvereen and Facet (District 1), Sabyn and Marcus (2), Teslee and Circ (3), Coral and Mizzen (4), Sol and Hy (5), Ginnee and Otto (6), Lamina and Treech (7), Wovey and Bobbin (8), Sheaf and Panlo (9), Brandy and Tanner (10), Dill and Reaper Ash (11), and Lucy Gray Baird and Jessup Diggs (12).' },
          { q: 'Who won the 10th Hunger Games in canon?', a: 'Lucy Gray Baird of District 12, mentored by Coriolanus Snow. She survived through performance, sponsor gifts, rat poison and a handkerchief that kept Dr. Gaul\'s rainbow snakes from attacking her — then vanished from Capitol records.' },
          { q: 'How is the 10th Games arena different?', a: 'It was held inside a ruined Capitol amphitheater instead of a wilderness arena. There was no Cornucopia horn and no force-field boundary — just a weapons pile, cracked stands and tunnels opened by rebel bombing during the tribute tour.' },
          { q: 'Can Lucy Gray win in this simulator?', a: 'Yes — and she often does, but not by fighting. Her charisma, stealth and survival stats make her a sponsor magnet who outlasts stronger tributes. Coral, Reaper Ash and Tanner win more straight fights; Lucy Gray wins the long game.' },
        ]}
        cta={[
          { href: '/simulator?game=10th-hunger-games&autostart=1', label: '🐦 PLAY THE 10TH GAMES' },
          { href: '/simulator', label: '⚔️ FULL SIMULATOR' },
          { href: '/last-cannon', label: '💥 LAST CANNON 61ST' },
        ]}
      >

      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem 3rem' }}>
        <h2 style={{ fontFamily: 'Cinzel, Georgia, serif', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 900, margin: '1rem 0 1.25rem' }}>
          The Cast of the 10th Games
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '0.875rem' }}>
          {CAST_HIGHLIGHTS.map((e) => (
            <div key={e.title} style={{ background: '#0d1009', border: '1px solid #1e2818', borderRadius: '10px', padding: '1.1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>{e.icon}</div>
              <h3 style={{ fontSize: '0.95rem', fontFamily: 'Cinzel, Georgia, serif', fontWeight: 700, margin: '0 0 0.4rem' }}>{e.title}</h3>
              <p style={{ fontSize: '0.82rem', color: '#a09880', lineHeight: 1.7, margin: 0 }}>{e.text}</p>
            </div>
          ))}
        </div>
        <p style={{ color: '#a09880', fontSize: '0.9rem', lineHeight: 1.8, marginTop: '1.75rem' }}>
          Want a different era? Run the{' '}
          <Link href="/last-cannon" style={{ color: '#d4a017' }}>61st Last Cannon Edition</Link>, the 74th Games or the
          Quarter Quell in the{' '}
          <Link href="/simulator" style={{ color: '#d4a017' }}>full simulator</Link>, browse every{' '}
          <Link href="/tributes" style={{ color: '#d4a017' }}>tribute profile</Link>, or check who the Capitol is backing
          in the{' '}
          <Link href="/odds" style={{ color: '#d4a017' }}>live odds calculator</Link> before you run it.
        </p>
      </section>
      </PageIntro>
    </>
  );
}
