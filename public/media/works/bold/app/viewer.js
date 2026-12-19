// The wall in 3D. Swift sends a route and its saved changes; this page draws them, handles touch and
// reports every change back. Metres; origin at the middle of the wall's foot, +y up, +z towards the climber.
import * as T from 'three';
import { build } from './build.js';

const post = (m) => (window.webkit?.messageHandlers?.bold ? window.webkit.messageHandlers.bold.postMessage(m) : window.boldPost?.(m)); // lab only: boldPost, for a page with no app around it
const THEME = {
  dark: { page: '#17181c', ink: '#ffffff', pick: '#a8dc1f', dim: 0.84 },
  light: { page: '#ffffff', ink: '#17181c', pick: '#a8dc1f', dim: 1 },
};
// The wall itself is one of four, picked from the photo (Swift sends data.surface). Dark mode only dims it a little.
const WALLS = {
  white: { wall: '#f3f2ef', side: '#cfcdc9', grain: 0.08 },
  grey: { wall: '#cfcdc8', side: '#acaaa5', grain: 0.08 },
  wood: { wall: '#dcc39d', side: '#b9996f', grain: 0.22 },
  dark: { wall: '#4a4c52', side: '#35373c', grain: 0.12 },
};
const wallOf = (data) => { const w = WALLS[data.surface] || WALLS.white, k = theme.dim; return { wall: new T.Color(w.wall).multiplyScalar(k), side: new T.Color(w.side).multiplyScalar(k), grain: w.grain }; };
// Light specks on the live wall, like the home pictures (those get theirs from terrazzo(), so stills build with none)
let specks = 1, grainNow = 0.08;
const CORAL = '#ff5148';
let theme = THEME.light;

// ---------- materials: plywood, matte resin with chalk on the ridges ----------
const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.1)*.28+n3(p*4.3)*.15+n3(p*8.9)*.07;}`;
const WOOD = (extra) => `vec3 ng=normalize(cross(dFdx(vO),dFdy(vO)));if(ng.z<0.)ng=-ng;vec3 tu=normalize(cross(vec3(0,1,0),ng)),tv=cross(ng,tu);vec2 q=vec2(dot(vO,tu),dot(vO,tv));
 float bow=fb(vec3(q*vec2(1.3,.45),3.)),gr=fb(vec3(q.x*70.+bow*16.,q.y*2.2,1.)),fig=sin((q.x*9.+bow*13.)*6.283)*.5+.5;
 vec3 c=diffuseColor.rgb*mix(vec3(1.),vec3((.93+.12*gr)*(.97+.045*fig)),WG)*(.96+.08*fb(vec3(q*.8,8.)));
 vec2 sid=floor(q/vec2(1.22,2.44));c*=.95+.09*h3(vec3(sid,4.));
 vec2 sq=abs(fract(q/vec2(1.22,2.44)+.5)-.5)*vec2(1.22,2.44);${extra}
 float sp=n3(vec3(q*52.,5.)),sp2=n3(vec3(q*130.,9.));c*=1.+SP*(.09*smoothstep(.72,.86,sp)-.17*smoothstep(.26,.12,sp)+.05*(sp2-.5));
 float ck=smoothstep(.45,.85,fb(vec3(q*2.2,14.)))*.12*smoothstep(.02,.35,diffuse.r);c=mix(c,vec3(.86,.83,.78),ck);diffuseColor.rgb=c;`;
const SURFACE = {
  wall: WOOD('c*=1.-.45*(1.-smoothstep(.0015,.0045,min(sq.x,sq.y)));vec2 hq=(fract(q/.2+.5)-.5)*.2;float hd=length(hq);c*=1.-.9*(1.-smoothstep(.0065,.0095,hd));c*=1.-.18*(1.-smoothstep(.009,.016,hd));'),
  vol: WOOD(''),
  side: 'diffuseColor.rgb*=.92+.12*fb(vO*vec3(50.,50.,9.));',
  hold: `float f1=fb(vO*9.),f2=n3(vO*260.);float rid=smoothstep(.50,1.0,vH+.30*(f1-.5));float ck=rid*(.30+.9*smoothstep(.35,.7,fb(vO*vec3(22.,15.,22.)+4.)))*(.75+.4*f2);ck+=.16*smoothstep(.5,.8,fb(vO*5.+9.));diffuseColor.rgb*=.9+.2*f1;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.90,.87),clamp(ck*.62,0.,.55));`,
};
function material(kind, color, flat = false) {
  const m = new T.MeshStandardMaterial({ color, roughness: kind === 'hold' ? 0.52 : 0.78, side: T.DoubleSide, flatShading: flat });
  const grain = grainNow.toFixed(2), sp = specks.toFixed(2);
  m.onBeforeCompile = (s) => {
    s.vertexShader = 'attribute float hh;varying vec3 vO;varying float vH;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;vH=hh;');
    s.fragmentShader = `#define WG ${grain}\n#define SP ${sp}\nvarying vec3 vO;varying float vH;\n${NOISE}\n` + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + SURFACE[kind]);
  };
  m.customProgramCacheKey = () => kind + flat + grain + sp;
  return m;
}

