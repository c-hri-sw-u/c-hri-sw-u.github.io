// For the figures of BOLD's page. The app's wax crayon (BOLD ios/BOLD/App: Crayon.swift, Garden.swift, Art.swift) on a canvas: lines swell a little, and small gaps let the page through.
window.BoldCrayon = (() => {
  const CLIMBER = {"stand":{"path":"M-0.4 -45.7L-3.4 -44.8L-5.6 -42.3L-6.8 -39.5L-6.9 -38.4L-6.4 -37.6L-6.1 -36.5L-5.1 -35.6L-4.4 -34.5L-3.6 -33.7L-2.1 -33.0L-1.8 -32.7L-1.8 -32.1L-2.6 -31.3L-2.9 -30.4L-3.7 -29.3L-3.8 -28.9L-4.3 -28.4L-5.4 -27.7L-6.2 -27.9L-7.1 -27.8L-7.5 -27.6L-8.2 -26.7L-8.4 -25.6L-8.9 -24.7L-8.9 -23.2L-9.3 -22.0L-9.5 -20.3L-10.1 -18.9L-10.1 -18.2L-9.7 -16.9L-9.7 -15.5L-10.0 -14.6L-10.9 -13.1L-11.5 -11.4L-11.5 -10.4L-12.0 -9.0L-11.7 -7.7L-12.1 -6.8L-12.1 -5.1L-12.3 -4.6L-12.5 -1.9L-13.2 -0.4L-13.8 1.6L-13.8 2.2L-13.4 3.2L-12.9 5.5L-13.0 7.9L-12.4 8.6L-11.1 9.2L-10.5 9.2L-9.9 8.5L-9.7 7.5L-10.0 5.1L-9.4 3.1L-9.1 0.2L-8.7 -0.9L-8.7 -2.8L-8.9 -3.3L-8.8 -4.4L-8.1 -7.3L-6.5 -11.3L-6.5 -12.6L-6.1 -15.6L-4.8 -17.6L-4.7 -18.2L-5.0 -19.2L-5.1 -22.4L-4.7 -23.4L-4.4 -23.6L-4.1 -23.2L-3.9 -22.2L-3.9 -21.0L-3.6 -19.5L-3.6 -14.9L-4.1 -13.0L-3.9 -10.9L-4.2 -10.3L-4.2 -9.5L-3.7 -7.2L-3.7 -5.2L-3.3 -3.7L-3.3 -2.8L-3.5 -2.6L-5.1 -2.5L-5.9 -2.1L-6.5 -1.4L-7.4 0.5L-7.4 2.9L-6.7 4.0L-6.6 5.4L-6.1 6.4L-6.1 7.5L-6.8 9.4L-7.1 11.1L-6.8 14.2L-7.6 20.1L-7.5 21.5L-5.9 25.9L-5.9 27.0L-6.2 27.9L-6.4 29.6L-6.2 31.5L-6.8 32.7L-6.7 35.5L-5.7 39.0L-6.1 40.7L-5.9 43.0L-6.3 44.3L-6.8 44.8L-8.1 44.8L-9.0 44.4L-10.5 44.2L-11.9 45.0L-12.3 45.5L-12.3 46.0L-10.7 47.3L-7.5 47.4L-4.4 47.9L-3.9 47.7L-2.9 46.4L-2.4 44.2L-1.8 43.3L-1.8 41.2L-2.2 38.8L-2.2 37.1L-2.6 35.8L-1.9 33.1L-1.9 31.3L-2.2 30.0L-2.2 28.8L-1.7 26.1L-1.9 24.1L-1.5 22.9L-1.5 21.4L-1.8 20.7L-1.8 19.6L-1.6 18.6L-1.7 17.3L-1.4 16.7L-1.3 15.7L-1.8 14.2L-1.9 12.5L-0.9 10.0L-0.8 6.8L-0.4 3.7L0.1 3.4L0.7 3.4L0.9 3.6L0.7 5.1L1.1 6.2L1.2 8.7L1.8 10.1L1.1 14.8L1.1 16.5L1.9 18.5L1.9 20.4L1.6 22.0L1.6 23.2L2.2 24.3L2.5 25.5L2.3 26.3L2.3 29.5L2.5 30.2L2.2 32.6L2.3 34.3L1.6 35.8L1.7 37.8L1.3 39.3L1.3 40.2L2.4 43.8L2.7 46.2L3.1 47.0L4.0 47.4L6.7 47.6L7.4 47.4L8.8 47.4L9.8 47.6L10.3 47.4L10.7 47.0L10.9 46.1L10.7 45.0L9.0 44.0L6.8 43.9L6.2 43.5L5.9 38.4L6.1 37.6L6.3 34.2L6.7 33.2L6.7 32.3L6.4 31.6L6.5 28.5L6.3 25.5L6.6 24.9L6.6 22.0L6.3 21.0L7.0 18.4L7.6 17.4L7.6 16.6L7.4 16.0L7.5 14.9L7.0 13.5L7.2 12.2L7.2 9.9L7.5 9.3L7.6 8.3L7.0 6.6L7.2 5.6L7.2 2.8L6.7 1.3L6.7 -0.2L6.5 -1.1L6.0 -1.9L4.7 -2.7L3.8 -2.9L3.5 -3.3L3.4 -3.8L3.8 -5.7L3.8 -6.6L3.4 -9.1L2.9 -10.6L3.2 -11.2L3.0 -12.8L3.0 -16.2L3.3 -17.1L3.4 -20.5L3.7 -20.9L4.6 -19.1L6.0 -17.2L6.2 -16.1L6.5 -15.5L6.4 -14.7L6.1 -14.1L6.1 -13.1L7.4 -11.2L7.5 -10.2L8.1 -8.6L8.2 -6.4L8.7 -5.1L8.6 -1.4L9.0 2.0L8.9 3.2L9.4 5.1L9.5 7.0L9.7 7.5L10.2 8.0L11.7 7.9L12.2 7.4L12.6 6.2L12.6 4.9L12.2 3.9L12.4 1.6L12.0 -0.8L11.8 -7.9L10.7 -12.2L9.9 -13.8L10.0 -14.9L9.7 -16.2L9.7 -18.4L8.1 -22.6L8.0 -24.6L7.6 -25.5L7.3 -28.0L6.8 -28.6L3.6 -30.0L2.3 -31.5L2.0 -32.5L2.0 -32.9L2.3 -33.2L3.1 -33.5L4.7 -34.9L5.1 -35.5L5.8 -36.1L6.4 -37.1L6.4 -38.0L5.9 -39.0L5.8 -42.4L5.0 -43.8L4.3 -44.5L1.9 -45.7Z","at":{"hip":[0,0],"head":[0,-37.5],"leftHand":[-10.8,7.5],"rightHand":[10.8,7.5],"leftFoot":[-10.5,46],"rightFoot":[10.5,46]}},"top":{"path":"M24.5 -54.6L23.8 -54.6L23.0 -54.0L22.0 -52.7L21.5 -51.5L20.4 -50.5L19.6 -49.5L19.3 -48.8L18.3 -47.8L17.3 -44.7L17.3 -43.5L15.5 -40.6L15.4 -39.9L14.3 -37.7L14.0 -36.7L12.3 -35.5L9.0 -33.9L6.9 -32.0L6.0 -31.5L5.4 -30.9L4.5 -29.1L4.2 -28.9L1.8 -29.9L1.4 -30.3L0.6 -31.8L-1.4 -33.0L-1.4 -33.2L-0.4 -33.9L-0.1 -34.4L0.6 -38.0L0.5 -39.9L-0.1 -41.3L-2.1 -43.5L-2.9 -43.9L-3.7 -44.6L-5.4 -45.3L-7.3 -45.0L-10.5 -43.3L-12.1 -40.5L-12.4 -39.4L-12.3 -37.8L-11.6 -36.2L-11.4 -35.3L-10.8 -34.2L-10.3 -33.8L-9.7 -32.8L-7.7 -31.7L-5.0 -31.7L-4.8 -31.5L-4.8 -31.2L-5.3 -30.6L-6.7 -29.7L-7.9 -29.7L-9.0 -30.8L-10.8 -31.7L-13.1 -32.4L-15.0 -32.4L-15.9 -32.6L-17.5 -33.8L-19.1 -34.6L-19.7 -35.3L-19.8 -38.0L-19.6 -38.5L-19.6 -41.0L-20.1 -42.3L-20.4 -43.8L-20.4 -45.0L-20.9 -46.4L-20.9 -47.1L-21.6 -49.0L-21.8 -50.8L-22.1 -51.8L-22.2 -53.6L-22.5 -54.1L-22.9 -54.3L-23.6 -54.3L-24.6 -53.9L-25.1 -53.2L-25.2 -51.8L-25.6 -50.7L-25.4 -48.5L-25.0 -47.6L-24.7 -45.8L-24.0 -44.6L-23.8 -40.9L-22.7 -37.1L-22.8 -33.7L-22.7 -32.9L-22.4 -32.4L-20.8 -30.7L-19.5 -29.9L-16.2 -29.2L-14.1 -27.6L-12.6 -27.5L-12.0 -27.3L-11.2 -26.6L-10.6 -25.2L-9.8 -24.5L-8.4 -23.9L-7.6 -23.9L-7.0 -24.3L-6.3 -25.3L-6.0 -25.4L-5.8 -25.1L-6.0 -22.3L-5.3 -20.3L-5.3 -19.4L-5.5 -18.7L-5.3 -17.7L-5.5 -16.8L-5.5 -15.5L-4.6 -11.5L-4.7 -7.8L-4.9 -6.5L-4.1 -4.6L-4.1 -2.9L-3.8 -2.3L-3.8 -1.9L-4.0 -1.7L-5.3 -1.3L-6.4 -0.2L-6.5 0.9L-7.2 2.5L-7.2 3.1L-7.6 4.3L-8.5 8.9L-9.2 10.0L-9.5 12.0L-10.6 14.8L-11.8 16.4L-12.1 17.2L-11.7 18.1L-11.7 18.9L-12.0 19.8L-12.1 21.4L-12.6 23.3L-12.6 24.1L-13.0 25.5L-12.7 28.4L-13.5 30.3L-13.6 32.6L-14.1 33.7L-14.1 34.6L-13.9 35.1L-13.9 38.0L-13.5 40.4L-13.5 41.3L-13.9 43.1L-14.2 43.4L-15.2 43.7L-16.0 44.2L-18.0 44.6L-19.3 45.3L-19.6 45.7L-19.8 46.5L-19.8 47.2L-19.4 47.7L-17.2 47.9L-16.0 47.5L-13.7 47.5L-12.9 47.3L-12.3 47.0L-11.8 46.5L-10.8 44.7L-10.5 42.4L-10.5 39.9L-9.6 37.4L-9.5 30.5L-8.9 29.2L-8.8 27.7L-8.2 26.7L-7.6 22.9L-7.0 21.4L-7.1 19.7L-6.2 17.4L-5.0 15.1L-4.2 14.4L-3.9 13.9L-3.7 11.2L-3.1 9.8L-2.5 7.6L-1.3 5.9L-0.6 4.0L-0.3 3.6L1.3 3.6L1.8 4.2L2.8 6.7L2.9 7.7L3.7 10.1L6.1 13.1L6.4 14.5L7.0 16.1L7.3 18.8L8.6 20.6L8.8 22.0L9.5 23.2L9.6 24.5L10.2 25.9L10.3 27.4L10.7 28.1L11.3 29.9L11.1 32.2L10.8 33.1L10.8 34.2L11.3 35.3L11.9 36.1L12.4 37.5L12.5 38.2L12.0 39.8L11.9 41.2L12.6 43.1L13.9 44.4L15.8 45.6L17.1 46.2L19.6 46.1L20.2 46.3L21.1 46.3L21.6 46.1L22.4 45.1L22.3 44.6L21.5 43.7L19.4 43.3L17.8 42.4L16.2 42.0L15.7 41.4L15.8 40.2L16.5 38.4L16.6 37.0L15.9 35.2L15.2 32.4L15.2 30.5L15.4 30.0L15.5 28.7L15.4 27.6L14.6 24.6L14.6 24.1L13.7 21.3L13.6 20.5L12.9 19.0L12.9 18.0L12.6 16.3L11.2 13.5L10.5 11.6L10.5 11.2L9.8 9.6L9.3 7.1L8.4 5.3L8.4 4.1L8.0 2.4L7.4 1.5L6.5 -0.5L4.6 -1.9L3.3 -3.7L3.3 -4.1L2.7 -5.7L2.6 -6.9L2.2 -7.6L2.3 -9.3L2.0 -10.1L2.0 -11.1L2.3 -12.7L2.0 -13.9L2.0 -15.0L1.3 -16.7L1.3 -17.6L1.7 -18.5L1.5 -21.4L1.8 -22.9L1.5 -23.9L1.6 -24.1L2.5 -24.2L4.0 -23.7L5.4 -23.7L6.0 -24.0L7.0 -24.8L7.5 -26.0L8.1 -26.8L11.0 -29.4L11.8 -30.7L12.3 -31.2L14.5 -32.5L15.8 -32.9L16.9 -33.8L17.6 -34.7L18.1 -35.7L18.4 -36.8L20.1 -39.1L21.0 -41.9L21.1 -43.6L21.6 -44.4L22.0 -46.1L22.6 -47.1L23.3 -47.8L23.7 -49.3L24.0 -49.8L25.4 -50.8L25.7 -51.2L25.7 -53.2L25.4 -53.9Z","at":{"hip":[0,0],"head":[-5.2,-36.7],"leftHand":[-23.6,-53],"rightHand":[24.2,-53.5],"leftFoot":[-19.1,46.3],"rightFoot":[21.4,44.8]}}}; // two poses of the app's one climber
  const GRADES = ['#8d8f96', '#2f9be8', '#f7ab1b', '#8f63e6', '#f4481e', '#13a96b', '#f56aa6'];
  const grain = new Image(); const ready = new Promise((r) => { grain.onload = grain.onerror = r; }); grain.src = '/media/works/bold/grain.png';

  // Repeatable uneven offsets, so a drawing shakes the same way every time
  const shake = (seed) => { let s = (seed * 7919 + 13) % 2147483647 || 7; return (k = 1) => ((s = (s * 16807) % 2147483647) / 2147483647 * 2 - 1) * k; };

  const smooth = (P, k = 12) => {
    if (P.length < 2) return P;
    const q = [], f = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    for (let i = 0; i < P.length - 1; i++) {
      const b = P[i], c = P[i + 1], a = P[i - 1] || b, d = P[i + 2] || c;
      for (let j = 0; j < k; j++) q.push([f(a[0], b[0], c[0], d[0], j / k), f(a[1], b[1], c[1], d[1], j / k)]);
    }
    q.push(P[P.length - 1]); return q;
  };
  const beside = (q, o, reach = 1) => q.map((p, i) => {
    const a = q[Math.max(0, i - reach)], b = q[Math.min(q.length - 1, i + reach)], l = Math.max(0.001, Math.hypot(b[0] - a[0], b[1] - a[1])), z = o(i);
    return [p[0] - (b[1] - a[1]) / l * z, p[1] + (b[0] - a[0]) / l * z];
  });

  class Wax {
    constructor(c, seed) { this.c = c; this.next = shake(seed); }
    poly(q, colour, w) {
      if (q.length < 2) return; const c = this.c;
      c.strokeStyle = colour; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); q.forEach((p) => c.lineTo(p[0], p[1])); c.stroke();
    }
    // `part`: how much of the line is there yet, 0 to 1
    stroke(q, colour, w, part = 1) {
      const f = this.next(3), side = beside(q, (i) => Math.sin(i * 0.23 + f) * w * 0.17), n = Math.ceil(q.length * part);
      this.poly(q.slice(0, n), colour, w * 0.84); this.poly(side.slice(0, n), colour, w * 0.8);
    }
    line(P, colour, w, part) { this.stroke(smooth(P), colour, w, part); }
    star(x, y, r, colour, w, turn = 0.12) {
      const q = []; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + turn + i * 4 * Math.PI / 5, k = r * (1 + this.next(0.12)); q.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); }
      q[5][0] += r * 0.1; q[5][1] -= r * 0.12; this.poly(q, colour, w);
    }
    bolt(x, y, r, colour, w) { this.poly([[0.25, -1], [-0.55, 0.12], [0.06, 0.06], [-0.3, 1], [0.6, -0.22], [0.02, -0.16], [0.25, -1]].map(([a, b]) => [x + a * r, y + b * r]), colour, w); }
    cross(x, y, r, colour, w) { this.poly([[x - r, y - r * 0.8], [x + r * 0.9, y + r * 0.9]], colour, w); this.poly([[x + r * 0.8, y - r], [x - r * 0.9, y + r * 0.8]], colour, w); }
    burst(x, y, r, colour, w, n = 10, k = 0.74) {
      const q = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, z = r * (i % 2 ? k : 1) * (1 + this.next(0.05)); q.push([x + Math.cos(a) * z, y + Math.sin(a) * z]); }
      q.push(q[0]); this.poly(q, colour, w);
    }
    shape(q, x, y, a, colour, w) { this.line(q.map((p) => [x + p[0] * Math.cos(a) - p[1] * Math.sin(a), y + p[0] * Math.sin(a) + p[1] * Math.cos(a)]), colour, w); }
    // The flowers at the end of the app's first page
    plant(x, y, h, k, c) {
      this.line([[x - 17, y], [x, y - 1.5], [x + 17, y]], c, 3);
      if (k % 6 === 3) { [-9, -4, 1, 6, 10].forEach((d, i) => this.line([[x + d * 0.5, y], [x + d * 0.8, y - 12 - (i % 2) * 8], [x + d * 1.7, y - 20 - (i % 3) * 9]], c, 2.8)); return; }
      const lean = [4, -4, 3, 0, -3, 5][k % 6], tx = x + lean, ty = y - h, leaf = (x, y, a, l) => this.shape([[0, 0], [l * 0.35, -l * 0.24], [l, 0], [l * 0.35, l * 0.24], [0, 0]], x, y, a, c, 2.6);
      const flower = (x, y, k, n) => { const thin = n > 6 ? 3.2 : 4.4; for (let i = 0; i < n; i++) this.shape(Array.from({ length: 11 }, (_, j) => { const t = j / 10 * 2 * Math.PI; return [(10 + Math.cos(t) * 7) * k, Math.sin(t) * thin * k]; }), x, y, i / n * 2 * Math.PI + 0.2, c, 2.6); this.c.fillStyle = c; this.c.beginPath(); this.c.arc(x, y, 3.6 * k, 0, 7); this.c.fill(); };
      this.line([[x, y], [x + lean * 0.3, y - h * 0.4], [tx, ty]], c, 3); leaf(x + 1, y - h * 0.26, -0.45, 18); if (h > 45) leaf(x, y - h * 0.44, -2.7, 16);
      const kind = k % 6;
      if (kind === 0) flower(tx, ty - 10, 1, 6); else if (kind === 4) flower(tx, ty - 12, 1.15, 9); else if (kind === 5) flower(tx, ty - 9, 0.95, 5);
      else if (kind === 1) this.shape([[0, 2], [-9, -3], [-10, -18], [-4, -11], [0, -20], [4, -11], [10, -18], [9, -3], [0, 2]], tx, ty, 0, c, 3);
      else for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, l = 14 + (i % 2) * 3; this.poly([[tx + Math.cos(a) * 4, ty - 6 + Math.sin(a) * 4], [tx + Math.cos(a) * l, ty - 6 + Math.sin(a) * l]], c, 2.2); }
    }
    // The one climber of the app; `joint` says which part of it is on the point
    climber(pose, joint, x, y, s, colour, halo) {
      const e = figure(pose), o = e.at[joint], c = this.c; c.save(); c.translate(x, y); c.scale(s, s); c.translate(-o[0], -o[1]);
      c.beginPath(); e.parts.forEach((p) => { p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); });
      c.lineJoin = 'round'; if (halo) { c.strokeStyle = halo; c.lineWidth = 5; c.stroke(); }
      c.fillStyle = c.strokeStyle = colour; c.fill(); if (s < 1.3) { c.lineWidth = (1.3 - s) * 2.2; c.stroke(); } c.restore();
    }
  }
  const made = {};
  const figure = (pose) => made[pose] ||= (() => {
    const r = shake(7), parts = [];
    for (const s of CLIMBER[pose].path.split('M')) {
      const p = s.replace(/Z\s*$/, '').split('L').map((q) => q.trim().split(/[ ,]+/).map(Number)).filter((q) => q.length === 2 && !q.some(isNaN)); if (p.length < 3) continue;
      if (Math.abs(p.reduce((a, q, i) => { const b = p[(i + 1) % p.length]; return a + (q[0] * b[1] - b[0] * q[1]) / 2; }, 0)) < 12) continue;
      parts.push(p.flatMap((a, i) => { const b = p[(i + 1) % p.length], n = Math.max(1, Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5)); return Array.from({ length: n }, (_, k) => [a[0] + (b[0] - a[0]) * k / n + r(0.42), a[1] + (b[1] - a[1]) * k / n + r(0.42)]); }));
    }
    return { parts, at: CLIMBER[pose].at };
  })();

  // Sizes the canvas to its box and draws one layer of wax on it. `size` of the gaps: 1 as on the phone, more for larger drawings.
  function draw(canvas, fn, { seed = 1, gaps = 1, w = canvas.clientWidth, h = canvas.clientHeight } = {}) {
    const z = Math.min(3, Math.max(2, devicePixelRatio || 1)), W = Math.round(w * z), H = Math.round(h * z); if (!W || !H) return;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const c = canvas.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.setTransform(z, 0, 0, z, 0, 0);
    fn(new Wax(c, seed), w, h);
    if (grain.naturalWidth) { c.setTransform(1, 0, 0, 1, 0, 0); const p = c.createPattern(grain, 'repeat'); p.setTransform(new DOMMatrix().scale(z * gaps / 3)); c.globalCompositeOperation = 'destination-out'; c.fillStyle = p; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; }
  }
  return { GRADES, Wax, draw, smooth, beside, shake, ready };
})();
