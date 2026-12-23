// Which works are on the map, in what order, where, and the path between them. The map (index.astro) and the small map at the
// end of every work page (components/WorkMap.astro) both draw from here.
import { getCollection, type CollectionEntry } from 'astro:content';
import { labPositions } from './labMap';
import projection from '../data/map-projections.json';
import { works as sheet, onMap } from '../data/map-scores';

// What I am working on now. It carries one sign everywhere, an orange mark and the word "now": on the map at every level, and in the reel.
export const NOW = 'lino-app';

// Only the works picked for the map (see pick in the sheet); the rest stay in the full list.
// Dates are written by hand ("2024 Fall", "March 2021 - Aug. 2022", "2025 – Present"): read each end as year + month.
const MONTH: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12, winter: 12, spring: 3, summer: 6, fall: 9, autumn: 9 };
const when = (s: string | undefined, fallback: number) => {
  if (!s || /present|now/i.test(s)) return fallback;
  const y = Number(s.match(/\d{4}/)?.[0]), m = MONTH[(s.toLowerCase().match(/[a-z]+/) ?? [''])[0].slice(0, 3)] ?? MONTH[(s.toLowerCase().match(/winter|spring|summer|fall|autumn/) ?? [''])[0]] ?? 1;
  return y * 100 + m;
};
const span = (d: string) => { const [a, b] = d.split(/\s[-–]\s/); const s = when(a, 0); return [s, b ? when(b, 999999) : s]; };
// In time order: the stage as set by hand, then when the work began, then when it ended (first finished, first),
// then the old hand order for works that began and ended together.
export const mapWorks = async () => (await getCollection('works')).filter(w => !sheet[w.id] || onMap(sheet[w.id])).sort((a, b) => {
  const [as, ae] = span(a.data.date), [bs, be] = span(b.data.date);
  return a.data.stage.localeCompare(b.data.stage) || as - bs || ae - be || a.data.order - b.data.order;
});

export const mapName = (w: CollectionEntry<'works'>) => w.id === 'lino-app' ? 'Lino' : w.data.listTitle.replace(/\s*\(.*\)$/, ''); // Lino stands for all three Linos
// Shared with Coordinate Studies. Keep margins around the landmarks and labels.
export const coords: Record<string, number[]> = Object.fromEntries(projection.points.map(({id},i) => [
  id, labPositions[i].map(value=>50+value/4)
]));

// The path through time: whole within a stage, dashed where it crosses into the next.
export function trail(items: { x: number; y: number; stage: string }[]) {
  const steps = (cross: boolean) => items.slice(1).map((b, i) => [items[i], b]).filter(([a, b]) => (a.stage !== b.stage) === cross).map(([a, b]) => `M${a.x} ${a.y}L${b.x} ${b.y}`).join('');
  return { path: steps(false), pathX: steps(true) };
}
