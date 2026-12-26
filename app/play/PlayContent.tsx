'use client';
import { useMemo, useState } from 'react';
import { tributes } from '@/data/tributes';
import { colors, fonts } from '@/lib/theme';
import type { Tribute } from '@/types';

type StatKey = keyof Tribute['stats'];
type Phase = 'setup' | 'reaping' | 'training' | 'interview' | 'arena' | 'ended';

const STATS: { key: StatKey; label: string; icon: string }[] = [
  { key: 'strength', label: 'Strength', icon: '💪' },
  { key: 'agility', label: 'Agility', icon: '🏃' },
  { key: 'survival', label: 'Survival', icon: '🌿' },
  { key: 'intelligence', label: 'Intelligence', icon: '🧠' },
  { key: 'charisma', label: 'Charisma', icon: '✨' },
  { key: 'stealth', label: 'Stealth', icon: '🌑' },
  { key: 'weaponSkill', label: 'Weapon Skill', icon: '⚔️' },
  { key: 'allianceLoyalty', label: 'Alliance Loyalty', icon: '🤝' },
];
const statLabel = (k: StatKey) => STATS.find(s => s.key === k)?.label ?? k;

interface Choice {
  label: string;
  desc: string;
  stat: StatKey;
  /** difficulty modifier added to success chance */
  mod: number;
  win: string;
  lose: string;
  winFx: Fx;
  loseFx: Fx;
}
interface Fx { health?: number; supplies?: number; sponsor?: number; boost?: StatKey }
interface Scene { title: string; text: string; choices: Choice[] }

const REAPING: Scene = {
  title: '🎟️ The Reaping',
  text: 'The escort reaches into the glass bowl. The square goes silent. Your name echoes off the Justice Building — every camera in Panem is suddenly pointed at you. How do you walk to the stage?',
  choices: [
    { label: 'Head high, stone-faced', desc: 'Show them nothing. Let them wonder.', stat: 'stealth', mod: 5, win: 'The crowd murmurs. A tribute who shows no fear is a tribute sponsors remember.', lose: 'Your hands shake on the steps. The cameras catch it. The odds-makers take notes.', winFx: { sponsor: 12 }, loseFx: { sponsor: -6 } },
    { label: 'Wave and smile for the cameras', desc: 'Win the Capitol before the arena.', stat: 'charisma', mod: 0, win: 'The Capitol audience loves confidence. Your name trends before the train even leaves.', lose: 'The smile looks forced. Commentators call it "brave, but brittle."', winFx: { sponsor: 18 }, loseFx: { sponsor: 2 } },
    { label: 'Look for your family in the crowd', desc: 'One last look. Make it count.', stat: 'allianceLoyalty', mod: 8, win: 'You find their faces. Something hardens in you — you are not dying for their entertainment.', lose: 'You cannot find them in the sea of faces. The loneliness hits like a physical blow.', winFx: { health: 5, sponsor: 6 }, loseFx: { health: -5 } },
  ],
};

const TRAINING: Scene = {
  title: '🏋️ Training Center',
  text: 'Three days in the Training Center. Careers are showing off at the weapons stations while the Gamemakers watch from above. Where do you spend your time?',
  choices: [
    { label: 'Weapons station, in full view', desc: 'Intimidate the field. Risk being marked.', stat: 'weaponSkill', mod: 0, win: 'Your display silences the room. Even the Careers recalculate. Training score: impressive.', lose: 'A blade slips. Laughter from the Career pack. You have shown them a weakness to hunt.', winFx: { sponsor: 14, boost: 'weaponSkill' }, loseFx: { sponsor: -8 } },
    { label: 'Survival skills, quietly', desc: 'Fire, snares, edible plants. Stay invisible.', stat: 'survival', mod: 6, win: 'Nobody watches the tribute learning which berries kill. That knowledge will keep you alive.', lose: 'You spend a day on knots you will never use, and learn little else.', winFx: { supplies: 15, boost: 'survival' }, loseFx: { supplies: 4 } },
    { label: 'Study the other tributes', desc: 'Alliances are built here, not in the arena.', stat: 'intelligence', mod: 2, win: 'You map every tribute: who is scared, who is lying, who would betray first. Priceless.', lose: 'Everyone is performing. You learn nothing true about anyone.', winFx: { boost: 'intelligence', sponsor: 6 }, loseFx: {} },
  ],
};

