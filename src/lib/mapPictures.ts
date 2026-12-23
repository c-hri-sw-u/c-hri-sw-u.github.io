// The pictures a work brings to the map: those of its page on the reel, and the small one beside its mark
import { getCollection, type CollectionEntry } from 'astro:content';
import { pages as newPages } from '../data/work-pages';

const details = Object.fromEntries((await getCollection('details')).map(d => [d.id, d.data]));
const isStill = (s: string) => /\.(webp|jpe?g|png|gif)$/i.test(s);
export function mapPictures(w: CollectionEntry<'works'>) {
  const d = details[w.id];
  // A new long page picks its own pictures for the reel (moving ones too, as animated images); else the work's stills
  const np = newPages[w.id], own = np?.reel?.map(m => m.replace(/^icon(?=@|$)/, `icon:${np.icon}`)); // 'icon': the work's own app icon
  const media = own ?? [w.data.preview];
  if (!own) for (const sc of d?.scenes ?? []) for (const m of [sc.media ?? []].flat()) if (isStill(m) && !media.includes(m)) media.push(m);
  // the map's small picture is a still one, the same in both styles: the light one, where there are two
  const thumb = (np?.thumb ?? media.find(m => !/^(fig|icon):/.test(m))?.split('@')[0])?.replace('{style}', 'b') ?? w.data.preview;
  // What is written under each picture enlarged: its caption on the work's page, or one the page gives it for the reel
  const said: Record<string, string> = {};
  (function look(o: unknown) { if (!o || typeof o !== 'object') return; const m = o as { src?: string; caption?: string }; if (m.src && m.caption) said[m.src] ??= m.caption; Object.values(o).forEach(look); })(np);
  const shown = media.slice(0, 6), caps = shown.map(m => { const src = m.split('@')[0]; return np?.reelCaptions?.[src] ?? said[src] ?? ''; });
  return { media: shown, caps, thumb };
}
