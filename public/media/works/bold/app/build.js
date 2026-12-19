// Makes a 3D route out of the outlines picked in a photo. One photo has no depth, so depth is a guess:
// a hold that looks like a shape in the library becomes that shape, any other is its own outline filled up like a cushion.
const N = 36;
const area = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
const box = (P) => { let a = [1e9, 1e9, -1e9, -1e9]; for (const [x, y] of P) a = [Math.min(a[0], x), Math.min(a[1], y), Math.max(a[2], x), Math.max(a[3], y)]; return a; };
const inside = (x, y, P) => { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) s = !s; return s; };
const turned = (P, a) => { const c = Math.cos(a), s = Math.sin(a); return P.map(([x, y, ...z]) => [x * c - y * s, x * s + y * c, ...z]); };
const r4 = (x) => +x.toFixed(4);

// ---------- silhouettes on an N x N grid stretched to their own box ----------
function gridOf(test) { const g = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (test((i + 0.5) / N, (j + 0.5) / N)) g[j * N + i] = 1; return g; }
let LIB;
function shapes() {
  if (LIB) return LIB;
  return (LIB = window.SHAPES.filter((s) => s.id !== 'plate').map((s) => {
    const m = s.make({ ...Object.fromEntries(s.p.map((q) => [q.k, q.d])), pts: s.pts }), V = m.v.map((p) => p.map((x) => x / 100)), F = m.f.flatMap((f) => f.slice(2).map((_, i) => [f[0], f[i + 1], f[i + 2]]));
    const b = box(V), w = b[2] - b[0], h = b[3] - b[1], g = new Uint8Array(N * N);
    for (const f of F) {
      const T = f.map((i) => [((V[i][0] - b[0]) / w) * N, ((V[i][1] - b[1]) / h) * N]), k = box(T), A = area(T); if (Math.abs(A) < 1e-9) continue;
      for (let y = Math.max(0, Math.floor(k[1])); y < Math.min(N, k[3]); y++) for (let x = Math.max(0, Math.floor(k[0])); x < Math.min(N, k[2]); x++) if (inside(x + 0.5, y + 0.5, T)) g[y * N + x] = 1;
    }
    return { s, V, F, b, w, h, g, flat: !!m.flat, d: Math.max(...V.map((p) => p[2])) };
  }));
}

/** The library shape with the closest outline, how it is turned, and how close it is (1 = the same) */
export function match(P) {
  let best = { score: 0 };
  for (let k = 0; k < 48; k++) {
    const a = (k / 48) * Math.PI * 2, Q = turned(P, -a), b = box(Q), w = b[2] - b[0], h = b[3] - b[1], g = gridOf((x, y) => inside(b[0] + x * w, b[1] + y * h, Q));
    for (const L of shapes()) {
      const stretch = Math.abs(Math.log(w / h / (L.w / L.h))); if (stretch > 0.5) continue;
      if (L.s.up && Math.cos(a) < 0.7) continue; // a jug is held from above
      let both = 0, any = 0; for (let i = 0; i < g.length; i++) { both += g[i] & L.g[i]; any += g[i] | L.g[i]; }
      const score = both / any - stretch * 0.12 - (1 - Math.cos(a)) * 0.004; if (score > best.score) best = { score, L, a, b, w, h };
    }
  }
  return best;
}
function fitted({ L, a, b, w, h }) {
  const kx = w / L.w, ky = h / L.h, kz = Math.min(Math.sqrt(kx * ky), 0.4 / L.d);
  const V = turned(L.V.map((p) => [(p[0] - L.b[0]) * kx + b[0], (p[1] - L.b[1]) * ky + b[1], p[2] * kz]), a);
  if (!L.flat) return { V, F: L.F };
  return { V: L.F.flat().map((i) => V[i]), F: L.F.map((_, i) => [i * 3, i * 3 + 1, i * 3 + 2]), flat: true }; // hard edges: no shared corners
}

