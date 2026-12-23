// The shared woods on the homepage's map.
//   GET  /trees  → { total, seeds }  the trees of this season, oldest first
//   POST /trees  → { total, seed }   plants one; 429 when this network has planted today (UTC)
// A full season is left as it is in the database, and the next tree starts a new wood.
// 100 is what every screen has room for: at 200 a phone's map leaves some out.
const SEASON = 100;

const json = (body, status, headers) => Response.json(body, { status, headers });

// An address stands for a network: all of an IPv4 address, the first half of an IPv6 one (a home gets that much to itself).
function network(ip) {
  if (!ip.includes(':')) return ip;
  const [head, tail] = ip.split('::'), a = head ? head.split(':') : [], b = tail ? tail.split(':') : [];
  const all = tail === undefined ? a : [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b];
  return all.slice(0, 4).map(x => parseInt(x, 16).toString(16)).join(':');
}

async function hash(text, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sum = await crypto.subtle.sign('HMAC', key, enc.encode(text));
  return [...new Uint8Array(sum)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function list(env) {
  const { total } = await env.DB.prepare('SELECT COALESCE(MAX(id), 0) AS total FROM trees').first();
  const before = Math.floor(Math.max(0, total - 1) / SEASON) * SEASON;
  const { results } = await env.DB.prepare('SELECT seed FROM trees WHERE id > ? ORDER BY id LIMIT ?').bind(before, SEASON).all();
  return { total, seeds: results.map(r => r.seed) };
}

async function plant(request, env) {
  if (!env.SALT) throw new Error('SALT is not set');
  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return [{ error: 'no address' }, 400];
  const day = new Date().toISOString().slice(0, 10), who = await hash(`${day} ${network(ip)}`, env.SALT);
  const seed = crypto.getRandomValues(new Uint32Array(1))[0] % 1e9;
  try {
    // One transaction: a second planting today breaks the planters key, and no tree is written.
    const out = await env.DB.batch([
      env.DB.prepare('INSERT INTO planters (day, who) VALUES (?, ?)').bind(day, who),
      env.DB.prepare('DELETE FROM planters WHERE day < ?').bind(day),
      env.DB.prepare('INSERT INTO trees (seed, day) VALUES (?, ?) RETURNING id').bind(seed, day),
    ]);
    return [{ total: out[2].results[0].id, seed }, 201];
  } catch (e) {
    if (/UNIQUE constraint failed: planters/.test(e.message)) return [{ error: 'one a day' }, 429];
    throw e;
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin'), known = env.ORIGINS.split(',').includes(origin);
    const headers = { Vary: 'Origin', 'Cache-Control': 'no-store', ...(known && { 'Access-Control-Allow-Origin': origin }) };
    if (new URL(request.url).pathname !== '/trees') return json({ error: 'not found' }, 404, headers);
    try {
      if (request.method === 'GET') return json(await list(env), 200, headers);
      if (request.method === 'POST') {
        if (!known) return json({ error: 'not from here' }, 403, headers);
        const [body, status] = await plant(request, env);
        return json(body, status, headers);
      }
      return json({ error: 'method' }, 405, { ...headers, Allow: 'GET, POST' });
    } catch (e) {
      console.error(e);
      return json({ error: 'server' }, 500, headers);
    }
  },
};
