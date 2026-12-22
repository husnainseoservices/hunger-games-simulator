import { Tribute, SimulationResult, GameDay, SimEvent } from '@/types';
import { getTributeById } from '@/data/tributes';

type EventType = 'combat' | 'survival' | 'alliance' | 'trap' | 'hazard' | 'sponsor' | 'cornucopia' | 'feast' | 'night' | 'arena' | 'mission' | 'injury';

// ===== SEEDED RNG (for shareable / replayable simulations) =====
// All randomness in this module flows through _rng(). Call setSimulationSeed()
// before simulateGame()/simulateFight() to get a deterministic, shareable run.
let _rng: () => number = Math.random;

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Set a seed for deterministic simulations (share links). Pass null/undefined to restore true randomness. */
export function setSimulationSeed(seed?: string | null): void {
  _rng = seed ? mulberry32(hashSeed(seed)) : Math.random;
}

/** Generate a short random seed string for a new shareable run. */
export function generateSeed(): string {
  return Math.random().toString(36).slice(2, 10);
}

const DAY_TITLES = ['The Bloodbath', 'Into the Wild', 'First Blood', 'Alliances Form', 'The Cracks Show', 'The Betrayal', 'Dwindling Numbers', 'The Feast', 'Final Four', 'The Reckoning', 'Last Stand', 'The Victor Rises', 'No Mercy', 'The End'];

