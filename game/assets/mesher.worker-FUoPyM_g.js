function cn(w) {
  const { nx: b, ny: z, nz: X, spacing: g, data: s } = w,
    [B, E, G] = w.origin,
    I = b - 1,
    k = z - 1,
    U = X - 1,
    nn = I * k * U,
    H = new Int32Array(nn).fill(-1),
    m = [],
    h = [],
    f = (n, t, o) => (o * z + t) * b + n,
    J = (n, t, o) => (o * k + t) * I + n,
    D = [0, 1, 0, 1, 0, 1, 0, 1],
    P = [0, 0, 1, 1, 0, 0, 1, 1],
    Q = [0, 0, 0, 0, 1, 1, 1, 1],
    K = [
      [0, 1],
      [1, 3],
      [2, 3],
      [0, 2],
      [4, 5],
      [5, 7],
      [6, 7],
      [4, 6],
      [0, 4],
      [1, 5],
      [3, 7],
      [2, 6],
    ],
    V = new Float32Array(8),
    F = (n, t, o) => {
      const c = Math.min(Math.max((n - B) / g, 0), b - 1.000001),
        e = Math.min(Math.max((t - E) / g, 0), z - 1.000001),
        p = Math.min(Math.max((o - G) / g, 0), X - 1.000001),
        l = Math.floor(c),
        r = Math.floor(e),
        i = Math.floor(p),
        y = c - l,
        Y = e - r,
        Z = p - i,
        M = f(l, r, i),
        v = f(l + 1, r, i),
        x = f(l, r + 1, i),
        a = f(l + 1, r + 1, i),
        u = f(l, r, i + 1),
        A = f(l + 1, r, i + 1),
        N = f(l, r + 1, i + 1),
        S = f(l + 1, r + 1, i + 1),
        T = s[M] + (s[v] - s[M]) * y,
        C = s[x] + (s[a] - s[x]) * y,
        R = s[u] + (s[A] - s[u]) * y,
        tn = s[N] + (s[S] - s[N]) * y,
        W = T + (C - T) * Y,
        sn = R + (tn - R) * Y;
      return W + (sn - W) * Z;
    },
    on = (n, t, o, c) => {
      const e = g * 0.7,
        p = F(n + e, t, o) - F(n - e, t, o),
        l = F(n, t + e, o) - F(n, t - e, o),
        r = F(n, t, o + e) - F(n, t, o - e),
        i = Math.hypot(p, l, r);
      if (i < 1e-10) {
        ((c[0] = 0), (c[1] = 1), (c[2] = 0));
        return;
      }
      ((c[0] = -p / i), (c[1] = -l / i), (c[2] = -r / i));
    };
  let L = 0;
  for (let n = 0; n < U; n += 1)
    for (let t = 0; t < k; t += 1)
      for (let o = 0; o < I; o += 1) {
        let c = 0;
        for (let a = 0; a < 8; a += 1) {
          const u = s[f(o + D[a], t + P[a], n + Q[a])];
          ((V[a] = u), u > 0 && (c |= 1 << a));
        }
        if (c === 0 || c === 255) continue;
        let e = 0,
          p = 0,
          l = 0,
          r = 0;
        for (let a = 0; a < 12; a += 1) {
          const u = K[a][0],
            A = K[a][1],
            N = V[u],
            S = V[A];
          if (N > 0 == S > 0) continue;
          const T = N - S,
            C = Math.abs(T) < 1e-9 ? 0.5 : N / T;
          ((e += D[u] + (D[A] - D[u]) * C),
            (p += P[u] + (P[A] - P[u]) * C),
            (l += Q[u] + (Q[A] - Q[u]) * C),
            (r += 1));
        }
        if (r === 0) continue;
        const i = e / r,
          y = p / r,
          Y = l / r,
          Z = B + (o + i) * g,
          M = E + (t + y) * g,
          v = G + (n + Y) * g,
          x = [0, 1, 0];
        (on(Z, M, v, x), m.push(Z, M, v), h.push(x[0], x[1], x[2]), (H[J(o, t, n)] = L), (L += 1));
      }
  const j = [],
    d = (n, t, o) => (n < 0 || t < 0 || o < 0 || n >= I || t >= k || o >= U ? -1 : H[J(n, t, o)]),
    O = (n, t, o) => {
      if (n < 0 || t < 0 || o < 0) return;
      const c = m[n * 3],
        e = m[n * 3 + 1],
        p = m[n * 3 + 2],
        l = m[t * 3] - c,
        r = m[t * 3 + 1] - e,
        i = m[t * 3 + 2] - p,
        y = m[o * 3] - c,
        Y = m[o * 3 + 1] - e,
        Z = m[o * 3 + 2] - p,
        M = r * Z - i * Y,
        v = i * y - l * Z,
        x = l * Y - r * y;
      if (M * M + v * v + x * x < 1e-14) return;
      const a = h[n * 3] + h[t * 3] + h[o * 3],
        u = h[n * 3 + 1] + h[t * 3 + 1] + h[o * 3 + 1],
        A = h[n * 3 + 2] + h[t * 3 + 2] + h[o * 3 + 2];
      M * a + v * u + x * A >= 0 ? j.push(n, t, o) : j.push(n, o, t);
    },
    q = (n, t, o, c) => {
      (O(n, t, o), O(n, o, c));
    };
  for (let n = 1; n < X - 1; n += 1)
    for (let t = 1; t < z - 1; t += 1)
      for (let o = 0; o < b - 1; o += 1) {
        const c = s[f(o, t, n)],
          e = s[f(o + 1, t, n)];
        c > 0 != e > 0 && q(d(o, t - 1, n - 1), d(o, t, n - 1), d(o, t, n), d(o, t - 1, n));
      }
  for (let n = 1; n < X - 1; n += 1)
    for (let t = 0; t < z - 1; t += 1)
      for (let o = 1; o < b - 1; o += 1) {
        const c = s[f(o, t, n)],
          e = s[f(o, t + 1, n)];
        c > 0 != e > 0 && q(d(o - 1, t, n - 1), d(o - 1, t, n), d(o, t, n), d(o, t, n - 1));
      }
  for (let n = 0; n < X - 1; n += 1)
    for (let t = 1; t < z - 1; t += 1)
      for (let o = 1; o < b - 1; o += 1) {
        const c = s[f(o, t, n)],
          e = s[f(o, t, n + 1)];
        c > 0 != e > 0 && q(d(o - 1, t - 1, n), d(o, t - 1, n), d(o, t, n), d(o - 1, t, n));
      }
  return {
    positions: new Float32Array(m),
    normals: new Float32Array(h),
    indices: new Uint32Array(j),
  };
}
const _ = () => {
    const w = typeof globalThis < 'u' ? globalThis.performance : void 0;
    return w && typeof w.now == 'function' ? w.now() : Date.now();
  },
  $ = self;
$.onmessage = (w) => {
  const b = _(),
    { id: z, volume: X } = w.data,
    g = cn(X),
    s = {
      id: z,
      positions: g.positions.buffer,
      normals: g.normals.buffer,
      indices: g.indices.buffer,
      durationMs: _() - b,
    };
  $.postMessage(s, [s.positions, s.normals, s.indices]);
};
