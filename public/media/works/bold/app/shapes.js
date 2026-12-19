// Generic climbing hold shapes. Units are cm; the wall is z=0, the long axis is x, up is +y. Each make(p) returns {v:[[x,y,z]], f:[[a,b,c]], flat}
(function (root) {
  const { sin, cos, abs, sqrt, pow, PI, max, min, exp } = Math,
    cl = (x, a, b) => max(a, min(b, x)),
    mix = (a, b, t) => a + (b - a) * t;
  // Loft along the length: c centre line, wr/wl half widths, h height, e section roundness, k ridge offset, sq square ends
  function loft({ L, c = () => 0, wr, wl = wr, h, e = 2.4, k = 0, sq = false, ns = 44, nt = 22 }) {
    const v = [],
      f = [];
    const row = (s, z0) => {
      const C = c(s),
        r = wr(s),
        l = wl(s),
        cap = sq ? 1 : pow(max(1 - pow(abs(s), 8), 0), 1 / 2.2);
      for (let j = 0; j <= nt; j++) {
        const t = sin(-PI / 2 + (PI * j) / nt),
          q = t > k ? (t - k) / (1 - k) : (t - k) / (1 + k);
        v.push([
          (L / 2) * s,
          C - r + ((r + l) * (t + 1)) / 2,
          z0 ? 0 : h(s) * cap * pow(max(1 - pow(abs(q), e), 0), 1 / e),
        ]);
      }
    };
    for (let i = 0; i <= ns; i++) row(sq ? -1 + (2 * i) / ns : sin(-PI / 2 + (PI * i) / ns));
    const W = nt + 1;
    for (let i = 0; i < ns; i++)
      for (let j = 0; j < nt; j++) {
        const a = i * W + j;
        f.push([a, a + W, a + W + 1], [a, a + W + 1, a + 1]);
      }
    if (sq)
      for (const s of [-1, 1]) {
        const o = v.length;
        row(s);
        row(s, 1);
        for (let j = 0; j < nt; j++) {
          const a = o + j,
            b = a + W,
            t = [
              [a, a + 1, b + 1],
              [a, b + 1, b],
            ];
          t.forEach((q) => f.push(s < 0 ? q : q.reverse()));
        }
      }
    return { v, f };
  }
  // Polar height field: R(θ) outline, z(x,y,ρ) height
  function field(R, z, nr = 34, na = 72) {
    const v = [[0, 0, z(0, 0, 0)]],
      f = [];
    for (let i = 1; i <= nr; i++)
      for (let j = 0; j < na; j++) {
        const a = (2 * PI * j) / na,
          q = sin(((PI / 2) * i) / nr),
          r = R(a) * q,
          x = r * cos(a),
          y = r * sin(a);
        v.push([x, y, i === nr ? 0 : max(0, z(x, y, q))]);
      }
    const I = (i, j) => 1 + (i - 1) * na + ((j + na) % na);
    for (let j = 0; j < na; j++) {
      f.push([0, I(1, j), I(1, j + 1)]);
      for (let i = 1; i < nr; i++)
        f.push([I(i, j), I(i + 1, j), I(i + 1, j + 1)], [I(i, j), I(i + 1, j + 1), I(i, j + 1)]);
    }
    return { v, f };
  }
  // Section sweep: sec(s) returns a loop of [y,z], undercuts allowed; both ends are closed
  function sweep({ L, sec, bow = 0, ns = 40 }) {
    const v = [],
      f = [];
    let W;
    for (let i = 0; i <= ns; i++) {
      const s = sin(-PI / 2 + (PI * i) / ns),
        q = sec(s);
      W = q.length;
      q.forEach(([y, z]) => v.push([(L / 2) * s, y + bow * (1 - s * s), z]));
    }
    for (let i = 0; i < ns; i++)
      for (let j = 0; j < W - 1; j++) {
        const a = i * W + j;
        f.push([a, a + W, a + W + 1], [a, a + W + 1, a + 1]);
      }
    for (const i of [0, ns]) {
      const o = v.length,
        b = i * W;
      let y = 0;
      for (let j = 0; j < W; j++) {
        v.push([...v[b + j]]);
        y += v[b + j][1] / W;
      }
      v.push([v[b][0], y, 0]);
      for (let j = 0; j < W - 1; j++) f.push(i ? [o + j, o + W, o + j + 1] : [o + j, o + j + 1, o + W]);
    }
    return { v, f };
  }
  const smooth = (p, n = 5) => {
    const o = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[max(i - 1, 0)],
        b = p[i],
        c = p[i + 1],
        d = p[min(i + 2, p.length - 1)];
      for (let t = 0; t < 1; t += 1 / n)
        o.push(
          [0, 1].map(
            (k) =>
              0.5 *
              (2 * b[k] +
                (c[k] - a[k]) * t +
                (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
                (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t),
          ),
        );
    }
    o.push(p[p.length - 1]);
    return o.map((q) => [q[0], max(q[1], 0)]);
  };
  const poly = (v, faces, ring) => {
    const f = [];
    v = v.map((p) => [...p]);
    faces.forEach((q) => {
      for (let i = 1; i < q.length - 1; i++) f.push([q[0], q[i], q[i + 1]]);
    });
    if (ring)
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % ring.length],
          o = v.length;
        v.push([v[a][0], v[a][1], 0], [v[b][0], v[b][1], 0]);
        f.push([o, o + 1, b], [o, b, a]);
      });
    return { v, f, flat: true, polys: faces };
  };
  // Extrude any polygon, concave allowed: rounded corners, then bevel, then sides
  const earclip = (q) => {
    const I = q.map((_, i) => i),
      T = [],
      X = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let g = 0;
    while (I.length > 3 && g++ < 9999) {
      let k = -1,
        bk = -1,
        bv = -1e9;
      for (let i = 0; i < I.length; i++) {
        const n = I.length,
          a = q[I[(i + n - 1) % n]],
          b = q[I[i]],
          c = q[I[(i + 1) % n]],
          x = X(a, b, c);
        if (x > bv) {
          bv = x;
          bk = i;
        }
        if (x <= 1e-9) continue;
        if (
          I.some((j) => {
            const p = q[j];
            return p !== a && p !== b && p !== c && X(a, b, p) >= 0 && X(b, c, p) >= 0 && X(c, a, p) >= 0;
          })
        )
          continue;
        k = i;
        break;
      }
      if (k < 0) k = bk;
      const n = I.length;
      T.push([I[(k + n - 1) % n], I[k], I[(k + 1) % n]]);
      I.splice(k, 1);
    }
    if (I.length === 3) T.push([...I]);
    return T;
  };
  const offset = (q, d) =>
    q.map((p, i) => {
      const n = q.length,
        a = q[(i + n - 1) % n],
        b = q[(i + 1) % n],
        u = [p[0] - a[0], p[1] - a[1]],
        w = [b[0] - p[0], b[1] - p[1]],
        l = Math.hypot(...u) || 1,
        m = Math.hypot(...w) || 1,
        A = [-u[1] / l, u[0] / l],
        B = [-w[1] / m, w[0] / m],
        c = max(0.25, 1 + A[0] * B[0] + A[1] * B[1]);
      return [p[0] + ((A[0] + B[0]) / c) * d, p[1] + ((A[1] + B[1]) / c) * d];
    });
  const extrude = (pts, H, bev, r, sl) => {
    let q = pts.filter((p, i) => {
      const b = pts[(i + 1) % pts.length];
      return Math.hypot(p[0] - b[0], p[1] - b[1]) > 0.05;
    });
    let ar = 0;
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length];
      ar += a[0] * b[1] - b[0] * a[1];
    });
    if (ar < 0) q = q.slice().reverse();
    const xs = q.map((p) => p[0]),
      ys = q.map((p) => p[1]),
      cx = (max(...xs) + min(...xs)) / 2,
      cy = (max(...ys) + min(...ys)) / 2;
    q = q.map((p) => [p[0] - cx, p[1] - cy]);
    if (r > 0)
      q = q.flatMap((p, i) => {
        const n = q.length,
          a = q[(i + n - 1) % n],
          b = q[(i + 1) % n],
          la = Math.hypot(a[0] - p[0], a[1] - p[1]),
          lb = Math.hypot(b[0] - p[0], b[1] - p[1]),
          d = min(r, la * 0.48, lb * 0.48),
          A = [p[0] + ((a[0] - p[0]) * d) / la, p[1] + ((a[1] - p[1]) * d) / la],
          B = [p[0] + ((b[0] - p[0]) * d) / lb, p[1] + ((b[1] - p[1]) * d) / lb];
        return Array.from({ length: 9 }, (_, k) => {
          const t = k / 8,
            u = 1 - t;
          return [0, 1].map((j) => u * u * A[j] + 2 * u * t * p[j] + t * t * B[j]);
        });
      });
    const b = min(bev, H * 0.8),
      n = q.length,
      R = [
        [offset(q, -H * sl), 0],
        [q, H - b],
        [offset(q, b), H],
      ],
      v = R.flatMap(([o, z]) => o.map((p) => [p[0], p[1], z])),
      f = [];
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < n; i++) {
        const a = k * n + i,
          c = k * n + ((i + 1) % n);
        f.push([a, c, c + n], [a, c + n, a + n]);
      }
    for (const t of earclip(R[2][0])) f.push(t.map((i) => i + 2 * n));
    return { v, f, flat: true, polys: [Array.from({ length: n }, (_, i) => 2 * n + i)] };
  };
  // Surface layer: o={t:0 matte (default)|1 gloss|2 bumps|3 ripples, p: spacing in cm, d: depth as % of spacing, a: rotation in degrees}. Refines the mesh, then carves inward along the normals so the outline never grows
  const surface = (r, o, cap = 60000) => {
    if (!o || !o.t) return r;
    if (o.t === 1) return { ...r, matte: 0 };
    if (r.flat || r.top) return r;
    let v = r.v.map((q) => [...q]),
      f = r.f,
      tint = r.tint && [...r.tint],
      ar = 0;
    const cr = (a, b, c) => {
      const x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
        y = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      return [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
    };
    for (const t of f) ar += Math.hypot(...cr(v[t[0]], v[t[1]], v[t[2]])) / 2;
    const g = max(o.p / 6, sqrt((ar * 2.3) / cap)),
      P = max(o.p, g * 4),
      D = (P * o.d) / 100,
      g2 = g * g * 2;
    for (let k = 0; k < 9; k++) {
      const M = new Map(),
        B = 1e7,
        mid = (a, b) => {
          const K = a < b ? a * B + b : b * B + a;
          let m = M.get(K);
          if (m === undefined) {
            const p = v[a],
              q = v[b],
              d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
            if (d <= g2) m = -1;
            else {
              m = v.length;
              v.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]);
              if (tint) tint.push(tint[a] && tint[b]);
            }
            M.set(K, m);
          }
          return m;
        },
        F = [];
      let ch = 0;
      for (const [a, b, c] of f) {
        const x = mid(a, b),
          y = mid(b, c),
          z = mid(c, a),
          n = (x >= 0) + (y >= 0) + (z >= 0);
        if (!n) F.push([a, b, c]);
        else {
          ch = 1;
          if (n === 3) F.push([a, x, z], [x, b, y], [z, y, c], [x, y, z]);
          else {
            let A = a,
              B2 = b,
              C = c,
              X = x,
              Y = y,
              Z = z;
            if (n === 1) {
              while (X < 0) {
                [A, B2, C] = [B2, C, A];
                [X, Y, Z] = [Y, Z, X];
              }
              F.push([A, X, C], [X, B2, C]);
            } else {
              while (Z >= 0) {
                [A, B2, C] = [B2, C, A];
                [X, Y, Z] = [Y, Z, X];
              }
              F.push([X, B2, Y], [A, X, Y], [A, Y, C]);
            }
          }
        }
      }
      f = F;
      if (!ch) break;
    }
    const W = new Map(),
      w = v.map((q) => {
        const k = q.map((x) => Math.round(x * 50)).join();
        let i = W.get(k);
        if (i === undefined) {
          i = W.size;
          W.set(k, i);
        }
        return i;
      }),
      N = Array.from({ length: W.size }, () => [0, 0, 0]);
    for (const t of f) {
      const n = cr(v[t[0]], v[t[1]], v[t[2]]);
      for (const i of t) for (let k = 0; k < 3; k++) N[w[i]][k] += n[k];
    }
    let sx = 0,
      sy = 0,
      xx = 0,
      yy = 0,
      xy = 0,
      vol = 0;
    for (const q of v) {
      sx += q[0];
      sy += q[1];
    }
    sx /= v.length;
    sy /= v.length;
    for (const q of v) {
      const x = q[0] - sx,
        y = q[1] - sy;
      xx += x * x;
      yy += y * y;
      xy += x * y;
    }
    for (const t of f) {
      const [a, b, c] = t.map((i) => v[i]);
      vol +=
        a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
    }
    const e = Math.hypot(xx - yy, 2 * xy) / (xx + yy),
      th = (e > 0.15 ? 0.5 * Math.atan2(2 * xy, xx - yy) : PI / 2) + (o.a * PI) / 180,
      cx = cos(th),
      cy = sin(th),
      sg = vol < 0 ? 1 : -1,
      R = Math.round;
    v = v.map((q, i) => {
      const n = N[w[i]],
        l = Math.hypot(...n) || 1,
        x = q[0] - sx,
        y = q[1] - sy,
        z = q[2];
      let h;
      if (o.t === 3) {
        const u = x * cx + y * cy,
          s = y * cx - x * cy,
          k =
            u +
            P *
              (0.3 * sin((s * 2 * PI) / (P * 8.5) + u / (P * 3.1)) +
                0.1 * sin((s * 2 * PI) / (P * 4.3) + u / (P * 1.9) + 1.7));
        h = 1 - (sqrt(sin((PI * k) / P) ** 2 + 0.02) - 0.141) / 0.869;
      } else {
        const a = P,
          b = P * 0.866,
          r0 = R(y / b);
        h = 1;
        for (let r = r0 - 1; r <= r0 + 1; r++) {
          const s = (r & 1) * 0.5,
            m = (R(x / a - s) + s) * a,
            d = Math.hypot(x - m, y - r * b) / (a * 0.52);
          h = min(h, 1 - sqrt(max(0, 1 - d * d)));
        }
        h = h * cl((abs(n[2]) / l - 0.15) / 0.3, 0, 1);
      }
      const k = sg * D * h * cl(z / (P * 0.5), 0, 1);
      return [q[0] + (n[0] / l) * k, q[1] + (n[1] / l) * k, max(0, z + (n[2] / l) * k)];
    });
    return { ...r, v, f, tint, polys: undefined };
  };
  root.surface = surface;
  // Openwork block: joined circles form the outline and each gets a hole through to the wall. Built as a volume and then surfaced, so there are no seams
  const lattice = (p) => {
    const n = Math.round(p.n),
      V = p.m / 100,
      w = p.t / 100,
      ph = Math.round(p.s) * 2.399,
      q = p.q / 100,
      A = [1, 1 - q * 0.45, 1 - q * 0.65].slice(0, n);
    let r1 = 0.5,
      C,
      R,
      S,
      bx,
      bar;
    const lob = (a, k) => {
      const b = a + 0.4 * sin(a + ph + k) + ph * 0.7 + k;
      return (
        1 +
        (p.c / 100) * 0.34 * (pow(cos(2.5 * b) ** 2, 1.6) - 0.35) +
        w * (0.07 * sin(2 * a + ph + k * 2) + 0.05 * sin(3 * a + ph * 1.7 + k))
      );
    };
    const F = (x, y) => {
      let o = -1e9;
      C.forEach((c, k) => {
        const X = x - c[0],
          Y = y - c[1],
          f = A[k] * lob(Math.atan2(Y, X), k) - Math.hypot(X, Y),
          h = max(0.45 - abs(o - f), 0) / 0.45;
        o = max(o, f) + h * h * 0.1125;
      });
      return o;
    };
    const Ho = (x, y) => {
      let o = -1e9;
      C.forEach((c, k) => {
        const X = x - c[0] - (p.x / 100) * bar * 0.7,
          Y = y - c[1] - (p.y / 100) * bar * 0.7,
          a = Math.atan2(Y, X),
          f = R[k] * (1 + w * (0.16 * sin(2 * a + ph * 1.3 + k * 2) + 0.08 * sin(3 * a + ph + k))) - Math.hypot(X, Y),
          K = bar * 0.5,
          h = max(K - abs(o - f), 0) / K;
        o = max(o, f) + (h * h * K) / 4;
      });
      return o;
    };
    for (let it = 0; it < 4; it++) {
      bar = 1 - r1;
      const d = (a, b) => A[a] + A[b] - bar * 0.9;
      R = A.map((a) => max(a * 0.22, a - bar));
      C = [[0, 0]];
      if (n > 1) C.push([d(0, 1), 0]);
      if (n > 2) {
        const a = d(0, 1),
          b = d(0, 2),
          c = d(1, 2),
          x = (a * a + b * b - c * c) / 2 / a;
        C.push([x, sqrt(max(0.01, b * b - x * x))]);
      }
      bx = [9, 9, -9, -9];
      for (let i = 0; i <= 140; i++)
        for (let j = 0; j <= 140; j++) {
          const x = -1.7 + i * 0.045,
            y = -1.7 + j * 0.032;
          if (F(x, y) > 0) bx = [min(bx[0], x), min(bx[1], y), max(bx[2], x), max(bx[3], y)];
        }
      S = [p.L / (bx[2] - bx[0]), p.W / (bx[3] - bx[1])];
      r1 = cl(p.r / 2 / sqrt(S[0] * S[1]), 0.2, 0.66);
    }
    const g = max(p.L, p.W) / (p.lo ? 44 : 96),
      ox = -p.L / 2 - g * 3,
      oy = -p.W / 2 - g * 3,
      nx = Math.ceil(p.L / g) + 7,
      ny = Math.ceil(p.W / g) + 7,
      nz = Math.ceil((p.H * 1.12) / g) + 3,
      mx = (bx[0] + bx[2]) / 2,
      my = (bx[1] + bx[3]) / 2,
      N2 = nx * ny;
    const grid = (fn) => {
        const a = new Float32Array(N2);
        for (let j = 0; j < ny; j++)
          for (let i = 0; i < nx; i++) a[j * nx + i] = fn((ox + i * g) / S[0] + mx, (oy + j * g) / S[1] + my, i, j);
        return a;
      },
      gr = (a, i, j) => [
        (a[j * nx + min(nx - 1, i + 1)] - a[j * nx + max(0, i - 1)]) / (2 * g),
        (a[min(ny - 1, j + 1) * nx + i] - a[max(0, j - 1) * nx + i]) / (2 * g),
      ];
    const f0 = grid(F),
      h0 = grid(Ho),
      sm = sqrt(S[0] * S[1]),
      di = (a) =>
        a.map((v, k) => {
          const G = gr(a, k % nx, (k / nx) | 0);
          return v / max(0.45 / sm, Math.hypot(...G));
        }),
      bl = (a, n) => {
        for (let q = 0; q < n; q++)
          for (const d of [1, nx]) {
            const b = a.slice();
            for (let k = d; k < N2 - d; k++) a[k] = (b[k - d] + 2 * b[k] + b[k + d]) / 4;
          }
        return a;
      },
      DO = bl(di(f0), 5),
      DH = bl(
        di(h0).map((v) => -v),
        5,
      ),
      e = min(p.e, bar * sm * 0.42, p.H * 0.5);
    const Tz = DO.map((o, k) => {
        const h = max(DH[k], 0);
        if (o <= 0) return o * 1.5;
        const t = o / (o + h + 1e-6),
          i = k % nx,
          j = (k / nx) | 0,
          u = 1 + (w * 0.1 * (sin(((i * g) / sm) * 2.3 + ph) + sin(((j * g) / sm) * 2.9 + ph * 2))) / 2;
        return (
          p.H * u * cl(o / (g * 2), 0, 1) ** 0.3 * mix(pow(max(0, 1 - (2 * t - 1) ** 2), 0.62), 1 - pow(1 - t, 2.3), V)
        );
      }),
      CT = Tz.map((v, k) => 1 / sqrt(1 + min(9, Math.hypot(...gr(Tz, k % nx, (k / nx) | 0)) ** 2)));
    const val = (k, z) => {
        const a = (z - Tz[k]) * CT[k],
          b = -DH[k],
          E = e * mix(0.4, 1, V);
        return min(-E, max(a, b)) + Math.hypot(max(a + E, 0), max(b + E, 0));
      },
      D = new Float32Array(N2 * nz);
    for (let z = 0; z < nz; z++) for (let k = 0; k < N2; k++) D[z * N2 + k] = val(k, max(0, (z - 1) * g));
    const v = [],
      f = [],
      id = new Int32Array(N2 * nz).fill(-1),
      ed = [];
    for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b)) ed.push([c, c | b]);
    const of = (c) => (c & 1) + (c & 2 ? nx : 0) + (c & 4 ? N2 : 0);
    for (let z = 0; z < nz - 1; z++)
      for (let y = 0; y < ny - 1; y++)
        for (let x = 0; x < nx - 1; x++) {
          const o = z * N2 + y * nx + x;
          let m = 0;
          for (let c = 0; c < 8; c++) if (D[o + of(c)] < 0) m |= 1 << c;
          if (!m || m === 255) continue;
          let s = [0, 0, 0],
            k = 0;
          for (const [a, b] of ed)
            if (((m >> a) & 1) !== ((m >> b) & 1)) {
              const A = D[o + of(a)],
                B = D[o + of(b)],
                t = A / (A - B);
              for (let i = 0; i < 3; i++) s[i] += mix((a >> i) & 1, (b >> i) & 1, t);
              k++;
            }
          id[o] = v.length;
          v.push([ox + (x + s[0] / k) * g, oy + (y + s[1] / k) * g, max(0, (z - 1 + s[2] / k) * g)]);
        }
    const st = [1, nx, N2];
    for (let z = 1; z < nz - 1; z++)
      for (let y = 1; y < ny - 1; y++)
        for (let x = 1; x < nx - 1; x++) {
          const o = z * N2 + y * nx + x,
            a = D[o] < 0;
          for (let d = 0; d < 3; d++) {
            if (a === D[o + st[d]] < 0) continue;
            const u = st[(d + 1) % 3],
              w = st[(d + 2) % 3],
              Q = [id[o], id[o - u], id[o - u - w], id[o - w]];
            if (Q.some((i) => i < 0)) continue;
            if (!a) Q.reverse();
            f.push([Q[0], Q[1], Q[2]], [Q[0], Q[2], Q[3]]);
          }
        }
    for (let q = 0; q < 3; q++) {
      const S3 = v.map(() => [0, 0, 0, 0]);
      for (const t of f)
        for (let i = 0; i < 3; i++) {
          const a = S3[t[i]],
            b = v[t[(i + 1) % 3]],
            e0 = v[t[i]][2] <= 0;
          if (e0 && b[2] > 0) continue;
          a[0] += b[0];
          a[1] += b[1];
          a[2] += b[2];
          a[3]++;
        }
      v.forEach((o, i) => {
        const a = S3[i];
        if (a[3]) for (let d = 0; d < 3; d++) o[d] = mix(o[d], a[d] / a[3], 0.5);
      });
    }
    const bolts = [],
      B = (x, y) => {
        const i = cl(Math.round(((x - mx) * S[0] - ox) / g), 1, nx - 2),
          j = cl(Math.round(((y - my) * S[1] - oy) / g), 1, ny - 2),
          k = j * nx + i;
        if (DO[k] <= 0 || DH[k] <= 0) return;
        let z = p.H * 1.3;
        while (z > 0 && val(k, z) > 0) z -= g * 0.1;
        const G = gr(Tz, i, j),
          l = Math.hypot(G[0], G[1], 1);
        bolts.push([
          [ox + i * g, oy + j * g, z],
          [-G[0] / l, -G[1] / l, 1 / l],
        ]);
      };
    for (let k = 1; k < n; k++) {
      const a = C[0],
        b = C[k],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]),
        t = (R[0] + (l - R[k])) / 2 / l;
      if (k === 1 && n === 3) B(a[0] * 0.35 + b[0] * 0.35 + C[2][0] * 0.3, a[1] * 0.35 + b[1] * 0.35 + C[2][1] * 0.3);
      else if (n === 2) B(mix(a[0], b[0], t), mix(a[1], b[1], t));
    }
    C.forEach((c, k) => {
      let m = -1,
        ba = 0;
      for (let i = 0; i < 72; i++) {
        const a = (i * PI) / 36,
          x = c[0] + cos(a) * A[k] * 0.98,
          y = c[1] + sin(a) * A[k] * 0.98,
          l = F(x, y) - (n > 1 && C.some((o, j) => j !== k && Math.hypot(x - o[0], y - o[1]) < A[j] * 1.25) ? 9 : 0);
        if (l > m) {
          m = l;
          ba = a;
        }
      }
      const d = mix(R[k], A[k] * lob(ba, k), 0.55);
      B(c[0] + cos(ba) * d, c[1] + sin(ba) * d);
    });
    return { v, f, bolts, br: cl(sm * 0.045, 0.45, 1) };
  };
  const cap = (s, n) => sqrt(max(1 - pow(abs(s), n), 0)),
    P = (k, n, d, a, b) => ({ k, n, d, a, b });
  const S = [
    {
      id: 'dome',
      n: 'Dome',
      g: 'Round lump',
      q: 'A round or oval bulge',
      src: 'Seen on the first wall',
      grip: 'Sloper; small ones are footholds',
      see: 'Round or oval, with no ridges and no bowl',
      p: [P('L', 'Length', 30, 5, 90), P('W', 'Width', 28, 5, 90), P('H', 'Thickness', 13, 2, 40)],
      make: (p) =>
        field(
          (a) => 1 / Math.hypot(cos(a) / (p.L / 2), sin(a) / (p.W / 2)),
          (x, y, q) => p.H * pow(1 - pow(q, 2.2), 1 / 2),
        ),
    },
    {
      id: 'shield',
      n: 'Shield',
      g: 'Round lump',
      q: 'Flat on top, rounded point below',
      src: 'Seen on the first wall',
      grip: 'Small jug, foothold',
      see: 'Flat top, rounded point at the bottom, often one or two small screw holes near the bolt',
      p: [P('L', 'Length', 17, 6, 50), P('W', 'Height', 14, 6, 50), P('H', 'Thickness', 8, 2, 25)],
      make: (p) =>
        field(
          (a) => {
            const c = cos(a),
              s = sin(a);
            return s > 0
              ? 1 / pow(pow(abs(c) / (p.L / 2), 4) + pow(s / (p.W * 0.4), 4), 1 / 4)
              : 1 / pow(pow(abs(c) / (p.L / 2), 1.9) + pow(-s / (p.W * 0.6), 1.9), 1 / 1.9);
          },
          (x, y, q) => p.H * (1 + (0.35 * y) / p.W) * pow(1 - pow(q, 3), 1 / 2),
        ),
    },
    {
      id: 'dish',
      n: 'Dished disc',
      g: 'Bowl',
      q: 'A pit in a round block',
      src: 'Seen on the first wall',
      grip: 'Jug: hold the rim of the bowl',
      see: 'A large round block with a clear bowl in it',
      p: [
        P('L', 'Length', 50, 15, 100),
        P('W', 'Width', 46, 15, 100),
        P('H', 'Thickness', 18, 5, 40),
        P('r', 'Bowl size', 56, 30, 75),
        P('d', 'Bowl depth', 9, 2, 20),
      ],
      make: (p) => {
        const R = ((min(p.L, p.W) / 2) * p.r) / 100;
        return field(
          (a) => 1 / Math.hypot(cos(a) / (p.L / 2), sin(a) / (p.W / 2)),
          (x, y, q) => {
            const z = p.H * pow(1 - pow(q, 3.4), 1 / 2.2),
              d = Math.hypot(x, y - p.W * 0.1) / R;
            return z - min(p.d, p.H * 0.85) * (d < 1.15 ? pow(1 - pow(d / 1.15, 2.4), 1.6) : 0);
          },
          80,
          180,
        );
      },
    },
    {
      id: 'cut',
      n: 'Cut disc',
      g: 'One edge',
      q: 'Thick and bulging, like a disc with a slice cut off',
      src: 'Two project photos + product photo (360Holds Ghost 626-DT, sold as a jug)',
      grip: 'Jug: hook the textured edge of the cut, or stand on it; the glossy faces are slippery',
      see: 'A disc with a slice cut off. The cut face curves inward, the highest point is right at the cut edge, and the surface slopes down everywhere else. Often dual texture: glossy body, pale textured cut. Outlines run from round to square. Some are fully matte with small round bumps on the cut face, usually the small ones. Cut angle: negative leans out, positive undercuts. Cut inward curve: negative bulges out',
      ct: '#aeb4bd',
      gloss: 1,
      vs: [
        { n: 'Square version', p: { L: 100, W: 88, H: 34, q: 100, b: 26, r: -14, k: 42 } },
        {
          n: 'Bumpy half disc',
          p: { L: 12, W: 10.9, H: 5.5, v: 38, b: 1.0, r: -2.0, u: 1, a: 13, k: 42, m: 100, n: 9 },
        },
        {
          n: 'Bumpy triangle',
          p: { L: 12, W: 14.2, H: 5.5, v: 46, b: -0.3, r: -0.8, u: 28, a: 16, k: 42, m: 100, n: 9 },
        },
        {
          n: 'Bumpy teardrop',
          p: { L: 12, W: 8.9, H: 5.5, v: 45, b: -0.5, r: -0.8, u: 37, a: -27, k: 42, m: 100, n: 9 },
        },
      ],
      p: [
        P('L', 'Width', 84, 6, 180),
        P('W', 'Height (before the cut)', 84, 6, 180),
        P('H', 'Thickness', 18, 2, 60),
        P('v', 'Amount cut off %', 24, 5, 50),
        P('q', 'Round to square %', 0, 0, 100),
        P('b', 'Cut inward curve', 4, -20, 45),
        P('r', 'Cut angle', 2, -25, 15),
        P('k', 'Top ridge length %', 42, 10, 90),
        P('u', 'Bottom taper %', 0, 0, 100),
        P('a', 'Lowest point offset %', 0, -60, 60),
        P('m', 'Matte %', 0, 0, 100),
        P('n', 'Cut bumps % of width', 0, 0, 16),
      ],
      make: (o) => {
        const p = { ...o, W: o.W * (1 - ((1 - o.q / 100) * o.v) / 100) },
          N = p.only ? 10 : 40,
          M = p.only ? 4 : p.n ? 40 : 10,
          ns = p.only ? 40 : p.n ? 180 : 80,
          Q = p.q / 100,
          cc = 1 - (2 * p.v) / 100,
          rb = p.W / (1 + cc),
          yc = -p.W / 2 + rb,
          kc = sqrt(1 - cc * cc),
          ap = p.W / 2 - p.b,
          kr = p.k / 100,
          sm = (a, b, w) => {
            const h = cl(0.5 + (0.5 * (b - a)) / w, 0, 1);
            return mix(b, a, h) - w * h * (1 - h);
          },
          m = sweep({
            L: p.L,
            ns,
            sec: (s) => {
              const a = min(abs(s), 1),
                k = 0.04 + 0.96 * pow(1 - pow(a, 2.7), 0.5),
                arc = rb * sqrt(max(1 - a * a, 0)),
                T = mix(
                  min(yc + arc, sm(yc + arc, p.W / 2 - p.b * max(0, 1 - pow(a / kc, 2)), rb * 0.16)),
                  p.W / 2 - p.b * (1 - a * a) - p.W * 0.1 * pow(a, 14),
                  Q,
                ),
                Br = yc - arc,
                Bq = -p.W / 2 + p.W * 0.09 * pow(a, 9) + p.W * 0.03 * a * a,
                B = mix(Br, Bq, Q),
                side = min(1.4, (1 - a) / (1 - kr) + 0.2) * pow(max(1 - pow(a, 24), 0), 0.5) + 0.01,
                o = [];
              const Z = (t) => {
                const y = mix(B, T, t),
                  dy = y - ap,
                  e = dy / rb,
                  f = (ap - yc) / rb,
                  A = a * a + e * e,
                  BB = f * e,
                  CC = f * f - 1,
                  q0 = A < 1e-9 ? 0 : A / (-BB + sqrt(max(BB * BB - A * CC, 0))),
                  r = p.H * pow(max(0, 1 - pow(min(1, q0), 2.6)), 0.6) * (1 - (0.3 * max(0, t - 0.92)) / 0.08),
                  q =
                    p.H *
                    max(0.0, sm(sm(1.02 * pow(t, 0.9), side, 0.22), 1, 0.1)) *
                    (1 - (0.12 * max(0, t - 0.95)) / 0.05);
                return mix(r, q, Q);
              };
              for (let i = 0; i <= N; i++) {
                const t = i / N;
                o.push([mix(B, T, t), i ? Z(t) : 0]);
              }
              const z = o[N][1],
                d = p.r < 0 ? p.r * min(1, z / p.H) : min(p.r, (T - B) * 0.5);
              for (let i = 1; i <= M; i++) {
                const t = i / M;
                o.push([T - d * (p.r < 0 ? pow(t, 1.5) : sin((PI / 2) * t)), z * (1 - t)]);
              }
              return o;
            },
          });
        const W = N + M + 1,
          v = m.v,
          mid = (ns / 2) * W,
          Dm = v[mid + N][1] - v[mid][1],
          fs = (i) => sin(-PI / 2 + (PI * i) / ns);
        for (let i = 0; i <= ns; i++) {
          const s = fs(i),
            T = v[i * W + N][1],
            as = min(1, (sqrt(s * s + 0.05) - 0.2236) / 0.8011),
            q = pow((1 - as + 1e-4) / (1 + as + 1e-4), (0.5 * p.u) / 100);
          for (let j = 0; j < N; j++) {
            const o = v[i * W + j],
              d = (T - o[1]) * q;
            o[1] = T - d;
            o[0] += (((p.a / 100) * 0.95 * p.L) / 2) * (1 - s * s) * min(1.2, d / Dm);
          }
        }
        if (p.n && !p.only) {
          const g = max((p.n / 100) * p.L, p.L / 26),
            h = g * 0.866;
          for (let i = 1; i < ns; i++) {
            const e = v[i * W + N],
              D = e[2];
            for (let j = 1; j < M; j++) {
              const o = v[i * W + N + j],
                x = o[0],
                z = o[2];
              let b = 0;
              const r0 = Math.round(z / h);
              for (let r = r0 - 1; r <= r0 + 1; r++) {
                const sh = (r & 1) * 0.5,
                  cx = (Math.round(x / g - sh) + sh) * g,
                  d = Math.hypot(x - cx, z - r * h) / (g * 0.56);
                b = max(b, sqrt(max(0, 1 - d * d)));
              }
              const t = (D - z) / g;
              o[1] += g * 0.3 * b * cl(t / 0.35, 0, 1) * cl((p.L / 2 - abs(x)) / (g * 0.6), 0, 1);
            }
          }
        }
        if (p.only) {
          const o = [];
          for (let i = 0; i <= ns; i++) {
            let y = -1e9;
            for (let j = N; j < W; j++) y = max(y, v[i * W + j][1]);
            o.push([v[i * W][0] * 0 + v[i * W + N][0], y]);
          }
          for (let i = ns; i >= 0; i--) o.push([v[i * W][0], v[i * W][1]]);
          return { outline: o };
        }
        if (p.L < 40) {
          const A = v[mid + ((N * 0.64) | 0)],
            B = v[mid + ((N * 0.64) | 0) + 2],
            C = v[mid + 4 * W + ((N * 0.64) | 0)],
            U = [0, 1, 2].map((k) => C[k] - A[k]),
            V = [0, 1, 2].map((k) => B[k] - A[k]),
            q = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]],
            l = Math.hypot(...q) * (q[2] < 0 ? -1 : 1);
          m.bolt = [[...A], q.map((x) => x / l)];
          m.br = min(0.75, p.L / 17);
        }
        m.matte = p.m / 100;
        if (p.m < 50)
          m.tint = v.map(
            (_, i) => i < (ns + 1) * W && i % W >= N - 1 && abs(((i / W) | 0) / (ns / 2) - 1) < mix(kc + 0.02, 2, Q),
          );
        return m;
      },
    },
    {
      id: 'ring',
      n: 'Ring',
      g: 'Through-hole',
      q: 'One to three holes through to the wall',
      src: 'Project photo',
      grip: 'A hole that fits one or two fingers is a pocket; one that fits the whole hand is a jug. The volcano rim is steep and easiest to hold',
      see: 'A hole goes right through to the wall. It can be large or small, centred or off to one side. Some are openwork with two or three uneven holes framed by thick bars, with corners sticking out. Two profiles: doughnut (highest halfway, smooth) and volcano (rises from the outside to the hole, rolls over a rounded lip, then drops steeply in). The rim often has chalk',
      vs: [
        { n: 'Volcano', p: { L: 46, W: 54, H: 24, r: 9, x: 22, y: 24, t: 45, m: 100, e: 5 } },
        { n: 'With corners', p: { L: 36, W: 34, H: 10, r: 16, t: 45, m: 70, e: 3.5, c: 60, s: 4 } },
        { n: 'Two holes', p: { L: 54, W: 36, H: 11, r: 17, t: 80, m: 65, e: 3.5, n: 2, q: 25, c: 55, s: 5 } },
        { n: 'Three holes', p: { L: 40, W: 38, H: 8, r: 14, t: 80, m: 45, e: 3, n: 3, q: 50, c: 20, s: 3 } },
      ],
      p: [
        P('L', 'Width', 42, 15, 100),
        P('W', 'Height', 42, 15, 100),
        P('H', 'Thickness', 13, 4, 35),
        P('r', 'Hole diameter', 18, 4, 60),
        P('x', 'Hole left/right %', 0, -60, 60),
        P('y', 'Hole up/down %', 0, -60, 60),
        P('t', 'Outline irregularity %', 0, 0, 100),
        P('m', 'Volcano amount %', 0, 0, 100),
        P('e', 'Rim radius', 5, 1, 12),
        P('n', 'Holes', 1, 1, 3),
        P('q', 'Hole size variation %', 40, 0, 100),
        P('c', 'Corners sticking out %', 0, 0, 100),
        P('s', 'Variation', 1, 1, 30),
      ],
      make: (p) => {
        if (p.n >= 1.5 || p.c > 0) return lattice(p);
        const v = [],
          f = [],
          n = 120,
          m = 48,
          h = min(p.r, min(p.L, p.W) * 0.8) / 2,
          fx = (p.x / 100) * (p.L / 2 - h),
          fy = (p.y / 100) * (p.W / 2 - h),
          w = p.t / 100;
        for (let i = 0; i < n; i++) {
          const a = (2 * PI * i) / n,
            c = cos(a),
            d = sin(a),
            q = 1 + w * (0.1 * cos(3 * a - 1.1) + 0.07 * cos(2 * a - 1.9)),
            O = [((c * p.L) / 2) * q, ((d * p.W) / 2) * q],
            I = [fx + c * h, fy + d * h],
            g = Math.hypot(O[0] - I[0], O[1] - I[1]);
          const V = p.m / 100,
            e = min(p.e, g * 0.5, p.H * 0.8),
            c1 = 1 - (e * 1.12) / g;
          for (let j = 0; j <= m; j++) {
            const o = j <= m / 2,
              x = o ? 1 - cos((PI * j) / m) : (j - m / 2) / (m / 2),
              b = sin((PI / 2) * x),
              ud = o ? 0.5 * x : mix(0.5, 1, b),
              zd =
                p.H * pow(max(0, 1 - pow(o ? 1 - x : b, 2)), 0.75) * min(1, 0.72 + (0.28 * g) / (min(p.L, p.W) * 0.35)),
              w = min(1, x / 0.6),
              q = (PI / 2) * 0.93 * w,
              k = max(0, (x - 0.6) / 0.4),
              uv = o ? c1 * x : mix(c1 + (e * sin(q)) / g, 1, k),
              zv = o ? p.H * (1 - pow(1 - x, 1.8)) : mix(p.H - e * (1 - cos(q)), 0, k),
              u = mix(ud, uv, V);
            v.push([mix(O[0], I[0], u), mix(O[1], I[1], u), mix(zd, zv, V)]);
          }
        }
        for (let i = 0; i < n; i++)
          for (let j = 0; j < m; j++) {
            const a = i * (m + 1) + j,
              b = ((i + 1) % n) * (m + 1) + j;
            f.push([a, b, b + 1], [a, b + 1, a + 1]);
          }
        return { v, f };
      },
    },
    {
      id: 'jug',
      n: 'Jug',
      g: 'One edge',
      q: 'The edge is a thick rounded lip with a groove behind it',
      src: 'Product photo (front and side profile of Atomik System Jug #1)',
      grip: 'Hook the fingers behind the lip and pull toward whichever way it faces; mounted facing down it is an undercling',
      see: 'From the front, an oval bulge with a bolt hole slightly below the middle. The top edge is a thick rounded lip with a groove between lip and wall; from the opposite side the groove is hidden and only the bulge shows. The shadow is an important cue: the lip stands off the wall, so its shadow is wide and hugs the edge. The lip often has chalk',
      p: [
        P('L', 'Length', 22, 8, 60),
        P('W', 'Height', 14, 6, 40),
        P('H', 'Thickness', 11.5, 4, 30),
        P('r', 'Groove depth %', 30, 15, 70),
        P('b', 'Overall bend', 0, -20, 20),
        P('u', 'Round to shield %', 0, 0, 100),
      ],
      vs: [
        { n: 'Small, shield-shaped', p: { L: 20, W: 19, H: 10, r: 30, u: 100 } },
        { n: 'Large, curved', p: { L: 60, W: 24, H: 20, r: 35, b: -6, u: 55 } },
      ],
      make: (p) => {
        const t = 1 - p.r / 100,
          S = smooth(
            [
              [0, 0],
              [0.02, 0.2],
              [0.1, 0.48],
              [0.26, 0.68],
              [0.48, 0.84],
              [0.7, 0.97],
              [0.86, 1],
              [0.97, 0.9],
              [1, 0.72],
              [mix(1, t, 0.25), 0.52],
              [mix(1, t, 0.8), 0.37],
              [t, 0.2],
              [t - 0.03, 0],
            ],
            6,
          );
        const m = sweep({
          L: p.L,
          ns: 56,
          sec: (s) => {
            const k = 0.02 + 0.98 * pow(max(1 - pow(abs(s), 2.2), 0), 0.62),
              q = 0.02 + 0.98 * pow(max(1 - pow(abs(s), 2.8), 0), 0.45);
            const U = p.u / 100,
              a = min(abs(s), 1),
              kt = mix(k, 0.02 + 0.98 * pow(max(1 - pow(a, 4.5), 0), 0.3), U),
              kb = mix(k, 0.02 + 0.98 * pow(max(1 - pow(a, 1.9), 0), 0.6), U);
            return S.map(([y, z]) => [(y - 0.46) * p.W * (y > 0.46 ? kt : kb) + p.b * (0.5 - s * s), z * p.H * q]);
          },
        });
        const l = Math.hypot(0.22 * p.W, 0.14 * p.H);
        m.bolt = [
          [0, -0.04 * p.W + p.b * 0.5, 0.8 * p.H],
          [0, (-0.14 * p.H) / l, (0.22 * p.W) / l],
        ];
        return m;
      },
    },
    {
      id: 'scoop',
      n: 'Angled cup',
      g: 'Bowl',
      q: 'Like a cup cut at an angle, opening outward',
      src: 'Two project photos',
      grip: 'Jug: reach into the bowl and hook the thin outer lip; the lip can also be pinched, and the bowl takes a foot',
      see: 'Like a cup or trumpet cut at an angle: base on the wall, smooth cone body, a tilted oval opening hollowed into a bowl. One end of the rim is near the wall, the other reaches out furthest',
      p: [
        P('L', 'Base height', 68, 20, 130),
        P('W', 'Base width', 53, 20, 120),
        P('H', 'Depth', 48, 10, 80),
        P('z', 'Near end to wall', 7, 1, 40),
        P('y', 'Opening length', 48, 15, 120),
        P('n', 'Opening width', 41, 10, 100),
        P('o', 'Opening offset', 11, -40, 40),
        P('d', 'Bowl depth', 12, 0, 40),
        P('g', 'Body bulge %', 18, -30, 60),
        P('c', 'Lower end taper %', 43, 0, 80),
      ],
      make: (p) => {
        const n = p.lo ? 28 : 96,
          ns = p.lo ? 3 : 14,
          nb = p.lo ? 4 : 18,
          v = [],
          f = [],
          tint = [],
          T = [p.o + p.y / 2, min(p.z, p.H)],
          B = [p.o - p.y / 2, p.H],
          c = [(T[0] + B[0]) / 2, (T[1] + B[1]) / 2],
          u = [(T[0] - B[0]) / 2, (T[1] - B[1]) / 2],
          l = Math.hypot(...u) || 1,
          N = [(u[1] / l) * -1, u[0] / l],
          dz = (h) => {
            const a = (p.d * u[0]) / l,
              m = max(0.1, h * p.H - 1);
            return m / pow(pow(m, 3) + pow(a, 3), 1 / 3);
          },
          rim = (a, k, e) => [
            ((cos(a) * p.n) / 2) * k,
            c[0] + sin(a) * u[0] * k + N[0] * e,
            c[1] + sin(a) * u[1] * k + N[1] * e,
          ],
          base = (a) => [((cos(a) * p.W) / 2) * (1 - (p.c / 100) * pow(max(0, -sin(a)), 1.5)), (sin(a) * p.L) / 2, 0],
          ring = (g) => {
            for (let i = 0; i < n; i++) {
              const q = g((2 * PI * i) / n);
              q[2] = max(0.3, q[2]);
              v.push(q);
            }
          },
          th = min(0.9, p.n * 0.04) / (p.n / 2);
        for (let i = 0; i < n; i++) v.push(base((2 * PI * i) / n));
        for (let j = 0; j <= ns; j++) {
          const t = j / ns;
          ring((a) => {
            const A = base(a),
              R = rim(a, 1, -0.35),
              b = 1 + (p.g / 100) * sin(PI * t) * 0.6;
            return [mix(A[0], R[0], t) * b, mix(A[1], R[1], t) + ((b - 1) * sin(a) * p.L) / 2, mix(A[2], R[2], t)];
          });
        }
        ring((a) => rim(a, 1 - th * 0.3, 0));
        ring((a) => rim(a, 1 - th, 0));
        const s = ns + 3;
        for (let j = 1; j < nb; j++) {
          const q = (1 - j / nb) * (1 - th);
          ring((a) => {
            const h = (c[1] + sin(a) * u[1] * q) / p.H;
            return rim(a, q, -p.d * dz(h) * pow(1 - pow(q / (1 - th), 2.2), 0.8));
          });
        }
        const R = s + nb;
        for (let j = 0; j < R - 1; j++)
          for (let i = 0; i < n; i++) {
            const a = j * n + i,
              b = j * n + ((i + 1) % n);
            f.push([a, b, b + n], [a, b + n, a + n]);
            if (j >= s) tint.push(f.length - 2, f.length - 1);
          }
        const z = rim(0, 0, -p.d * dz(c[1] / p.H));
        z[2] = max(0.3, z[2]);
        v.push(z);
        for (let i = 0; i < n; i++) {
          f.push([(R - 1) * n + i, (R - 1) * n + ((i + 1) % n), v.length - 1]);
          tint.push(f.length - 1);
        }
        return { v, f, mouth: tint };
      },
    },
    {
      id: 'phone',
      n: 'Handset',
      g: 'Long or curved',
      q: 'Like a telephone handset, middle off the wall',
      src: 'Project photo',
      grip: 'Jug: the whole hand goes through and around the bar; works as a straight pull, side pull or undercling',
      see: 'Like a telephone handset: the middle arches off the wall with a gap and shadow underneath; a foot on the wall at each end, each with a bolt hole',
      p: [
        P('L', 'Length', 34, 15, 80),
        P('W', 'Bar thickness', 6.5, 3, 14),
        P('m', 'Foot width', 9.5, 4, 24),
        P('H', 'Arch height', 13, 7, 35),
        P('b', 'Sideways bend', 0, -15, 15),
      ],
      make: (p) => {
        const n = 90,
          m = 28,
          v = [],
          f = [],
          t = p.W * 0.92,
          Z = p.H - t / 2,
          at = (s) => [
            (p.L / 2) * 0.8 * Math.sign(s) * pow(min(abs(s), 1.25), 0.94),
            p.b * (1 - s * s),
            Z * (1 - pow(abs(s), 2.9)),
          ],
          fr = (s) => {
            const a = at(s - 0.004),
              b = at(s + 0.004),
              d = b.map((q, i) => q - a[i]),
              l = Math.hypot(d[0], d[2]);
            return [-d[2] / l, 0, d[0] / l];
          },
          wd = (s) => mix(p.W, p.m, pow(min(abs(s), 1), 2.6)) / 2,
          th = (s) => (t / 2) * (1 + 0.3 * pow(min(abs(s), 1), 2));
        for (let i = 0; i <= n; i++) {
          const s = 1.3 * ((2 * i) / n - 1),
            c = at(s),
            N = fr(s);
          for (let j = 0; j < m; j++) {
            const a = (2 * PI * j) / m,
              y = cos(a) * wd(s),
              h = sin(a) * th(s);
            v.push([c[0] + N[0] * h, c[1] + y, max(0, c[2] + N[2] * h)]);
          }
        }
        for (let i = 0; i < n; i++)
          for (let j = 0; j < m; j++) {
            const a = i * m + j,
              b = i * m + ((j + 1) % m);
            for (const t of [
              [a, b, b + m],
              [a, b + m, a + m],
            ])
              if (t.some((q) => v[q][2] > 0)) f.push(t);
          }
        return {
          v,
          f,
          bolts: [-0.74, 0.74].map((s) => {
            const c = at(s),
              N = fr(s);
            return [c.map((q, i) => q + N[i] * th(s)), N];
          }),
        };
      },
    },
    {
      id: 'crimp',
      n: 'Crimp',
      g: 'One edge',
      q: 'Thin, like a slice; the edge can be straight, concave or convex',
      src: 'Project photo',
      grip: 'Crimp: fingertips on the narrow shelf along the top edge, thumb over the fingers or against the lower edge; also a foothold. Scaled up, the shelf gets deep enough for all fingers or even the whole hand',
      see: 'A small wedge, thick at one side and thin at the other. The thickest part is along the gripping edge, with a narrow shelf on top, and the front slopes down to a thin bottom. The gripping edge can be straight, concave or convex, the ends pointed or round; often two screw holes. Small ones are under 20 cm, and the same shape also exists scaled up into a large hold',
      vs: [
        { n: 'Half moon', p: { L: 10, W: 4.0, H: 2.2, b: 0.4, e: 53, a: -28 } },
        { n: 'Banana', p: { L: 10, W: 2.8, H: 2.2, b: 2.2, e: 1, a: -5 } },
        { n: 'Bean', p: { L: 10, W: 7.2, H: 2.2, b: -1.3, e: 54, a: -9 } },
        { n: 'Spindle', p: { L: 10, W: 4.7, H: 2.2, b: -1.0, e: 38, a: 8 } },
        { n: 'Enlarged half moon', p: { L: 10, W: 4.0, H: 2.2, b: 0.4, e: 53, a: -28, z: 6 } },
      ],
      p: [
        P('L', 'Length', 11, 4, 25),
        P('W', 'Width', 4.5, 1.5, 12),
        P('H', 'Shelf depth', 2.5, 0.8, 6),
        P('b', 'Gripping edge inward curve', 0, -5, 8),
        P('e', 'End sharpness %', 45, 0, 100),
        P('a', 'Lean to one end %', 0, -60, 60),
        P('j', 'Undercut depth', 0.3, -1, 1.5),
        P('o', 'Edge radius', 0.4, 0.1, 1.5),
        P('q', 'Front bulge %', 35, 0, 100),
        P('z', 'Overall scale ×', 1, 1, 12),
      ],
      make: (o0) => {
        const p = { ...o0 };
        if (p.z > 1) for (const k of ['L', 'W', 'H', 'b', 'j', 'o']) p[k] *= p.z;
        const ex = mix(0.34, 1.05, p.e / 100),
          A = (p.a / 100) * 0.75,
          sk = (s) => {
            const u = s - A * (1 - s * s) * 0.6;
            return cl(u, -1, 1);
          },
          DD = p.W * 0.34 * pow(1 - p.e / 100, 0.8),
          cp = (s) => pow(max(0, 1 - pow(abs(s), 5)), 0.5),
          wd = (s) => DD * cp(s) + (p.W - DD) * pow(max(0, 1 - pow(abs(sk(s)), 2.1)), ex),
          top = (s) => p.b * s * s - (p.b > 0 ? p.b * 0.35 : p.b * 0.65) + p.W * 0.5 - DD * (1 - cp(s)),
          hk = (s) => pow(max(0, wd(s) / p.W), 0.5) * 0.8 + 0.2 * pow(max(0, 1 - s * s), 0.5);
        if (p.only) {
          const o = [];
          for (let i = 0; i <= 40; i++) {
            const s = sin(-PI / 2 + (PI * i) / 40);
            o.push([(s * p.L) / 2, top(s)]);
          }
          for (let i = 40; i >= 0; i--) {
            const s = sin(-PI / 2 + (PI * i) / 40);
            o.push([(s * p.L) / 2, top(s) - wd(s)]);
          }
          return { outline: o };
        }
        const zf = (t, h) => h * (0.13 + 0.87 * (1 - pow(1 - t, mix(1, 2.8, p.q / 100)))),
          N = 22,
          sec = (s) => {
            const w = max(0.01, wd(s)),
              T = top(s),
              B = T - w,
              h = max(0.01, p.H * hk(s)),
              r = min(p.o, w * 0.3, h * 0.45),
              jj = max(-w * 0.4, min(p.j * hk(s), w * 0.45)),
              t1 = 1 - r / w,
              z1 = zf(t1, h),
              sl = Math.atan((z1 - zf(t1 - 0.03, h)) / (0.03 * w)),
              o = [[B, 0]];
            for (let i = 0; i <= N; i++) {
              const t = (t1 * i) / N;
              o.push([B + w * t, zf(t, h) * (i ? 1 : 0.75)]);
            }
            const dr = min(z1 * 0.85, (r * cos(sl)) / (1 - sin(min(sl, 1.3))));
            for (let i = 1; i <= 8; i++) {
              const q = mix(sl, PI / 2, i / 8);
              o.push([T - r + (r * (sin(q) - sin(sl))) / (1 - sin(sl) + 1e-6), z1 - dr * (1 - cos(q) / cos(sl))]);
            }
            for (let i = 1; i <= 6; i++) {
              const q = i / 6;
              o.push([T - jj * q, (z1 - dr) * (1 - q)]);
            }
            return o;
          };
        const m = sweep({ L: p.L, ns: 72, sec }),
          bt = (s) => {
            const F = (s, y) => {
                const w = wd(s);
                return zf(cl((y - top(s) + w) / w, 0, 1), p.H * hk(s));
              },
              y = top(s) - wd(s) * 0.5,
              d = 0.02,
              e = 0.02 * p.W,
              gx = (F(s + d, y) - F(s - d, y)) / (d * p.L),
              gy = (F(s, y + e) - F(s, y - e)) / (2 * e),
              l = Math.hypot(1, gx, gy);
            return [
              [(s * p.L) / 2, y, F(s, y)],
              [-gx / l, -gy / l, 1 / l],
            ];
          };
        if (p.L > 6 && p.W > 2.4) {
          m.bolts = [bt(A * 0.45 - 0.3), bt(A * 0.45 + 0.3)];
          m.br = min(0.9, max(0.42, p.L / 70));
        }
        const ys = m.v.map((q) => q[1]),
          c = (max(...ys) + min(...ys)) / 2;
        for (const q of m.v) q[1] -= c;
        for (const b of m.bolts || []) b[0][1] -= c;
        return m;
      },
    },
    {
      id: 'fin',
      n: 'Fin',
      g: 'Long or curved',
      q: 'Very narrow, sticks out a lot',
      src: 'Confirmed to exist; no photo yet, so form and size are guesses',
      grip: 'Pinch, side pull',
      see: 'Very narrow but sticks out a lot, with a long wide shadow',
      p: [P('L', 'Length', 45, 15, 90), P('W', 'Width', 9, 4, 20), P('H', 'Depth', 19, 6, 40)],
      make: (p) =>
        loft({
          L: p.L,
          wr: (s) => (p.W / 2) * cap(s, 4),
          h: (s) => p.H * pow(max(1 - pow(abs(s), 2.4), 0), 0.7) + 0.6,
          e: 1.5,
        }),
    },
    {
      id: 'bone',
      n: 'Bone',
      g: 'Long or curved',
      q: 'Wide ends, narrow middle, straight',
      src: 'Seen on the first wall',
      grip: 'Pinch the middle, or hold either end',
      see: 'Round and wide at both ends, narrow in the middle, straight centre line',
      p: [
        P('L', 'Length', 40, 15, 80),
        P('W', 'End width', 15.5, 6, 35),
        P('m', 'Neck width', 10, 3, 30),
        P('H', 'Thickness', 7, 3, 20),
      ],
      make: (p) => {
        const g = (s) => mix(p.m, p.W * 1.18, pow(sin((PI / 2) * min(abs(s) / 0.8, 1)), 2)) / 2;
        return loft({ L: p.L, wr: (s) => g(s) * cap(s, 4.8), h: (s) => p.H * (1 - 0.2 * s * s), e: 3.2 });
      },
    },
    {
      id: 'bowbone',
      n: 'Bowed bone',
      g: 'Long or curved',
      q: 'Wide ends, narrow middle, both ends swept to the same side',
      src: 'Seen on the first wall',
      grip: 'Pinch the middle, or side pull',
      see: 'Like a bone, but both ends sweep to the same side; high in the middle, low at the ends',
      p: [
        P('L', 'Length', 48, 20, 90),
        P('W', 'End width', 17, 8, 35),
        P('m', 'Neck width', 7, 3, 20),
        P('H', 'Thickness', 13, 4, 25),
        P('b', 'Bow', 6.5, 0, 18),
      ],
      make: (p) => {
        const g = (s) => mix(p.m, p.W * 1.15, pow(sin((PI / 2) * min(abs(s) / 0.68, 1)), 2)) / 2;
        return loft({
          L: p.L,
          c: (s) => p.b * (1 - s * s),
          wr: (s) => g(s) * cap(s, 4) * 1.12,
          wl: (s) => g(s) * cap(s, 2.6) * 0.95,
          h: (s) => p.H * (1 - 0.7 * s * s),
          e: 2.3,
          k: 0.3,
        });
      },
    },
    {
      id: 'arch',
      n: 'Arch bar',
      g: 'Long or curved',
      q: 'Flat square ends, raised middle',
      src: 'Seen on the first wall',
      grip: 'Pinch, sloper',
      see: 'Flat square ends with a small hole in the end face, raised middle; the sides look straight from an angle',
      p: [
        P('L', 'Length', 47, 15, 90),
        P('W', 'End width', 15.4, 6, 35),
        P('m', 'Middle width', 9.4, 4, 30),
        P('H', 'Arch height', 8, 3, 25),
      ],
      make: (p) =>
        loft({
          L: p.L,
          wr: (s) => mix(p.m, p.W, pow(abs(s), 2.2)) / 2,
          h: (s) => 2 + (p.H - 2) * (1 - s * s),
          e: 2.6,
          sq: true,
        }),
    },
    {
      id: 'stub',
      n: 'Cone stub',
      g: 'Cylinder',
      q: 'Stands out from the wall, thinner toward the end',
      src: 'Project photo',
      grip: 'Hug the thin end or press its round rim with both hands; pinch it from the side',
      see: 'Wide end on the wall, thin end straight out, with a flat round end face; a small hole in the side',
      p: [
        P('H', 'Depth', 48, 15, 100),
        P('W', 'Wide end diameter', 36, 12, 70),
        P('m', 'Thin end diameter', 24, 8, 50),
        P('b', 'Upward bend', 0, -25, 25),
      ],
      make: (p) => {
        const n = 40,
          m = 48,
          v = [],
          f = [],
          R = (u) => (p.m + (p.W - p.m) * pow(1 - u, 1.45)) / 2,
          S = [];
        for (let i = 0; i <= n; i++) S.push([(0.96 * i) / n, 1]);
        S.push([0.982, 0.985], [0.995, 0.95], [1, 0.9]);
        S.forEach(([u, k], i) => {
          const e = i < 4 ? 1 - 0.05 * pow(1 - i / 4, 2) : 1;
          for (let j = 0; j < m; j++) {
            const a = (2 * PI * j) / m;
            v.push([cos(a) * R(u) * k * e, sin(a) * R(u) * k * e + p.b * u * u, u * p.H]);
          }
        });
        const r = S.length;
        for (let i = 0; i < r - 1; i++)
          for (let j = 0; j < m; j++) {
            const a = i * m + j,
              b = i * m + ((j + 1) % m);
            f.push([a, b, b + m], [a, b + m, a + m]);
          }
        const o = v.length;
        for (let j = 0; j < m; j++) v.push([...v[(r - 1) * m + j]]);
        v.push([0, p.b, p.H]);
        for (let j = 0; j < m; j++) f.push([o + j, o + ((j + 1) % m), o + m]);
        const u = 0.5,
          g = (R(0.52) - R(0.48)) / (0.04 * p.H) - (p.b * 2 * u) / p.H,
          l = Math.hypot(1, g);
        return {
          v,
          f,
          bolt: [
            [0, -R(u) + p.b * u * u, u * p.H],
            [0, -1 / l, -g / l],
          ],
        };
      },
    },
    {
      id: 'sausage',
      n: 'Smooth strip',
      g: 'Long or curved',
      q: 'Smooth strip of uneven thickness',
      src: 'Seen on the first wall',
      grip: 'Sloper, pinch; mounted vertically it acts as a tufa',
      see: 'A smooth strip of uneven thickness, without ridges or square ends',
      p: [
        P('L', 'Length', 60, 20, 140),
        P('W', 'Width', 21, 6, 40),
        P('H', 'Thickness', 14, 4, 30),
        P('b', 'Bend', 5, -20, 20),
      ],
      make: (p) =>
        loft({
          L: p.L,
          c: (s) => p.b * (1 - s * s) + p.W * 0.06 * sin(3.4 * s),
          wr: (s) => (p.W / 2) * (1 - 0.13 * s) * cap(s, 4),
          wl: (s) => (p.W / 2) * (1 - 0.1 * sin(4 * s + 1)) * cap(s, 3.4),
          h: (s) => p.H * (1 - 0.16 * s - 0.2 * s * s),
          e: 2.1,
        }),
    },
    {
      id: 'bar',
      n: 'Long block',
      g: 'Flat faces',
      q: 'Long, with a small tilted face on top',
      src: 'Seen on the first wall',
      grip: 'Pinch, palm press',
      see: 'Rectangular base with a small tilted face on top, five faces in all',
      p: [P('L', 'Length', 77, 20, 140), P('W', 'Width', 18, 8, 40), P('H', 'Thickness', 23, 5, 40)],
      make: (p) => {
        const x = p.L / 2,
          y = p.W / 2,
          h = p.H;
        return poly(
          [
            [-x, -y, 1.5],
            [x, -y, 1.5],
            [x, y, 1.5],
            [-x, y, 1.5],
            [-x * 0.08, -y * 0.37, h],
            [x * 0.53, -y * 0.37, h * 0.82],
            [x * 0.53, y * 0.37, h * 0.82],
            [-x * 0.08, y * 0.37, h],
          ],
          [
            [0, 1, 5, 4],
            [1, 2, 6, 5],
            [2, 3, 7, 6],
            [3, 0, 4, 7],
            [4, 5, 6, 7],
          ],
          [0, 1, 2, 3],
        );
      },
    },
    {
      id: 'boomerang',
      n: 'Boomerang',
      g: 'Flat faces',
      q: 'Two arms with a bend',
      src: 'Seen on the first wall',
      grip: 'Palm press, side pull; the inside of the bend is best',
      see: 'One long arm and one short arm, with a single highest point at the corner',
      p: [P('L', 'Long arm', 68, 25, 130), P('H', 'Thickness', 11, 4, 25), P('t', 'Wide tail %', 0, 0, 100)],
      make: (p) => {
        const k = p.L / 68,
          t = p.t / 100,
          m = (a, b) => [mix(a[0], b[0], t) * k, mix(a[1], b[1], t) * k];
        const q = [
            m([-30, 0], [-27, -25]),
            m([-38, 5], [-31, -6]),
            m([1, 1], [7, -4]),
            m([19, 68], [-8, 51]),
            m([10, 65], [-11, 50]),
            m([-13, 21], [-13, 7]),
          ].map(([x, y]) => [y - 25 * k, -x - 8 * k, 1.5]),
          c = m([-5, 21], [-10, -2]);
        q.push([c[1] - 25 * k, -c[0] - 8 * k, p.H]);
        return poly(
          q,
          [
            [0, 2, 6],
            [2, 3, 6],
            [3, 4, 6],
            [4, 5, 6],
            [5, 1, 6],
            [1, 0, 6],
          ],
          [0, 2, 3, 4, 5, 1],
        );
      },
    },
    {
      id: 'stone',
      n: 'Faceted stone',
      g: 'Flat faces',
      q: 'Small irregular stone',
      src: 'Seen on the first wall',
      grip: 'Small pinch, foothold',
      see: 'A small piece made of a few flat faces with straight edges',
      p: [
        P('L', 'Length', 15, 5, 60),
        P('W', 'Width', 13, 4, 45),
        P('H', 'Thickness', 7, 2, 25),
        P('r', 'Top face %', 45, 5, 90),
      ],
      make: (p) => {
        const b = [
            [-0.5, -0.36],
            [-0.05, -0.5],
            [0.46, -0.38],
            [0.5, 0.36],
            [-0.4, 0.5],
          ],
          r = p.r / 100,
          v = b.map(([x, y]) => [x * p.L, y * p.W, 0.8]);
        b.forEach(([x, y], i) =>
          v.push([(x * r + 0.04) * p.L, (y * r + 0.05) * p.W, p.H * [1, 0.92, 0.85, 0.95, 1][i]]),
        );
        const c = v.length;
        v.push([0.04 * p.L, 0.05 * p.W, p.H * 1.02]);
        const F = [];
        for (let i = 0; i < 5; i++) {
          const j = (i + 1) % 5;
          F.push([i, j, 5 + j, 5 + i], [5 + i, 5 + j, c]);
        }
        return poly(v, F, [0, 1, 2, 3, 4]);
      },
    },
    {
      id: 'plate',
      n: 'Flat plate',
      g: 'Flat faces',
      q: 'One flat front, thin',
      src: 'Project photo',
      grip: 'Hold or stand on the edge of the plate. Thicker plates have a better edge, and seams and steps between plates are usable too',
      see: 'The front is one flat face of even thickness with straight sides. Single plates are mostly four-sided, triangular or long. Odd outlines are built from several basic plates, and the seams usually show',
      pts: [
        [-20, -14],
        [22, -18],
        [16, 16],
        [-14, 18],
      ],
      vs: [
        {
          n: 'Triangular plate',
          p: { H: 5 },
          pts: [
            [-23, -20],
            [23, -16],
            [-2, 25],
          ],
        },
        {
          n: 'Long plate',
          p: { H: 4 },
          pts: [
            [-42, -5],
            [38, -5],
            [42, 5],
            [-38, 5],
          ],
        },
      ],
      p: [
        P('k', 'Size %', 100, 30, 300),
        P('H', 'Thickness', 5, 1, 40),
        P('b', 'Edge bevel', 0.8, 0, 6),
        P('r', 'Corner radius', 0, 0, 30),
        P('s', 'Side slope %', 6, -30, 100),
      ],
      make: (p) =>
        extrude(
          (p.pts || S.find((q) => q.id === 'plate').pts).map((q) => [(q[0] * p.k) / 100, (q[1] * p.k) / 100]),
          p.H,
          p.b,
          p.r,
          p.s / 100,
        ),
    },
    {
      id: 'moon',
      n: 'Crescent',
      g: 'One edge',
      q: 'One side straight, the other curved, narrowing at both ends',
      src: 'Seen on the first wall',
      grip: 'Edge: hold the straight side; the curved side is a sloper',
      see: 'One side straight and one curved, or both curved like a spindle; the ends narrow but are not sharp',
      p: [
        P('L', 'Length', 52, 15, 120),
        P('W', 'Width', 17, 4, 50),
        P('H', 'Thickness', 10, 3, 25),
        P('b', 'Bend', 0, -40, 25),
      ],
      make: (p) =>
        sweep({
          L: p.L,
          bow: p.b,
          sec: (s) => {
            const w = p.W * (0.1 + 0.9 * pow(max(1 - s * s, 0), 0.75)),
              h = p.H * (0.22 + 0.78 * pow(max(1 - s * s, 0), 0.6)),
              o = [[-w, 0]];
            for (let i = 1; i <= 12; i++) {
              const a = ((PI / 2) * i) / 12;
              o.push([-w * pow(cos(a), 0.9), h * pow(sin(a), 0.9)]);
            }
            o.push([0, h], [0, 0]);
            return o.map(([y, z]) => [y + p.W * 0.5, z]);
          },
        }),
    },
    {
      id: 'horn',
      n: 'Horn',
      g: 'Long or curved',
      q: 'Wide at one end, pointed at the other, two curved ridges on its back',
      src: 'Project photo',
      grip: 'Hold the raised narrow ridge near the tip: pinch its two sides or side pull. The wide end is a slope, only good for pressing or standing',
      see: 'Like an ox horn or shark fin: wide at one end, pointed at the other, curving to one side. Two curved ridges run from the wide end toward the tip without meeting and leave a narrow face between them, which is the highest part. That gives one middle face and two side faces. Often a thin screw flange around the outside',
      p: [
        P('L', 'Length', 100, 30, 180),
        P('W', 'Base width', 58, 15, 130),
        P('H', 'Depth', 26, 6, 50),
        P('b', 'Bend %', 36, -70, 70),
        P('u', 'Outer bulge %', 14, 0, 45),
        P('d', 'Base edge bulge %', 27, 0, 60),
        P('s', 'Base edge skew %', -28, -60, 60),
        P('t', 'Tip width', 42, 3, 50),
        P('k', 'Highest point position %', 70, 30, 85),
        P('w', 'Ridge width %', 20, 6, 60),
        P('c', 'Ridge landing °', 0, -60, 60),
        P('e', 'Flange width', 5, 0, 10),
      ],
      make: (p) => {
        const r = min(p.t, p.W * 0.8) / 2,
          h = p.W / 2,
          sk = (p.s / 100) * h,
          O = [],
          bz = (a, b, c, n) => {
            for (let i = 0; i < n; i++) {
              const t = i / n;
              O.push([
                (1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0],
                (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1],
              ]);
            }
          },
          A = [-h, sk],
          B = [h, -sk],
          C = [r, p.L - r],
          D = [-r, p.L - r],
          cb = (a, b, c, d) => {
            for (let i = 0; i < 60; i++) {
              const t = i / 60,
                u = 1 - t,
                w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
              O.push([0, 1].map((k) => w[0] * a[k] + w[1] * b[k] + w[2] * c[k] + w[3] * d[k]));
            }
          },
          md = (a, b, w) => {
            const x = b[0] - a[0],
              y = b[1] - a[1];
            return [(a[0] + b[0]) / 2 + y * w, (a[1] + b[1]) / 2 - x * w];
          };
        bz(A, md(A, B, p.d / 50), B, 60);
        cb(B, [B[0] + (p.L * p.u) / 130, B[1] + p.L * 0.3], [C[0] + (p.L * p.u) / 260, C[1] - p.L * 0.3], C);
        for (let i = 0; i < 24; i++) {
          const a = (PI * i) / 24;
          O.push([r * cos(a), p.L - r + r * sin(a)]);
        }
        cb(D, [D[0] - (p.L * p.u) / 500, D[1] - p.L * 0.3], [mix(A[0], D[0], 0.3), A[1] + p.L * 0.25], A);
        let Q = O;
        const N = O.length,
          sm = (q, n) => {
            for (let k = 0; k < n; k++)
              q = q.map((v, i) => {
                const a = q[(i + N - 1) % N],
                  b = q[(i + 1) % N];
                return [(a[0] + 2 * v[0] + b[0]) / 4, (a[1] + 2 * v[1] + b[1]) / 4];
              });
            return q;
          };
        Q = sm(Q, 26);
        const bend = ([x, y, z]) => {
            const t = y / p.L;
            return [x - (p.b / 100) * p.L * t * abs(t), y, z];
          },
          cy = p.L * 0.45;
        if (p.only) return { outline: Q.map((q) => bend([...q, 0])) };
        const v = [],
          f = [],
          eh = min(1.4, p.H * 0.12),
          inset = (k) =>
            Q.map((q, i) => {
              const a = Q[(i + N - 1) % N],
                b = Q[(i + 1) % N],
                x = b[0] - a[0],
                y = b[1] - a[1],
                l = Math.hypot(x, y) || 1,
                w = min(p.e, r * 0.55) + k;
              return [q[0] - (y / l) * w, q[1] + (x / l) * w];
            }),
          fix = (q) => {
            let w = q;
            for (let m = 0; m < 60; m++) {
              let bad = 0;
              w = w.map((v, i) => {
                const a = w[(i + N - 1) % N],
                  b = w[(i + 1) % N],
                  x = Q[(i + 1) % N][0] - Q[(i + N - 1) % N][0],
                  y = Q[(i + 1) % N][1] - Q[(i + N - 1) % N][1];
                if ((b[0] - a[0]) * x + (b[1] - a[1]) * y > 0 && (b[0] - v[0]) * x + (b[1] - v[1]) * y >= 0) return v;
                bad = 1;
                return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
              });
              if (!bad) break;
            }
            return w;
          },
          I = fix(inset(0)).map((q) => bend([...q, 0])),
          put = (x, y, z) => v.push(bend([x, y, z]));
        Q.forEach((q) => put(q[0], q[1], 0));
        Q.forEach((q) => put(q[0], q[1], eh));
        fix(inset(0.4)).forEach((q) => put(q[0], q[1], eh));
        for (let j = 0; j < 2; j++)
          for (let i = 0; i < N; i++) {
            const a = j * N + i,
              b = j * N + ((i + 1) % N);
            f.push([a, b, b + N], [a, b + N, a + N]);
          }
        // Inside: the left and right edges each run from the base to where the ridge lands. Each row goes left edge, left ridge, right ridge, right edge; the ridges never meet and leave a narrow face
        const an = PI / 2 + 1.6 * Math.atan(p.b / 50) + (p.c * PI) / 180,
          dx = cos(an),
          dy = sin(an);
        let E = 80,
          best = -1e9;
        for (let i = 80; i < 185; i++) {
          const d = I[i][0] * dx + I[i][1] * dy;
          if (d > best) {
            best = d;
            E = i;
          }
        }
        const path = (q, n) => {
          const c = [0];
          for (let i = 1; i < q.length; i++)
            c.push(c[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
          let k = 0;
          return Array.from({ length: n + 1 }, (_, j) => {
            const d = c[c.length - 1] * sin(((PI / 2) * j) / n);
            while (k < c.length - 2 && c[k + 1] < d) k++;
            const u = (d - c[k]) / (c[k + 1] - c[k] || 1);
            return [mix(q[k][0], q[k + 1][0], u), mix(q[k][1], q[k + 1][1], u)];
          });
        };
        const R = 80,
          LE = path([I[0], ...Array.from({ length: N - E }, (_, i) => I[N - 1 - i])], R),
          RE = path(I.slice(60, E + 1), R),
          o = v.length,
          n1 = 12,
          n2 = 14,
          W = 2 * n1 + n2,
          k = p.k / 100,
          gw = p.w / 100,
          c1 = 0.54 - gw / 2,
          c2 = 0.54 + gw / 2,
          bt = (u) => {
            const q = u * 60,
              g = min(59, q | 0),
              a = I[g],
              b = I[g + 1];
            return [mix(a[0], b[0], q - g), mix(a[1], b[1], q - g)];
          },
          bA = bt(0),
          bB = bt(1);
        for (let j = 0; j <= R; j++) {
          const l = LE[j],
            g = RE[j],
            t = sin(((PI / 2) * j) / R),
            u1 = c1 * pow(t, 1.1),
            u2 = mix(0.92, c2, pow(t, 0.75)),
            h = (p.H - eh) * (t < k ? 1 - pow(1 - t / k, 1.7) : pow(max(0, 1 - pow((t - k) / (1 - k), 2.6)), 0.6)),
            w = pow(1 - t, 3);
          for (let i = 0; i <= W; i++) {
            const u =
                i <= n1 ? (u1 * i) / n1 : i <= n1 + n2 ? mix(u1, u2, (i - n1) / n2) : mix(u2, 1, (i - n1 - n2) / n1),
              d = bt(u),
              e = i <= n1 ? i / n1 : i <= n1 + n2 ? 1 : (W - i) / n1;
            v.push([
              mix(l[0], g[0], u) + w * (d[0] - mix(bA[0], bB[0], u)),
              mix(l[1], g[1], u) + w * (d[1] - mix(bA[1], bB[1], u)),
              eh - 0.25 + h * pow(e, 0.85),
            ]);
          }
        }
        for (let j = 0; j < R; j++)
          for (let i = 0; i < W; i++) {
            const a = o + j * (W + 1) + i,
              b = a + W + 1;
            f.push([a, a + 1, b + 1], [a, b + 1, b]);
          }
        for (const q of v) q[1] -= cy;
        return { v, f };
      },
    },
    {
      id: 'flare',
      n: 'Flare',
      g: 'Round lump',
      q: 'Bulge in the middle, points flaring at the edge',
      src: 'Seen on the first wall',
      grip: 'Sloper, side pull',
      see: 'A bulge in the middle, with the edge flaring out into points like a skirt',
      p: [
        P('L', 'Length', 34, 15, 90),
        P('W', 'Width', 32, 15, 90),
        P('H', 'Thickness', 16, 5, 35),
        P('t', 'Point size %', 30, 0, 60),
      ],
      make: (p) =>
        field(
          (a) => {
            const k = 1 + (p.t / 100) * 1.1 * pow((1 + cos(3 * (a - PI / 2))) / 2, 2.5);
            return (k * 0.8) / Math.hypot(cos(a) / (p.L / 2), sin(a) / (p.W / 2));
          },
          (x, y, q) => p.H * (0.8 * exp(-pow(q * 1.75, 2)) + 0.2 * pow(1 - q * q, 0.6) + 0.02),
          34,
          120,
        ),
    },
    {
      id: 'pyramid',
      n: 'Triangular pyramid',
      g: 'Flat faces',
      q: 'Three faces meeting at a point',
      src: 'Seen on the first wall',
      grip: 'Palm press, stand on it; other holds can go on top',
      see: 'Three faces and three ridges meet at a point. Small ones usually have three equal ridges; often stacked whole on the slope of another volume with the tip pointing out',
      vs: [{ n: 'Small triangular pyramid', p: { L: 27, W: 23.4, H: 8.2, e: 100 } }],
      p: [
        P('L', 'Base edge', 120, 12, 220),
        P('W', 'Height', 85, 10, 180),
        P('H', 'Depth', 25, 3, 60),
        P('x', 'Tip left/right %', -10, -45, 45),
        P('e', 'Equal ridges %', 0, 0, 100),
      ],
      make: (p) => {
        const e = p.e / 100,
          tx = -p.L * 0.02 * (1 - e),
          y = cl((p.W * p.W - (p.L * p.L) / 4) / (2 * p.W) - p.W / 2, -p.W / 2, p.W / 2);
        return poly(
          [
            [-p.L / 2, -p.W / 2, 0],
            [p.L / 2, -p.W / 2, 0],
            [tx, p.W / 2, 0],
            [mix((p.L * p.x) / 100, 0, e), mix(-p.W * 0.08, y, e), p.H],
          ],
          [
            [0, 1, 3],
            [1, 2, 3],
            [2, 0, 3],
          ],
        );
      },
    },
    {
      id: 'wedge',
      n: 'Four-sided pyramid / wedge',
      g: 'Flat faces',
      q: 'Four-sided base meeting at a point or ridge; can be very long',
      src: 'Seen on the first wall; the long version follows a project photo',
      grip: 'Palm press, stand on it; it changes the local wall angle',
      see: 'A four-sided base with a point or ridge on top. Ridge length 0 gives a four-sided pyramid. Full length gives a long bar: with the ridge centred both sides slope down, and with the ridge at a long edge it is thick on one side and slopes to the other',
      vs: [{ n: 'Long bar', c: '#3a3a3d', p: { L: 200, W: 17, H: 12, y: 51, x: 0, r: 100 } }],
      p: [
        P('L', 'Width', 80, 10, 300),
        P('W', 'Height', 80, 10, 300),
        P('H', 'Depth', 26, 2, 60),
        P('y', 'Ridge up/down %', 60, 0, 100),
        P('x', 'Ridge left/right %', 0, -45, 45),
        P('r', 'Ridge length %', 60, 0, 100),
      ],
      make: (p) => {
        const x = p.L / 2,
          y = p.W / 2,
          r = -y + (p.W * p.y) / 100;
        return poly(
          [
            [-x, -y, 0],
            [x, -y, 0],
            [x, y, 0],
            [-x, y, 0],
            ...[-1, 1].map((k) => [cl((p.L * p.x) / 100 + (k * x * p.r) / 100, -x, x), r, p.H]),
          ],
          [
            [0, 1, 5, 4],
            [1, 2, 5],
            [2, 3, 4, 5],
            [3, 0, 4],
          ],
        );
      },
    },
  ];
  const frustum = (b, r, H, dx = 0, dy = 0, z = 0.5) => {
    const n = b.length,
      v = b.map((q) => [...q, z]);
    b.forEach(([x, y]) => v.push([x * r + dx, y * r + dy, H]));
    const F = b.map((_, i) => {
      const j = (i + 1) % n;
      return [i, j, n + j, n + i];
    });
    F.push(b.map((_, i) => n + i));
    return poly(
      v,
      F,
      b.map((_, i) => i),
    );
  };
  S.push(
    {
      id: 'hook',
      n: 'Hook',
      g: 'Long or curved',
      q: 'An arc outside, a bite taken out of the inside',
      src: 'Project photo',
      grip: 'Hold the inside of the bend, where most chalk is. It is slightly incut, so fingers hook behind the lip; the long arm can be pinched or side pulled',
      see: 'One smooth piece: a continuous arc outside, a bite taken out of the inside. The highest part follows the inner bend, rolls over a rounded lip, then turns back toward the wall; the outside is a sloping back. Arm lengths and the angle between them vary, so it can look like a banana, pliers or a boot',
      vs: [
        { n: 'Banana', p: { L: 47, W: 42, a: 129, R: 36, m: 22, n: 15, g: 21, H: 16 } },
        { n: 'Pliers', p: { L: 47, W: 33, a: 53, R: 51, m: 5, n: 11, g: -5, H: 16 } },
      ],
      p: [
        P('L', 'Long arm', 54, 8, 110),
        P('W', 'Short arm', 22, 4, 90),
        P('a', 'Angle °', 80, 25, 175),
        P('R', 'Root thickness', 39, 10, 80),
        P('m', 'Long arm tip width', 7, 4, 45),
        P('n', 'Short arm tip width', 8, 4, 45),
        P('g', 'Outer bulge %', 0, -40, 70),
        P('H', 'Thickness', 16, 5, 40),
        P('j', 'Undercut depth', 3, 0, 10),
        P('o', 'Lip radius', 3, 0.5, 8),
        P('q', 'Back steepness %', 50, 0, 100),
      ],
      make: (p) => {
        const A = ((90 + p.a / 2) * PI) / 180,
          B = ((90 - p.a / 2) * PI) / 180,
          dA = [cos(A), sin(A)],
          dB = [cos(B), sin(B)],
          nA = [sin(A), -cos(A)],
          nB = [-sin(B), cos(B)],
          at = (d, l, n, w) => [d[0] * l + n[0] * w, d[1] * l + n[1] * w],
          G = 1 + p.g / 100,
          h = p.R / 2,
          M = max(p.m, p.R * 0.36),
          K = max(p.n, p.R * 0.36),
          C = [
            at(dA, p.L + M * 0.42, nA, 0),
            at(dA, p.L - M * 0.05, nA, M * 0.48),
            [0, h],
            at(dB, p.W - K * 0.05, nB, K * 0.48),
            at(dB, p.W + K * 0.42, nB, 0),
            at(dB, p.W - K * 0.05, nB, -K * 0.48),
            at(dB, p.W * 0.5, nB, -mix(h, K / 2, 0.45) * G),
            [0, -h * (1 + p.g / 250)],
            at(dA, p.L * 0.5, nA, -mix(h, M / 2, 0.45) * G),
            at(dA, p.L - M * 0.05, nA, -M * 0.48),
          ],
          O = [],
          N = C.length;
        for (let i = 0; i < N; i++) {
          const q = [-1, 0, 1, 2].map((k) => C[(i + k + N) % N]),
            t = [0];
          for (let k = 0; k < 3; k++)
            t.push(t[k] + max(0.01, sqrt(Math.hypot(q[k + 1][0] - q[k][0], q[k + 1][1] - q[k][1]))));
          const I = (u, v, a, b, x) => u.map((z, j) => (z * (b - x) + v[j] * (x - a)) / (b - a));
          for (let k = 0; k < 12; k++) {
            const x = mix(t[1], t[2], k / 12),
              a1 = I(q[0], q[1], t[0], t[1], x),
              a2 = I(q[1], q[2], t[1], t[2], x),
              a3 = I(q[2], q[3], t[2], t[3], x);
            O.push(I(I(a1, a2, t[0], t[2], x), I(a2, a3, t[1], t[3], x), t[1], t[2], x));
          }
        }
        if (p.only) return { outline: O };
        const R = (a) => {
          const c = cos(a),
            s = sin(a);
          let r = 0.5;
          for (let i = 0; i < O.length; i++) {
            const [x, y] = O[i],
              [u, v] = O[(i + 1) % O.length],
              e = u - x,
              f = v - y,
              D = c * f - s * e;
            if (abs(D) < 1e-9) continue;
            const T = (x * f - y * e) / D,
              w = (x * s - y * c) / D;
            if (w >= 0 && w <= 1 && T > r) r = T;
          }
          return r;
        };
        return (() => {
          const hull = () => {
              const tp = at(dA, p.L, nA, 0),
                tq = at(dB, p.W, nB, 0),
                q = [...O, [((tp[0] + tq[0]) / 2) * 0.5, max((tp[1] + tq[1]) / 2, h) + p.R * 0.3]].sort(
                  (a, b) => a[0] - b[0] || a[1] - b[1],
                ),
                H = (k) => {
                  const h = [];
                  for (const c of k) {
                    while (
                      h.length > 1 &&
                      (h[h.length - 1][0] - h[h.length - 2][0]) * (c[1] - h[h.length - 2][1]) -
                        (h[h.length - 1][1] - h[h.length - 2][1]) * (c[0] - h[h.length - 2][0]) <=
                        0
                    )
                      h.pop();
                    h.push(c);
                  }
                  h.pop();
                  return h;
                };
              const r = [...H(q), ...H(q.reverse())],
                cx = r.reduce((a, v) => a + v[0], 0) / r.length,
                cy = r.reduce((a, v) => a + v[1], 0) / r.length;
              return r.map((v) => {
                const d = Math.hypot(v[0] - cx, v[1] - cy),
                  k = 1 + (p.R * 0.035) / d;
                return [cx + (v[0] - cx) * k, cy + (v[1] - cy) * k];
              });
            },
            // Fill the inner bend before inflating, so the height does not collapse at the bend and only falls toward the outside
            Z = inflate(hull(), 150, 420, 1.95),
            ex = mix(1, 0.28, p.q / 100),
            n = 300,
            M = 40,
            v = [],
            f = [],
            ss = (x) => {
              x = cl(x, 0, 1);
              return x * x * (3 - 2 * x);
            };
          let B = Array.from({ length: n }, (_, i) => {
              const a = (2 * PI * i) / n,
                r = R(a);
              return [r * cos(a), r * sin(a)];
            }),
            wt = B.map((b) => ss((Z(b[0], b[1]) - 0.12) / 0.45)),
            nr = B.map((_, i) => {
              const a = B[(i + n - 2) % n],
                b = B[(i + 2) % n],
                x = b[0] - a[0],
                y = b[1] - a[1],
                l = Math.hypot(x, y) || 1;
              return [y / l, -x / l];
            });
          for (let k = 0; k < 6; k++) {
            wt = wt.map((w, i) => (wt[(i + n - 1) % n] + 2 * w + wt[(i + 1) % n]) / 4);
            nr = nr.map((q, i) => {
              const a = nr[(i + n - 1) % n],
                b = nr[(i + 1) % n],
                x = a[0] + 2 * q[0] + b[0],
                y = a[1] + 2 * q[1] + b[1],
                l = Math.hypot(x, y) || 1;
              return [x / l, y / l];
            });
          }
          const ht = (x, y) => p.H * pow(Z(x, y), ex),
            lp = B.map((b) => {
              const z = ht(...b) * 0.55,
                o = min(p.o, p.H * 0.45);
              return (z * o) / pow(pow(z, 3) + pow(o, 3) + 1e-9, 1 / 3);
            }),
            P0 = B.map((b, i) => [b[0] - nr[i][0] * lp[i], b[1] - nr[i][1] * lp[i]]);
          for (let k = 1; k <= M; k++) {
            const q = sin(((PI / 2) * k) / M);
            P0.forEach(([x, y], i) => v.push([x * q, y * q, ht(x * q, y * q)]));
          }
          const zt = P0.map((b) => ht(...b));
          let sl = P0.map((b, i) => Math.atan(max(0, ht(b[0] - nr[i][0] * 1.2, b[1] - nr[i][1] * 1.2) - zt[i]) / 1.2));
          for (let k = 0; k < 4; k++) sl = sl.map((w, i) => (sl[(i + n - 1) % n] + 2 * w + sl[(i + 1) % n]) / 4);
          const dr = P0.map((_, i) => min(zt[i] * 0.92, (lp[i] * cos(sl[i])) / (1 - sin(min(sl[i], 1.45)))));
          for (let k = 1; k <= 10; k++)
            P0.forEach((b, i) => {
              const s0 = sl[i],
                q = mix(s0, PI / 2, k / 10),
                h = (lp[i] * (sin(q) - sin(s0))) / (1 - sin(s0) + 1e-6);
              v.push([b[0] + nr[i][0] * h, b[1] + nr[i][1] * h, zt[i] - dr[i] * (1 - cos(q) / cos(s0))]);
            });
          for (let k = 1; k <= 8; k++) {
            const q = k / 8;
            B.forEach((b, i) => {
              const d = p.j * wt[i] * pow(q, 0.8);
              v.push([b[0] - nr[i][0] * d, b[1] - nr[i][1] * d, (zt[i] - dr[i]) * (1 - q)]);
            });
          }
          const K = M + 18;
          for (let k = 0; k < K - 1; k++)
            for (let i = 0; i < n; i++) {
              const a = k * n + i,
                b = k * n + ((i + 1) % n);
              f.push([a, b + n, b], [a, a + n, b + n]);
            }
          v.push([0, 0, ht(0, 0)]);
          for (let i = 0; i < n; i++) f.push([i, (i + 1) % n, v.length - 1]);
          const ys = B.map((b) => b[1]),
            xs = B.map((b) => b[0]),
            oy = (max(...ys) + min(...ys)) / 2,
            ox = (max(...xs) + min(...xs)) / 2;
          for (const q of v) ((q[0] -= ox), (q[1] -= oy));
          return { v, f, outline: O };
        })();
      },
    },
    {
      id: 'bubble',
      n: 'Bubble cluster',
      g: 'Round lump',
      q: 'Several balls pressed together',
      src: 'Confirmed to exist; no photo yet, so form and size are guesses',
      grip: 'A sloper when the balls are large; when small, pinch them or put fingers in the gaps',
      see: 'Several to a dozen or more balls pressed together with clear grooves between them. They can be equal or mixed in size, in a clump or in a row',
      vs: [
        { n: 'Large cluster', p: { L: 70, H: 16, n: 12, d: 45, t: 0, o: 22, e: 3 } },
        { n: 'Row', p: { L: 80, H: 13, n: 6, d: 30, t: 100, o: 22, e: 2 } },
      ],
      p: [
        P('L', 'Length', 45, 10, 150),
        P('H', 'Largest ball thickness', 15, 3, 50),
        P('n', 'Balls', 3, 1, 24),
        P('d', 'Size variation %', 25, 0, 80),
        P('t', 'Clump to row %', 0, 0, 100),
        P('o', 'Overlap %', 22, 0, 50),
        P('e', 'Arrangement', 1, 1, 30),
      ],
      make: (p) => {
        const n = Math.round(p.n),
          k = 1 - p.o / 100,
          w = 1 + (p.t / 100) * 9;
        let sd = Math.round(p.e) * 7919 + 13;
        const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        rnd();
        const R = Array.from({ length: n }, (_, i) => 1 - ((i ? rnd() : 0) * p.d) / 100),
          B = [[0, 0, R[0]]],
          ph = rnd() * PI * (1 - p.t / 100);
        for (let i = 1; i < n; i++) {
          const r = R[i],
            C = [];
          let best = null,
            bv = 1e9;
          B.forEach(([x, y, q], a) => {
            const D = (q + r) * k;
            for (let t = 0; t < 48; t++) {
              const u = ph + (2 * PI * t) / 48;
              C.push([x + D * cos(u), y + D * sin(u)]);
            }
            B.slice(a + 1).forEach(([X, Y, Q]) => {
              const E = (Q + r) * k,
                d = Math.hypot(X - x, Y - y),
                m = (D * D - E * E + d * d) / (2 * d),
                h = D * D - m * m;
              if (h < 0) return;
              const g = sqrt(h);
              for (const s of [1, -1])
                C.push([
                  x + ((X - x) / d) * m - ((s * (Y - y)) / d) * g,
                  y + ((Y - y) / d) * m + ((s * (X - x)) / d) * g,
                ]);
            });
          });
          let gx = 0,
            gy = 0;
          B.forEach((q) => {
            gx += q[0] / B.length;
            gy += q[1] / B.length;
          });
          for (const [x, y] of C) {
            if (B.some((q) => Math.hypot(x - q[0], y - q[1]) < (q[2] + r) * k - 1e-6)) continue;
            const z = Math.hypot(x - gx, (y - gy) * w);
            if (z < bv) {
              bv = z;
              best = [x, y, r];
            }
          }
          B.push(best);
        }
        const lo = [0, 1].map((a) => min(...B.map((q) => q[a] - q[2]))),
          hi = [0, 1].map((a) => max(...B.map((q) => q[a] + q[2]))),
          z = p.L / max(hi[0] - lo[0], hi[1] - lo[1]),
          v = [],
          f = [],
          na = 48,
          nr = 16;
        for (const [x, y, r] of B) {
          const o = v.length,
            cx = (x - (lo[0] + hi[0]) / 2) * z,
            cy = (y - (lo[1] + hi[1]) / 2) * z;
          v.push([cx, cy, p.H * r]);
          for (let i = 1; i <= nr; i++)
            for (let a = 0; a < na; a++) {
              const u = ((PI / 2) * i) / nr,
                t = (2 * PI * a) / na;
              v.push([cx + r * z * sin(u) * cos(t), cy + r * z * sin(u) * sin(t), max(0, p.H * r * cos(u))]);
            }
          for (let a = 0; a < na; a++) {
            const b = (a + 1) % na;
            f.push([o, o + 1 + a, o + 1 + b]);
            for (let i = 0; i < nr - 1; i++) {
              const c = o + 1 + i * na;
              f.push([c + a, c + na + a, c + na + b], [c + a, c + na + b, c + b]);
            }
          }
        }
        return { v, f };
      },
    },
    {
      id: 'box',
      n: 'Box',
      g: 'Flat faces',
      q: 'Square, flat front',
      src: 'Confirmed to exist; no photo yet, so form and size are guesses',
      grip: 'Press the edge, stand on it',
      see: 'A block with straight edges and a flat front that hardly tapers',
      p: [
        P('L', 'Length', 60, 15, 160),
        P('W', 'Width', 40, 15, 120),
        P('H', 'Depth', 20, 5, 60),
        P('r', 'Top face %', 86, 50, 100),
      ],
      make: (p) => {
        const x = p.L / 2,
          y = p.W / 2;
        return frustum(
          [
            [-x, -y],
            [x, -y],
            [x, y],
            [-x, y],
          ],
          p.r / 100,
          p.H,
        );
      },
    },
    {
      id: 'halfmoon',
      n: 'Half-moon volume',
      g: 'One edge',
      q: 'Thick half-round box, highest at the straight edge',
      src: 'Confirmed to exist; no photo yet, so form and size are guesses',
      grip: 'Press the straight edge, stand on the curved face',
      see: 'A large half circle: thick at the straight side, sloping down to the curved side, much bulkier than a crescent',
      p: [
        P('L', 'Straight edge', 110, 40, 220),
        P('W', 'Radius', 52, 20, 110),
        P('H', 'Depth', 24, 8, 60),
        P('r', 'Top face %', 55, 20, 90),
      ],
      make: (p) => {
        const b = [];
        for (let i = 0; i <= 16; i++) {
          const a = PI + (PI * i) / 16;
          b.push([(cos(a) * p.L) / 2, sin(a) * p.W + p.W / 2]);
        }
        return frustum(b, p.r / 100, p.H, 0, (p.W / 2) * (1 - p.r / 100) * 0.75);
      },
    },
  );
  // Any polygon volume: p.base corners, with either p.apex (one tip) or p.top (flat top matching the base corner for corner)
  const facet = (base, H, { apex, top }) => {
    const n = base.length,
      v = base.map((q) => [q[0], q[1], 0.4]),
      F = [];
    if (top) {
      top.forEach((q) => v.push([...q, H]));
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        F.push([i, j, n + j, n + i]);
      }
      F.push(top.map((_, i) => n + i));
    } else {
      v.push([...apex, H]);
      for (let i = 0; i < n; i++) F.push([i, (i + 1) % n, n]);
    }
    return poly(
      v,
      F,
      base.map((_, i) => i),
    );
  };
  // Inflate an outline like a balloon: solve ∇²u=-1 inside it and return the normalised u(x,y)
  const inflate = (O, N = 84, it = 160, om = 1.9) => {
    const x = O.map((q) => q[0]),
      y = O.map((q) => q[1]),
      x0 = min(...x),
      y0 = min(...y),
      s = max(max(...x) - x0, max(...y) - y0) / (N - 5),
      u = new Float64Array(N * N),
      I = [];
    for (let j = 2; j < N - 2; j++) {
      const Y = y0 + (j - 2) * s,
        X = [];
      for (let a = 0, b = O.length - 1; a < O.length; b = a++)
        if (O[a][1] > Y !== O[b][1] > Y) X.push(((O[b][0] - O[a][0]) * (Y - O[a][1])) / (O[b][1] - O[a][1]) + O[a][0]);
      for (let i = 2; i < N - 2; i++) {
        let c = 0;
        for (const v of X) if (x0 + (i - 2) * s < v) c ^= 1;
        if (c) I.push(j * N + i);
      }
    }
    let m = 1e-9;
    for (let k = 0; k < it; k++)
      for (const q of I) u[q] += om * ((u[q - 1] + u[q + 1] + u[q - N] + u[q + N] + 1) / 4 - u[q]);
    for (const q of I) m = max(m, u[q]);
    return (X, Y) => {
      const a = cl((X - x0) / s + 2, 0, N - 2),
        b = cl((Y - y0) / s + 2, 0, N - 2),
        i = a | 0,
        j = b | 0,
        f = a - i,
        g = b - j,
        q = j * N + i;
      return max(0, ((u[q] * (1 - f) + u[q + 1] * f) * (1 - g) + (u[q + N] * (1 - f) + u[q + N + 1] * f) * g) / m);
    };
  };
  const ngon = (p, n) => {
    const j = [0, 0.16, -0.12, 0.1, -0.17, 0.06, -0.05, 0.13];
    return Array.from({ length: n }, (_, i) => {
      const t = (p.t || 0) / 40,
        a = (2 * PI * (i + 0.5 + j[i] * t)) / n - PI / 2,
        r = 1 - abs(j[(i * 3 + 1) % 8]) * t * 1.6;
      return [(cos(a) * r * p.L) / 2, (sin(a) * r * p.W) / 2];
    });
  };
  S.push(
    {
      id: 'polycone',
      n: 'Many-sided pyramid',
      g: 'Flat faces',
      q: 'Five or more faces meeting at a point',
      src: 'Project photo',
      grip: 'Palm press, stand on the ridges',
      see: 'A base with five to eight sides, all ridges meeting at one point',
      p: [
        P('L', 'Length', 68, 25, 180),
        P('W', 'Width', 66, 25, 180),
        P('H', 'Depth', 16, 5, 60),
        P('n', 'Sides', 6, 5, 8),
        P('t', 'Irregularity %', 35, 0, 100),
        P('x', 'Tip left/right %', 6, -25, 25),
        P('y', 'Tip up/down %', 6, -25, 25),
      ],
      make: (p) =>
        facet(p.base || ngon(p, Math.round(p.n)), p.H, { apex: p.apex || [(p.L * p.x) / 100, (p.W * p.y) / 100] }),
    },
    {
      id: 'mesa',
      n: 'Flat-topped pyramid',
      g: 'Flat faces',
      q: 'Sloping sides and a small flat top',
      src: 'Project photo',
      grip: 'Press the top edge, stand on it; the top suits stacking',
      see: 'A polygon base, sloping sides, and a flat top with the same outline direction',
      p: [
        P('L', 'Length', 76, 25, 200),
        P('W', 'Width', 52, 25, 150),
        P('H', 'Depth', 10, 4, 50),
        P('n', 'Sides', 5, 5, 8),
        P('t', 'Irregularity %', 50, 0, 100),
        P('r', 'Top face %', 55, 15, 90),
      ],
      make: (p) => {
        const b = p.base || ngon(p, Math.round(p.n));
        return facet(b, p.H, { top: p.top || b.map((q) => q.map((c) => (c * p.r) / 100)) });
      },
    },
  );
  S.push(
    {
      id: 'prism',
      n: 'Prism',
      g: 'Flat faces',
      q: 'One flat polygon front, thick, with vertical sides',
      src: 'Project photo',
      grip: 'Press the top edge, stand on it; holds can go on the sides, and two together leave a gap for a hand jam',
      see: 'The front is one flat polygon and the sides are nearly square to the wall. Front and sides are often different colours, and the dark one is usually slippery',
      ct: '#55565c',
      p: [
        P('L', 'Length', 70, 20, 180),
        P('W', 'Width', 70, 20, 180),
        P('H', 'Depth', 38, 8, 90),
        P('n', 'Sides', 6, 3, 10),
        P('r', 'Front face %', 94, 50, 115),
        P('a', 'Rotation °', 0, -90, 90),
        P('s', 'Front tilt %', 0, -60, 60),
      ],
      make: (p) => {
        const n = Math.round(p.n),
          b =
            p.base ||
            Array.from({ length: n }, (_, i) => {
              const a = (2 * PI * (i + 0.5)) / n - PI / 2 + ((p.a + 180 / n) * PI) / 180;
              return [(cos(a) * p.L) / 2, (sin(a) * p.W) / 2];
            }),
          m = frustum(b, p.r / 100, p.H);
        for (let i = 0; i < n; i++) m.v[n + i][2] = p.H * (1 + ((p.s / 100) * m.v[n + i][1]) / p.W);
        m.top = [2 * n, 3 * n - 2];
        return m;
      },
    },
    {
      id: 'drum',
      n: 'Round drum',
      g: 'Cylinder',
      q: 'Wide and low with a flat round front',
      src: 'Confirmed to exist; no photo yet, so form and size are guesses',
      grip: 'Press the edge, hug it; the side is a sloper',
      see: 'A flat round front, with no ridges around the side',
      p: [
        P('L', 'Length', 70, 20, 180),
        P('W', 'Width', 70, 20, 180),
        P('H', 'Depth', 24, 5, 90),
        P('r', 'Front face %', 75, 20, 100),
      ],
      make: (p) => {
        const n = 48;
        return frustum(
          Array.from({ length: n }, (_, i) => {
            const a = (2 * PI * i) / n;
            return [(cos(a) * p.L) / 2, (sin(a) * p.W) / 2];
          }),
          p.r / 100,
          p.H,
        );
      },
    },
    {
      id: 'barrel',
      n: 'Half cylinder',
      g: 'Cylinder',
      q: 'Half a tube lying on the wall',
      src: 'Confirmed to exist; no photo yet, so form and size are guesses',
      grip: 'Hug or press; mounted vertically it is like a column',
      see: 'Long, with a continuous arc in front and flat ends',
      p: [
        P('L', 'Length', 110, 25, 240),
        P('W', 'Width', 40, 12, 120),
        P('H', 'Depth', 22, 5, 70),
        P('r', 'Other end size %', 100, 20, 100),
      ],
      make: (p) => {
        const n = 20,
          v = [],
          F = [];
        for (const k of [0, 1])
          for (let i = 0; i <= n; i++) {
            const a = (PI * i) / n,
              g = k ? p.r / 100 : 1;
            v.push([(k - 0.5) * p.L, ((-cos(a) * p.W) / 2) * g, sin(a) * p.H * g]);
          }
        const w = n + 1;
        for (let i = 0; i < n; i++) F.push([i, i + w, i + w + 1, i + 1]);
        F.push(
          Array.from({ length: w }, (_, i) => i),
          Array.from({ length: w }, (_, i) => 2 * w - 1 - i),
        );
        return poly(v, F);
      },
    },
  );
  // ---- Combinations: parts {id,p,x,y,rot,on,c}. `on` is the index of the part to mount on; the part sticks to whichever face is at that point. With `face` it mounts on that face, x along the edge and y away from the wall, both from the face centre
  const defs = (s) => Object.fromEntries(s.p.map((q) => [q.k, q.d]));
  const hit = (m, x, y) => {
    let B = null;
    for (const t of m.f) {
      const [A, C, D] = t.map((i) => m.v[i]),
        d = (C[0] - A[0]) * (D[1] - A[1]) - (C[1] - A[1]) * (D[0] - A[0]);
      if (abs(d) < 1e-6) continue;
      const u = ((x - A[0]) * (D[1] - A[1]) - (y - A[1]) * (D[0] - A[0])) / d,
        w = ((C[0] - A[0]) * (y - A[1]) - (C[1] - A[1]) * (x - A[0])) / d;
      if (u < -1e-6 || w < -1e-6 || u + w > 1 + 1e-6) continue;
      const z = A[2] + u * (C[2] - A[2]) + w * (D[2] - A[2]);
      if (!B || z > B.z) {
        let n = [0, 1, 2].map((i) => {
          const a = (i + 1) % 3,
            b = (i + 2) % 3;
          return (C[a] - A[a]) * (D[b] - A[b]) - (C[b] - A[b]) * (D[a] - A[a]);
        });
        const l = Math.hypot(...n) * (n[2] < 0 ? -1 : 1);
        B = { z, n: n.map((q) => q / l) };
      }
    }
    return B;
  };
  const onFace = (m, k, x, y) => {
    const q = m.polys[k].map((i) => m.v[i]),
      mid = (a) => [0, 1, 2].map((i) => a.reduce((t, p) => t + p[i], 0) / a.length),
      c = mid(q),
      g = mid(m.v),
      cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
      un = (a) => {
        const l = Math.hypot(...a);
        return a.map((t) => t / l);
      },
      d = (a, b) => a.map((t, i) => t - b[i]);
    let X = un(d(q[1], q[0])),
      n = un(cr(X, d(q[2], q[0])));
    if (n.reduce((t, a, i) => t + a * (c[i] - g[i]), 0) < 0) n = n.map((a) => -a);
    let Y = cr(n, X);
    if (Y[2] < 0) {
      X = X.map((a) => -a);
      Y = Y.map((a) => -a);
    }
    return { o: c.map((t, i) => t + X[i] * x + Y[i] * y), X, Y, n };
  };
  // Small triangular pyramid: three equal ridges, tip straight above the base circumcentre. `corner` places it against a base corner of the larger part, `face` on one of its faces
  root.assemble = (parts) => {
    const out = [];
    for (const q of parts) {
      if (q.l) {
        const m = out[q.on],
          d = (a, b) => a.map((t, i) => t - b[i]),
          un = (a) => {
            const l = Math.hypot(...a);
            return a.map((t) => t / l);
          },
          mv = (o, e, k) => o.map((t, i) => t + e[i] * k),
          dot = (a, b) => a.reduce((t, x, i) => t + x * b[i], 0),
          cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
        let V;
        if (q.corner) {
          const [o, e, t] = q.corner.map((i) => m.v[i]),
            E = un(d(e, o)),
            R = un(d(t, o)),
            c = mv(mv(o, E, 0.4), R, 0.4);
          V = [c, mv(c, E, q.s), mv(c, R, q.s2 || q.s)];
        } else {
          const f = onFace(m, q.face, q.x || 0, q.y || 0);
          V = [0, 1, 2].map((i) => {
            const a = ((q.rot || 0) * PI) / 180 + PI / 2 + (2 * PI * i) / 3,
              r = q.s / sqrt(3);
            return mv(mv(f.o, f.X, r * cos(a)), f.Y, r * sin(a));
          });
        }
        const a = d(V[1], V[0]),
          b = d(V[2], V[0]),
          x = cr(a, b),
          A = dot(a, a),
          B = dot(b, b),
          cc = mv(
            V[0],
            cr(
              b.map((t, i) => A * t - B * a[i]),
              x,
            ).map((t) => -t),
            -1 / (2 * dot(x, x)),
          ),
          r2 = dot(d(cc, V[0]), d(cc, V[0]));
        if (q.l * q.l <= r2) throw Error('Ridges too short for the tip to stand up');
        let n = un(x);
        if (n[2] < 0) n = n.map((t) => -t);
        const h = sqrt(q.l * q.l - r2);
        V.push(mv(cc, n, h));
        q.high = h;
        out.push({
          ...poly(V, [
            [0, 1, 3],
            [1, 2, 3],
            [2, 0, 3],
          ]),
          c: q.c,
          n,
        });
        continue;
      }
      if (q.tri) {
        const c = [0, 1].map((i) => (q.tri[0][i] + q.tri[1][i] + q.tri[2][i]) / 3),
          h = hit(out[q.on], ...c);
        if (!h) throw Error('Base is not on part ' + q.on + '');
        const n = h.n,
          v = q.tri.map(([x, y]) => [x, y, h.z - (n[0] * (x - c[0]) + n[1] * (y - c[1])) / n[2]]);
        v.push(q.tip);
        q.high = n.reduce((t, a, i) => t + a * (q.tip[i] - v[0][i]), 0);
        out.push({
          ...poly(v, [
            [0, 1, 3],
            [1, 2, 3],
            [2, 0, 3],
          ]),
          c: q.c,
          n,
        });
        continue;
      }
      const s = S.find((o) => o.id === q.id),
        m = s.make({ ...defs(s), ...q.p }),
        a = ((q.rot || 0) * PI) / 180,
        fc = q.face == null ? null : onFace(out[q.on], q.face, q.x || 0, q.y || 0),
        h = q.on == null || fc ? null : hit(out[q.on], q.x || 0, q.y || 0);
      if (q.on != null && !h && !fc) throw Error('Mounting point is not on part ' + q.on + '');
      const n = fc ? fc.n : h ? h.n : [0, 0, 1],
        o = fc ? fc.o : [q.x || 0, q.y || 0, h ? h.z : 0],
        l = Math.hypot(n[2], n[0]),
        X = fc ? fc.X : [n[2] / l, 0, -n[0] / l],
        Y = fc ? fc.Y : [n[1] * X[2] - n[2] * X[1], n[2] * X[0] - n[0] * X[2], n[0] * X[1] - n[1] * X[0]];
      out.push({
        ...m,
        bolt: null,
        bolts: null,
        c: q.c,
        ct: q.ct,
        n,
        v: m.v.map(([x, y, z]) => {
          const u = x * cos(a) - y * sin(a),
            w = x * sin(a) + y * cos(a);
          return [0, 1, 2].map((i) => o[i] + X[i] * u + Y[i] * w + n[i] * z);
        }),
      });
    }
    return out;
  };
  const K = 0.1695,
    px = (b) => b.map(([x, y]) => [(x - 490) * K, (335 - y) * K]).reverse(),
    pt = (q) => px([q])[0],
    pink = '#e03fb0',
    lime = '#62b81c';
  root.COMBOS = [
    {
      n: 'The group in the photo',
      cam: [-1.05, -3.1, 2.5],
      see: 'Left: a triangular pyramid on the slope of a four-sided pyramid. Middle: a flat-topped five-sided pyramid. Right: a triangular pyramid on the slope of a five-sided pyramid. The small pyramids have three equal ridges and sit on the slope; one face points down and is hidden from the front. The left one is a size larger, and its outer corner is still about 5 cm off the photo. Heights come from how the logo on each piece is distorted. Sizes are scaled from a tape in the photo; depths are estimates.',
      parts: [
        {
          id: 'polycone',
          c: pink,
          p: {
            H: 15.9,
            base: [
              [-80.9, -12.4],
              [-53.4, -45.8],
              [-20.0, -16.4],
              [-47.8, 15.3],
            ],
            apex: [-48.3, -13.0],
          },
        },
        { on: 0, corner: [1, 0, 4], s: 32.7, s2: 28.6, l: 22.4, c: pink },
        {
          id: 'mesa',
          c: lime,
          p: {
            H: 12.0,
            base: [
              [-38.5, 5.9],
              [-19.8, -16.1],
              [38.1, -22.4],
              [3.9, 23.4],
              [-23.9, 29.3],
            ],
            top: [
              [-24.9, 7.5],
              [-15.4, -3.6],
              [12.4, -6.7],
              [-4.0, 16.6],
              [-17.7, 19.3],
            ],
          },
        },
        {
          id: 'polycone',
          c: pink,
          p: {
            H: 19.2,
            base: [
              [12.4, 12.4],
              [38.1, -22.4],
              [77.6, -8.0],
              [75.3, 33.1],
              [35.9, 45.6],
            ],
            apex: [50.4, 14.5],
          },
        },
        { on: 3, corner: [2, 3, 5], s: 26.5, l: 17.6, c: lime },
      ],
    },
    {
      n: 'Two hexagonal prisms',
      cam: [1.15, 1.25, 2.9],
      see: 'Arranged after a project photo: one large, one small, dark fronts, holds on the sides. Size, depth and angles are all estimates.',
      parts: [
        { id: 'prism', c: '#d8c3a5', ct: '#4a4a50', x: 0, y: 0, p: { L: 86, W: 80, H: 44, a: 6 } },
        { id: 'prism', c: '#d8c3a5', ct: '#4a4a50', x: -30, y: 55, p: { L: 52, W: 50, H: 40, a: 4 } },
        { id: 'dome', c: '#4b423a', on: 0, face: 1, x: 8, y: 4, p: { L: 11, W: 9, H: 5 } },
        { id: 'stone', c: '#8fc46a', on: 0, face: 1, x: -11, y: -2, p: { L: 8, W: 8, H: 4 } },
        { id: 'dome', c: '#35312e', on: 0, face: 0, x: 8, y: 2, p: { L: 9, W: 7, H: 4 } },
        { id: 'crimp', c: '#4fb52c', on: 1, face: 1, x: 2, y: 2, p: { L: 15, W: 6, H: 4 } },
        { id: 'crimp', c: '#4fb52c', on: 1, face: 0, x: 0, y: 0, p: { L: 15, W: 6, H: 4 } },
      ],
    },
    {
      n: 'Cone stub on a volume',
      cam: [-0.7, -1.5, 3.1],
      see: 'After the hold on the left of a project photo: the wide end sits on the side of a volume and the thin end points out along that face. Size and angle are estimates.',
      parts: [
        { id: 'wedge', c: '#b9b9bb', p: { L: 80, W: 95, H: 42, r: 45 } },
        { id: 'stub', c: '#e8256f', x: -29, y: -6, on: 0 },
      ],
    },
    {
      n: 'Stacked',
      cam: [-0.5, -1.6, 2.7],
      see: 'Small triangular pyramids stacked on the slope of a large one. The small ones have three equal ridges and a base that sits fully on one face. The tip must be blunt with no overhanging sharp corner, so it cannot stab a climber.',
      parts: [
        { id: 'pyramid', c: lime, p: { L: 140, W: 105, H: 30 } },
        { on: 0, face: 0, y: -1, s: 34, l: 21.5, c: pink },
        { on: 0, face: 1, s: 30, l: 19, c: pink },
      ],
    },
    {
      n: 'Holds on a volume',
      see: 'Holds turn with the slope they sit on, so the same hold gets easier or harder on a different face.',
      parts: [
        { id: 'polycone', c: '#e6d5b0', p: { L: 120, W: 110, H: 34 } },
        { id: 'jug', c: '#2d7fc4', x: -20, y: 26, on: 0, rot: 35 },
        { id: 'moon', c: '#2d7fc4', x: 26, y: -22, on: 0, rot: 25, p: { L: 30, W: 11, H: 7 } },
        { id: 'crimp', c: '#2d7fc4', x: -28, y: -18, on: 0, rot: -20 },
      ],
    },
    {
      n: 'Large area tiled with plates',
      cam: [-0.55, -1.1, 3],
      see: 'Traced from the large orange area in a project photo: four thick plates form one area with edges showing in the seams, plus a thin strip on the right and one at the feet. The part behind the climber is a guess, and sizes are estimates.',
      parts: [
        {
          id: 'plate',
          c: '#ee4411',
          x: -23.1,
          y: -21.2,
          p: {
            H: 6,
            pts: [
              [-1.3, 43.0],
              [-30.7, -7.8],
              [30.7, -43.0],
              [12.2, 5.2],
            ],
          },
        },
        {
          id: 'plate',
          c: '#ee4411',
          x: -8.4,
          y: 16.6,
          p: {
            H: 6,
            pts: [
              [-5.5, 32.5],
              [-16.0, 5.2],
              [-2.5, -32.5],
              [10.1, -25.0],
              [16.0, -8.2],
            ],
          },
        },
        {
          id: 'plate',
          c: '#ee4411',
          x: 8.0,
          y: 27.7,
          p: {
            H: 6,
            pts: [
              [-21.8, 21.4],
              [-0.4, -19.3],
              [6.3, -29.8],
              [21.8, 20.6],
              [12.6, 29.8],
            ],
          },
        },
        {
          id: 'plate',
          c: '#ee4411',
          x: 37.4,
          y: 51.4,
          p: {
            H: 6,
            pts: [
              [-16.8, 6.1],
              [4.2, 12.8],
              [16.8, -12.8],
              [8.4, -12.8],
              [-7.6, -3.1],
            ],
          },
        },
        {
          id: 'plate',
          c: '#ee4411',
          x: 22.7,
          y: 16.6,
          p: {
            H: 3,
            pts: [
              [3.8, 16.6],
              [6.3, 16.6],
              [-0.4, -12.4],
              [-2.5, -15.8],
              [-6.3, -16.6],
            ],
          },
        },
        {
          id: 'plate',
          c: '#ee4411',
          x: -4.6,
          y: -22.3,
          p: {
            H: 3,
            pts: [
              [-5.0, 2.9],
              [4.2, 2.9],
              [5.0, -1.3],
              [-2.1, -2.9],
            ],
          },
        },
      ],
    },
  ];
  const G = [
    'ring',
    'dish',
    'scoop',
    'stub',
    'drum',
    'barrel',
    'plate',
    'prism',
    'box',
    'mesa',
    'pyramid',
    'wedge',
    'polycone',
    'boomerang',
    'bar',
    'stone',
    'crimp',
    'cut',
    'jug',
    'moon',
    'halfmoon',
    'sausage',
    'bone',
    'bowbone',
    'arch',
    'phone',
    'hook',
    'horn',
    'fin',
    'dome',
    'shield',
    'bubble',
    'flare',
  ];
  S.sort((a, b) => G.indexOf(a.id) - G.indexOf(b.id));
  for (const s of S) if (s.id === 'jug') s.up = 1;
  root.SHAPES = S;
  if (typeof module !== 'undefined') module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