const COMBAT_EVENTS = ['{w} ambushes {l} at the water source and wins decisively.', '{w} and {l} clash at the Cornucopia — {w} emerges victorious.', '{w} tracks {l} through the night and strikes at dawn.', 'A brutal hand-to-hand fight between {w} and {l} — {w} wins.', '{w} uses superior weapon skill to eliminate {l}.', '{w} lures {l} into the open with a fake sponsor signal, then strikes.', '{l} tries to flee across the river, but {w} cuts off the only crossing.', '{w} and {l} fight over a dropped supply pack — {w} keeps the pack and the arena keeps {l}.', 'A cannon fires in the distance. {w} uses the distraction to finish {l}.', '{w} spares no mercy in a close-quarters duel with {l}.', '{l} begs for an alliance. {w} has already made a different choice.', '{w} turns {l}\'s own weapon against them in a desperate scramble.', 'The Careers scatter at a Gamemaker alarm — {w} catches {l} alone.', '{w} wins a silent knife fight with {l} under the arena cameras.', '{l} underestimates {w} one time too many.'];
const SURVIVAL_EVENTS = ['{t} finds a cache of supplies near the eastern woods.', '{t} successfully purifies water using natural materials.', '{t} constructs a concealed shelter before nightfall.', '{t} forages enough food to maintain strength.', '{t} survives a cold night using improvised insulation.', '{t} identifies edible roots the other tributes walked straight past.', '{t} follows animal tracks to a hidden stream and drinks deep.', '{t} camouflages a sleeping spot so well the cameras lose them for an hour.', '{t} rations the last of the dried food and keeps moving.', '{t} builds a snare and eats better than anyone in the arena tonight.', '{t} reads the arena weather and shelters before the storm hits.', '{t} treats a shallow cut before infection can take hold.', '{t} finds nightlock berries — and, wisely, leaves them exactly where they are.'];
const HAZARD_EVENTS = ['{d} is killed by a tracker jacker nest near the northern ridge.', '{d} triggers a Gamemaker-designed fire trap with no escape.', '{d} is overwhelmed by a muttation pack at dusk.', 'A Gamemaker flood catches {d} in the lowlands.', 'Poison fog rolls in overnight — {d} cannot escape in time.', '{d} drinks from a stream the Gamemakers have quietly poisoned.', 'A falling tree, loosened by the Gamemakers, crushes {d}\'s shelter.', '{d} mistakes nightlock for a safe berry. The cannon follows within the hour.', 'Lightning strikes the ridge where {d} is hiding.', '{d} is stung repeatedly after disturbing a nest in the dark.', 'The arena floor gives way beneath {d} into a flooded pit.', '{d} freezes overnight after the Gamemakers drop the temperature without warning.', 'A wildfire wall drives {d} straight into a muttation den.'];
const ALLIANCE_EVENTS = ['{t1} and {t2} form an unlikely but powerful alliance.', '{t1} betrays {t2} in a shocking overnight reversal.', 'The alliance between {t1} and {t2} holds strong another day.', '{t1} defends {t2} from a Career attack, cementing their bond.', '{t1} and {t2} agree to split sponsor gifts — and, for now, both keep the deal.', '{t1} teaches {t2} how to set a snare. Trust is a currency here.', '{t1} keeps watch while {t2} finally sleeps.', '{t1} and {t2} argue over the last of the water, then share it anyway.', 'The cameras love {t1} and {t2} together, and the sponsors notice.', '{t1} pulls {t2} back from a Gamemaker trap at the last second.'];
const SPONSOR_EVENTS = ['{t} receives medicine from a Capitol sponsor — a crucial lifeline.', 'A sponsor parachute delivers food and water to {t}.', '{t} receives a weapon upgrade from an anonymous sponsor.', 'Capitol sponsors send {t} burn cream after a fire encounter.', '{t} stays in character for the cameras and the sponsors reward it with hot soup.', 'A silver parachute lands beside {t}: rope, wire and a note that just says "soon".', '{t}\'s interview persona is paying off — another sponsor gift drifts down.', 'Sponsors send {t} a water purifier, the most valuable gift in the arena.', '{t} receives a sleeping bag rated for the arena\'s freezing nights.', 'An expensive sponsor gift arrives for {t}: a full meal, still warm.'];
const FEAST_EVENTS = ['The Gamemakers announce a feast at the Cornucopia — all tributes converge.', 'A backpack containing something each tribute desperately needs appears at the Cornucopia.', 'A table rises from the ground at dawn, loaded with supplies every tribute needs.'];
const FEAST_COMBAT_EVENTS = ['At the feast, {w} grabs the backpack and eliminates {l} on the way out.', '{w} and {l} reach the feast table at the same moment — only {w} leaves it.', '{l} risks everything for the feast supplies. {w} makes sure it costs everything.', 'The feast turns into a second bloodbath as {w} takes down {l}.'];
const TRAP_EVENTS = ['{w} rigs a deadfall trap on the trail — {l} walks straight into it.', '{l} steps on a snare {w} set at dawn and never gets free.', '{w} buries a weapon cache as bait and ambushes {l} when they dig for it.', '{w} leads {l} toward a tracker jacker nest and slips away before it erupts.', 'A tripwire, a falling log, and {w}\'s patience end {l}\'s Games.', '{w} poisons a supply cache. {l} finds it first.'];
const NIGHT_EVENTS = ['{t} watches the fallen tributes projected in the sky and counts who is left.', 'A cannon wakes {t} in the dark. Someone else is gone.', '{t} hears mutts circling the camp and stays perfectly still until dawn.', '{t} sleeps in short, guarded bursts, weapon in hand.', 'The anthem plays over the arena. {t} does not look up.', '{t} moves camp under cover of darkness, leaving no trail.', '{t} dreams of home and wakes before the cameras can catch the tears.', 'Night insects go silent around {t} — something is hunting nearby, but it passes.'];
const ARENA_EVENTS = ['The Gamemakers spin the arena clock: blood rain drowns {d}\'s sector.', 'Jabberjays scream in the voices of {d}\'s family until {d} runs into a mutt pack.', 'A tidal wave from the arena lake catches {d} on the shore.', 'Carnivorous monkeys swarm the trees above {d}. There is nowhere left to climb.', 'The Gamemakers release a wall of fire to drive tributes together — {d} does not outrun it.', 'An arena earthquake opens a crack beneath {d}.', 'Poison fog rolls through {d}\'s sector in a perfect, Gamemaker-made ring.', 'The force field at the arena edge flares — {d} is too close when it pulses.', 'A pack of wolf mutts with familiar eyes hunts {d} down at dusk.', 'The Gamemakers cut the water supply. {d}, already dehydrated, does not last the day.'];
const MISSION_EVENTS = ['Sponsor mission: {t} reaches the marked supply drop before anyone else and claims it.', 'Sponsor mission: {t} signals the cameras from the ridge and earns a parachute.', 'Sponsor mission: {t} crosses the arena to the checkpoint and back without being seen.', 'Sponsor mission: {t} protects the supply cache through the night and is rewarded at dawn.', 'Sponsor mission: {t} finds the hidden water source the Gamemakers hinted at in the sky.', 'Sponsor mission: {t} stays in persona under pressure — sponsors double their support.', 'Sponsor mission failed: {t} arrives at the drop to find it already looted.', 'Sponsor mission: {t} retrieves medicine from the Cornucopia edge under camera cover.'];
const INJURY_EVENTS = ['{t} twists an ankle on the rocks and limps on, slower now.', '{t} takes a shallow cut in a scuffle and binds it with torn cloth.', 'Smoke from a Gamemaker fire leaves {t} coughing for hours.', '{t} is stung once by a tracker jacker and fights through the hallucinations.', 'Dehydration slows {t} to a crawl until a sponsor gift arrives.', '{t} burns a hand on a cooking fire and keeps going anyway.'];