/** The outline itself, rising from its edge to a rounded top */
export function cushion(P) {
  const b = box(P), size = Math.max(b[2] - b[0], b[3] - b[1]), c = size / 40, nx = Math.ceil((b[2] - b[0]) / c) + 3, ny = Math.ceil((b[3] - b[1]) / c) + 3, x0 = b[0] - c * 1.01, y0 = b[1] - c * 1.01;
  const dist = (x, y) => { let d = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const A = P[j], B = P[i], ux = B[0] - A[0], uy = B[1] - A[1], t = Math.max(0, Math.min(1, ((x - A[0]) * ux + (y - A[1]) * uy) / (ux * ux + uy * uy || 1))); d = Math.min(d, Math.hypot(x - A[0] - t * ux, y - A[1] - t * uy)); } return inside(x, y, P) ? d : -d; };
  const D = new Float64Array(nx * ny); let R = 1e-6; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) R = Math.max(R, (D[j * nx + i] = dist(x0 + i * c, y0 + j * c)));
  let Z = D.map((d) => (d <= 0 ? 0 : Math.sqrt(1 - (1 - Math.min(1, d / R)) ** 2)));
  for (let k = 0; k < 3; k++) Z = Z.map((z, n) => (D[n] <= 0 ? 0 : (z * 2 + Z[n - 1] + Z[n + 1] + Z[n - nx] + Z[n + nx]) / 6));
  const top = Math.max(0.018, Math.min(0.3, R * 1.1)), V = [], F = [], seen = new Map();
  const corner = (n) => { const k = `c${n}`; if (!seen.has(k)) seen.set(k, V.push([x0 + (n % nx) * c, y0 + Math.floor(n / nx) * c, 0.006 + Z[n] * top]) - 1); return seen.get(k); };
  const edge = (p, q) => { const k = p < q ? `${p}|${q}` : `${q}|${p}`; if (!seen.has(k)) { const t = D[p] / (D[p] - D[q]), X = (n) => x0 + (n % nx) * c, Y = (n) => y0 + Math.floor(n / nx) * c; seen.set(k, V.push([X(p) + (X(q) - X(p)) * t, Y(p) + (Y(q) - Y(p)) * t, 0]) - 1); } return seen.get(k); };
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const n = j * nx + i;
    for (const t of [[n, n + 1, n + nx + 1], [n, n + nx + 1, n + nx]]) {
      const o = []; t.forEach((p, k) => { const q = t[(k + 1) % 3]; if (D[p] > 0) o.push(corner(p)); if (D[p] > 0 !== D[q] > 0) o.push(edge(p, q)); });
      for (let k = 2; k < o.length; k++) F.push([o[0], o[k - 1], o[k]]);
    }
  }
  return { V, F };
}

const pack = (A) => { const b = new Uint8Array(A.buffer); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); };

/**
 * want: { id, colourName, colour, holds: [px outlines], volumes: [px outlines], photo: {file,width,height},
 *         floor: photo row where the wall meets the mats, scale: metres per pixel,
 *         shape: vertical | slab | overhang | bulge | roof, steep: degrees }
 * surface(data, x, y) gives the point of the wall or a volume straight behind.
 */
