import type { Metadata } from 'next';
import PlayContent from './PlayContent';
import PageIntro from '@/components/layout/PageIntro';

export const metadata: Metadata = {
  title: 'Play as a Tribute — Interactive Hunger Games Game',
  description: 'Play as a Hunger Games tribute: create your character or pick a canon tribute, survive the reaping, training and interview, then make life-or-death choices across 8 arena days.',
  alternates: { canonical: '/play' },
};

export default function Page() {
  return (
    <>
      <PageIntro path="/play"
        kicker="🎮 INTERACTIVE GAME"
        title="Play as a Tribute"
        paragraphs={[
          'This is the Hunger Games from inside the arena. Create your own tribute — name, district, and three strengths — or step into the shoes of a canon tribute like Katniss, Finnick or Rue, then live the Games choice by choice: the reaping, training, the interview that wins your sponsors, and eight days of arena decisions where every call is weighted by your stats.',
          'Health, supplies and sponsor favor decide whether you hear the last cannon or become it. Charge the Cornucopia or run? Accept an alliance or ambush them? Every choice shows its success odds, driven by the same eight-stat system as our full simulator — a stealth build and a Career build genuinely play different Games.',
          'Win and you are crowned Victor of Panem; fall and the cannon sounds for your district. Either way, share your result and challenge a friend to survive longer than you did.',
        ]}
        stepsTitle="How to Play"
        steps={[
          { icon: '✨', title: 'Create or Pick', text: 'Build a tribute with 3 chosen strengths, or play as any of our 60 canon tributes with their real stats.' },
          { icon: '🎟️', title: 'Reaping to Interview', text: 'Win sponsors before the arena: your reaping walk, training display and interview persona all matter.' },
          { icon: '⚔️', title: 'Survive 8 Days', text: 'Bloodbath, feast, mutts and the final duel — 2–3 choices a day, cannons counting down the field.' },
          { icon: '👑', title: 'Victor or Cannon', text: 'Outlive 23 rivals to win, then share your result and challenge your friends.' },
        ]}
        faqs={[
          { q: 'How is this different from the full simulator?', a: 'The full simulator runs all 24 tributes and you watch the story unfold. Play as a Tribute puts you inside one tribute: you make every decision — reaping, training, interview persona and each arena day — and your stats weight every outcome.' },
          { q: 'How are my choices resolved?', a: 'Each choice tests one of the eight stats (strength, agility, survival, intelligence, charisma, stealth, weapon skill, alliance loyalty). The success percentage is shown before you commit, so a high-stealth tribute should hide while a Career should charge.' },
          { q: 'What do sponsors do?', a: 'Sponsor favor rises when the Capitol loves your story. Cross the threshold in the arena and a silver parachute delivers medicine and food — exactly like the real Games.' },
          { q: 'Is Play as a Tribute free?', a: 'Completely free, no account needed — like every feature on this site. This is an unofficial fan-made game, not affiliated with Suzanne Collins, Scholastic or Lionsgate.' },
        ]}
        cta={[
          { href: '/simulator', label: '⚔️ FULL SIMULATOR' },
          { href: '/last-cannon', label: '💥 LAST CANNON' },
        ]}
      >
        <PlayContent />
      </PageIntro>
    </>
  );
}
