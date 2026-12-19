// The scoring sheet behind the map. Every work is scored on anchored criteria, 0–4, as of the year it
// was made, not today. Direction (where it sits) and curation (whether it goes on the map) are kept apart:
// how finished or how open a work is never moves it.
//
// Read at /lab/scores (dev only), which shows the rubric, every score and what follows from it.

export type Criterion = { key: string; name: string; zh: string; short: string; weight: number; anchors: [string, string, string, string, string] };

// ── Digital ↔ Physical: how much of the work is atoms ──────────────────────────────────────────────
// One weighted score, no special cases. What you made (material) weighs 60%, where and how people meet it
// (experience) 40%: so experience can move a work toward the line, but never over it on its own. A work made
// only of code reaches at most 0.40 however physical its use (an app at the climbing wall, a framework for
// robots); a made object with no particular use starts at 0.60.
// Hardware you bought counts as little: material is what you designed.
export const PHYSICAL: Criterion[] = [
  { key: 'substance', short: 'Substance', name: 'Substance · material', zh: '构成（你设计的材料）', weight: .35,
    anchors: ['Code, interface, models only', 'Software, with hardware bought and set up', 'Software, and a device you made or changed', 'Mostly an object you designed, some software', 'A building, object or place you designed'] },
  { key: 'deliverable', short: 'Deliverable', name: 'Deliverable · material', zh: '交付物', weight: .25,
    anchors: ['A link or a download', 'A link, plus a device it needs', 'A prototype device', 'An installation or a set of objects', 'A building or a site'] },
  { key: 'encounter', short: 'Encounter', name: 'Encounter · experience', zh: '接触', weight: .25,
    anchors: ['On a screen', 'On a screen, used somewhere in particular', 'A device in the hand', 'Worn, or handled with the whole body', 'Walked through, lived in'] },
  { key: 'place', short: 'Place', name: 'Place · experience', zh: '场所依赖', weight: .15,
    anchors: ['Works anywhere', 'Better in some places', 'Needs a kind of place (a gym, a kitchen)', 'Needs one kind of site', 'Is one particular site'] },
];
// the guard, checked where the sheet is read: experience alone stays under the line
export const EXPERIENCE_ONLY_MAX = PHYSICAL.filter(c => /experience/.test(c.name)).reduce((a, c) => a + c.weight, 0) / PHYSICAL.reduce((a, c) => a + c.weight, 0);
if (EXPERIENCE_ONLY_MAX >= .5) throw new Error('map-scores: experience alone could carry a work across the Digital / Physical line');

// ── Grounded ↔ Speculative: within / beyond the needs or means of its time ──────────────────────────
export const NEED: Criterion[] = [
  { key: 'demand', short: 'Demand', name: 'Demand', zh: '需求是否已存在', weight: 1 / 3,
    anchors: ['People already pay for it', 'People ask for it; some tools exist', 'A need some feel, none serve', 'A need few would name', 'No one needs it; the work makes the need up'] },
  { key: 'framing', short: 'Framing', name: 'Framing', zh: '作品在解决还是在提问', weight: 1 / 3,
    anchors: ['Solves a stated problem', 'Solves it, with a new angle', 'Half a solution, half a proposal', 'Mostly a provocation', 'A question or critique, not a solution'] },
  { key: 'scenario', short: 'Scenario', name: 'Scenario', zh: '描述的生活', weight: 1 / 3,
    anchors: ['Life as it is that year', 'Next year’s life', 'A few years on', 'A changed way of living', 'A different world'] },
];
export const MEANS: Criterion[] = [
  { key: 'tech', short: 'Tech', name: 'Technology', zh: '技术成熟度', weight: 1 / 3,
    anchors: ['Off the shelf', 'Off the shelf, combined in a new way', 'Only just exists, or from research', 'Does not work well yet', 'Does not exist; mocked'] },
  { key: 'feasible', short: 'Feasible', name: 'Feasibility', zh: '当年能否落地', weight: 1 / 3,
    anchors: ['One person can make it', 'A small team, months', 'A company, years', 'Only with large resources', 'Not with any resources of the time'] },
  { key: 'conditions', short: 'Conditions', name: 'Conditions', zh: '外部前提', weight: 1 / 3,
    anchors: ['Needs nothing to change', 'A habit has to shift a little', 'A platform or rule has to change', 'Society has to change', 'The world has to be different'] },
];