// ===== CUSTOM EVENTS =====
// Users can register their own event templates that get mixed into the simulation.
// Placeholders: {w}/{l} for combat winner/loser, {d} for a death victim,
// {t1}/{t2} for two allied tributes, {t} for a single tribute.
export interface CustomEvent {
  type: EventType;
  template: string;
  fatal: boolean;
}

let customEvents: CustomEvent[] = [];

export function setCustomEvents(events: CustomEvent[]) {
  customEvents = events || [];
}

export function getCustomEvents(): CustomEvent[] {
  return customEvents;
}

function customByType(type: EventType): string[] {
  return customEvents.filter(e => e.type === type).map(e => e.template);
}

// Returns built-in templates plus any custom ones of the same type
function pool(builtIn: string[], type: EventType): string[] {
  const custom = customByType(type);
  return custom.length ? [...builtIn, ...custom] : builtIn;
}

function rand<T>(arr: T[]): T { return arr[Math.floor(_rng() * arr.length)]; }
function randInt(min: number, max: number): number { return Math.floor(_rng() * (max - min + 1)) + min; }

function calcScore(t: Tribute, type: EventType): number {
  const s = t.stats;
  let base = 0;
  switch (type) {
    case 'combat': base = s.strength * 0.4 + s.weaponSkill * 0.4 + s.agility * 0.2; break;
    case 'survival': base = s.survival * 0.5 + s.intelligence * 0.3 + s.stealth * 0.2; break;
    case 'alliance': base = s.charisma * 0.4 + s.allianceLoyalty * 0.4 + s.intelligence * 0.2; break;
    case 'trap': base = s.intelligence * 0.4 + s.stealth * 0.4 + s.survival * 0.2; break;
    case 'hazard': base = s.agility * 0.35 + s.survival * 0.35 + s.strength * 0.3; break;
    case 'cornucopia': base = s.strength * 0.35 + s.agility * 0.35 + s.weaponSkill * 0.3; break;
    case 'arena': base = s.agility * 0.4 + s.survival * 0.3 + s.intelligence * 0.3; break;
    case 'mission': base = s.charisma * 0.35 + s.stealth * 0.35 + s.survival * 0.3; break;
    case 'night': base = s.stealth * 0.5 + s.survival * 0.3 + s.intelligence * 0.2; break;
    case 'feast': base = s.strength * 0.3 + s.agility * 0.4 + s.weaponSkill * 0.3; break;
    case 'injury': base = s.survival * 0.6 + s.strength * 0.4; break;
    default: base = s.survival * 0.5 + s.intelligence * 0.5;
  }
  return base * 0.8 + _rng() * 20;
}

function generateCornucopiaDay(tributes: Tribute[]): { day: GameDay; survivors: string[] } {
  const survivors = [...tributes];
  const deaths: string[] = [];
  const events: SimEvent[] = [];
  const deathCount = Math.min(randInt(3, 8), Math.floor(tributes.length * 0.4));

  // Bloodbath combat
  for (let i = 0; i < deathCount; i++) {
    if (survivors.length < 2) break;
    const idx1 = randInt(0, survivors.length - 1);
    const t1 = survivors[idx1];
    const opponents = survivors.filter((_, j) => j !== idx1);
    const t2 = rand(opponents);
    const s1 = calcScore(t1, 'cornucopia');
    const s2 = calcScore(t2, 'cornucopia');
    const winner = s1 >= s2 ? t1 : t2;
    const loser = s1 >= s2 ? t2 : t1;
    deaths.push(loser.id);
    survivors.splice(survivors.findIndex(s => s.id === loser.id), 1);
    events.push({
      id: `cornucopia-${i}`, day: 1, type: 'cornucopia', participants: [winner.id, loser.id],
      deaths: [loser.id], dramaScore: randInt(70, 95),
      description: rand(pool(COMBAT_EVENTS, 'combat')).replace(/{w}/g, winner.name).replace(/{l}/g, loser.name),
    });
  }

  return {
    survivors: survivors.map(t => t.id),
    day: {
      day: 1, title: 'The Bloodbath',
      events, deaths,
      survivors: survivors.map(t => t.id),
      cannonCount: deaths.length,
      highlight: `${deaths.length} cannon shots ring out. The Games have begun.`,
    },
  };
}