const INTERVIEW: Scene = {
  title: '🎤 The Interview',
  text: 'Caesar Flickerman beams under the lights. Three minutes to give the Capitol a persona they will pay to keep alive. Sponsors only fund a story they can sell. Who are you?',
  choices: [
    { label: 'The Lover', desc: 'Someone back home is waiting. Make them weep.', stat: 'charisma', mod: 2, win: 'The audience gasps, then roars. Star-crossed is the oldest story in Panem — and it sells.', lose: 'Caesar gently moves on. The love story needed a name you could not give.', winFx: { sponsor: 22 }, loseFx: { sponsor: 4 } },
    { label: 'The Killer', desc: 'Promise them a show. Cold and certain.', stat: 'strength', mod: 0, win: '"I am not here to make friends." The arena odds shift in your favor overnight.', lose: 'The menace reads as desperation. The Careers smile like wolves.', winFx: { sponsor: 16, boost: 'strength' }, loseFx: { sponsor: -4 } },
    { label: 'The Underdog', desc: 'Small, overlooked, impossible to root against.', stat: 'allianceLoyalty', mod: 6, win: 'By the final question the whole studio is chanting your district. Underdogs get gifts.', lose: 'Sympathy is not sponsorship. The applause is polite and brief.', winFx: { sponsor: 18 }, loseFx: { sponsor: 6 } },
  ],
};