// ---------- geometry ----------
const v3 = (a) => new T.Vector3(...a);
const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;
function geometry(pos, index, heights) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  if (index) g.setIndex(index);
  g.computeVertexNormals();
  g.setAttribute('hh', new T.BufferAttribute(heights || new Float32Array(pos.length / 3), 1));
  return g;
}
// Every face has to look outwards, or the mesh shades itself. Positive volume seen from a point on the wall = outwards.
function outwards(pos, index, o = [0, 0, 0]) {
  const n = index ? index.length : pos.length / 3, at = (k) => { const i = (index ? index[k] : k) * 3; return [pos[i] - o[0], pos[i + 1] - o[1], pos[i + 2] - o[2]]; }; let vol = 0;
  for (let k = 0; k < n; k += 3) { const a = at(k), b = at(k + 1), c = at(k + 2); vol += a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0]); }
  if (vol >= 0) return;
  for (let k = 0; k < n; k += 3) {
    if (index) [index[k + 1], index[k + 2]] = [index[k + 2], index[k + 1]];
    else for (let c = 0; c < 3; c++) { const i = (k + 1) * 3 + c, j = (k + 2) * 3 + c; [pos[i], pos[j]] = [pos[j], pos[i]]; }
  }
}
function holdGeometry(pos, index, chalk = 1) {
  outwards(pos, index?.array || index);
  let top = 1e-6;
  for (let i = 2; i < pos.length; i += 3) top = Math.max(top, pos[i]);
  const hh = new Float32Array(pos.length / 3);
  for (let i = 0; i < hh.length; i++) hh[i] = (Math.max(0, pos[i * 3 + 2]) / top) * chalk;
  const g = geometry(pos, index, hh);
  g.computeBoundingBox();
  return g;
}
const cache = new Map();
function scanned(h) {
  if (!cache.has(h)) cache.set(h, holdGeometry(Float32Array.from(new Int16Array(bytes(h.v)), (x) => x / 1e4), h.flat ? null : new T.BufferAttribute(new Uint16Array(bytes(h.f)), 1), h.chalk));
  return { geo: cache.get(h), flat: !!h.flat };
}
const forget = (data) => data.holds.forEach((h) => { cache.get(h)?.dispose(); cache.delete(h); });
function library(id) {
  if (!cache.has(id)) {
    const s = window.SHAPES.find((x) => x.id === id), m = s.make({ ...Object.fromEntries(s.p.map((q) => [q.k, q.d])), pts: s.pts }), flat = !!m.flat;
    const tri = m.f.flatMap((f) => f.slice(2).flatMap((_, i) => [f[0], f[i + 1], f[i + 2]]));
    cache.set(id, { geo: holdGeometry(Float32Array.from((flat ? tri.map((i) => m.v[i]) : m.v).flat(), (x) => x / 100), flat ? null : tri), flat });
  }
  return cache.get(id);
}
const span = (g) => { const b = g.boundingBox; return Math.max(b.max.x - b.min.x, b.max.y - b.min.y); };
function longAxis(g) {
  const p = g.attributes.position; let xx = 0, xy = 0, yy = 0;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); xx += x * x; xy += x * y; yy += y * y; }
  return Math.atan2(2 * xy, xx - yy) / 2;
}