function generateArenaDay(day: number, survivors: Tribute[], allTributes: Tribute[]): { day: GameDay; survivors: string[] } {
  const currentSurvivors = [...survivors];
  const deaths: string[] = [];
  const events: SimEvent[] = [];
  const eventCount = randInt(3, 5);
  // Day 6: the Feast — the missing mid-Games event. Announcement first,
  // then the day's normal events include feast combat.
  const isFeastDay = day === 6 && currentSurvivors.length >= 4;
  if (isFeastDay) {
    events.push({ id: `feast-announce-${day}`, day, type: 'feast', participants: currentSurvivors.map(t => t.id), deaths: [], dramaScore: 85, description: rand(pool(FEAST_EVENTS, 'feast')) });
  }

  for (let i = 0; i < eventCount; i++) {
    if (currentSurvivors.length < 1) break;
    const roll = _rng();

    if (isFeastDay && i === 0 && currentSurvivors.length >= 2) {
      // Feast combat: someone always risks it
      const idx = randInt(0, currentSurvivors.length - 1);
      const t1 = currentSurvivors[idx];
      const t2 = rand(currentSurvivors.filter((_, j) => j !== idx));
      const winner = calcScore(t1, 'feast') >= calcScore(t2, 'feast') ? t1 : t2;
      const loser = winner === t1 ? t2 : t1;
      deaths.push(loser.id);
      currentSurvivors.splice(currentSurvivors.findIndex(s => s.id === loser.id), 1);
      events.push({ id: `feast-${day}-${i}`, day, type: 'feast', participants: [winner.id, loser.id], deaths: [loser.id], dramaScore: randInt(75, 95), description: rand(FEAST_COMBAT_EVENTS).replace(/{w}/g, winner.name).replace(/{l}/g, loser.name) });
    } else if (roll < 0.30 && currentSurvivors.length >= 2) {
      // Combat
      const idx = randInt(0, currentSurvivors.length - 1);
      const t1 = currentSurvivors[idx];
      const others = currentSurvivors.filter((_, j) => j !== idx);
      const t2 = rand(others);
      const s1 = calcScore(t1, 'combat');
      const s2 = calcScore(t2, 'combat');
      const winner = s1 >= s2 ? t1 : t2;
      const loser = s1 >= s2 ? t2 : t1;
      const shouldDie = _rng() < 0.7;
      if (shouldDie) {
        deaths.push(loser.id);
        currentSurvivors.splice(currentSurvivors.findIndex(s => s.id === loser.id), 1);
        events.push({ id: `combat-${day}-${i}`, day, type: 'combat', participants: [winner.id, loser.id], deaths: [loser.id], dramaScore: randInt(60, 90), description: rand(pool(COMBAT_EVENTS, 'combat')).replace(/{w}/g, winner.name).replace(/{l}/g, loser.name) });
      }
    } else if (roll < 0.44) {
      // Hazard / Gamemaker arena event death
      const victim = rand(currentSurvivors);
      const isArena = _rng() < 0.5;
      const hazardScore = calcScore(victim, isArena ? 'arena' : 'hazard');
      if (currentSurvivors.length > 1 && (hazardScore < 65 || (currentSurvivors.length > 3 && _rng() < 0.4))) {
        deaths.push(victim.id);
        currentSurvivors.splice(currentSurvivors.findIndex(s => s.id === victim.id), 1);
        events.push({ id: `${isArena ? 'arena' : 'hazard'}-${day}-${i}`, day, type: isArena ? 'arena' : 'hazard', participants: [victim.id], deaths: [victim.id], dramaScore: randInt(55, 88), description: rand(pool(isArena ? ARENA_EVENTS : HAZARD_EVENTS, isArena ? 'arena' : 'hazard')).replace(/{d}/g, victim.name) });
      }
    } else if (roll < 0.49 && currentSurvivors.length >= 2) {
      // Trap death
      const idx = randInt(0, currentSurvivors.length - 1);
      const t1 = currentSurvivors[idx];
      const t2 = rand(currentSurvivors.filter((_, j) => j !== idx));
      const winner = calcScore(t1, 'trap') >= calcScore(t2, 'trap') ? t1 : t2;
      const loser = winner === t1 ? t2 : t1;
      deaths.push(loser.id);
      currentSurvivors.splice(currentSurvivors.findIndex(s => s.id === loser.id), 1);
      events.push({ id: `trap-${day}-${i}`, day, type: 'trap', participants: [winner.id, loser.id], deaths: [loser.id], dramaScore: randInt(60, 90), description: rand(pool(TRAP_EVENTS, 'trap')).replace(/{w}/g, winner.name).replace(/{l}/g, loser.name) });
    } else if (roll < 0.64 && currentSurvivors.length >= 2) {
      // Alliance
      const t1 = rand(currentSurvivors);
      const others = currentSurvivors.filter(t => t.id !== t1.id);
      const t2 = rand(others);
      const isBetray = _rng() < 0.3 && day > 3;
      events.push({ id: `alliance-${day}-${i}`, day, type: 'alliance', participants: [t1.id, t2.id], deaths: [], dramaScore: randInt(40, 75), description: rand(pool(ALLIANCE_EVENTS, 'alliance')).replace(/{t1}/g, t1.name).replace(/{t2}/g, t2.name) });
    } else {
      // Mission / night / injury / survival / sponsor
      const t = rand(currentSurvivors);
      const pick = _rng();
      const type: EventType = pick < 0.3 ? 'mission' : pick < 0.55 ? 'night' : pick < 0.7 ? 'injury' : pick < 0.87 ? 'survival' : 'sponsor';
      const pools: Record<string, string[]> = { mission: MISSION_EVENTS, night: NIGHT_EVENTS, injury: INJURY_EVENTS, survival: SURVIVAL_EVENTS, sponsor: SPONSOR_EVENTS };
      events.push({ id: `${type}-${day}-${i}`, day, type, participants: [t.id], deaths: [], dramaScore: randInt(25, 65), description: rand(pool(pools[type], type)).replace(/{t}/g, t.name) });
    }
  }

  const title = DAY_TITLES[Math.min(day - 1, DAY_TITLES.length - 1)];
  const highlight = deaths.length > 0
    ? `${deaths.length} tribute${deaths.length > 1 ? 's' : ''} eliminated. ${currentSurvivors.length} remain.`
    : `A tense day — all ${currentSurvivors.length} remaining tributes survive.`;

  return {
    survivors: currentSurvivors.map(t => t.id),
    day: { day, title, events, deaths, survivors: currentSurvivors.map(t => t.id), cannonCount: deaths.length, highlight },
  };
}

