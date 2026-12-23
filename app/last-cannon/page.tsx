import type { Metadata } from 'next';
import Link from 'next/link';
import PageIntro from '@/components/layout/PageIntro';

export const metadata: Metadata = {
  title: 'Last Cannon Hunger Games Simulator — Play the 61st Edition Free',
  description: 'Play the Last Cannon Hunger Games simulator free in your browser. Our fan-made 61st Edition: 24 tributes, sponsor missions, night events, Gamemaker arena events, traps and a Day 6 feast. No download, no signup.',
  alternates: { canonical: '/last-cannon' },
  keywords: ['last cannon hunger games simulator', 'last cannon hunger games', 'hunger games simulator last cannon', 'last cannon game where to play', '61st hunger games simulator'],
};

const NEW_EVENTS = [
  { icon: '🎯', title: 'Sponsor Missions', text: 'New mission events: reach the supply drop first, signal the cameras, cross the arena unseen, or guard the cache overnight. Stay in persona and the sponsors reward you — exactly the pressure that makes Last Cannon so hard to win.' },
  { icon: '🌙', title: 'Night Events', text: 'Cannons in the dark, mutts circling the camp, the fallen projected in the sky. Night is no longer a blank page between days.' },
  { icon: '🌋', title: 'Gamemaker Arena Events', text: 'Blood rain, jabberjays, tidal waves, poison fog, arena earthquakes and wolf mutts — the arena itself now hunts, not just the other tributes.' },
  { icon: '🍞', title: 'The Day 6 Feast', text: 'The missing mid-Games feast is in. A table rises at the Cornucopia with something every tribute desperately needs, and someone always risks it.' },
  { icon: '🪤', title: 'Trap Events', text: 'Deadfalls, snares, poisoned caches and tracker-jacker lures. Smart tributes now win fights they never have to swing in.' },
  { icon: '🩹', title: 'Injury Events', text: 'Twisted ankles, tracker-jacker stings, dehydration and burns. Survival is a slow bleed, not just a series of duels.' },
];