// ── Curation: whether it goes on the map (does not move it) ───────────────────────────────────────
export const CURATION: Criterion[] = [
  { key: 'done', short: 'Done', name: 'Completion', zh: '完成度', weight: 1,
    anchors: ['An idea', 'Sketches and a story', 'Designed or simulated end to end', 'A working prototype', 'Shipped, built or published'] },
  { key: 'open', short: 'Open', name: 'Openness', zh: '别人能体验到什么', weight: 1,
    anchors: ['Nothing to see', 'Pictures', 'A film of it working', 'Try it, with limits', 'Use it now'] },
  { key: 'craft', short: 'Craft', name: 'Craft', zh: '质量（你来打）', weight: 1,
    anchors: ['Weak', 'Student level', 'Solid', 'Strong', 'Among the best I have made'] },
];

// ── Tone: only for the glyph ─────────────────────────────────────────────────────────────────────
export const TONE: Criterion[] = [
  { key: 'play', short: 'Play', name: 'Play', zh: '玩心', weight: 1,
    anchors: ['A serious tool', 'A tool with a light touch', 'Half work, half play', 'Mostly play', 'A joke that works'] },
];

type Row = Record<string, number | null>;
// pick: on the map unless it says otherwise. 'list' = only in the full list of works; { into } = shown as part of another work.
// detail: 'light' = on the map, but its page stays short (pictures and a few lines, no story).
export type Pick = 'list' | { into: string };
export type Work = { year: number; s: Row; why: string; pick?: Pick; detail?: 'light' };
export const onMap = (w: Work) => !w.pick;

