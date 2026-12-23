function UT(i, e, t, n) {
  let s = {},
    r = {},
    a = [],
    o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(T, M) {
    let x = M.program;
    n.uniformBlockBinding(T, x);
  }
  function c(T, M) {
    let x = s[T.id];
    x === void 0 && (m(T), (x = f(T)), (s[T.id] = x), T.addEventListener("dispose", p));
    let D = M.program;
    n.updateUBOMapping(T, D);
    let R = e.render.frame;
    r[T.id] !== R && (u(T), (r[T.id] = R));
  }
  function f(T) {
    let M = h();
    T.__bindingPointIndex = M;
    let x = i.createBuffer(),
      D = T.__size,
      R = T.usage;
    return (
      i.bindBuffer(i.UNIFORM_BUFFER, x),
      i.bufferData(i.UNIFORM_BUFFER, D, R),
      i.bindBuffer(i.UNIFORM_BUFFER, null),
      i.bindBufferBase(i.UNIFORM_BUFFER, M, x),
      x
    );
  }
  function h() {
    for (let T = 0; T < o; T++) if (a.indexOf(T) === -1) return (a.push(T), T);
    return (
      console.error(
        "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
      ),
      0
    );
  }
  function u(T) {
    let M = s[T.id],
      x = T.uniforms,
      D = T.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, M);
    for (let R = 0, C = x.length; R < C; R++) {
      let v = Array.isArray(x[R]) ? x[R] : [x[R]];
      for (let b = 0, S = v.length; b < S; b++) {
        let P = v[b];
        if (d(P, R, b, D) === !0) {
          let B = P.__offset,
            k = Array.isArray(P.value) ? P.value : [P.value],
            G = 0;
          for (let j = 0; j < k.length; j++) {
            let K = k[j],
              re = y(K);
            typeof K == "number" || typeof K == "boolean"
              ? ((P.__data[0] = K), i.bufferSubData(i.UNIFORM_BUFFER, B + G, P.__data))
              : K.isMatrix3
                ? ((P.__data[0] = K.elements[0]),
                  (P.__data[1] = K.elements[1]),
                  (P.__data[2] = K.elements[2]),
                  (P.__data[3] = 0),
                  (P.__data[4] = K.elements[3]),
                  (P.__data[5] = K.elements[4]),
                  (P.__data[6] = K.elements[5]),
                  (P.__data[7] = 0),
                  (P.__data[8] = K.elements[6]),
                  (P.__data[9] = K.elements[7]),
                  (P.__data[10] = K.elements[8]),
                  (P.__data[11] = 0))
                : (K.toArray(P.__data, G), (G += re.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          i.bufferSubData(i.UNIFORM_BUFFER, B, P.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function d(T, M, x, D) {
    let R = T.value,
      C = M + "_" + x;
    if (D[C] === void 0)
      return (typeof R == "number" || typeof R == "boolean" ? (D[C] = R) : (D[C] = R.clone()), !0);
    {
      let v = D[C];
      if (typeof R == "number" || typeof R == "boolean") {
        if (v !== R) return ((D[C] = R), !0);
      } else if (v.equals(R) === !1) return (v.copy(R), !0);
    }
    return !1;
  }
  function m(T) {
    let M = T.uniforms,
      x = 0,
      D = 16;
    for (let C = 0, v = M.length; C < v; C++) {
      let b = Array.isArray(M[C]) ? M[C] : [M[C]];
      for (let S = 0, P = b.length; S < P; S++) {
        let B = b[S],
          k = Array.isArray(B.value) ? B.value : [B.value];
        for (let G = 0, j = k.length; G < j; G++) {
          let K = k[G],
            re = y(K),
            Z = x % D,
            fe = Z % re.boundary,
            Le = Z + fe;
          ((x += fe),
            Le !== 0 && D - Le < re.storage && (x += D - Le),
            (B.__data = new Float32Array(re.storage / Float32Array.BYTES_PER_ELEMENT)),
            (B.__offset = x),
            (x += re.storage));
        }
      }
    }
    let R = x % D;
    return (R > 0 && (x += D - R), (T.__size = x), (T.__cache = {}), this);
  }
  function y(T) {
    let M = { boundary: 0, storage: 0 };
    return (
      typeof T == "number" || typeof T == "boolean"
        ? ((M.boundary = 4), (M.storage = 4))
        : T.isVector2
          ? ((M.boundary = 8), (M.storage = 8))
          : T.isVector3 || T.isColor
            ? ((M.boundary = 16), (M.storage = 12))
            : T.isVector4
              ? ((M.boundary = 16), (M.storage = 16))
              : T.isMatrix3
                ? ((M.boundary = 48), (M.storage = 48))
                : T.isMatrix4
                  ? ((M.boundary = 64), (M.storage = 64))
                  : T.isTexture
                    ? console.warn(
                        "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                      )
                    : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", T),
      M
    );
  }
  function p(T) {
    let M = T.target;
    M.removeEventListener("dispose", p);
    let x = a.indexOf(M.__bindingPointIndex);
    (a.splice(x, 1), i.deleteBuffer(s[M.id]), delete s[M.id], delete r[M.id]);
  }
  function g() {
    for (let T in s) i.deleteBuffer(s[T]);
    ((a = []), (s = {}), (r = {}));
  }
  return { bind: l, update: c, dispose: g };
}

function Nc(i, e, t, n, s, r) {
  (Ja.subVectors(i, t).addScalar(0.5).multiply(n),
    s !== void 0 ? ((Yo.x = r * Ja.x - s * Ja.y), (Yo.y = s * Ja.x + r * Ja.y)) : Yo.copy(Ja),
    i.copy(e),
    (i.x += Yo.x),
    (i.y += Yo.y),
    i.applyMatrix4(Pv));
}

function ed(i, e) {
  return i - e;
}

function NT(i, e) {
  return i.z - e.z;
}

function kT(i, e) {
  return e.z - i.z;
}

function HT(i, e, t = 0) {
  let n = e.itemSize;
  if (i.isInterleavedBufferAttribute || i.array.constructor !== e.array.constructor) {
    let s = i.count;
    for (let r = 0; r < s; r++)
      for (let a = 0; a < n; a++) e.setComponent(r + t, a, i.getComponent(r, a));
  } else e.array.set(i.array, t * n);
  e.needsUpdate = !0;
}

function qr(i, e) {
  if (i.constructor !== e.constructor) {
    let t = Math.min(i.length, e.length);
    for (let n = 0; n < t; n++) e[n] = i[n];
  } else {
    let t = Math.min(i.length, e.length);
    e.set(new i.constructor(i.buffer, 0, t));
  }
}

function Wc(i, e, t, n, s, r) {
  let a = i.geometry.attributes.position;
  if (
    (eh.fromBufferAttribute(a, s),
    th.fromBufferAttribute(a, r),
    t.distanceSqToSegment(eh, th, nd, eg) > n)
  )
    return;
  nd.applyMatrix4(i.matrixWorld);
  let l = e.ray.origin.distanceTo(nd);
  if (!(l < e.near || l > e.far))
    return {
      distance: l,
      point: eg.clone().applyMatrix4(i.matrixWorld),
      index: s,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i,
    };
}

function sg(i, e, t, n, s, r, a) {
  let o = Fd.distanceSqToPoint(i);
  if (o < t) {
    let l = new N();
    (Fd.closestPointToPoint(i, l), l.applyMatrix4(n));
    let c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
    r.push({
      distance: c,
      distanceToRay: Math.sqrt(o),
      point: l,
      index: e,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: a,
    });
  }
}

function Qp() {
  let i = 0,
    e = 0,
    t = 0,
    n = 0;
  function s(r, a, o, l) {
    ((i = r), (e = o), (t = -3 * r + 3 * a - 2 * o - l), (n = 2 * r - 2 * a + o + l));
  }
  return {
    initCatmullRom: function (r, a, o, l, c) {
      s(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function (r, a, o, l, c, f, h) {
      let u = (a - r) / c - (o - r) / (c + f) + (o - a) / f,
        d = (o - a) / f - (l - a) / (f + h) + (l - o) / h;
      ((u *= f), (d *= f), s(a, o, u, d));
    },
    calc: function (r) {
      let a = r * r,
        o = a * r;
      return i + e * r + t * a + n * o;
    },
  };
}

function rg(i, e, t, n, s) {
  let r = (n - e) * 0.5,
    a = (s - t) * 0.5,
    o = i * i,
    l = i * o;
  return (2 * t - 2 * n + r + a) * l + (-3 * t + 3 * n - 2 * r - a) * o + r * i + t;
}

function GT(i, e) {
  let t = 1 - i;
  return t * t * e;
}

function VT(i, e) {
  return 2 * (1 - i) * i * e;
}

function WT(i, e) {
  return i * i * e;
}

function fl(i, e, t, n) {
  return GT(i, e) + VT(i, t) + WT(i, n);
}

function XT(i, e) {
  let t = 1 - i;
  return t * t * t * e;
}

function YT(i, e) {
  let t = 1 - i;
  return 3 * t * t * i * e;
}

function KT(i, e) {
  return 3 * (1 - i) * i * i * e;
}

function QT(i, e) {
  return i * i * i * e;
}

function hl(i, e, t, n, s) {
  return XT(i, e) + YT(i, t) + KT(i, n) + QT(i, s);
}

function Iv(i, e, t, n, s) {
  let r, a;
  if (s === hw(i, e, t, n) > 0) for (r = e; r < t; r += n) a = ag(r, i[r], i[r + 1], a);
  else for (r = t - n; r >= e; r -= n) a = ag(r, i[r], i[r + 1], a);
  return (a && Zh(a, a.next) && (Nl(a), (a = a.next)), a);
}

function pa(i, e) {
  if (!i) return i;
  e || (e = i);
  let t = i,
    n;
  do
    if (((n = !1), !t.steiner && (Zh(t, t.next) || pi(t.prev, t, t.next) === 0))) {
      if ((Nl(t), (t = e = t.prev), t === t.next)) break;
      n = !0;
    } else t = t.next;
  while (n || t !== e);
  return e;
}

function Ll(i, e, t, n, s, r, a) {
  if (!i) return;
  !a && r && rw(i, n, s, r);
  let o = i,
    l,
    c;
  for (; i.prev !== i.next; ) {
    if (((l = i.prev), (c = i.next), r ? jT(i, n, s, r) : ZT(i))) {
      (e.push((l.i / t) | 0),
        e.push((i.i / t) | 0),
        e.push((c.i / t) | 0),
        Nl(i),
        (i = c.next),
        (o = c.next));
      continue;
    }
    if (((i = c), i === o)) {
      a
        ? a === 1
          ? ((i = JT(pa(i), e, t)), Ll(i, e, t, n, s, r, 2))
          : a === 2 && $T(i, e, t, n, s, r)
        : Ll(pa(i), e, t, n, s, r, 1);
      break;
    }
  }
}

function ZT(i) {
  let e = i.prev,
    t = i,
    n = i.next;
  if (pi(e, t, n) >= 0) return !1;
  let s = e.x,
    r = t.x,
    a = n.x,
    o = e.y,
    l = t.y,
    c = n.y,
    f = s < r ? (s < a ? s : a) : r < a ? r : a,
    h = o < l ? (o < c ? o : c) : l < c ? l : c,
    u = s > r ? (s > a ? s : a) : r > a ? r : a,
    d = o > l ? (o > c ? o : c) : l > c ? l : c,
    m = n.next;
  for (; m !== e; ) {
    if (
      m.x >= f &&
      m.x <= u &&
      m.y >= h &&
      m.y <= d &&
      no(s, o, r, l, a, c, m.x, m.y) &&
      pi(m.prev, m, m.next) >= 0
    )
      return !1;
    m = m.next;
  }
  return !0;
}

function jT(i, e, t, n) {
  let s = i.prev,
    r = i,
    a = i.next;
  if (pi(s, r, a) >= 0) return !1;
  let o = s.x,
    l = r.x,
    c = a.x,
    f = s.y,
    h = r.y,
    u = a.y,
    d = o < l ? (o < c ? o : c) : l < c ? l : c,
    m = f < h ? (f < u ? f : u) : h < u ? h : u,
    y = o > l ? (o > c ? o : c) : l > c ? l : c,
    p = f > h ? (f > u ? f : u) : h > u ? h : u,
    g = Hd(d, m, e, t, n),
    T = Hd(y, p, e, t, n),
    M = i.prevZ,
    x = i.nextZ;
  for (; M && M.z >= g && x && x.z <= T; ) {
    if (
      (M.x >= d &&
        M.x <= y &&
        M.y >= m &&
        M.y <= p &&
        M !== s &&
        M !== a &&
        no(o, f, l, h, c, u, M.x, M.y) &&
        pi(M.prev, M, M.next) >= 0) ||
      ((M = M.prevZ),
      x.x >= d &&
        x.x <= y &&
        x.y >= m &&
        x.y <= p &&
        x !== s &&
        x !== a &&
        no(o, f, l, h, c, u, x.x, x.y) &&
        pi(x.prev, x, x.next) >= 0)
    )
      return !1;
    x = x.nextZ;
  }
  for (; M && M.z >= g; ) {
    if (
      M.x >= d &&
      M.x <= y &&
      M.y >= m &&
      M.y <= p &&
      M !== s &&
      M !== a &&
      no(o, f, l, h, c, u, M.x, M.y) &&
      pi(M.prev, M, M.next) >= 0
    )
      return !1;
    M = M.prevZ;
  }
  for (; x && x.z <= T; ) {
    if (
      x.x >= d &&
      x.x <= y &&
      x.y >= m &&
      x.y <= p &&
      x !== s &&
      x !== a &&
      no(o, f, l, h, c, u, x.x, x.y) &&
      pi(x.prev, x, x.next) >= 0
    )
      return !1;
    x = x.nextZ;
  }
  return !0;
}

function JT(i, e, t) {
  let n = i;
  do {
    let s = n.prev,
      r = n.next.next;
    (!Zh(s, r) &&
      Uv(s, n, n.next, r) &&
      Fl(s, r) &&
      Fl(r, s) &&
      (e.push((s.i / t) | 0),
      e.push((n.i / t) | 0),
      e.push((r.i / t) | 0),
      Nl(n),
      Nl(n.next),
      (n = i = r)),
      (n = n.next));
  } while (n !== i);
  return pa(n);
}

function $T(i, e, t, n, s, r) {
  let a = i;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && lw(a, o)) {
        let l = Bv(a, o);
        ((a = pa(a, a.next)),
          (l = pa(l, l.next)),
          Ll(a, e, t, n, s, r, 0),
          Ll(l, e, t, n, s, r, 0));
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i);
}

function ew(i, e, t, n) {
  let s = [],
    r,
    a,
    o,
    l,
    c;
  for (r = 0, a = e.length; r < a; r++)
    ((o = e[r] * n),
      (l = r < a - 1 ? e[r + 1] * n : i.length),
      (c = Iv(i, o, l, n, !1)),
      c === c.next && (c.steiner = !0),
      s.push(ow(c)));
  for (s.sort(tw), r = 0; r < s.length; r++) t = iw(s[r], t);
  return t;
}

function tw(i, e) {
  return i.x - e.x;
}

function iw(i, e) {
  let t = nw(i, e);
  if (!t) return e;
  let n = Bv(t, i);
  return (pa(n, n.next), pa(t, t.next));
}

function nw(i, e) {
  let t = e,
    n = -1 / 0,
    s,
    r = i.x,
    a = i.y;
  do {
    if (a <= t.y && a >= t.next.y && t.next.y !== t.y) {
      let u = t.x + ((a - t.y) * (t.next.x - t.x)) / (t.next.y - t.y);
      if (u <= r && u > n && ((n = u), (s = t.x < t.next.x ? t : t.next), u === r)) return s;
    }
    t = t.next;
  } while (t !== e);
  if (!s) return null;
  let o = s,
    l = s.x,
    c = s.y,
    f = 1 / 0,
    h;
  t = s;
  do
    (r >= t.x &&
      t.x >= l &&
      r !== t.x &&
      no(a < c ? r : n, a, l, c, a < c ? n : r, a, t.x, t.y) &&
      ((h = Math.abs(a - t.y) / (r - t.x)),
      Fl(t, i) &&
        (h < f || (h === f && (t.x > s.x || (t.x === s.x && sw(s, t))))) &&
        ((s = t), (f = h))),
      (t = t.next));
  while (t !== o);
  return s;
}

function sw(i, e) {
  return pi(i.prev, i, e.prev) < 0 && pi(e.next, i, i.next) < 0;
}

function rw(i, e, t, n) {
  let s = i;
  do
    (s.z === 0 && (s.z = Hd(s.x, s.y, e, t, n)),
      (s.prevZ = s.prev),
      (s.nextZ = s.next),
      (s = s.next));
  while (s !== i);
  ((s.prevZ.nextZ = null), (s.prevZ = null), aw(s));
}

function aw(i) {
  let e,
    t,
    n,
    s,
    r,
    a,
    o,
    l,
    c = 1;
  do {
    for (t = i, i = null, r = null, a = 0; t; ) {
      for (a++, n = t, o = 0, e = 0; e < c && (o++, (n = n.nextZ), !!n); e++);
      for (l = c; o > 0 || (l > 0 && n); )
        (o !== 0 && (l === 0 || !n || t.z <= n.z)
          ? ((s = t), (t = t.nextZ), o--)
          : ((s = n), (n = n.nextZ), l--),
          r ? (r.nextZ = s) : (i = s),
          (s.prevZ = r),
          (r = s));
      t = n;
    }
    ((r.nextZ = null), (c *= 2));
  } while (a > 1);
  return i;
}

function Hd(i, e, t, n, s) {
  return (
    (i = ((i - t) * s) | 0),
    (e = ((e - n) * s) | 0),
    (i = (i | (i << 8)) & 16711935),
    (i = (i | (i << 4)) & 252645135),
    (i = (i | (i << 2)) & 858993459),
    (i = (i | (i << 1)) & 1431655765),
    (e = (e | (e << 8)) & 16711935),
    (e = (e | (e << 4)) & 252645135),
    (e = (e | (e << 2)) & 858993459),
    (e = (e | (e << 1)) & 1431655765),
    i | (e << 1)
  );
}

function ow(i) {
  let e = i,
    t = i;
  do ((e.x < t.x || (e.x === t.x && e.y < t.y)) && (t = e), (e = e.next));
  while (e !== i);
  return t;
}

function no(i, e, t, n, s, r, a, o) {
  return (
    (s - a) * (e - o) >= (i - a) * (r - o) &&
    (i - a) * (n - o) >= (t - a) * (e - o) &&
    (t - a) * (r - o) >= (s - a) * (n - o)
  );
}

function lw(i, e) {
  return (
    i.next.i !== e.i &&
    i.prev.i !== e.i &&
    !cw(i, e) &&
    ((Fl(i, e) && Fl(e, i) && fw(i, e) && (pi(i.prev, i, e.prev) || pi(i, e.prev, e))) ||
      (Zh(i, e) && pi(i.prev, i, i.next) > 0 && pi(e.prev, e, e.next) > 0))
  );
}

function pi(i, e, t) {
  return (e.y - i.y) * (t.x - e.x) - (e.x - i.x) * (t.y - e.y);
}

function Zh(i, e) {
  return i.x === e.x && i.y === e.y;
}

function Uv(i, e, t, n) {
  let s = Jc(pi(i, e, t)),
    r = Jc(pi(i, e, n)),
    a = Jc(pi(t, n, i)),
    o = Jc(pi(t, n, e));
  return !!(
    (s !== r && a !== o) ||
    (s === 0 && jc(i, t, e)) ||
    (r === 0 && jc(i, n, e)) ||
    (a === 0 && jc(t, i, n)) ||
    (o === 0 && jc(t, e, n))
  );
}

function jc(i, e, t) {
  return (
    e.x <= Math.max(i.x, t.x) &&
    e.x >= Math.min(i.x, t.x) &&
    e.y <= Math.max(i.y, t.y) &&
    e.y >= Math.min(i.y, t.y)
  );
}

function Jc(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}

function cw(i, e) {
  let t = i;
  do {
    if (t.i !== i.i && t.next.i !== i.i && t.i !== e.i && t.next.i !== e.i && Uv(t, t.next, i, e))
      return !0;
    t = t.next;
  } while (t !== i);
  return !1;
}

function Fl(i, e) {
  return pi(i.prev, i, i.next) < 0
    ? pi(i, e, i.next) >= 0 && pi(i, i.prev, e) >= 0
    : pi(i, e, i.prev) < 0 || pi(i, i.next, e) < 0;
}

function fw(i, e) {
  let t = i,
    n = !1,
    s = (i.x + e.x) / 2,
    r = (i.y + e.y) / 2;
  do
    (t.y > r != t.next.y > r &&
      t.next.y !== t.y &&
      s < ((t.next.x - t.x) * (r - t.y)) / (t.next.y - t.y) + t.x &&
      (n = !n),
      (t = t.next));
  while (t !== i);
  return n;
}

function Bv(i, e) {
  let t = new Gd(i.i, i.x, i.y),
    n = new Gd(e.i, e.x, e.y),
    s = i.next,
    r = e.prev;
  return (
    (i.next = e),
    (e.prev = i),
    (t.next = s),
    (s.prev = t),
    (n.next = t),
    (t.prev = n),
    (r.next = n),
    (n.prev = r),
    n
  );
}

function ag(i, e, t, n) {
  let s = new Gd(i, e, t);
  return (
    n
      ? ((s.next = n.next), (s.prev = n), (n.next.prev = s), (n.next = s))
      : ((s.prev = s), (s.next = s)),
    s
  );
}

function Nl(i) {
  ((i.next.prev = i.prev),
    (i.prev.next = i.next),
    i.prevZ && (i.prevZ.nextZ = i.nextZ),
    i.nextZ && (i.nextZ.prevZ = i.prevZ));
}

function Gd(i, e, t) {
  ((this.i = i),
    (this.x = e),
    (this.y = t),
    (this.prev = null),
    (this.next = null),
    (this.z = 0),
    (this.prevZ = null),
    (this.nextZ = null),
    (this.steiner = !1));
}

function hw(i, e, t, n) {
  let s = 0;
  for (let r = e, a = t - n; r < t; r += n) ((s += (i[a] - i[r]) * (i[r + 1] + i[a + 1])), (a = r));
  return s;
}

function og(i) {
  let e = i.length;
  e > 2 && i[e - 1].equals(i[0]) && i.pop();
}

function lg(i, e) {
  for (let t = 0; t < e.length; t++) (i.push(e[t].x), i.push(e[t].y));
}

function dw(i, e, t) {
  if (((t.shapes = []), Array.isArray(i)))
    for (let n = 0, s = i.length; n < s; n++) {
      let r = i[n];
      t.shapes.push(r.uuid);
    }
  else t.shapes.push(i.uuid);
  return (
    (t.options = Object.assign({}, e)),
    e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()),
    t
  );
}

function pw(i, e) {
  if (((e.shapes = []), Array.isArray(i)))
    for (let t = 0, n = i.length; t < n; t++) {
      let s = i[t];
      e.shapes.push(s.uuid);
    }
  else e.shapes.push(i.uuid);
  return e;
}

function cg(i, e, t) {
  let n = `${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,
    s = `${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;
  return t.has(n) === !0 || t.has(s) === !0 ? !1 : (t.add(n), t.add(s), !0);
}

function aa(i, e, t) {
  return !i || (!t && i.constructor === e)
    ? i
    : typeof e.BYTES_PER_ELEMENT == "number"
      ? new e(i)
      : Array.prototype.slice.call(i);
}

function Lv(i) {
  return ArrayBuffer.isView(i) && !(i instanceof DataView);
}

function Fv(i) {
  function e(s, r) {
    return i[s] - i[r];
  }
  let t = i.length,
    n = new Array(t);
  for (let s = 0; s !== t; ++s) n[s] = s;
  return (n.sort(e), n);
}

function Vd(i, e, t) {
  let n = i.length,
    s = new i.constructor(n);
  for (let r = 0, a = 0; a !== n; ++r) {
    let o = t[r] * e;
    for (let l = 0; l !== e; ++l) s[a++] = i[o + l];
  }
  return s;
}

function qp(i, e, t, n) {
  let s = 1,
    r = i[0];
  for (; r !== void 0 && r[n] === void 0; ) r = i[s++];
  if (r === void 0) return;
  let a = r[n];
  if (a !== void 0)
    if (Array.isArray(a))
      do ((a = r[n]), a !== void 0 && (e.push(r.time), t.push.apply(t, a)), (r = i[s++]));
      while (r !== void 0);
    else if (a.toArray !== void 0)
      do ((a = r[n]), a !== void 0 && (e.push(r.time), a.toArray(t, t.length)), (r = i[s++]));
      while (r !== void 0);
    else
      do ((a = r[n]), a !== void 0 && (e.push(r.time), t.push(a)), (r = i[s++]));
      while (r !== void 0);
}

function mw(i, e, t, n, s = 30) {
  let r = i.clone();
  r.name = e;
  let a = [];
  for (let l = 0; l < r.tracks.length; ++l) {
    let c = r.tracks[l],
      f = c.getValueSize(),
      h = [],
      u = [];
    for (let d = 0; d < c.times.length; ++d) {
      let m = c.times[d] * s;
      if (!(m < t || m >= n)) {
        h.push(c.times[d]);
        for (let y = 0; y < f; ++y) u.push(c.values[d * f + y]);
      }
    }
    h.length !== 0 &&
      ((c.times = aa(h, c.times.constructor)), (c.values = aa(u, c.values.constructor)), a.push(c));
  }
  r.tracks = a;
  let o = 1 / 0;
  for (let l = 0; l < r.tracks.length; ++l) o > r.tracks[l].times[0] && (o = r.tracks[l].times[0]);
  for (let l = 0; l < r.tracks.length; ++l) r.tracks[l].shift(-1 * o);
  return (r.resetDuration(), r);
}

function gw(i, e = 0, t = i, n = 30) {
  n <= 0 && (n = 30);
  let s = t.tracks.length,
    r = e / n;
  for (let a = 0; a < s; ++a) {
    let o = t.tracks[a],
      l = o.ValueTypeName;
    if (l === "bool" || l === "string") continue;
    let c = i.tracks.find(function (g) {
      return g.name === o.name && g.ValueTypeName === l;
    });
    if (c === void 0) continue;
    let f = 0,
      h = o.getValueSize();
    o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (f = h / 3);
    let u = 0,
      d = c.getValueSize();
    c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (u = d / 3);
    let m = o.times.length - 1,
      y;
    if (r <= o.times[0]) {
      let g = f,
        T = h - f;
      y = o.values.slice(g, T);
    } else if (r >= o.times[m]) {
      let g = m * h + f,
        T = g + h - f;
      y = o.values.slice(g, T);
    } else {
      let g = o.createInterpolant(),
        T = f,
        M = h - f;
      (g.evaluate(r), (y = g.resultBuffer.slice(T, M)));
    }
    l === "quaternion" && new bi().fromArray(y).normalize().conjugate().toArray(y);
    let p = c.times.length;
    for (let g = 0; g < p; ++g) {
      let T = g * d + u;
      if (l === "quaternion") bi.multiplyQuaternionsFlat(c.values, T, y, 0, c.values, T);
      else {
        let M = d - u * 2;
        for (let x = 0; x < M; ++x) c.values[T + x] -= y[x];
      }
    }
  }
  return ((i.blendMode = Wp), i);
}

function xw(i) {
  switch (i.toLowerCase()) {
    case "scalar":
    case "double":
    case "float":
    case "number":
    case "integer":
      return xa;
    case "vector":
    case "vector2":
    case "vector3":
    case "vector4":
      return Sa;
    case "color":
      return zl;
    case "quaternion":
      return ya;
    case "bool":
    case "boolean":
      return ir;
    case "string":
      return nr;
  }
  throw new Error("THREE.KeyframeTrack: Unsupported typeName: " + i);
}

function yw(i) {
  if (i.type === void 0)
    throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");
  let e = xw(i.type);
  if (i.times === void 0) {
    let t = [],
      n = [];
    (qp(i.keys, t, n, "value"), (i.times = t), (i.values = n));
  }
  return e.parse !== void 0 ? e.parse(i) : new e(i.name, i.times, i.values, i.interpolation);
}

function xg() {
  return performance.now();
}

function Mg(i, e) {
  return i.distance - e.distance;
}

function up(i, e, t, n) {
  let s = !0;
  if ((i.layers.test(e.layers) && i.raycast(e, t) === !1 && (s = !1), s === !0 && n === !0)) {
    let r = i.children;
    for (let a = 0, o = r.length; a < o; a++) up(r[a], e, t, !0);
  }
}

function kv(i) {
  let e = [];
  i.isBone === !0 && e.push(i);
  for (let t = 0; t < i.children.length; t++) e.push.apply(e, kv(i.children[t]));
  return e;
}

function wi(i, e, t, n, s, r, a) {
  sf.set(s, r, a).unproject(n);
  let o = e[i];
  if (o !== void 0) {
    let l = t.getAttribute("position");
    for (let c = 0, f = o.length; c < f; c++) l.setXYZ(o[c], sf.x, sf.y, sf.z);
  }
}