// ---------- one route as a scene group ----------
const DEFAULT = { x: 0, y: 0, turn: 0, size: 1, depth: 1, shape: null, gone: false };
const inside = (x, y, P) => { let s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) s = !s; return s; };
class Route {
  constructor(data, state) {
    this.data = data; this.group = new T.Group(); this.holds = new Map(); this.base = []; this.marks = new Map();
    this.state = { holds: {}, marks: [], ...structuredClone(state || {}) };
    const look = wallOf(data); grainNow = look.grain;
    const add = (pts, kind, color, flat) => { const o = new T.Mesh(geometry(new Float32Array(pts.flat())), material(kind, color, flat)); o.castShadow = o.receiveShadow = true; this.group.add(o); return o; };
    for (const W of data.wall) {
      const P = T.ShapeUtils.isClockWise(W.map((p) => new T.Vector2(p[0], p[1]))) ? [...W].reverse() : W;
      const Q = P.map((p) => [p[0], p[1], p[2] - 0.16]), tri = T.ShapeUtils.triangulateShape(P.map((p) => new T.Vector2(p[0], p[1])), []).flat();
      this.base.push(add(tri.map((i) => P[i]), 'wall', look.wall, true));
      add(tri.map((i) => Q[i]), 'side', look.side, true);
      P.forEach((p, i) => { const j = (i + 1) % P.length; add([p, Q[j], P[j], p, Q[i], Q[j]], 'side', look.side, true); });
    }
    for (const v of data.volumes) { const n = v.v.length - 1, F = []; for (let i = 0; i < n; i++) F.push(v.v[i], v.v[(i + 1) % n], v.v[n]); const f = new Float32Array(F.flat()); outwards(f, null, v.v[0].map((_, c) => v.v.slice(0, n).reduce((s, p) => s + p[c], 0) / n)); this.base.push(add([...f], 'vol', look.wall, true)); }
    this.middle = new T.Box3().setFromObject(this.group).getCenter(new T.Vector3());
    for (const h of data.holds) this.place(h.id);
    for (const m of this.state.marks) this.drawMark(m);
    this.drawTape();
  }
  source(id) { return this.data.holds.find((h) => h.id === id); }
  edit(id) { return { ...DEFAULT, ...this.state.holds[id] }; }
  surface(x, y) { // the point on the wall or a volume straight behind (x, y)
    const r = new T.Raycaster(new T.Vector3(x, y, 8), new T.Vector3(0, 0, -1)), hit = r.intersectObjects(this.base, false)[0];
    if (!hit) return null; const n = hit.face.normal.clone(); if (n.z < 0) n.negate(); return { p: hit.point, n };
  }
  place(id) {
    this.group.remove(this.holds.get(id)); this.holds.delete(id);
    const h = this.source(id), e = this.edit(id); if (e.gone) return;
    const own = scanned(h), { geo, flat } = e.shape ? library(e.shape) : own;
    let at = v3(h.at), n = v3(h.n);
    if (e.x || e.y) { this.group.updateMatrixWorld(true); const s = this.surface(h.at[0] + e.x, h.at[1] + e.y); if (s) { at = s.p; n = s.n; } }
    const o = new T.Mesh(geo, material('hold', this.data.colour, flat)), u = new T.Vector3(0, 1, 0).cross(n).normalize(), w = n.clone().cross(u);
    const k = e.shape ? span(own.geo) / span(geo) : 1, turn = e.turn + (e.shape ? longAxis(own.geo) : 0);
    o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u, w, n)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), turn));
    o.position.copy(at); o.scale.set(k * e.size, k * e.size, k * e.size * e.depth); o.castShadow = o.receiveShadow = true; o.userData.id = id;
    this.group.add(o); this.holds.set(id, o); o.updateMatrixWorld(true);
    // how far the hold reaches across (u) and up (w) the wall from where it sits, for the tape
    const p = geo.attributes.position, step = Math.max(1, Math.floor(p.count / 120)), v = new T.Vector3(), r = { ru: [1e9, -1e9], rw: [1e9, -1e9] };
    for (let i = 0; i < p.count; i += step) { o.localToWorld(v.fromBufferAttribute(p, i)).sub(at); const a = v.dot(u), b = v.dot(w); r.ru = [Math.min(r.ru[0], a), Math.max(r.ru[1], a)]; r.rw = [Math.min(r.rw[0], b), Math.max(r.rw[1], b)]; }
    o.userData.frame = { at: at.clone(), u, w, n, ...r };
  }
  // Start holds (1-4 tapes in all), one zone and one top. Lowest and highest hold until the person says otherwise.
  roles() {
    const has = (id) => this.holds.has(id), e = this.state.ends;
    if (e) return { start: Object.fromEntries(Object.entries(e.start || {}).filter(([id]) => has(id))), zone: has(e.zone) ? e.zone : null, top: has(e.top) ? e.top : null };
    const { start, top } = this.ends(); return { start: start ? { [start]: 1 } : {}, zone: null, top: start === top ? null : top || null };
  }
  role(id) { const r = this.roles(); return r.top === id ? 'top' : r.zone === id ? 'zone' : r.start[id] ? 'start' : 'normal'; }
  drawTape(k = 1) { // k: larger for the small pictures on home
    if (this.tape) { this.group.remove(this.tape); this.tape.traverse((o) => o.geometry?.dispose()); }
    const g = (this.tape = new T.Group()), hex = theme === THEME.dark && this.data.tape === '#17181c' ? '#ffffff' : this.data.tape || theme.pick;
    const mat = new T.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.25, roughness: 0.55 }), L = 0.2 * Math.sqrt(k), Wd = 0.046 * k, r = this.roles(); // larger than real tape, to read from across the room
    const rim = new T.MeshStandardMaterial({ color: new T.Color(hex).multiplyScalar(theme === THEME.dark ? 0.35 : 0.55), roughness: 0.7 }), e = 0.012 * k; // a darker edge, so light tape shows on a light wall
    const strip = (id, across, along, sideways, tilt = 0) => {
      const f = this.holds.get(id)?.userData.frame; if (!f) return;
      const m = new T.Mesh(new T.BoxGeometry(sideways ? L : Wd, sideways ? Wd : L, 0.004), mat); m.castShadow = true;
      m.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.u, f.w, f.n)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), tilt));
      m.position.copy(f.at).addScaledVector(f.u, across(f)).addScaledVector(f.w, along(f)).addScaledVector(f.n, 0.008); g.add(m);
      const b = new T.Mesh(new T.BoxGeometry((sideways ? L : Wd) + e, (sideways ? Wd : L) + e, 0.003), rim); b.quaternion.copy(m.quaternion); b.position.copy(m.position).addScaledVector(f.n, -0.0015); g.add(b);
    };
    const mid = (f) => (f.ru[0] + f.ru[1]) / 2;
    for (const [id, n] of Object.entries(r.start)) for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * (Wd + 0.022); strip(id, (f) => mid(f) + d * 1.2, (f) => f.rw[0] - 0.02 - L / 2, false, -d * 1.6 / k); }
    if (r.zone) strip(r.zone, mid, (f) => f.rw[0] - 0.05, true);
    if (r.top) strip(r.top, mid, (f) => f.rw[1] + 0.02 + L / 2);
    this.group.add(g);
  }
  front(id) { // the middle of a hold's front face
    const o = this.holds.get(id); if (!o) return null; const b = o.geometry.boundingBox;
    return o.localToWorld(new T.Vector3((b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, b.max.z * 0.8));
  }
  // Highest and lowest hold still on the wall
  ends() { const L = [...this.holds].map(([id, o]) => [id, this.front(id).y]).sort((a, b) => a[1] - b[1]); return L.length ? { start: L[0][0], top: L.at(-1)[0] } : {}; }

  // ---------- marks ----------
  end(a) { return (a.hold && this.front(a.hold)) || v3(a.p); }
  drawMark(m) {
    this.dropMark(m.id); const g = new T.Group(), mat = new T.MeshBasicMaterial({ color: m.colour || CORAL }), r = 0.026;
    const tube = (P) => {
      if (P.length === 1) P = [P[0], P[0].clone().add(new T.Vector3(0.001, 0, 0))];
      const t = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), Math.max(8, P.length * 4), r, 8), mat); t.castShadow = true; g.add(t);
      for (const p of [P[0], P.at(-1)]) { const b = new T.Mesh(new T.SphereGeometry(r, 12, 10), mat); b.position.copy(p); g.add(b); }
    };
    if (m.kind === 'line') for (const s of m.strokes) if (s.length) tube(s.map(v3));
    if (m.kind === 'arrow') {
      const a = this.end(m.a), b = this.end(m.b), d = a.distanceTo(b), mid = a.clone().add(b).multiplyScalar(0.5); mid.z += 0.12 + d * 0.45;
      const c = new T.QuadraticBezierCurve3(a, mid, b); tube(c.getPoints(18));
      const t = c.getTangent(1).normalize(), side = new T.Vector3().crossVectors(t, new T.Vector3(0, 0, 1)); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize();
      const l = Math.min(0.2, d * 0.35); for (const s of [-1, 1]) tube([b.clone().addScaledVector(t, -l).addScaledVector(side, s * l * 0.75), b.clone()]);
    }
    this.group.add(g); this.marks.set(m.id, g);
  }
  dropMark(id) { const g = this.marks.get(id); if (g) { this.group.remove(g); g.traverse((o) => o.geometry?.dispose()); this.marks.delete(id); } }
}