export function simulateGame(tributeIds: string[]): SimulationResult {
  const tributeObjects = tributeIds.map(id => getTributeById(id)).filter(Boolean) as Tribute[];
  if (tributeObjects.length < 2) return { gameId: 'error', days: [], victor: null, totalDeaths: 0, totalDays: 0, killLeader: null, popularityRankings: [], allianceHistory: [] };

  const days: GameDay[] = [];
  const killCounts: Record<string, number> = {};
  tributeObjects.forEach(t => { killCounts[t.id] = 0; });

  // Day 1: Cornucopia
  const { day: day1, survivors: s1 } = generateCornucopiaDay(tributeObjects);
  days.push(day1);
  day1.events.forEach(e => { if (e.deaths.length > 0 && e.participants.length >= 2) killCounts[e.participants[0]] = (killCounts[e.participants[0]] || 0) + 1; });

  let currentSurvivorIds = s1;
  let dayNum = 2;

  while (currentSurvivorIds.length > 1 && dayNum < 20) {
    const currentSurvivors = currentSurvivorIds.map(id => getTributeById(id)).filter(Boolean) as Tribute[];
    const { day, survivors } = generateArenaDay(dayNum, currentSurvivors, tributeObjects);
    days.push(day);
    day.events.forEach(e => { if (e.deaths.length > 0 && e.participants.length >= 2) killCounts[e.participants[0]] = (killCounts[e.participants[0]] || 0) + 1; });
    currentSurvivorIds = survivors;
    dayNum++;
    // Force resolution if too long
    if (dayNum > 15 && currentSurvivorIds.length > 1) {
      const fs = currentSurvivorIds.map(id => getTributeById(id)).filter(Boolean) as Tribute[];
      const sorted = fs.sort((a, b) => calcScore(b, 'combat') - calcScore(a, 'combat'));
      currentSurvivorIds = [sorted[0].id];
      days.push({ day: dayNum, title: 'The Final Battle', events: [{ id: 'final', day: dayNum, type: 'combat', participants: sorted.map(t => t.id), deaths: sorted.slice(1).map(t => t.id), dramaScore: 99, description: `In a brutal final confrontation, ${sorted[0].name} defeats all remaining tributes to claim victory.` }], deaths: sorted.slice(1).map(t => t.id), survivors: [sorted[0].id], cannonCount: sorted.length - 1, highlight: `${sorted[0].name} emerges as the victor!` });
    }
  }

  const victor = currentSurvivorIds.length > 0 ? getTributeById(currentSurvivorIds[0]) || null : null;
  const totalDeaths = tributeObjects.length - (victor ? 1 : 0);
  const killLeaderEntry = Object.entries(killCounts).sort((a, b) => b[1] - a[1])[0];
  const killLeader = killLeaderEntry ? { tribute: getTributeById(killLeaderEntry[0])!, kills: killLeaderEntry[1] } : null;

  const popularityRankings = tributeObjects.map(t => ({
    tributeId: t.id,
    score: Math.round(t.stats.charisma * 0.4 + t.stats.weaponSkill * 0.3 + (killCounts[t.id] || 0) * 10 + _rng() * 20),
  })).sort((a, b) => b.score - a.score);

  return { gameId: 'simulation', days, victor, totalDeaths, totalDays: days.length, killLeader, popularityRankings, allianceHistory: [] };
}

