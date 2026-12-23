// A work's own shape, from its scores (docs/lab-map.md). The map, the reel's small map and the work's page all draw it from here.
import { studyShape } from './studyShape';
import { studies, complexity, personalPicks } from '../data/ability-studies';

export const hasGlyph = (id: string) => id in studies;
export function workGlyph(id: string) {
  const [breadth, scope, depth, smooth, closed] = studies[id];
  const path = studyShape(complexity[breadth][scope], depth, !!smooth);
  const tilt = personalPicks.has(id) ? 'skewX(-15)' : '';
  return `<svg viewBox="-20 -20 40 40" aria-hidden="true"><path d="${path}" transform="${tilt}" fill="${closed ? 'var(--ink)' : 'var(--paper)'}" stroke="var(--ink)" stroke-width="${closed ? 0 : 2.2}" stroke-linejoin="round"/></svg>`;
}