// ---------- renderer: quick while moving, then many small lights averaged for a soft photo look ----------
const R = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
R.shadowMap.enabled = true; R.shadowMap.type = T.BasicShadowMap; // the softer types need depth comparison, which fails in some versions of WebKit
R.autoClear = true;
document.body.prepend(R.domElement);
const cam = new T.PerspectiveCamera(38, 1, 0.1, 60);
function light() {
  const l = new T.DirectionalLight('#fff', 1); l.castShadow = true; l.shadow.mapSize.set(2048, 2048);
  Object.assign(l.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 40 }); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.025; l.target.position.set(0, 2.2, 0); return l;
}
const KEY = new T.Vector3(-0.5, 0.8, 1).normalize(), SAMPLES = 56;
const DIRS = (() => {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, D = [];
  for (let i = 0; i < SAMPLES; i++) {
    const key = rnd() < 0.62; let v;
    if (key) v = KEY.clone().add(new T.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.22)).normalize();
    else { do v = new T.Vector3(rnd() * 2 - 1, rnd(), rnd() * 2 - 1); while (v.length() > 1 || v.length() < 0.1); v.normalize(); v.y += 0.15; v.z += 0.35; v.normalize(); }
    D.push({ v, i: key ? 1.5 : 1, c: key ? [1.07, 1, 0.9] : [0.88, 1, 1.16], j: [rnd() - 0.5, rnd() - 0.5] });
  }
  const sum = [0, 1, 2].map((c) => D.reduce((q, d) => q + d.v.y * d.i * d.c[c], 0));
  for (const d of D) d.c = d.c.map((x, c) => x / sum[c]); return D;
})();
function makeScene() {
  const S = new T.Scene(), one = light(), amb = new T.AmbientLight('#fff', 0.22 * Math.PI), hemi = new T.HemisphereLight('#fff', '#d8d8d8', 0.16 * Math.PI);
  // The floor shadow is drawn first, with the walls and holds; drawn later it would show through them once the start hold's outline clears depth
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: 0.2, transparent: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; floor.renderOrder = -1;
  S.add(one, one.target, amb, hemi, floor); S.userData = { one, hemi, floor }; return S;
}
function quickLight({ one, hemi }) { one.position.copy(KEY).multiplyScalar(16).add(one.target.position); one.intensity = Math.PI; one.color.set('#fff'); hemi.visible = true; }
function sampleLight({ one, hemi }, d) { one.position.copy(d.v).multiplyScalar(16).add(one.target.position); one.intensity = 0.78 * SAMPLES * d.i * Math.PI; one.color.setRGB(...d.c, T.LinearSRGBColorSpace); hemi.visible = false; }
const QUAD = new T.Mesh(new T.PlaneGeometry(2, 2)), QS = new T.Scene(), QC = new T.Camera(); QUAD.frustumCulled = false; QS.add(QUAD);
const pass = (frag, o = {}) => new T.ShaderMaterial({ uniforms: { t: { value: null }, a: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;uniform float a;varying vec2 u;' + frag, depthTest: false, depthWrite: false, toneMapped: false, ...o });
const ADD = pass(`void main(){gl_FragColor=texture2D(t,u)*a/${SAMPLES}.;}`, { blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor });
const SHOW = pass('float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5);}void main(){vec4 q=texture2D(t,u);vec3 c=q.rgb/max(q.a,1e-4);c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));c+=(r(floor(gl_FragCoord.xy/1.5))-.5)*.014*step(.5,q.a);gl_FragColor=vec4(c*q.a,q.a)*a;}', { transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor });
const target = (w, h) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
const quad = (mat, tex, a, to, clear) => { QUAD.material = mat; mat.uniforms.t.value = tex; mat.uniforms.a.value = a; R.autoClear = clear; R.setRenderTarget(to); R.render(QS, QC); R.autoClear = true; };

// ---------- outline drawn round a hold, always the same width on screen ----------
function outline(hold, color, px) {
  const g = new T.Group();
  for (let i = 0; i < 16; i++) { // the silhouette pushed out in every direction
    const a = (i / 16) * Math.PI * 2, m = new T.MeshBasicMaterial({ color, side: T.DoubleSide, depthTest: false, depthWrite: false });
    m.onBeforeCompile = (s) => {
      s.uniforms.push = { value: new T.Vector2((Math.cos(a) * px * 2) / innerWidth, (Math.sin(a) * px * 2) / innerHeight) };
      s.vertexShader = 'uniform vec2 push;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.xy+=push*gl_Position.w;');
    };
    m.customProgramCacheKey = () => 'outline'; const o = new T.Mesh(hold.geometry, m); o.renderOrder = 5; g.add(o);
  }
  const top = new T.Mesh(hold.geometry, hold.material); top.receiveShadow = true; top.renderOrder = 6; top.onBeforeRender = (r) => r.clearDepth(); g.add(top);
  hold.matrixWorld.decompose(g.position, g.quaternion, g.scale); return g;
}

// ---------- state of the open page ----------
let S = makeScene(), route = null, mode = 'view', picked = null, pen = CORAL, undo = [], redo = [], marksOn = true, lines = new T.Group();
let W = 1, H = 1, PR = 2, one, acc, done = 0, shown = 0, dirty = true, inset = [0, 0, 0, 0], insetNow = [0, 0, 0, 0];
const orbit = { th: -0.37, ph: 0.12, d: 8, c: new T.Vector3(0, 2, 0) }, goal = { th: -0.37, ph: 0.12, d: 8, c: new T.Vector3(0, 2, 0) };
const over = document.getElementById('over');

function home(fast) { // frame the whole wall between the top and bottom controls
  if (!route) return; const [w, h] = route.data.size, free = Math.max(200, H - inset[0] - inset[1]), across = Math.max(200, W - inset[2] - inset[3]), t = Math.tan((cam.fov * Math.PI) / 360);
  goal.d = Math.max((h * 1.04 * H) / free / 2 / t, (w * 1.16) / 2 / t / (across / H)) + 0.3; goal.c.copy(route.middle); goal.th = -0.37; goal.ph = 0.12;
  if (fast) { Object.assign(orbit, { th: goal.th, ph: goal.ph, d: goal.d }); orbit.c.copy(goal.c); insetNow = [...inset]; } wake();
}
function focus(id) { const p = route.front(id); if (!p) return; goal.c.copy(p); goal.d = Math.min(goal.d, 6.5); wake(); }
function aim(jx = 0, jy = 0) {
  const { th, ph, d, c } = orbit; cam.position.set(c.x + d * Math.sin(th) * Math.cos(ph), Math.max(0.15, c.y + d * Math.sin(ph)), c.z + d * Math.cos(th) * Math.cos(ph)); cam.lookAt(c);
  cam.aspect = W / H; cam.setViewOffset(W, H, (insetNow[3] - insetNow[2]) / 2 + jx, (insetNow[1] - insetNow[0]) / 2 + jy, W, H); cam.updateMatrixWorld();
}
const wake = () => { dirty = true; };
const ease = (a, b, k = 0.2) => (Math.abs(b - a) < 1e-4 ? b : a + (b - a) * k);

function refreshLines() {
  route?.marks.forEach((g) => { g.visible = mode !== 'edit' && (marksOn || mode !== 'view'); }); // marks would hide the hold being changed
  S.remove(lines); lines = new T.Group(); if (!route) return;
  const o = mode === 'edit' && picked && route.holds.get(picked);
  if (o) lines.add(outline(o, theme.pick, 5)); S.add(lines); wake();
}
const screen = (p) => { const q = p.clone().project(cam); return [((q.x + 1) / 2) * W, ((1 - q.y) / 2) * H, q.z]; };
let labels = [];
function overlay() {
  let d = ''; labels.forEach((l) => l.remove()); labels = []; if (!route) { over.innerHTML = ''; return; }
  const label = (cls, text) => { const e = document.createElement('div'); e.className = cls; e.textContent = text; document.body.append(e); labels.push(e); return e; };
  if (mode !== 'edit' && (marksOn || mode !== 'view')) {
    const N = route.state.marks.filter((m) => m.kind === 'note').map((m) => { const q = screen(route.end(m.at)), e = label('note', m.text); e.dataset.id = m.id; return { m, q, e, w: e.offsetWidth, h: e.offsetHeight }; });
    let left = [], right = [];
    for (const n of N.sort((a, b) => a.q[1] - b.q[1])) {
      const o = n.m.off, side = o ? (o[0] + n.w / 2 < 0 ? left : right) : n.q[0] > W * 0.55 ? left : right; let x = side === right ? Math.min(W - n.w - 10, n.q[0] + 34) : Math.max(10, n.q[0] - 34 - n.w), y = n.q[1] + 26;
      const last = side.at(-1); if (o) { x = Math.max(10, Math.min(W - n.w - 10, n.q[0] + o[0])); y = n.q[1] + o[1]; } else if (last && y < last.y + last.h + 8) y = last.y + last.h + 8; y = Math.max(inset[0], Math.min(H - inset[1] - n.h, y)); n.y = y; side.push(n); n.e.style.transform = `translate(${x}px,${y}px)`; n.box = [x, y, n.w, n.h];
      const ex = side === right ? x + 14 : x + n.w - 14; d += `<path stroke="${theme.ink}" stroke-width="2" d="M${n.q[0]} ${n.q[1]}L${ex} ${y + 2}"/><circle cx="${n.q[0]}" cy="${n.q[1]}" r="6" fill="${theme.ink}" stroke="${theme.page}" stroke-width="2.5"/>`;
    }
    notes = N;
  } else notes = [];
  over.innerHTML = d;
}
let notes = [];

function frame() {
  requestAnimationFrame(frame); if (!route || !one) return;
  let move = false; for (const k of ['th', 'ph', 'd']) { const n = ease(orbit[k], goal[k], touching ? 0.5 : 0.18); if (n !== orbit[k]) { orbit[k] = n; move = true; } }
  if (orbit.c.distanceTo(goal.c) > 1e-4) { orbit.c.lerp(goal.c, touching ? 0.5 : 0.18); move = true; }
  for (const i of [0, 1, 2, 3]) { const n = Math.abs(inset[i] - insetNow[i]) < 0.3 ? inset[i] : ease(insetNow[i], inset[i], 0.2); if (n !== insetNow[i]) { insetNow[i] = n; move = true; } }
  if (move || dirty) { dirty = false; done = 0; shown = 0; aim(); quickLight(S.userData); R.setRenderTarget(null); R.render(S, cam); overlay(); return; }
  if (shown >= 1 || touching) return;
  if (done < SAMPLES) {
    for (let k = 0; k < 4 && done < SAMPLES; k++, done++) {
      const d = DIRS[done]; sampleLight(S.userData, d); aim(d.j[0] / PR, d.j[1] / PR); R.setRenderTarget(one); R.render(S, cam);
      if (!done) { R.setRenderTarget(acc); R.setClearColor(0, 0); R.clear(); } quad(ADD, one.texture, 1, acc, false);
    }
    aim(); return;
  }
  shown = Math.min(1, shown + 0.125); aim(); quickLight(S.userData); R.setRenderTarget(null); R.render(S, cam); quad(SHOW, acc.texture, shown, null, false);
}
function resize() {
  W = innerWidth; H = innerHeight; if (W < 2 || H < 2) return; PR = Math.min(devicePixelRatio, 2.5); R.setPixelRatio(PR); R.setSize(W, H, false);
  one?.dispose(); acc?.dispose(); one = target(Math.round(W * PR), Math.round(H * PR)); acc = target(Math.round(W * PR), Math.round(H * PR)); over.setAttribute('viewBox', `0 0 ${W} ${H}`); home(true);
}

// ---------- changes ----------
const changed = () => post({ type: 'state', id: route.data.id, state: route.state, undo: undo.length, redo: redo.length });
const remember = () => { undo.push(structuredClone(route.state)); if (undo.length > 60) undo.shift(); redo = []; };
const uid = () => Math.random().toString(36).slice(2, 10);
function rebuild(state) { S.remove(route.group); route = new Route(route.data, state); S.add(route.group); if (picked && !route.holds.has(picked)) pick(null); refreshLines(); }
function report() { // tell Swift which hold is picked; long and deep are centimetres at size 1, depth 1
  if (!picked) { post({ type: 'pick' }); return; } const e = route.edit(picked), o = route.holds.get(picked), b = o.geometry.boundingBox, k = o.scale.x / e.size;
  const r = route.roles(), used = Object.values(r.start).reduce((a, b) => a + b, 0);
  post({ type: 'pick', hold: { id: picked, shape: e.shape || '', size: e.size, depth: e.depth, turn: e.turn, long: span(o.geometry) * k * 100, deep: b.max.z * k * 100, role: route.role(picked), tapes: r.start[picked] || 0, used } });
}
function pick(id) { picked = id; refreshLines(); report(); if (id) focus(id); }
let before = null; // what the route looked like when editing or drawing began

// ---------- touch ----------
const ray = new T.Raycaster(), pts = new Map(); let touching = false, lastTap = 0, start = null, act = null, pinch = null, pinched = false;
const cast = (x, y, set) => { aim(); ray.setFromCamera(new T.Vector2((x / W) * 2 - 1, 1 - (y / H) * 2), cam); return ray.intersectObjects(set, false)[0]; };
const anywhere = () => [...route.base, ...route.holds.values()];
const hitHold = (x, y) => { for (const [dx, dy] of [[0, 0], [10, 0], [-10, 0], [0, 10], [0, -10], [8, 8], [-8, -8], [8, -8], [-8, 8]]) { const h = cast(x + dx, y + dy, anywhere()); if (h?.object.userData.id) return h.object.userData.id; } return null; };
function lifted(h) { const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); if (n.dot(ray.ray.direction) > 0) n.negate(); return h.point.clone().addScaledVector(n, 0.024); }
const round = (p) => p.toArray().map((x) => +x.toFixed(4));
const anchor = (x, y) => { const id = hitHold(x, y); if (id) return { hold: id, p: round(route.front(id)) }; const h = cast(x, y, anywhere()); return h && { p: round(lifted(h)) }; };
function erase(x, y) {
  for (const m of [...route.state.marks]) {
    let P = []; if (m.kind === 'line') P = m.strokes.flat().map(v3); if (m.kind === 'note') P = [route.end(m.at)];
    if (m.kind === 'arrow') { const a = route.end(m.a), b = route.end(m.b), c = a.clone().add(b).multiplyScalar(0.5); c.z += 0.12 + a.distanceTo(b) * 0.45; P = new T.QuadraticBezierCurve3(a, c, b).getPoints(24); }
    if (P.some((p) => { const q = screen(p); return Math.hypot(q[0] - x, q[1] - y) < 20; })) { if (!act.changed) { remember(); act.changed = true; } route.state.marks = route.state.marks.filter((k) => k !== m); route.dropMark(m.id); wake(); }
  }
}
function down(e) {
  if (!route) return; R.domElement.setPointerCapture?.(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 2) { if (act?.mark) { route.dropMark(act.mark.id); wake(); } if (act?.changed || act?.moved) { rebuild(undo.pop()); changed(); } act = null; pinched = true; const [a, b] = [...pts.values()]; pinch = { l: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: goal.d, c: goal.c.clone(), th: goal.th, ph: goal.ph }; return; }
  if (pts.size > 2) return; const x = e.clientX, y = e.clientY; touching = true; pinched = false; start = { x, y, th: goal.th, ph: goal.ph, t: performance.now(), far: 0 };
  if (mode === 'draw') { const h = cast(x, y, anywhere()); act = { mark: { id: uid(), kind: 'line', colour: pen, strokes: [h ? [round(lifted(h))] : []] }, last: h && h.point.clone() }; if (h) { route.drawMark(act.mark); wake(); } }
  else if (mode === 'arrow') act = { a: anchor(x, y), mark: { id: uid(), kind: 'arrow', colour: pen } };
  else if (mode === 'erase') act = {};
  else if (mode === 'edit' && picked && hitHold(x, y) === picked) { const h = cast(x, y, route.base), e0 = route.edit(picked); act = h && { hold: picked, from: h.point.clone(), x: e0.x, y: e0.y }; }
  else act = null;
}
function moved(e) {
  if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pinch && pts.size >= 2) {
    const [a, b] = [...pts.values()], l = Math.hypot(a[0] - b[0], a[1] - b[1]), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, k = (2 * goal.d * Math.tan((cam.fov * Math.PI) / 360)) / H;
    goal.d = Math.min(14, Math.max(1.2, (pinch.d * pinch.l) / Math.max(l, 1)));
    // While drawing, one finger draws, so two fingers also turn the wall
    if (mode === 'view' || mode === 'edit') { const s = Math.cos(goal.th); goal.c.set(Math.max(-2.5, Math.min(2.5, pinch.c.x - (x - pinch.x) * k * s)), Math.max(0, Math.min(route.data.size[1], pinch.c.y + (y - pinch.y) * k)), pinch.c.z); }
    else { goal.th = Math.max(-1.35, Math.min(1.35, pinch.th - (x - pinch.x) * 0.007)); goal.ph = Math.max(-0.35, Math.min(1.1, pinch.ph + (y - pinch.y) * 0.005)); } return;
  }
  if (!start || pinched) return; const x = e.clientX, y = e.clientY; start.far = Math.max(start.far, Math.hypot(x - start.x, y - start.y));
  if (act?.hold) {
    if (start.far < 6) return; const h = cast(x, y, route.base); if (!h) return; if (!act.moved) { remember(); act.moved = true; }
    route.state.holds[act.hold] = { ...route.edit(act.hold), x: +(act.x + h.point.x - act.from.x).toFixed(4), y: +(act.y + h.point.y - act.from.y).toFixed(4) }; route.place(act.hold); redrawAttached(act.hold); route.drawTape(); refreshLines(); return;
  }
  if (act?.mark?.kind === 'line') {
    for (const ev of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
      const h = cast(ev.clientX, ev.clientY, anywhere()), M = act.mark.strokes; if (!h) { if (M.at(-1).length) M.push([]); act.last = null; continue; }
      const gap = act.last ? h.point.distanceTo(act.last) : 1; if (act.last && gap < 0.012) continue;
      if (act.last && Math.abs(h.point.z - act.last.z) > 0.07 && Math.abs(h.point.z - act.last.z) > gap * 0.75) M.push([]); M.at(-1).push(round(lifted(h))); act.last = h.point.clone();
    }
    route.drawMark(act.mark); wake(); return;
  }
  if (act?.mark?.kind === 'arrow') { if (!act.a || start.far < 12) return; const b = anchor(x, y); if (!b || (b.hold && b.hold === act.a.hold)) return; act.mark = { ...act.mark, a: act.a, b }; route.drawMark(act.mark); wake(); return; }
  if (mode === 'erase') { if (act && start.far > 5) erase(x, y); return; }
  goal.th = Math.max(-1.35, Math.min(1.35, start.th - (x - start.x) * 0.007)); goal.ph = Math.max(-0.35, Math.min(1.1, start.ph + (y - start.y) * 0.005)); wake();
}
function up(e) {
  if (!pts.delete(e.pointerId)) return; if (pts.size) { pinch = null; return; } touching = false; pinch = null; wake(); if (!start) return;
  const tap = e.type === 'pointerup' && !pinched && start.far < 9 && performance.now() - start.t < 500, { x, y } = start; start = null;
  if (act?.hold && act.moved) { act = null; changed(); return; }
  if (act?.mark) { const m = act.mark, ok = m.kind === 'arrow' ? m.b : m.strokes.some((s) => s.length); if (m.kind === 'line') m.strokes = m.strokes.filter((s) => s.length); if (ok && e.type !== 'pointercancel') { remember(); route.state.marks.push(m); changed(); } else route.dropMark(m.id); act = null; return; }
  if (mode === 'erase') { if (tap && act) erase(x, y); if (act?.changed) changed(); act = null; return; }
  act = null; if (!tap) return;
  const n = notes.find((k) => x >= k.box[0] && x <= k.box[0] + k.box[2] && y >= k.box[1] && y <= k.box[1] + k.box[3]); if (n) { post({ type: 'note', id: n.m.id, text: n.m.text }); return; }
  if (mode === 'note') { const a = anchor(x, y); if (a) post({ type: 'newNote', at: a }); return; }
  if (mode === 'view' || mode === 'edit') { const id = hitHold(x, y), now = performance.now(), twice = now - lastTap < 350; lastTap = now; if (!id && twice) home(); if (id) { if (window.boldNoPick) return; /* lab only: no hold editing */ if (mode === 'view') { mode = 'edit'; undo = []; before = structuredClone(route.state); post({ type: 'undo', undo: 0, redo: 0 }); } pick(id); } }
}
R.domElement.addEventListener('pointerdown', down); addEventListener('pointermove', moved); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('resize', resize);
const redrawAttached = (id) => route.state.marks.forEach((m) => { if (m.kind === 'arrow' && (m.a.hold === id || m.b.hold === id)) route.drawMark(m); });

