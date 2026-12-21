import projection from '../data/map-projections.json';
import { conception } from '../data/map-at-conception';
import { weighted, weightedAxes } from '../data/map-weighted';
import { localMds } from './localMds';

// Shared by both Lab styles and the revised panel of the score comparison.
// Reserves contribute neighbours before the map filters visible works.
export const localStrength = 0.1;
export const readings = projection.points.map(({id}) => {
  const old = weighted[id];
  const [date, x, why] = conception[id];
  const scores: typeof old.scores = [...x, old.scores[3], old.scores[4], old.scores[5]];
  return { id, date, scores, notes: [...why, ...old.notes.slice(3)],
    prior: old.scores, before: weightedAxes(old.scores), after: weightedAxes(scores) };
});
export const raw = readings.map(r => r.after.map(n => (n - 0.5) * 336));
export const labPositions = localMds(raw, projection.points, undefined, localStrength);