export function simulateFight(t1: Tribute, t2: Tribute, type: EventType = 'combat') {
  const s1 = calcScore(t1, type);
  const s2 = calcScore(t2, type);
  const winner = s1 >= s2 ? t1 : t2;
  const loser = s1 >= s2 ? t2 : t1;
  const margin = Math.abs(Math.round(s1 - s2));
  const drama = Math.min(100, Math.round(margin * 0.5 + (t1.stats.charisma + t2.stats.charisma) / 4 + _rng() * 20));
  return {
    winner, loser,
    winnerScore: Math.round(Math.max(s1, s2)),
    loserScore: Math.round(Math.min(s1, s2)),
    margin, drama,
    description: rand(pool(COMBAT_EVENTS, 'combat')).replace(/{w}/g, winner.name).replace(/{l}/g, loser.name),
    breakdown: getBreakdown(t1, t2, type),
  };
}

function getBreakdown(t1: Tribute, t2: Tribute, type: EventType) {
  const s = t1.stats; const s2 = t2.stats;
  switch (type) {
    case 'combat': return [{ label: 'Strength', p1: s.strength, p2: s2.strength }, { label: 'Weapon Skill', p1: s.weaponSkill, p2: s2.weaponSkill }, { label: 'Agility', p1: s.agility, p2: s2.agility }];
    case 'survival': return [{ label: 'Survival', p1: s.survival, p2: s2.survival }, { label: 'Intelligence', p1: s.intelligence, p2: s2.intelligence }, { label: 'Stealth', p1: s.stealth, p2: s2.stealth }];
    case 'trap': return [{ label: 'Intelligence', p1: s.intelligence, p2: s2.intelligence }, { label: 'Stealth', p1: s.stealth, p2: s2.stealth }, { label: 'Survival', p1: s.survival, p2: s2.survival }];
    default: return [{ label: 'Agility', p1: s.agility, p2: s2.agility }, { label: 'Survival', p1: s.survival, p2: s2.survival }, { label: 'Strength', p1: s.strength, p2: s2.strength }];
  }
}