// ---------- still pictures for the home page and the shape list ----------
// Pictures look from the left and a little above, so the wall's edge and thickness show
const VIEW = [-0.5, 0.17, 0.85];
function still(root, px, dir, samples = SAMPLES, grain = false) { // transparent PNG at px pixels per metre, cropped to the object
  const s = makeScene(); s.userData.floor.visible = false; s.add(root); s.updateMatrixWorld(true);
  const box = new T.Box3().setFromObject(root), c = box.getCenter(new T.Vector3()), k = new T.PerspectiveCamera(14, 1, 0.1, 400), V = 1000, d = V / px / 2 / Math.tan((7 * Math.PI) / 180);
  k.position.copy(c).addScaledVector(v3(dir).normalize(), d); k.near = Math.max(0.01, d - 12); k.far = d + 12; k.lookAt(c); k.updateProjectionMatrix(); k.updateMatrixWorld(); s.userData.one.target.position.copy(c);
  let a = [1e9, 1e9], b = [-1e9, -1e9]; const v = new T.Vector3();
  root.traverse((o) => { if (!o.isMesh) return; const p = o.geometry.attributes.position, st = Math.max(1, Math.floor(p.count / 300)); for (let i = 0; i < p.count; i += st) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).project(k); const q = [((v.x + 1) / 2) * V, ((1 - v.y) / 2) * V]; a = [Math.min(a[0], q[0]), Math.min(a[1], q[1])]; b = [Math.max(b[0], q[0]), Math.max(b[1], q[1])]; } });
  const x = Math.floor(a[0]) - 2, y = Math.floor(a[1]) - 2, w = Math.ceil(b[0]) + 2 - x, h = Math.ceil(b[1]) + 2 - y, t1 = target(w, h), t2 = target(w, h);
  R.setRenderTarget(t2); R.setClearColor(0, 0); R.clear(); const pr = R.getPixelRatio(); R.setPixelRatio(1);
  for (const q of DIRS.slice(0, samples)) { sampleLight(s.userData, q); k.setViewOffset(V, V, x + q.j[0], y + q.j[1], w, h); R.setRenderTarget(t1); R.setClearColor(0, 0); R.render(s, k); quad(ADD, t1.texture, SAMPLES / samples, t2, false); }
  R.setSize(w, h, false); R.setRenderTarget(null); R.setClearColor(0, 0); R.clear(); quad(SHOW, t2.texture, 1, null, false);
  const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; c2.getContext('2d').drawImage(R.domElement, 0, 0); const seen = c2.getContext('2d').getImageData(0, 0, w, h).data.some((v, i) => i % 4 === 3 && v > 0); if (grain && seen) terrazzo(c2); t1.dispose(); t2.dispose(); s.userData.one.shadow.map?.dispose();
  R.setPixelRatio(pr); if (W > 2) R.setSize(W, H, false); wake(); return seen ? c2.toDataURL('image/png') : ''; // an empty picture (the GL context was lost) is not kept
}

