// A work's small picture on the map (/thumb/<id>.webp), made from its full one when the site is built: about 100px wide
// there, so 320 across is enough for any screen, where the full ones are up to 1600
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { mapPictures } from '../../lib/mapPictures';

export async function getStaticPaths() {
  return (await getCollection('works')).map(w => ({ params: { id: w.id }, props: { from: mapPictures(w).thumb } })).filter(p => p.props.from?.startsWith('/'));
}
export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await sharp(`public${decodeURIComponent(props.from)}`).resize(320, 256, { fit: 'outside', withoutEnlargement: true }).webp({ quality: 82 }).toBuffer()), { headers: { 'Content-Type': 'image/webp' } });