const ARENA: Scene[] = [
  {
    title: 'Day 1 — The Bloodbath',
    text: 'The gong sounds. Twenty-four tributes sprint for the Cornucopia. Weapons glint in the sun; the first cannons are already loading.',
    choices: [
      { label: 'Charge the Cornucopia', desc: 'Grab a weapon and supplies — or die trying.', stat: 'agility', mod: -8, win: 'You snatch a pack and a blade and vanish into the trees as the cannons begin.', lose: 'A Career clips you on the way out. You escape bleeding, with almost nothing.', winFx: { supplies: 35, sponsor: 8 }, loseFx: { health: -28, supplies: 5 } },
      { label: 'Run for the treeline', desc: 'Live first. Loot later.', stat: 'stealth', mod: 8, win: 'You are gone before the first cannon. Alive, unseen — but empty-handed.', lose: 'You trip in the open. A thrown knife grazes your arm as you scramble away.', winFx: { health: 0 }, loseFx: { health: -14 } },
      { label: 'Grab the nearest pack and fight', desc: 'Hold your ground at the edge.', stat: 'weaponSkill', mod: -4, win: 'One tribute charges you and thinks better of it. The pack is yours.', lose: 'You win the pack but take a spear graze to the ribs doing it.', winFx: { supplies: 25 }, loseFx: { health: -20, supplies: 18 } },
    ],
  },
  {
    title: 'Day 2 — Water',
    text: 'Thirst is a Gamemaker too. Your lips crack; the arena offers a stream downhill — open ground, perfect for an ambush.',
    choices: [
      { label: 'Follow the stream at dawn', desc: 'Fast water, exposed banks.', stat: 'stealth', mod: 2, win: 'You drink deep and fill your bottle before the arena wakes.', lose: 'Movement in the reeds — you flee thirsty, heart hammering.', winFx: { supplies: 22, health: 6 }, loseFx: { health: -10 } },
      { label: 'Forage for water-rich plants', desc: 'Slow, safe, uncertain.', stat: 'survival', mod: 4, win: 'Roots and berries buy you another day. District knowledge pays.', lose: 'Half of what you eat comes back up. Lesson learned the hard way.', winFx: { supplies: 14, health: 4 }, loseFx: { health: -12 } },
      { label: 'Signal your sponsors', desc: 'Spend your persona. Beg beautifully.', stat: 'charisma', mod: -2, win: 'A silver parachute drifts down: water and bread. The story is working.', lose: 'The sky stays empty. Sponsors are saving their money for someone else.', winFx: { supplies: 26, sponsor: -15 }, loseFx: { sponsor: -6, health: -6 } },
    ],
  },
  {
    title: 'Day 3 — The Alliance',
    text: 'A tribute from another district finds your camp — weapon lowered, hands visible. "Together we last longer." Careers hunt in packs; loners die alone.',
    choices: [
      { label: 'Accept the alliance', desc: 'Share watch, share food, share risk.', stat: 'allianceLoyalty', mod: 4, win: 'Two sets of eyes. You sleep properly for the first time since the gong.', lose: 'By morning your supplies are lighter and your "ally" is gone.', winFx: { health: 12, supplies: 6 }, loseFx: { supplies: -18 } },
      { label: 'Refuse and move camp', desc: 'Trust no one. Ever.', stat: 'stealth', mod: 4, win: 'You melt into the dark. Behind you, voices — the Careers found your old camp.', lose: 'Moving at night, you walk straight through a snare line and tear your leg free.', winFx: { sponsor: 5 }, loseFx: { health: -16 } },
      { label: 'Ambush them instead', desc: 'One less cannon to hear later.', stat: 'weaponSkill', mod: -6, win: 'It is quick. The cannon sounds. Their pack is yours now.', lose: 'They were ready for it. You barely break away, wounded.', winFx: { supplies: 20, sponsor: 10 }, loseFx: { health: -26 } },
    ],
  },
  {
    title: 'Day 4 — Gamemaker Weather',
    text: 'The sky turns the color of a bruise. The Gamemakers are bored, and bored Gamemakers make weather: acid rain hisses through the canopy.',
    choices: [
      { label: 'Find deep cover', desc: 'Caves, roots, anything solid.', stat: 'survival', mod: 2, win: 'You ride out the storm dry while cannons punctuate the rain.', lose: 'The cover leaks acid. Burns bloom across your shoulders.', winFx: { health: 4 }, loseFx: { health: -22 } },
      { label: 'Sprint for the Cornucopia shelter', desc: 'The Careers hold it. Take your chances.', stat: 'agility', mod: -6, win: 'You slip into the tail of the horn unnoticed and wait out the storm fed.', lose: 'A Career spots you in the open. The chase costs you blood and supplies.', winFx: { supplies: 16 }, loseFx: { health: -24, supplies: -10 } },
      { label: 'Use the storm as cover to hunt', desc: 'Nobody hears footsteps in acid rain.', stat: 'stealth', mod: -4, win: 'The rain hides you perfectly. One rival camp, emptied. One cannon.', lose: 'You hunt through burning rain and find nothing but blisters.', winFx: { supplies: 24, sponsor: 12 }, loseFx: { health: -18 } },
    ],
  },
  {
    title: 'Day 5 — The Feast',
    text: 'A feast table rises at the Cornucopia, each pack marked with a district number. Yours holds exactly what you need most. So does everyone else\'s.',
    choices: [
      { label: 'Go for your pack', desc: 'Speed and nerve. In and out.', stat: 'agility', mod: -6, win: 'You are in and out before the first scream. Medicine, food, hope.', lose: 'The table is a killing floor. You crawl away with half your pack and a wound.', winFx: { health: 26, supplies: 20 }, loseFx: { health: -26, supplies: 8 } },
      { label: 'Skip the feast, raid an empty camp', desc: 'While they bleed at the table.', stat: 'intelligence', mod: 4, win: 'Every camp is empty during a feast. You eat well tonight.', lose: 'One camp was not empty. You run, dropping half of what you grabbed.', winFx: { supplies: 22 }, loseFx: { health: -12, supplies: 6 } },
      { label: 'Set a trap at the treeline', desc: 'Let the feast deliver them to you.', stat: 'intelligence', mod: -2, win: 'The snare works. A cannon, a full pack, and a story the Capitol replays.', lose: 'Your trap catches nothing but attention. You abandon it and run.', winFx: { supplies: 18, sponsor: 14 }, loseFx: { health: -10 } },
    ],
  },
  {
    title: 'Day 6 — Mutts',
    text: 'Howling in the dark. The Gamemakers have released muttations, and they are herding the remaining tributes toward each other.',
    choices: [
      { label: 'Climb and wait', desc: 'Trees are the oldest arena trick.', stat: 'agility', mod: 2, win: 'The pack passes beneath you, chasing someone slower. Cannons follow.', lose: 'The branch snaps. The fall — and the teeth — find you.', winFx: { sponsor: 6 }, loseFx: { health: -30 } },
      { label: 'Fight through them', desc: 'Teeth against steel.', stat: 'strength', mod: -8, win: 'You come out the other side bloody and legendary. Sponsors go wild.', lose: 'Too many. You survive by playing dead in the mud.', winFx: { sponsor: 20, health: -10 }, loseFx: { health: -34 } },
      { label: 'Outsmart the herd', desc: 'Fire, noise, misdirection.', stat: 'intelligence', mod: 0, win: 'A burning branch and a thrown rock turn the pack on your rivals instead.', lose: 'The mutts are smarter than the plan. You run until your lungs burn.', winFx: { sponsor: 12 }, loseFx: { health: -18, supplies: -8 } },
    ],
  },
  {
    title: 'Day 7 — The Finalists',
    text: 'The arena shrinks. Every path leads toward the Cornucopia now, and the remaining tributes are the ones too dangerous to have died early.',
    choices: [
      { label: 'Hunt the strongest rival', desc: 'End it on your terms.', stat: 'weaponSkill', mod: -8, win: 'The fight the Capitol wanted. You win it. One cannon left to silence.', lose: 'They were stronger. You escape into the dark, barely.', winFx: { sponsor: 18, health: -14 }, loseFx: { health: -32 } },
      { label: 'Hide and let them kill each other', desc: 'The arena does your work.', stat: 'stealth', mod: 2, win: 'Cannons in the night, none of them yours. The field thins itself.', lose: 'Hiding means hunger. Weakness creeps in while you wait.', winFx: { health: 6 }, loseFx: { health: -14, supplies: -12 } },
      { label: 'Forge a final alliance', desc: 'Two against the rest — then settle it.', stat: 'charisma', mod: -2, win: 'Together you clear the field. Tomorrow, only one of you walks out.', lose: 'The offer is answered with a thrown axe. So much for trust.', winFx: { health: 10, sponsor: 10 }, loseFx: { health: -22 } },
    ],
  },
  {
    title: 'Day 8 — The Last Cannon',
    text: 'Two tributes remain. The Gamemakers drain the arena to a single circle of ground. Across from you stands the only other heartbeat in Panem\'s favorite show.',
    choices: [
      { label: 'Charge — end it now', desc: 'Everything you have, in one rush.', stat: 'strength', mod: -4, win: 'Steel, screaming, silence. Then the final cannon — and it is not for you.', lose: 'They were waiting for the charge. The arena tilts. The sky goes dark.', winFx: {}, loseFx: { health: -999 } },
      { label: 'Circle, feint, strike', desc: 'Patience wins crowns.', stat: 'weaponSkill', mod: -2, win: 'They overcommit on the third feint. It is over in a heartbeat. You are the Victor.', lose: 'One misread step. One opening. That is all a finalist needs.', winFx: {}, loseFx: { health: -999 } },
      { label: 'Use the arena itself', desc: 'Gamemakers love a clever ending.', stat: 'intelligence', mod: 0, win: 'The trap, the terrain, the timing — perfect. The Capitol has never seen an ending like it.', lose: 'The Gamemakers had other plans. The ground itself betrays you.', winFx: {}, loseFx: { health: -999 } },
    ],
  },
];