export const works: Record<string, Work> = {
  // Digital · Grounded
  'risee':          { year: 2025, s: { substance: 0, encounter: 0, deliverable: 0, place: 0, demand: 0, framing: 0, scenario: 0, tech: 1, feasible: 0, conditions: 0, done: 4, open: 4, craft: null, play: 0 }, why: 'A translation history app; the model calls existed and one person built it.' },
  'lino-app':       { year: 2025, s: { substance: 0, encounter: 0, deliverable: 0, place: 0, demand: 1, framing: 1, scenario: 1, tech: 1, feasible: 1, conditions: 0, done: 3, open: 4, craft: null, play: 1 }, why: 'AI canvas: people already keep notes and links; a small team, today’s models.' },
  'lino-site':      { year: 2026, s: { substance: 0, encounter: 0, deliverable: 0, place: 0, demand: 0, framing: 0, scenario: 0, tech: 0, feasible: 0, conditions: 0, done: 4, open: 4, craft: null, play: 1 }, pick: { into: 'lino-app' }, why: 'A product website.' },
  'boulesis-site':  { year: 2026, s: { substance: 0, encounter: 0, deliverable: 0, place: 0, demand: 0, framing: 0, scenario: 0, tech: 0, feasible: 0, conditions: 0, done: 4, open: 4, craft: null, play: 1 }, pick: 'list', why: 'A company website.' },
  'lifeo':          { year: 2025, s: { substance: 0, encounter: 1, deliverable: 0, place: 1, demand: 1, framing: 1, scenario: 0, tech: 1, feasible: 1, conditions: 0, done: 2, open: 1, craft: null, play: 1 }, why: 'Context translation for people abroad; used out in the city. 2025 models could do it.' },
  'justjazz':       { year: 2026, s: { substance: 0, encounter: 0, deliverable: 0, place: 0, demand: 2, framing: 1, scenario: 1, tech: 1, feasible: 0, conditions: 0, done: 4, open: 4, craft: null, play: 3 }, why: 'Playing with a band without knowing music: a want few serve. Rules and a small model, in a browser.' },
  'nightshift':     { year: 2026, s: { substance: 0, encounter: 0, deliverable: 0, place: 0, demand: 1, framing: 1, scenario: 0, tech: 1, feasible: 0, conditions: 1, done: 4, open: 4, craft: null, play: 2 }, why: 'DJ decks for whatever is playing; macOS audio taps made it possible. Needs a habit of mixing.' },
  'bold':           { year: 2026, s: { substance: 0, encounter: 1, deliverable: 0, place: 2, demand: 1, framing: 0, scenario: 0, tech: 2, feasible: 1, conditions: 0, done: 2, open: 2, craft: null, play: 2 }, why: 'Climbers already log routes; rebuilding one in 3D from one photo is research-grade.' },
  'lino':           { year: 2024, s: { substance: 0, encounter: 0, deliverable: 0, place: 0, demand: 1, framing: 1, scenario: 2, tech: 2, feasible: 1, conditions: 1, done: 2, open: 1, craft: null, play: 0 }, pick: { into: 'lino-app' }, why: 'The first Lino: knowledge management with agents, when agents only just worked.' },
  'space-self-log': { year: 2026, s: { substance: 1, encounter: 2, deliverable: 1, place: 1, demand: 2, framing: 2, scenario: 2, tech: 2, feasible: 1, conditions: 3, done: 3, open: 1, craft: null, play: 0 }, why: 'A phone worn on the chest feeds an agent. It ran for two weeks; living filmed all day is the hard part.' },
  // Digital · Speculative
  'rethinking-rabbit-r1': { year: 2024, s: { substance: 1, encounter: 2, deliverable: 1, place: 0, demand: 2, framing: 3, scenario: 3, tech: 3, feasible: 2, conditions: 2, done: 2, open: 1, craft: null, play: 1 }, why: 'A conversational device that remembers and prompts you; the interaction, not the hardware.' },
  'playground-os':  { year: 2024, s: { substance: 0, encounter: 1, deliverable: 0, place: 0, demand: 3, framing: 3, scenario: 4, tech: 4, feasible: 4, conditions: 3, done: 2, open: 1, craft: null, play: 2 }, why: 'An operating system for making, not consuming, across XR: a different computer.' },
  // Physical · Grounded
  'aurora-house':   { year: 2022, s: { substance: 4, encounter: 4, deliverable: 4, place: 4, demand: 0, framing: 0, scenario: 0, tech: 0, feasible: 1, conditions: 0, done: 4, open: 1, craft: null, play: 0 }, why: 'Two family homes, designed and built.' },
  'go-above-or-below': { year: 2022, s: { substance: 4, encounter: 4, deliverable: 3, place: 4, demand: 1, framing: 1, scenario: 1, tech: 0, feasible: 2, conditions: 1, done: 2, open: 1, craft: null, play: 1 }, pick: 'list', why: 'A student centre with a roof as a second ground; buildable, unbuilt.' },
  'recurv':         { year: 2024, s: { substance: 3, encounter: 3, deliverable: 2, place: 1, demand: 1, framing: 0, scenario: 1, tech: 1, feasible: 1, conditions: 0, done: 2, open: 1, craft: null, play: 1 }, pick: 'list', why: 'EMG feedback for recovery, a 7-day summer-camp concept: a known need, sensors that exist.' },
  't1':             { year: 2024, s: { substance: 3, encounter: 3, deliverable: 2, place: 0, demand: 1, framing: 1, scenario: 2, tech: 1, feasible: 2, conditions: 1, done: 2, open: 1, craft: null, play: 1 }, detail: 'light', why: 'AI earphones; similar products reached the market months later.' },
  'banana-exoskeleton': { year: 2025, s: { substance: 4, encounter: 3, deliverable: 3, place: 1, demand: 1, framing: 2, scenario: 0, tech: 1, feasible: 0, conditions: 0, done: 3, open: 1, craft: null, play: 4 }, why: 'One case for every banana: playful, but a real problem, 3D printed.' },
  'hill-making':    { year: 2023, s: { substance: 4, encounter: 4, deliverable: 3, place: 3, demand: 3, framing: 3, scenario: 2, tech: 1, feasible: 2, conditions: 1, done: 3, open: 2, craft: null, play: 3 }, why: 'A rockery that answers the body’s emotions: sensors off the shelf, a need almost no one has.' },
  // Physical · Speculative
  'more-dance':     { year: 2024, s: { substance: 2, encounter: 3, deliverable: 3, place: 1, demand: 2, framing: 3, scenario: 3, tech: 2, feasible: 2, conditions: 2, done: 2, open: 1, craft: null, play: 3 }, pick: 'list', why: 'Collect sounds on paper strips, an AI makes music of them: asks what AI music is for.' },
  'piko':           { year: 2025, s: { substance: 3, encounter: 4, deliverable: 2, place: 1, demand: 2, framing: 3, scenario: 3, tech: 2, feasible: 3, conditions: 2, done: 3, open: 2, craft: null, play: 2 }, why: 'A puppet companion that senses and cares: a vision of companionship.' },
  'bread-reader':   { year: 2024, s: { substance: 3, encounter: 3, deliverable: 3, place: 2, demand: 4, framing: 4, scenario: 3, tech: 1, feasible: 1, conditions: 2, done: 3, open: 2, craft: null, play: 4 }, why: 'Toast that holds stories: discursive design, built with hacked parts.' },
  'parade-with-gods': { year: 2023, s: { substance: 3, encounter: 4, deliverable: 2, place: 4, demand: 2, framing: 4, scenario: 3, tech: 0, feasible: 2, conditions: 4, done: 2, open: 1, craft: null, play: 3 }, pick: 'list', why: 'Fieldwork, then a fanciful proposal: package the village like Disneyland.' },
  'vive-towers':    { year: 2022, s: { substance: 4, encounter: 4, deliverable: 3, place: 4, demand: 2, framing: 3, scenario: 4, tech: 4, feasible: 3, conditions: 4, done: 2, open: 1, craft: null, play: 3 }, why: 'An unfinished estate remade by robots and new tech it did not have.' },
};