export function build(want, surface) {
  const m = want.scale, all = [...want.holds, ...want.volumes].flat(), b = box(all), mid = (b[0] + b[2]) / 2;
  const place = ([x, y]) => [(x - mid) * m, Math.max(0.01, (want.floor - y) * m)], half = Math.max(0.8, ((b[2] - b[0]) / 2) * m + 0.35);
  const low = Math.max(0, (want.floor - b[3]) * m), up = (want.floor - b[1]) * m, high = Math.max(4.2, up + 0.5), at = (k) => low + (up - low) * k;
  // The wall from the side: [height, depth] from the floor up; depth over 0 comes towards the climber
  const t = Math.min(3, Math.tan(((want.steep || 0) * Math.PI) / 180)), side = {
    vertical: [[0, 0], [high, 0]],
    slab: [[0, 0], [high, -high * t]],
    overhang: [[0, 0], [high, high * t]],
    bulge: [[0, 0], [at(0.35), 0], [at(0.6), (at(0.6) - at(0.35)) * t], [high, (at(0.6) - at(0.35)) * t]],
    roof: [[0, 0], [at(0.4), 0], [high, (high - at(0.4)) * t]],
  }[want.shape] || [[0, 0], [high, 0]];
  const seg = (y) => { let i = 0; while (i < side.length - 2 && y > side[i + 1][0]) i++; return [side[i], side[i + 1]]; };
  const deep = (y) => { const [p, q] = seg(y); return p[1] + ((q[1] - p[1]) * (y - p[0])) / (q[0] - p[0]); };
  const normal = (y) => { const [p, q] = seg(y), k = (q[1] - p[1]) / (q[0] - p[0]), l = Math.hypot(k, 1); return [0, -k / l, 1 / l]; };
  const lean = { vertical: 0, slab: -want.steep, overhang: want.steep }[want.shape];
  const wall = side.slice(1).map(([y1, z1], i) => { const [y0, z0] = side[i]; return [[half, y0, z0], [half, y1, z1], [-half, y1, z1], [-half, y0, z0]].map((p) => p.map(r4)); });
  const data = { format: 1, id: want.id, colourName: want.colourName, colour: want.colour, size: [r4(half * 2), r4(high)], lean: lean ?? null, wall, volumes: [], holds: [] };
  want.volumes.forEach((px, i) => {
    let P = corners(px.map(place)); if (area(P) < 0) P = P.reverse(); const k = box(P), c = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length], out = Math.min(0.45, Math.min(k[2] - k[0], k[3] - k[1]) * 0.38);
    const n = normal(c[1]); data.volumes.push({ id: `v${i}`, name: 'Volume', v: [...P.map(([x, y]) => [x, y, deep(y)]), [c[0] + n[0] * out, c[1] + n[1] * out, deep(c[1]) + n[2] * out]].map((p) => p.map(r4)) });
  });
  want.holds.forEach((px, i) => {
    const W = px.map(place), k = box(W), c = [(k[0] + k[2]) / 2, (k[1] + k[3]) / 2], at = surface(data, ...c) || { p: [c[0], c[1], deep(c[1])], n: normal(c[1]) };
    // The photo sees the surface at a slant: undo that along its own two directions
    const [nx, ny, nz] = at.n, l = Math.hypot(nz, nx), u = [nz / l, 0, -nx / l], v = [ny * u[2], nz * u[0] - nx * u[2], -ny * u[0]], det = u[0] * v[1] - v[0] * u[1];
    const P = W.map(([x, y]) => { const dx = x - c[0], dy = y - c[1]; return Math.abs(det) < 0.35 ? [dx, dy] : [(dx * v[1] - dy * v[0]) / det, (dy * u[0] - dx * u[1]) / det]; });
    const found = match(P), good = found.score > 0.86, { V, F, flat } = good ? fitted(found) : cushion(P), s = box(V);
    data.holds.push({ id: `h${i}`, name: good ? found.L.s.n : 'Own outline', at: at.p.map(r4), n: at.n.map(r4), v: pack(Int16Array.from(V.flat(), (x) => Math.round(x * 1e4))), f: pack(Uint16Array.from(F.flat())), count: V.length, w: r4(s[2] - s[0]), h: r4(s[3] - s[1]), d: r4(Math.max(...V.map((p) => p[2]))), chalk: 0.55, ...(flat && { flat }) });
  });
  data.photo = { ...want.photo, crop: crop(want, b), holds: want.holds, volumes: want.volumes };
  return data;
}
/** A drawn volume has shaky sides: keep its 3 to 6 real corners */
function corners(P) {
  const L = [...P]; const loss = (i) => Math.abs(area([L.at(i - 1), L[i], L[(i + 1) % L.length]])), A = Math.abs(area(P));
  while (L.length > 3) { let k = 0; for (let i = 1; i < L.length; i++) if (loss(i) < loss(k)) k = i; if (L.length <= 6 && loss(k) > A * 0.05) break; L.splice(k, 1); }
  return L;
}
/** The part of the photo to show on a tall screen */
function crop({ photo: { width: W, height: H } }, b) {
  const w = Math.min(W, Math.max((b[2] - b[0]) * 1.12, Math.min(W, H * 0.48))), x = Math.max(0, Math.min(W - w, (b[0] + b[2]) / 2 - w / 2)), h = Math.min(H, Math.max(w / 0.6, (b[3] - b[1]) * 1.25)), y = Math.max(0, Math.min(H - h, (b[1] + b[3]) / 2 - h / 2));
  return [x, y, w, h].map(Math.round);
}
