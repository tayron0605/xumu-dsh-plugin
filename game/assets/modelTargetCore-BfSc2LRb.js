import {
  B as I,
  h as G,
  ab as X,
  aa as N,
  a9 as O,
  ac as S,
  e as T,
  ad as R,
  v as C,
  a7 as Y,
  d as B,
  J as L,
} from './index-ByC3IKi-.js';
function j(e, i = !1) {
  const n = e[0].index !== null,
    s = new Set(Object.keys(e[0].attributes)),
    o = new Set(Object.keys(e[0].morphAttributes)),
    l = {},
    h = {},
    c = e[0].morphTargetsRelative,
    f = new I();
  f.morphTargetsRelative = c;
  let u = 0;
  for (let t = 0; t < e.length; ++t) {
    const r = e[t];
    let m = 0,
      g = 0;
    if (n !== (r.index !== null))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            t +
            '. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.',
        ),
        null
      );
    for (const a in r.attributes) {
      if (!s.has(a))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              t +
              '. All geometries must have compatible attributes; make sure "' +
              a +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        );
      (l[a] === void 0 && (l[a] = []), l[a].push(r.attributes[a]), m++);
    }
    if (m !== s.size)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            t +
            '. Make sure all geometries have the same number of attributes.',
        ),
        null
      );
    if (c !== r.morphTargetsRelative)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            t +
            '. .morphTargetsRelative must be consistent throughout all geometries.',
        ),
        null
      );
    for (const a in r.morphAttributes) {
      if (!o.has(a))
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              t +
              '.  .morphAttributes must be consistent throughout all geometries.',
          ),
          null
        );
      if (r.morphAttributes[a].length !== e[0].morphAttributes[a].length)
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              t +
              '. All geometries must have the same number of morph targets for the "' +
              a +
              '" morph attribute.',
          ),
          null
        );
      (h[a] === void 0 && (h[a] = []), h[a].push(r.morphAttributes[a]), g++);
    }
    if (g !== o.size)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
            t +
            '. Make sure all geometries have the same number of morph attributes.',
        ),
        null
      );
    if (i) {
      let a;
      if (n) a = r.index.count;
      else if (r.attributes.position !== void 0) a = r.attributes.position.count;
      else
        return (
          console.error(
            'THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ' +
              t +
              '. The geometry must have either an index or a position attribute',
          ),
          null
        );
      (f.addGroup(u, a, t), (u += a));
    }
  }
  if (n) {
    let t = 0;
    const r = [];
    for (let m = 0; m < e.length; ++m) {
      const g = e[m].index;
      for (let a = 0; a < g.count; ++a) r.push(g.getX(a) + t);
      t += e[m].attributes.position.count;
    }
    f.setIndex(r);
  }
  for (const t in l) {
    const r = F(l[t]);
    if (!r)
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
            t +
            ' attribute.',
        ),
        null
      );
    f.setAttribute(t, r);
  }
  for (const t in h) {
    const r = h[t][0].length;
    if (r !== 0) {
      ((f.morphAttributes = f.morphAttributes || {}), (f.morphAttributes[t] = []));
      for (let m = 0; m < r; ++m) {
        const g = [];
        for (let d = 0; d < h[t].length; ++d) g.push(h[t][d][m]);
        const a = F(g);
        if (!a)
          return (
            console.error(
              'THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ' +
                t +
                ' morphAttribute.',
            ),
            null
          );
        f.morphAttributes[t].push(a);
      }
    }
  }
  return f;
}
function F(e) {
  let i,
    n,
    s,
    o = -1,
    l = 0;
  for (let u = 0; u < e.length; ++u) {
    const t = e[u];
    if ((i === void 0 && (i = t.array.constructor), i !== t.array.constructor))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.',
        ),
        null
      );
    if ((n === void 0 && (n = t.itemSize), n !== t.itemSize))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.',
        ),
        null
      );
    if ((s === void 0 && (s = t.normalized), s !== t.normalized))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.',
        ),
        null
      );
    if ((o === -1 && (o = t.gpuType), o !== t.gpuType))
      return (
        console.error(
          'THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.',
        ),
        null
      );
    l += t.count * n;
  }
  const h = new i(l),
    c = new G(h, n, s);
  let f = 0;
  for (let u = 0; u < e.length; ++u) {
    const t = e[u];
    if (t.isInterleavedBufferAttribute) {
      const r = f / n;
      for (let m = 0, g = t.count; m < g; m++)
        for (let a = 0; a < n; a++) {
          const d = t.getComponent(m, a);
          c.setComponent(m + r, a, d);
        }
    } else h.set(t.array, f);
    f += t.count * n;
  }
  return (o !== void 0 && (c.gpuType = o), c);
}
function $(e, i) {
  if (i === X)
    return (
      console.warn(
        'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.',
      ),
      e
    );
  if (i === N || i === O) {
    let n = e.getIndex();
    if (n === null) {
      const l = [],
        h = e.getAttribute('position');
      if (h !== void 0) {
        for (let c = 0; c < h.count; c++) l.push(c);
        (e.setIndex(l), (n = e.getIndex()));
      } else
        return (
          console.error(
            'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.',
          ),
          e
        );
    }
    const s = n.count - 2,
      o = [];
    if (i === N)
      for (let l = 1; l <= s; l++) (o.push(n.getX(0)), o.push(n.getX(l)), o.push(n.getX(l + 1)));
    else
      for (let l = 0; l < s; l++)
        l % 2 === 0
          ? (o.push(n.getX(l)), o.push(n.getX(l + 1)), o.push(n.getX(l + 2)))
          : (o.push(n.getX(l + 2)), o.push(n.getX(l + 1)), o.push(n.getX(l)));
    return (
      o.length / 3 !== s &&
        console.error(
          'THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.',
        ),
      e.setIndex(o),
      e.clearGroups(),
      e
    );
  } else
    return (
      console.error('THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:', i),
      e
    );
}
const W = (e, i, n) => {
    if (i.length === 0 || n.length === 0) throw new Error('参考模型没有可用的三角形');
    const s = new I();
    (s.setAttribute('position', new G(i, 3)), s.setIndex(new G(n, 1)), s.computeBoundingBox());
    const o = s.boundingBox;
    if (!o || o.isEmpty()) throw new Error('参考模型包围盒为空');
    const l = new S(s),
      h = new Uint8Array(e.cellCount),
      c = new T(1, 0.337, 0.219).normalize(),
      f = new R(new T(), c),
      u = e.spacing,
      t = e.origin,
      r = Math.max(0, Math.floor((o.min.x - t.x) / u) - 1),
      m = Math.min(e.nx - 1, Math.ceil((o.max.x - t.x) / u) + 1),
      g = Math.max(0, Math.floor((o.min.y - t.y) / u) - 1),
      a = Math.min(e.ny - 1, Math.ceil((o.max.y - t.y) / u) + 1),
      d = Math.max(0, Math.floor((o.min.z - t.z) / u) - 1),
      p = Math.min(e.nz - 1, Math.ceil((o.max.z - t.z) / u) + 1);
    let y = 0;
    for (let b = d; b <= p; b += 1) {
      const M = t.z + b * u;
      for (let x = g; x <= a; x += 1) {
        const w = t.y + x * u;
        for (let A = r; A <= m; A += 1)
          (f.origin.set(t.x + A * u, w, M),
            l.raycast(f, C, 0, 100).length % 2 === 1 && ((h[e.index(A, x, b)] = 1), (y += 1)));
      }
    }
    return { solid: h, cellCount: y };
  },
  U = {
    height: 1.9,
    maxWidth: 2.3,
    maxDepth: 1.75,
    bottomY: -1.06,
    rotationXDegrees: 0,
    rotationYDegrees: 0,
  },
  _ = (e) => {
    const i = e.geometry.clone();
    (i.applyMatrix4(e.matrixWorld), i.clearGroups(), (i.morphAttributes = {}));
    let n = i;
    i.index && ((n = i.toNonIndexed()), i.dispose());
    for (const s of Object.keys(n.attributes))
      s !== 'position' && s !== 'normal' && n.deleteAttribute(s);
    return (n.getAttribute('normal') || n.computeVertexNormals(), n);
  },
  k = (e) => {
    e.updateMatrixWorld(!0);
    const i = [],
      n = [],
      s = new T();
    if (
      (e.traverse((r) => {
        const m = r;
        if (!m.isMesh || !m.geometry) return;
        const g = m.geometry.getAttribute('position');
        if (!g) return;
        const a = i.length / 3;
        for (let p = 0; p < g.count; p += 1)
          (s.fromBufferAttribute(g, p).applyMatrix4(m.matrixWorld), i.push(s.x, s.y, s.z));
        const d = m.geometry.getIndex();
        if (d) for (let p = 0; p < d.count; p += 1) n.push(d.getX(p) + a);
        else for (let p = 0; p < g.count; p += 1) n.push(p + a);
      }),
      i.length < 12 || n.length < 3)
    )
      throw new Error('粗坯没有可用三角形');
    let o = Number.POSITIVE_INFINITY,
      l = Number.NEGATIVE_INFINITY;
    for (let r = 1; r < i.length; r += 3) ((o = Math.min(o, i[r])), (l = Math.max(l, i[r])));
    const h = o + Math.max(0.012, (l - o) * 0.035),
      c = [];
    for (let r = 0; r < i.length; r += 3) {
      if (i[r + 1] > h) continue;
      const m = i[r],
        g = i[r + 2];
      c.some(([a, d]) => Math.hypot(a - m, d - g) < 8e-4) || c.push([m, g]);
    }
    if (c.length >= 3) {
      let r = 0,
        m = 0;
      for (const [d, p] of c) ((r += d), (m += p));
      ((r /= c.length),
        (m /= c.length),
        c.sort((d, p) => Math.atan2(d[1] - m, d[0] - r) - Math.atan2(p[1] - m, p[0] - r)));
      const g = o - 0.002,
        a = i.length / 3;
      i.push(r, g, m);
      for (const [d, p] of c) i.push(d, g, p);
      for (let d = 0; d < c.length; d += 1) n.push(a, a + 1 + d, a + 1 + ((d + 1) % c.length));
    }
    const f = new Float32Array(i),
      u = new Uint32Array(n),
      t = new I();
    return (
      t.setAttribute('position', new G(f, 3)),
      t.setIndex(new G(u, 1)),
      { positionArray: f, indexArray: u, geometry: t, bvh: new S(t) }
    );
  },
  P = (e, i) => {
    const { nx: n, ny: s, nz: o, cellCount: l } = e,
      h = new Uint8Array(l),
      c = new Int32Array(l);
    let f = 0,
      u = 0;
    const t = (r) => {
      i[r] !== 0 || h[r] !== 0 || ((h[r] = 1), (c[u] = r), (u += 1));
    };
    for (let r = 0; r < o; r += 1)
      for (let m = 0; m < s; m += 1)
        for (let g = 0; g < n; g += 1)
          (g === 0 || m === 0 || r === 0 || g === n - 1 || m === s - 1 || r === o - 1) &&
            t(e.index(g, m, r));
    for (; f < u;) {
      const r = c[f];
      f += 1;
      const m = r % n,
        g = Math.floor(r / n) % s,
        a = Math.floor(r / (n * s));
      (t(m > 0 ? r - 1 : -1),
        t(m + 1 < n ? r + 1 : -1),
        t(g > 0 ? r - n : -1),
        t(g + 1 < s ? r + n : -1),
        t(a > 0 ? r - n * s : -1),
        t(a + 1 < o ? r + n * s : -1));
    }
    for (let r = 0; r < l; r += 1) i[r] === 0 && h[r] === 0 && (i[r] = 1);
  },
  V = (e, i) => {
    const n = new Int32Array(e.cellCount),
      s = new Int32Array(e.cellCount),
      { nx: o, ny: l, nz: h } = e;
    let c = 0,
      f = 0,
      u = 0;
    for (let r = 0; r < i.length; r += 1) {
      if (i[r] === 0 || n[r] !== 0) continue;
      u += 1;
      let m = 0,
        g = 1,
        a = 0;
      for (s[0] = r, n[r] = u; m < g;) {
        const d = s[m];
        ((m += 1), (a += 1));
        const p = d % o,
          y = Math.floor(d / o) % l,
          b = Math.floor(d / (o * l)),
          M = [
            p > 0 ? d - 1 : -1,
            p + 1 < o ? d + 1 : -1,
            y > 0 ? d - o : -1,
            y + 1 < l ? d + o : -1,
            b > 0 ? d - o * l : -1,
            b + 1 < h ? d + o * l : -1,
          ];
        for (const x of M) x < 0 || i[x] === 0 || n[x] !== 0 || ((n[x] = u), (s[g] = x), (g += 1));
      }
      a > f && ((f = a), (c = u));
    }
    if (u <= 1) return f;
    let t = 0;
    for (let r = 0; r < i.length; r += 1) i[r] !== 0 && (n[r] === c ? (t += 1) : (i[r] = 0));
    return t;
  };