const r4 = (v: number) => Math.round(v * 1e4) / 1e4; // so thirds that add up to a whole land on .5, not just under it
const mean = (cs: Criterion[], s: Row) => r4(cs.reduce((a, c) => a + c.weight * (s[c.key] ?? 0), 0) / cs.reduce((a, c) => a + c.weight, 0));
// 0–1. Physical from 0.5 up.
export const physical = (w: Work) => r4(mean(PHYSICAL, w.s) / 4);
export const need = (w: Work) => mean(NEED, w.s);
export const means = (w: Work) => mean(MEANS, w.s);
// 0–1. "Beyond the needs OR means": the larger counts most. Speculative from 0.5 up.
export const speculative = (w: Work) => { const a = need(w), b = means(w); return r4((3 * Math.max(a, b) + Math.min(a, b)) / 16); };

// ── The glyph, from the same scores ──────────────────────────────────────────────────────────────
// Shape, what kind of thing was made (构成 and 场所):
//   circle        software or UI                     构成 0
//   round hexagon software on bought hardware, UI-led 构成 1
//   octagon       software and a made device, equal  构成 2
//   sharp hexagon an object, hardware-led            构成 3–4
//   square        a space or a site                  构成 3+ and 场所 3+
// Fill, how far it got (完成): solid from a working prototype up (3+), outline when designed (2), dashed below.
// Skew, its tone (玩心): skewed when mostly play (3+).
export type GlyphSpec = { shape: 'circle' | 'square' | 'star6' | 'star6rounded' | 'star8rounded'; fill: 'black' | 'white'; dashed: boolean; skewed: boolean };
export function glyphOf(w: Work): GlyphSpec {
  const v = (k: string) => w.s[k] ?? 0;
  const shape = v('substance') >= 3 && v('place') >= 3 ? 'square'
    : v('substance') >= 3 ? 'star6' : v('substance') === 2 ? 'star8rounded' : v('substance') === 1 ? 'star6rounded' : 'circle';
  return { shape, fill: v('done') >= 3 ? 'black' : 'white', dashed: v('done') <= 1, skewed: v('play') >= 3 };
}
export const GLYPH_KEY: [GlyphSpec, string][] = [
  [{ shape: 'circle', fill: 'white', dashed: false, skewed: false }, 'Software or UI'],
  [{ shape: 'star6rounded', fill: 'white', dashed: false, skewed: false }, 'On bought hardware, UI-led'],
  [{ shape: 'star8rounded', fill: 'white', dashed: false, skewed: false }, 'Software and a made device'],
  [{ shape: 'star6', fill: 'white', dashed: false, skewed: false }, 'An object, hardware-led'],
  [{ shape: 'square', fill: 'white', dashed: false, skewed: false }, 'A space or a site'],
  [{ shape: 'circle', fill: 'black', dashed: false, skewed: false }, 'Solid: works, or shipped'],
  [{ shape: 'circle', fill: 'white', dashed: false, skewed: false }, 'Outline: designed'],
  [{ shape: 'circle', fill: 'white', dashed: true, skewed: false }, 'Dashed: an idea or sketches'],
  [{ shape: 'circle', fill: 'white', dashed: false, skewed: true }, 'Skewed: mostly play'],
];