export default function Page() {
  return (
    <>
      <PageIntro ctaInHeader
        kicker="💥 LAST CANNON · 61ST EDITION"
        title="Last Cannon Hunger Games Simulator — Play Free"
        paragraphs={[
          'Searching for the Last Cannon Hunger Games simulator? You are in the right arena. Last Cannon went viral in December 2026 as the choose-your-own-adventure Games where almost nobody wins: you create a tribute, survive the reaping, training and interviews, keep one sponsor persona, and then make life-or-death calls in the arena while the cannons count down the dead.',
          'Our fan-made 61st Edition brings that same pressure to this site, free in your browser with no download and no signup. Twenty-four tributes enter — Katniss, Peeta, Haymitch, Maysilee, the Careers and more — each with eight stats, and the engine runs the Games day by day: Cornucopia bloodbath, sponsor missions, night events, Gamemaker arena events, traps, alliances, betrayals, a Day 6 feast, and a final showdown. Every cannon shot means one fewer tribute between your pick and the last cannon.',
          'Where to play: tap Play the 61st Edition below and the simulation starts instantly. Want control instead? Open the full simulator, pick the 61st Edition yourself, add your own custom events — including feast, trap, arena, night and mission events — and share your exact run with a seeded link so friends get the identical Games.',
          'Honest note: this is an unofficial fan-made edition inspired by the Last Cannon trend. It is not the original Last Cannon game and is not affiliated with its creator, Suzanne Collins, Scholastic or Lionsgate. If you came here from a search for that game, this is a free alternative you can play right now — and unlike a passive recap, our missions, arena events and feast mean no two runs ever play out the same.',
        ]}
        stepsTitle="How to Play the Last Cannon Edition"
        steps={[
          { icon: '💥', title: 'Start the 61st Edition', text: 'One tap launches a full 24-tribute Games. Watch the bloodbath, then follow the day-by-day cannon count.' },
          { icon: '🎯', title: 'Survive the Missions', text: 'Sponsor missions, night events and Gamemaker arena events now fire alongside combat, alliances and betrayals.' },
          { icon: '🍞', title: 'Risk the Feast', text: 'On Day 6 the feast table rises. Tributes who need supplies most are forced into the open — and into each other.' },
          { icon: '👑', title: 'Hear the Last Cannon', text: 'One victor walks out. Share the seeded link and challenge a friend to beat your result in the identical Games.' },
        ]}
        faqs={[
          { q: 'Where can I play the Last Cannon Hunger Games simulator?', a: 'Right here, free in your browser — tap Play the 61st Edition on this page and the simulation starts instantly. No download, no account and no payment. You can also open the full simulator and select the 61st Hunger Games — Last Cannon Edition from the game editions list.' },
          { q: 'Is this the original Last Cannon game?', a: 'No. This is an unofficial, fan-made 61st Edition inspired by the viral Last Cannon trend. It is not affiliated with the original Last Cannon creator, Suzanne Collins, Scholastic or Lionsgate. The difference: our edition simulates all 24 tributes with eight stats each, plus sponsor missions, night events, arena events, traps and a feast.' },
          { q: 'What new events were added?', a: 'Sponsor mission events, night events, Gamemaker arena events (blood rain, jabberjays, tidal waves, poison fog, mutts), trap events, injury events and a Day 6 feast — plus a much larger pool of combat, survival, hazard, alliance and sponsor events, so repeat runs stop repeating themselves.' },
          { q: 'Why is Last Cannon so hard to win?', a: 'Because survival is not one fight, it is a chain of them: the bloodbath, sponsor pressure, arena hazards, alliances that break, and a feast that forces everyone into the open. In our engine the same chain applies — strong tributes win more often, but a single arena event or trap can end any run.' },
          { q: 'Can I add my own events?', a: 'Yes. In the full simulator the custom event builder now supports combat, hazard, alliance, survival, sponsor, feast, trap, arena, night and mission events. Write your own template, run the Games, and share the seeded link.' },
        ]}
        cta={[
          { href: '/simulator?game=61st-hunger-games-last-cannon&autostart=1', label: '💥 PLAY THE 61ST EDITION' },
          { href: '/simulator', label: '⚔️ FULL SIMULATOR' },
          { href: '/odds', label: '📊 VICTORY ODDS' },
        ]}
      >

      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1rem 3rem' }}>
        <h2 style={{ fontFamily: 'Cinzel, Georgia, serif', fontSize: 'clamp(1.2rem,3vw,1.6rem)', fontWeight: 900, margin: '1rem 0 1.25rem' }}>
          New &amp; Missing Events — Now in the Simulator
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '0.875rem' }}>
          {NEW_EVENTS.map((e) => (
            <div key={e.title} style={{ background: '#0d1009', border: '1px solid #1e2818', borderRadius: '10px', padding: '1.1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>{e.icon}</div>
              <h3 style={{ fontSize: '0.95rem', fontFamily: 'Cinzel, Georgia, serif', fontWeight: 700, margin: '0 0 0.4rem' }}>{e.title}</h3>
              <p style={{ fontSize: '0.82rem', color: '#a09880', lineHeight: 1.7, margin: 0 }}>{e.text}</p>
            </div>
          ))}
        </div>
        <p style={{ color: '#a09880', fontSize: '0.9rem', lineHeight: 1.8, marginTop: '1.75rem' }}>
          These events run in every edition, not just the 61st — try them in the{' '}
          <Link href="/simulator" style={{ color: '#d4a017' }}>74th Games or Quarter Quell</Link>, build a{' '}
          <Link href="/custom-tributes" style={{ color: '#d4a017' }}>custom tribute</Link> and drop them into the arena,
          or check who the Capitol is backing in the{' '}
          <Link href="/odds" style={{ color: '#d4a017' }}>live odds calculator</Link> before you run it.
        </p>
      </section>
      </PageIntro>
    </>
  );
}