function* H(e, i) {
  const { positionArray: n, indexArray: s, geometry: o, bvh: l } = i,
    h = new Uint8Array(e.cellCount),
    c = e.spacing,
    f = e.origin,
    u = new Float32Array(e.nx * e.nz).fill(Number.NEGATIVE_INFINITY);
  let t = Number.NEGATIVE_INFINITY;
  for (let y = 1; y < n.length; y += 3) t = Math.max(t, n[y]);
  const r = new T(0, -1, 0),
    m = new R(new T(), r),
    g = t + 0.05;
  for (let y = 0; y < e.nz; y += 1) {
    const b = f.z + y * c;
    for (let M = 0; M < e.nx; M += 1) {
      const x = f.x + M * c;
      m.origin.set(x, g, b);
      const w = l.raycast(m, C, 0, 100);
      if (w.length === 0) continue;
      let A = Number.NEGATIVE_INFINITY;
      for (const z of w) A = Math.max(A, z.point.y);
      u[y * e.nx + M] = A;
    }
    yield y;
  }
  o.dispose();
  const a = D(u, e.nx, e.nz, c);
  for (let y = 0; y < e.nz; y += 1)
    for (let b = 0; b < e.nx; b += 1) {
      const M = a[y * e.nx + b];
      if (!Number.isFinite(M)) continue;
      const x = Math.max(0, Math.min(e.ny - 1, Math.floor((M - f.y) / c) + 1));
      for (let w = 0; w <= x; w += 1) h[e.index(b, w, y)] = 1;
    }
  const d = V(e, h);
  if (d === 0) throw new Error('粗坯在当前精度下没有生成体素');
  if (d >= e.cellCount * 0.98) throw new Error('粗坯体素化结果异常，请检查模型是否封闭');
  const p = { positions: n, normals: new Float32Array(n.length), indices: s };
  return { solid: h, cellCount: d, ghost: p };
}
const D = (e, i, n, s) => {
    const o = e.slice(),
      l = Array.from(e)
        .filter(Number.isFinite)
        .sort((c, f) => c - f),
      h = l[Math.floor(l.length * 0.7)];
    if (h === void 0) return o;
    for (let c = 2; c < n - 2; c += 1)
      for (let f = 2; f < i - 2; f += 1) {
        const u = c * i + f,
          t = [];
        for (let g = -2; g <= 2; g += 1)
          for (let a = -2; a <= 2; a += 1) {
            const d = e[(c + g) * i + f + a];
            Number.isFinite(d) && t.push(d);
          }
        if (
          t.length < 17 ||
          !Number.isFinite(e[u - 2]) ||
          !Number.isFinite(e[u + 2]) ||
          !Number.isFinite(e[u - 2 * i]) ||
          !Number.isFinite(e[u + 2 * i])
        )
          continue;
        t.sort((g, a) => g - a);
        const r = t[Math.floor(t.length / 2)],
          m = Math.max(r, h - s);
        (!Number.isFinite(e[u]) || e[u] < m - s * 2.5) && (o[u] = m);
      }
    return o;
  },
  v = (e) => {
    e.updateMatrixWorld(!0);
    const i = [],
      n = [],
      s = new T();
    if (
      (e.traverse((l) => {
        const h = l;
        if (!h.isMesh || !h.geometry) return;
        const c = h.geometry.getAttribute('position');
        if (!c) return;
        const f = i.length / 3;
        for (let t = 0; t < c.count; t += 1)
          (s.fromBufferAttribute(c, t).applyMatrix4(h.matrixWorld), i.push(s.x, s.y, s.z));
        const u = h.geometry.getIndex();
        if (u) for (let t = 0; t < u.count; t += 1) n.push(u.getX(t) + f);
        else for (let t = 0; t < c.count; t += 1) n.push(t + f);
      }),
      i.length < 12 || n.length < 3)
    )
      throw new Error('粗坯没有可用三角形');
    const o = new Float32Array(i);
    return { positions: o, normals: new Float32Array(o.length), indices: new Uint32Array(n) };
  },
  q = (e, i) => {
    const n = H(e, k(i));
    let s = n.next();
    for (; !s.done;) s = n.next();
    return s.value;
  },
  Z = async (e, i, n) => {
    const s = H(e, k(i));
    let o = s.next(),
      l = 0;
    for (; !o.done;)
      (l % 2 === 0 && (n?.((o.value + 1) / e.nz), await new Promise((h) => setTimeout(h, 0))),
        (l += 1),
        (o = s.next()));
    return (n?.(1), o.value);
  },
  J = (e, i) => {
    const n = { ...U, ...i };
    ((e.rotation.x = (n.rotationXDegrees * Math.PI) / 180),
      (e.rotation.y = (n.rotationYDegrees * Math.PI) / 180),
      e.updateMatrixWorld(!0));
    const s = new Y().setFromObject(e);
    if (s.isEmpty()) throw new Error('粗坯包围盒为空');
    const o = s.getSize(new T());
    if (o.y <= 1e-6) throw new Error('粗坯高度为 0');
    const l = Math.min(
        n.height / o.y,
        n.maxWidth / Math.max(o.x, 1e-6),
        n.maxDepth / Math.max(o.z, 1e-6),
      ),
      h = s.getCenter(new T()),
      c = n.bottomY + (o.y * l) / 2,
      f = new B().makeTranslation(0, c, 0);
    (f.multiply(new B().makeScale(l, l, l)), f.multiply(new B().makeTranslation(-h.x, -h.y, -h.z)));
    const u = new L();
    return ((u.matrixAutoUpdate = !1), u.matrix.copy(f), u.add(e), u.updateMatrixWorld(!0), u);
  },
  K = (e, i, n) => {
    const s = { ...U, ...n };
    ((i.rotation.x = (s.rotationXDegrees * Math.PI) / 180),
      (i.rotation.y = (s.rotationYDegrees * Math.PI) / 180),
      i.updateMatrixWorld(!0));
    const o = [],
      l = new Set();
    i.traverse((c) => {
      const f = c;
      !f.isMesh || !f.geometry || (l.add(f.geometry), o.push(_(f)));
    });
    let h = null;
    try {
      if (o.length === 0) throw new Error('GLB 中没有可用的网格');
      const c = new Y();
      for (const E of o) (E.computeBoundingBox(), E.boundingBox && c.union(E.boundingBox));
      if (c.isEmpty()) throw new Error('GLB 包围盒为空');
      const f = c.getSize(new T());
      if (f.y <= 1e-6) throw new Error('GLB 高度为 0，无法作为雕刻目标');
      const u = Math.min(
          s.height / f.y,
          s.maxWidth / Math.max(f.x, 1e-6),
          s.maxDepth / Math.max(f.z, 1e-6),
        ),
        t = c.getCenter(new T()),
        r = f.y * u,
        m = s.bottomY + r / 2,
        g = new B().makeTranslation(0, m, 0);
      (g.multiply(new B().makeScale(u, u, u)),
        g.multiply(new B().makeTranslation(-t.x, -t.y, -t.z)));
      for (const E of o) E.applyMatrix4(g);
      if (((h = j(o, !1)), !h)) throw new Error('GLB 网格合并失败');
      const a = h.getAttribute('position'),
        d = h.getAttribute('normal');
      if (!a || !d) throw new Error('GLB 缺少顶点或法线数据');
      const p = new Float32Array(a.array),
        y = new Float32Array(d.array),
        b = new Uint32Array(a.count);
      for (let E = 0; E < b.length; E += 1) b[E] = E;
      const M = { positions: p, normals: y, indices: b };
      h.computeBoundingBox();
      const x = h.boundingBox;
      if (!x) throw new Error('GLB 最终包围盒为空');
      const w = e.halfExtents,
        A = 0.035;
      if (
        x.min.x < -w.x + A ||
        x.max.x > w.x - A ||
        x.min.y < -w.y + A ||
        x.max.y > w.y - A ||
        x.min.z < -w.z + A ||
        x.max.z > w.z - A
      )
        throw new Error('参考模型超出木料范围，请调整 fit 参数');
      const z = W(e, p, b);
      if (z.cellCount === 0) throw new Error('参考模型在当前精度下没有生成有效体素');
      return { solid: z.solid, cellCount: z.cellCount, ghost: M };
    } finally {
      for (const c of o) c.dispose();
      h?.dispose();
      for (const c of l) c.dispose();
    }
  },
  tt = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        DEFAULT_MODEL_FIT: U,
        buildModelTargetFromScene: K,
        buildSolidBlankFromObject: q,
        buildSolidBlankFromObjectAsync: Z,
        extractBlankGhost: v,
        fillEnclosedAir: P,
        fitModelSceneForPreview: J,
        repairBlankHeights: D,
      },
      Symbol.toStringTag,
      { value: 'Module' },
    ),
  );
export { K as b, J as f, tt as m, $ as t };