// The stones on the home page are speckled; the walls under them get a little of the same: a slow tint and specks.
// Only the grey of the wall changes, never the coloured holds.
function terrazzo(cv) {
  const w = cv.width, h = cv.height, x2 = cv.getContext('2d'), img = x2.getImageData(0, 0, w, h), d = img.data;
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const white = new Float32Array(w * h), tmp = new Float32Array(w * h), s = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { const u = rnd() || 1e-9, v = rnd(); white[i] = Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); }
  const K = [], r = 4; let ks = 0; for (let i = -r; i <= r; i++) { const k = Math.exp(-(i * i) / (2 * 1.44)); K.push(k); ks += k; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0; for (let i = -r; i <= r; i++) a += K[i + r] * white[y * w + Math.min(w - 1, Math.max(0, x + i))]; tmp[y * w + x] = a / ks; }
  let sum = 0, sq = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 0; for (let i = -r; i <= r; i++) a += K[i + r] * tmp[Math.min(h - 1, Math.max(0, y + i)) * w + x]; a /= ks; s[y * w + x] = a; sum += a; sq += a * a; }
  const sd = Math.sqrt(Math.max(1e-9, sq / (w * h) - (sum / (w * h)) ** 2));
  const grid = (cell) => { const gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2, g = Array.from({ length: gw * gh }, () => rnd() * 2 - 1);
    return (x, y) => { const fx = x / cell, fy = y / cell, i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, a = g[j * gw + i], b = g[j * gw + i + 1], c = g[(j + 1) * gw + i], e = g[(j + 1) * gw + i + 1];
      const uu = u * u * (3 - 2 * u), vv = v * v * (3 - 2 * v); return (a + (b - a) * uu) * (1 - vv) + (c + (e - c) * uu) * vv; }; };
  const slow = grid(160), mid = grid(60);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, o = i * 4; if (d[o + 3] < 128) continue;
    const mx = Math.max(d[o], d[o + 1], d[o + 2]), mn = Math.min(d[o], d[o + 1], d[o + 2]); if (mx > 0 && (mx - mn) / mx > 40 / 255) continue; // a hold
    const z = s[i] / sd, g = (slow(x, y) * 0.65 + mid(x, y) * 0.35) * 0.035 + (z > 1.6 ? 0.08 : 0) - (z < -1.5 ? 0.16 : 0) + z * 0.015 - 0.05;
    for (let c = 0; c < 3; c++) d[o + c] = Math.min(255, Math.max(0, d[o + c] * (1 + g)));
  }
  x2.putImageData(img, 0, 0);
}