/** Cannons fired after each arena day (remaining tributes), final day handled by duel. */
const REMAINING_AFTER_DAY = [15, 12, 10, 8, 6, 4, 2, 1];

interface Player {
  name: string;
  district: number;
  stats: Record<StatKey, number>;
}

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const successChance = (stat: number, mod: number) => clamp(Math.round(38 + (stat - 60) * 0.9 + mod), 8, 94);

export default function PlayContent() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [mode, setMode] = useState<'create' | 'pick'>('create');
  const [name, setName] = useState('');
  const [district, setDistrict] = useState(12);
  const [strengths, setStrengths] = useState<StatKey[]>([]);
  const [picked, setPicked] = useState<Tribute | null>(null);
  const [search, setSearch] = useState('');

  const [player, setPlayer] = useState<Player | null>(null);
  const [health, setHealth] = useState(100);
  const [supplies, setSupplies] = useState(30);
  const [sponsor, setSponsor] = useState(25);
  const [remaining, setRemaining] = useState(24);
  const [dayIdx, setDayIdx] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<string | null>(null);
  const [won, setWon] = useState(false);
  const [giftUsed, setGiftUsed] = useState(false);
  const [shared, setShared] = useState('');

  const filtered = useMemo(
    () => tributes.filter(t => t.name.toLowerCase().includes(search.toLowerCase())).slice(0, 24),
    [search],
  );

  const canStart = mode === 'create' ? name.trim().length >= 2 && strengths.length === 3 : !!picked;

  function start() {
    let p: Player;
    if (mode === 'pick' && picked) {
      p = { name: picked.name, district: picked.districtNumber, stats: { ...picked.stats } };
    } else {
      const base: Record<StatKey, number> = {
        strength: 58, agility: 60, survival: 56, intelligence: 60,
        charisma: 57, stealth: 59, weaponSkill: 55, allianceLoyalty: 60,
      };
      strengths.forEach(k => { base[k] = clamp(base[k] + 28, 0, 95); });
      p = { name: name.trim(), district, stats: base };
    }
    setPlayer(p);
    setHealth(100); setSupplies(30); setSponsor(25); setRemaining(24);
    setDayIdx(0); setOutcome(null); setWon(false); setGiftUsed(false); setShared('');
    setLog([`🏟️ ${p.name} of District ${p.district} enters the Games. 24 tributes. One Victor.`]);
    setPhase('reaping');
  }

  function applyFx(fx: Fx, cur: { h: number; s: number; sp: number }) {
    let { h, s, sp } = cur;
    h = clamp(h + (fx.health ?? 0));
    s = clamp(s + (fx.supplies ?? 0));
    sp = clamp(sp + (fx.sponsor ?? 0));
    if (fx.boost && player) {
      setPlayer({ ...player, stats: { ...player.stats, [fx.boost]: clamp(player.stats[fx.boost] + 6, 0, 99) } });
    }
    return { h, s, sp };
  }

  function choose(scene: Scene, choice: Choice, next: () => void) {
    if (!player) return;
    const chance = successChance(player.stats[choice.stat], choice.mod);
    const ok = Math.random() * 100 < chance;
    let meters = applyFx(ok ? choice.winFx : choice.loseFx, { h: health, s: supplies, sp: sponsor });
    const entries = [`${ok ? '✅' : '💥'} ${scene.title}: ${ok ? choice.win : choice.lose}`];

    if (phase === 'arena') {
      // Starvation drain
      if (meters.s <= 0) { meters.h = clamp(meters.h - 12); entries.push('🍞 No supplies left. Hunger is eating you alive (-12 health).'); }
      // Sponsor gift
      if (!giftUsed && meters.sp >= 70 && meters.h > 0) {
        meters.h = clamp(meters.h + 18); meters.s = clamp(meters.s + 15); meters.sp = clamp(meters.sp - 25);
        setGiftUsed(true);
        entries.push('🪂 A silver parachute! Your sponsors send medicine and food (+18 health, +15 supplies).');
      }
      const isFinal = dayIdx === ARENA.length - 1;
      if (isFinal) {
        setHealth(meters.h); setSupplies(meters.s); setSponsor(meters.sp);
        setLog(l => [...entries, ...l]);
        if (ok) {
          setWon(true); setRemaining(1);
          setOutcome(`👑 ${player.name} of District ${player.district} is the Victor of the Hunger Games! The last cannon sounds for someone else.`);
        } else {
          setWon(false); setRemaining(1);
          setOutcome(`💀 The final cannon sounds for ${player.name}. District ${player.district} mourns its tribute, who fell on the last day with ${remaining - 1} rival remaining.`);
        }
        setPhase('ended');
        return;
      }
      const newRemaining = REMAINING_AFTER_DAY[dayIdx];
      const cannons = remaining - newRemaining;
      if (cannons > 0) entries.push(`💥 ${cannons} cannon${cannons > 1 ? 's' : ''} in the night. ${newRemaining} tributes remain.`);
      setRemaining(newRemaining);
      setDayIdx(dayIdx + 1);
    }

    setHealth(meters.h); setSupplies(meters.s); setSponsor(meters.sp);
    setLog(l => [...entries, ...l]);

    if (meters.h <= 0) {
      setWon(false);
      setOutcome(`💀 The cannon sounds for ${player.name} of District ${player.district}, fallen on ${scene.title} with ${remaining} tributes still standing.`);
      setPhase('ended');
      return;
    }
    next();
  }

  async function share() {
    if (!player) return;
    const text = won
      ? `👑 I won the Hunger Games as ${player.name} from District ${player.district}! Survived all 8 days. Can you beat the arena?`
      : `💀 I fell in the Hunger Games as ${player.name} from District ${player.district}. ${outcome ?? ''} Think you can survive?`;
    const url = 'https://hungergamessimulators.com/play';
    try {
      if (navigator.share) { await navigator.share({ title: 'Play as a Tribute', text, url }); setShared('Shared!'); }
      else { await navigator.clipboard.writeText(`${text} ${url}`); setShared('Result copied — paste it anywhere!'); }
    } catch { /* user cancelled */ }
  }

  function reset() {
    setPhase('setup'); setPlayer(null); setLog([]); setOutcome(null); setShared('');
  }

  const card: React.CSSProperties = {
    background: colors.bgCard, border: `1px solid ${colors.border}`,
    borderRadius: '10px', padding: '1.25rem',
  };
  const choiceBtn = (selected: boolean): React.CSSProperties => ({
    background: selected ? 'rgba(212,160,23,0.12)' : colors.bgCard,
    border: `1px solid ${selected ? colors.gold : colors.border}`,
    borderRadius: '8px', padding: '0.9rem 1rem', cursor: 'pointer', textAlign: 'left',
    color: colors.textPrimary, minHeight: '44px', width: '100%', fontFamily: fonts.body,
  });
  const input: React.CSSProperties = {
    width: '100%', fontSize: '16px', padding: '0.75rem 0.9rem', minHeight: '44px',
    background: '#0a0c06', border: `1px solid ${colors.border}`, borderRadius: '8px',
    color: colors.textPrimary, fontFamily: fonts.body, boxSizing: 'border-box',
  };
  const primaryBtn: React.CSSProperties = {
    background: 'linear-gradient(135deg,#d4a017,#8b6914)', color: '#0a0c06', border: 'none',
    borderRadius: '8px', padding: '0.9rem 1.6rem', minHeight: '44px', cursor: 'pointer',
    fontFamily: fonts.ui, fontWeight: 700, letterSpacing: '0.12em', fontSize: '0.95rem', width: '100%',
  };

  const scene: Scene | null =
    phase === 'reaping' ? REAPING :
    phase === 'training' ? TRAINING :
    phase === 'interview' ? INTERVIEW :
    phase === 'arena' ? ARENA[dayIdx] : null;
  const nextPhase = () => {
    if (phase === 'reaping') setPhase('training');
    else if (phase === 'training') setPhase('interview');
    else if (phase === 'interview') setPhase('arena');
  };

  const meter = (label: string, icon: string, value: number, color: string) => (
    <div style={{ flex: '1 1 90px' }}>
      <p style={{ margin: '0 0 0.3rem', fontSize: '0.75rem', fontFamily: fonts.ui, letterSpacing: '0.1em', color: colors.textSecondary }}>
        {icon} {label} {value}
      </p>
      <div style={{ height: '8px', background: colors.border, borderRadius: '4px', overflow: 'hidden' }} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div style={{ height: '100%', width: `${value}%`, background: color, transition: 'width 0.4s' }} />
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0.5rem 1rem 2rem' }}>
      <h2 style={{ fontSize: 'clamp(1.4rem,4vw,2rem)', fontFamily: fonts.heading, fontWeight: 900, margin: '0.5rem 0 0.25rem', color: colors.textPrimary }}>
        🎮 Play as a Tribute
      </h2>
      <p style={{ color: colors.textSecondary, margin: '0 0 1.25rem' }}>
        Your choices. Your stats. Your cannon — or your crown.
      </p>

      {player && phase !== 'setup' && (
        <div style={{ ...card, marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <strong style={{ fontFamily: fonts.heading, color: colors.gold }}>{player.name} · District {player.district}</strong>
            <span style={{ color: colors.textSecondary, fontFamily: fonts.ui, letterSpacing: '0.08em' }}>
              💥 {remaining} TRIBUTE{remaining === 1 ? '' : 'S'} REMAIN
            </span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {meter('HEALTH', '❤️', health, health > 40 ? '#70c870' : '#e87070')}
            {meter('SUPPLIES', '🎒', supplies, '#e8a030')}
            {meter('SPONSORS', '🪂', sponsor, colors.gold)}
          </div>
        </div>
      )}

      {phase === 'setup' && (
        <div style={card}>
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            <button type="button" aria-pressed={mode === 'create'} onClick={() => setMode('create')} style={{ ...choiceBtn(mode === 'create'), width: 'auto', flex: '1 1 160px' }}>
              ✨ Create your tribute
            </button>
            <button type="button" aria-pressed={mode === 'pick'} onClick={() => setMode('pick')} style={{ ...choiceBtn(mode === 'pick'), width: 'auto', flex: '1 1 160px' }}>
              👤 Play as a canon tribute
            </button>
          </div>

          {mode === 'create' ? (
            <>
              <label style={{ display: 'block', marginBottom: '1rem', color: colors.textSecondary, fontSize: '0.9rem' }}>
                Tribute name
                <input style={{ ...input, marginTop: '0.4rem' }} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Ash Marlowe" maxLength={40} />
              </label>
              <label style={{ display: 'block', marginBottom: '1rem', color: colors.textSecondary, fontSize: '0.9rem' }}>
                District
                <select style={{ ...input, marginTop: '0.4rem' }} value={district} onChange={e => setDistrict(Number(e.target.value))}>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map(d => (
                    <option key={d} value={d}>District {d}{d <= 2 ? ' (Career)' : ''}</option>
                  ))}
                </select>
              </label>
              <p style={{ color: colors.textSecondary, margin: '0 0 0.6rem' }}>
                Choose your <strong style={{ color: colors.gold }}>3 strengths</strong> ({strengths.length}/3 selected):
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: '0.6rem', marginBottom: '1.25rem' }}>
                {STATS.map(s => {
                  const sel = strengths.includes(s.key);
                  return (
                    <button key={s.key} type="button" aria-pressed={sel}
                      onClick={() => setStrengths(sel ? strengths.filter(k => k !== s.key) : strengths.length < 3 ? [...strengths, s.key] : strengths)}
                      style={choiceBtn(sel)}>
                      {s.icon} {s.label}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <input style={{ ...input, marginBottom: '0.9rem' }} value={search} onChange={e => setSearch(e.target.value)} placeholder="Search 60 tributes…" aria-label="Search tributes" />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: '0.6rem', marginBottom: '1.25rem', maxHeight: '340px', overflowY: 'auto' }}>
                {filtered.map(t => {
                  const top = STATS.reduce((a, s) => (t.stats[s.key] > t.stats[a.key] ? s : a), STATS[0]);
                  return (
                    <button key={t.id} type="button" aria-pressed={picked?.id === t.id} onClick={() => setPicked(t)} style={choiceBtn(picked?.id === t.id)}>
                      <strong style={{ display: 'block' }}>{t.name}</strong>
                      <span style={{ color: colors.textSecondary, fontSize: '0.85rem' }}>
                        District {t.districtNumber} · {top.icon} {top.label} {t.stats[top.key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          <button type="button" disabled={!canStart} onClick={start}
            style={{ ...primaryBtn, opacity: canStart ? 1 : 0.45, cursor: canStart ? 'pointer' : 'not-allowed' }}>
            🎟️ ENTER THE REAPING
          </button>
          {!canStart && (
            <p style={{ color: colors.textSecondary, fontSize: '0.85rem', margin: '0.6rem 0 0', textAlign: 'center' }}>
              {mode === 'create' ? 'Add a name and pick exactly 3 strengths to begin.' : 'Pick a tribute to begin.'}
            </p>
          )}
        </div>
      )}

      {scene && player && (
        <div style={card}>
          <h3 style={{ fontFamily: fonts.heading, fontSize: '1.3rem', margin: '0 0 0.6rem', color: colors.textPrimary }}>{scene.title}</h3>
          <p style={{ color: colors.textSecondary, lineHeight: 1.7, margin: '0 0 1.1rem' }}>{scene.text}</p>
          <div style={{ display: 'grid', gap: '0.7rem' }}>
            {scene.choices.map(c => (
              <button key={c.label} type="button" onClick={() => choose(scene, c, nextPhase)} style={choiceBtn(false)}>
                <strong style={{ display: 'block', fontSize: '1rem' }}>{c.label}</strong>
                <span style={{ color: colors.textSecondary, fontSize: '0.9rem' }}>{c.desc}</span>
                <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.8rem', fontFamily: fonts.ui, letterSpacing: '0.06em', color: colors.gold }}>
                  {statLabel(c.stat)} {player.stats[c.stat]} · {successChance(player.stats[c.stat], c.mod)}% SUCCESS
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'ended' && player && (
        <div style={{ ...card, textAlign: 'center', borderColor: won ? colors.gold : colors.red }}>
          <p style={{ fontSize: '2.6rem', margin: '0 0 0.5rem' }} aria-hidden="true">{won ? '👑' : '💀'}</p>
          <h3 style={{ fontFamily: fonts.heading, fontSize: '1.5rem', margin: '0 0 0.6rem', color: won ? colors.gold : colors.textPrimary }}>
            {won ? 'VICTOR!' : 'The Cannon Sounds'}
          </h3>
          <p style={{ color: colors.textSecondary, lineHeight: 1.7, margin: '0 0 1.25rem' }}>{outcome}</p>
          <div style={{ display: 'grid', gap: '0.7rem', maxWidth: '420px', margin: '0 auto' }}>
            <button type="button" onClick={share} style={primaryBtn}>📣 SHARE MY RESULT</button>
            <button type="button" onClick={reset} style={{ ...choiceBtn(false), textAlign: 'center', fontFamily: fonts.ui, letterSpacing: '0.1em' }}>
              🔁 PLAY AGAIN
            </button>
          </div>
          {shared && <p style={{ color: colors.gold, margin: '0.8rem 0 0' }}>{shared}</p>}
        </div>
      )}

      {log.length > 0 && phase !== 'setup' && (
        <div style={{ ...card, marginTop: '1rem' }}>
          <h3 style={{ fontFamily: fonts.ui, letterSpacing: '0.15em', fontSize: '0.85rem', color: colors.gold, margin: '0 0 0.75rem' }}>
            📜 YOUR STORY SO FAR
          </h3>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', color: colors.textSecondary, lineHeight: 1.7 }}>
            {log.map((entry, i) => <li key={i} style={{ marginBottom: '0.35rem' }}>{entry}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