window.bold = {
  theme(dark) { theme = dark ? THEME.dark : THEME.light; document.documentElement.className = dark ? 'dark' : ''; S.background = new T.Color(theme.page); S.userData.floor.material.opacity = dark ? 0.35 : 0.16; if (route) rebuild(route.state); },
  open(data, state, top, bottom, left = 0, right = 0) { inset = [top, bottom, left, right]; if (route) { S.remove(route.group); forget(route.data); } route = new Route(data, state); S.add(route.group); undo = []; redo = []; picked = null; mode = 'view'; marksOn = true; resize(); refreshLines(); },
  inset(top, bottom, left = 0, right = 0) { inset = [top, bottom, left, right]; if (mode !== 'edit') home(); wake(); },
  mode(m) { const was = mode; mode = m; if (was === 'view' && m !== 'view') before = structuredClone(route.state); if (m === 'view' || was === 'view') { undo = []; redo = []; post({ type: 'undo', undo: 0, redo: 0 }); } if (m !== 'edit') picked = null; if (m === 'view' && was === 'edit') home(); refreshLines(); },
  pen(c) { pen = c; },
  hold(id, change, commit) { if (change.start) { remember(); post({ type: 'undo', undo: undo.length, redo: 0 }); return; } route.state.holds[id] = { ...route.edit(id), ...change }; route.place(id); redrawAttached(id); route.drawTape(); if (change.gone) pick(null); else { refreshLines(); if ('shape' in change) report(); } if (commit) changed(); },
  revert() { if (!before) return; undo = []; redo = []; picked = null; rebuild(before); before = null; changed(); },
  undo() { if (!undo.length) return; const p = picked; redo.push(structuredClone(route.state)); rebuild(undo.pop()); changed(); if (p && route.holds.has(p)) pick(p); },
  redo() { if (!redo.length) return; const p = picked; undo.push(structuredClone(route.state)); rebuild(redo.pop()); changed(); if (p && route.holds.has(p)) pick(p); },
  marks(on) { marksOn = on; refreshLines(); },
  // what a hold is on the route: normal, start (with how many tapes), zone or top
  role(id, role, tapes) {
    remember(); const r = route.roles(); delete r.start[id]; if (r.zone === id) r.zone = null; if (r.top === id) r.top = null;
    const used = Object.values(r.start).reduce((a, b) => a + b, 0);
    if (role === 'start') r.start[id] = Math.max(1, Math.min(4 - used, tapes || 1)); if (role === 'zone') r.zone = id; if (role === 'top') r.top = id;
    if (role === 'start' && 4 - used < 1) { undo.pop(); report(); return; }
    route.state.ends = r; route.drawTape(); changed(); report(); wake();
  },
  note(id, text, at) { remember(); if (id) { if (text) route.state.marks.find((m) => m.id === id).text = text; else route.state.marks = route.state.marks.filter((m) => m.id !== id); } else if (text) route.state.marks.push({ id: uid(), kind: 'note', text, at }); changed(); wake(); },
  poster(data, state, dark, px) { const keep = theme; theme = dark ? THEME.dark : THEME.light; specks = 0; const r = new Route(data, state); specks = 1; const url = still(r.group, px, VIEW); theme = keep; forget(data); return url; }, // with the drawings, for sharing
  picture(data, state, dark, px) { const keep = theme; theme = dark ? THEME.dark : THEME.light; specks = 0; const r = new Route(data, { ...state, marks: [] }); specks = 1; r.drawTape(2.2); const url = still(r.group, px, VIEW, SAMPLES, true); theme = keep; forget(data); return url; },
  shape(id, colour) { const { geo, flat } = library(id), g = new T.Group(), o = new T.Mesh(geo, material('hold', colour, flat)); o.castShadow = o.receiveShadow = true; g.add(o); return still(g, 150 / span(geo), [-0.35, 0.45, 1], 20); },
  build(want) { // the wall and its volumes first, then each hold on whatever is behind it
    let bare, n = -1;
    return JSON.stringify(build(want, (data, x, y) => {
      if (data.volumes.length !== n) { bare = new Route({ ...data, holds: [] }, {}); bare.group.updateMatrixWorld(true); n = data.volumes.length; }
      const s = bare.surface(x, y); return s && { p: s.p.toArray(), n: s.n.toArray() };
    }));
  },
  // the hold as rebuilt from the photo, drawn like the shapes in the library
  own(id, colour) { const { geo, flat } = scanned(route.source(id)), g = new T.Group(), o = new T.Mesh(geo, material('hold', colour, flat)); o.castShadow = o.receiveShadow = true; g.add(o); return still(g, 150 / span(geo), [-0.35, 0.45, 1], 20); },
  shapes: () => window.SHAPES.map((s) => ({ id: s.id, name: s.n })),
  // lab only (not in the app): a note's label put where it is dragged, kept at that offset from its dot
  noteAt(id) { const m = route.state.marks.find((k) => k.id === id); if (!m) return null; aim(); return screen(route.end(m.at)); },
  moveNote(id, off) { const m = route.state.marks.find((k) => k.id === id); if (m) { m.off = off; refreshLines(); wake(); } },
  debug: () => ({ mode, picked, done, shown, orbit: { ...orbit }, marks: route?.state.marks.length }),
  screenOf: (id) => { aim(); return screen(route.front(id)); },
};
resize(); requestAnimationFrame(frame); post({ type: 'ready' });
