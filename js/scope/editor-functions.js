async function V1() {
  let i = { role: "signedout", uid: null, db: null, user: null, owner: !1, editor: !1, real: !0 },
    e = typeof window < "u" ? window.claude : null;
  if (!e || !e.use) return ((i.real = !1), i);
  let t = null,
    n = null;
  try {
    [t, n] = await Promise.all([e.use("db"), e.use("user")]);
  } catch {}
  if (((i.db = t), (i.user = n), !n)) return i;
  try {
    let [s, r, a, o] = await Promise.all([n.id(), n.can("data.write"), n.isOwner(), n.canEdit()]);
    ((i.uid = s),
      (i.owner = !!a),
      (i.editor = !!o),
      !t || !s
        ? (i.role = "signedout")
        : r === !0 || a || o
          ? (i.role = "signer")
          : r === !1
            ? (i.role = "viewer")
            : (i.role = "unsure"));
  } catch {}
  return i;
}

function W1(i, { onRemote: e, onOwn: t, onStatus: n }) {
  let { db: s, uid: r } = i,
    $lc = null,
    $lm = !1,
    $lg = () => {
      if ($lm) return $lc || [];
      try {
        let z = JSON.parse(localStorage.getItem("popupcard.mine.v1") || "null");
        if (Array.isArray(z)) return z;
      } catch {}
      return $lc || [];
    },
    $ls = (z) => {
      $lc = z;
      if ($lm) return;
      try {
        z && z.length
          ? localStorage.setItem("popupcard.mine.v1", JSON.stringify(z))
          : localStorage.removeItem("popupcard.mine.v1");
      } catch {}
    },
    a = new Map(),
    o = null,
    l = null,
    c = !1,
    f = null,
    h = !1,
    u = null,
    d = null,
    m = 0,
    y = !1,
    p = (C) => n && n(C);
  function g() {
    if (!s) {
      p("offline");
      return;
    }
    ((l = setTimeout(() => {
      c || p("slow");
    }, 1e4)),
      (o = s.collection(du).onSnapshot(
        (C) => {
          let v = [];
          for (let b of C.docChanges()) {
            let S = b.doc.id;
            if (b.type === "removed") {
              (a.delete(S), v.push(S));
              continue;
            }
            let P = b.doc.data() || {},
              B = Array.isArray(P.items) ? P.items : [];
            if (S === r) {
              let k = JSON.stringify(B);
              if (k === f || h || u !== null) continue;
              ((f = k), a.set(S, B), t && t(B, !0));
              continue;
            }
            (a.set(S, B), v.push(S));
          }
          (!C.metadata.fromCache && !c && ((c = !0), clearTimeout(l), p("live")), v.length && e(v));
        },
        (C) => {
          (clearTimeout(l), (y = !0), p(C && C.code === "revoked" ? "revoked" : "error"));
        },
      )));
  }
  async function T() {
    if (!s || !r) return $lg();
    try {
      let C = await s.doc(`${du}/${r}`).get();
      if (!C.exists) return $lg();
      let v = Array.isArray(C.data().items) ? C.data().items : [];
      return ((f = JSON.stringify(v)), v);
    } catch {
      return $lg();
    }
  }
  async function M() {
    if ((clearTimeout(d), (d = null), h || u === null || !s || !r || y)) return;
    let C = u,
      v = JSON.stringify(C);
    if (v === f) {
      ((u = null), p("saved"));
      return;
    }
    if (v.length > Ji.bytes) {
      p("toobig");
      return;
    }
    ((h = !0), p("saving"));
    try {
      let b = s.doc(`${du}/${r}`);
      (C.length ? await b.set({ v: 1, items: C, at: Date.now() }) : await b.delete(),
        (f = v),
        (m = 0),
        u === C && (u = null),
        (h = !1),
        p("saved"),
        u !== null && x(300));
    } catch (b) {
      h = !1;
      let S = b && b.code;
      if (
        S === "invalid_argument" ||
        S === "not_granted" ||
        S === "revoked" ||
        S === "capability_disabled" ||
        S === "permission_denied" ||
        S === "unauthenticated"
      ) {
        ((y = !0), $ls(u === null ? C : u), (u = null), p("refused"));
        return;
      }
      if (S === "quota_exceeded") {
        p("full");
        return;
      }
      (m++, p("retry"), x(Math.min(3e4, 800 * 2 ** m) * (0.6 + Math.random() * 0.8)));
    }
  }
  function x(C) {
    (clearTimeout(d), (d = setTimeout(M, C)));
  }
  function D(C, v) {
    if (!s || !r || y || $lm) {
      ($ls(C), p("local"));
      return;
    }
    ((u = C), p("unsaved"), x(v ? 2500 : 700));
  }
  async function R(C, v) {
    if (!s) return !1;
    try {
      let b = s.doc(`${du}/${C}`);
      return (v.length ? await b.set({ v: 1, items: v, at: Date.now() }) : await b.delete(), !0);
    } catch {
      return !1;
    }
  }
  return (
    typeof document < "u" &&
      (document.addEventListener("visibilitychange", () => {
        document.hidden && M();
      }),
      addEventListener("pagehide", () => M())),
    {
      docs: a,
      start: g,
      loadOwn: T,
      save: D,
      setMem(z) {
        $lm = !!z;
      },
      flush: M,
      moderate: R,
      get dead() {
        return !1;
      },
      get busy() {
        return h || u !== null;
      },
    }
  );
}

async function Y1(i, e) {
  let t = {};
  if (!i.user || !e.length) return t;
  try {
    let n = await i.user.profiles(e);
    for (let s of e) ((t[s] = (n[s] && n[s].name) || ""), X1.set(s, t[s]));
  } catch {}
  return t;
}

function Z1(i, e, t, n = (s) => s) {
  return i * n(0.5 - e * (0.5 - t));
}

function rx(i, e, t) {
  let n = E0(1, e / t);
  return E0(1, i + (E0(1, 1 - n) - i) * (n * 0.275));
}

function r3(i) {
  return [-i[0], -i[1]];
}

function Ls(i, e) {
  return [i[0] + e[0], i[1] + e[1]];
}

function j1(i, e, t) {
  return ((i[0] = e[0] + t[0]), (i[1] = e[1] + t[1]), i);
}

function Fr(i, e) {
  return [i[0] - e[0], i[1] - e[1]];
}

function D0(i, e, t) {
  return ((i[0] = e[0] - t[0]), (i[1] = e[1] - t[1]), i);
}

function Lr(i, e) {
  return [i[0] * e, i[1] * e];
}

function C0(i, e, t) {
  return ((i[0] = e[0] * t), (i[1] = e[1] * t), i);
}

function a3(i, e) {
  return [i[0] / e, i[1] / e];
}

function ax(i) {
  return [i[1], -i[0]];
}

function R0(i, e) {
  let t = e[0];
  return ((i[0] = e[1]), (i[1] = -t), i);
}

function J1(i, e) {
  return i[0] * e[0] + i[1] * e[1];
}

function o3(i, e) {
  return i[0] === e[0] && i[1] === e[1];
}

function l3(i) {
  return Math.hypot(i[0], i[1]);
}

function $1(i, e) {
  let t = i[0] - e[0],
    n = i[1] - e[1];
  return t * t + n * n;
}

function ox(i) {
  return a3(i, l3(i));
}

function c3(i, e) {
  return Math.hypot(i[1] - e[1], i[0] - e[0]);
}

function _0(i, e, t) {
  let n = Math.sin(t),
    s = Math.cos(t),
    r = i[0] - e[0],
    a = i[1] - e[1],
    o = r * s - a * n,
    l = r * n + a * s;
  return [o + e[0], l + e[1]];
}

function ex(i, e, t, n) {
  let s = Math.sin(n),
    r = Math.cos(n),
    a = e[0] - t[0],
    o = e[1] - t[1],
    l = a * r - o * s,
    c = a * s + o * r;
  return ((i[0] = l + t[0]), (i[1] = c + t[1]), i);
}

function tx(i, e, t) {
  return Ls(i, Lr(Fr(e, i), t));
}

function f3(i, e, t, n) {
  let s = t[0] - e[0],
    r = t[1] - e[1];
  return ((i[0] = e[0] + s * n), (i[1] = e[1] + r * n), i);
}

function lx(i, e, t) {
  return Ls(i, Lr(e, t));
}

function h3(i, e) {
  let t = lx(i, ox(ax(Fr(i, Ls(i, [1, 1])))), -e),
    n = [],
    s = 1 / 13;
  for (let r = s; r <= 1; r += s) n.push(_0(t, i, rc * 2 * r));
  return n;
}

function u3(i, e, t) {
  let n = [],
    s = 1 / t;
  for (let r = s; r <= 1; r += s) n.push(_0(e, i, rc * r));
  return n;
}

function d3(i, e, t) {
  let n = Fr(e, t),
    s = Lr(n, 0.5),
    r = Lr(n, 0.51);
  return [Fr(i, s), Fr(i, r), Ls(i, r), Ls(i, s)];
}

function p3(i, e, t, n) {
  let s = [],
    r = lx(i, e, t),
    a = 1 / n;
  for (let o = a; o < 1; o += a) s.push(_0(r, i, rc * 3 * o));
  return s;
}

function m3(i, e, t) {
  return [Ls(i, Lr(e, t)), Ls(i, Lr(e, t * 0.99)), Fr(i, Lr(e, t * 0.99)), Fr(i, Lr(e, t))];
}

function ix(i, e, t) {
  return i === !1 || i === void 0 ? 0 : i === !0 ? Math.max(e, t) : i;
}

function g3(i, e, t) {
  return i.slice(0, 10).reduce((n, s) => {
    let r = s.pressure;
    return (e && (r = rx(n, s.distance, t)), (n + r) / 2);
  }, i[0].pressure);
}

function v3(i, e = {}) {
  let {
      size: t = 16,
      smoothing: n = 0.5,
      thinning: s = 0.5,
      simulatePressure: r = !0,
      easing: a = (re) => re,
      start: o = {},
      end: l = {},
      last: c = !1,
    } = e,
    { cap: f = !0, easing: h = (re) => re * (2 - re) } = o,
    { cap: u = !0, easing: d = (re) => --re * re * re + 1 } = l;
  if (i.length === 0 || t <= 0) return [];
  let m = i[i.length - 1].runningLength,
    y = ix(o.taper, t, m),
    p = ix(l.taper, t, m),
    g = (t * n) ** 2,
    T = [],
    M = [],
    x = g3(i, r, t),
    D = Z1(t, s, i[i.length - 1].pressure, a),
    R,
    C = i[0].vector,
    v = i[0].point,
    b = v,
    S = v,
    P = b,
    B = !1;
  for (let re = 0; re < i.length; re++) {
    let { pressure: Z } = i[re],
      { point: fe, vector: Le, distance: _e, runningLength: Ze } = i[re],
      et = re === i.length - 1;
    if (!et && m - Ze < 3) continue;
    (s ? (r && (Z = rx(x, _e, t)), (D = Z1(t, s, Z, a))) : (D = t / 2), R === void 0 && (R = D));
    let he = Ze < y ? h(Ze / y) : 1,
      te = m - Ze < p ? d((m - Ze) / p) : 1;
    D = Math.max(0.01, D * Math.min(he, te));
    let Ce = (et ? i[re] : i[re + 1]).vector,
      Be = et ? 1 : J1(Le, Ce),
      O = J1(Le, C) < 0 && !B,
      ye = Be !== null && Be < 0;
    if (O || ye) {
      (R0($i, C), C0($i, $i, D));
      for (let De = 0; De <= 1; De += 0.07692307692307693)
        (D0(Ur, fe, $i),
          ex(Ur, Ur, fe, rc * De),
          (S = [Ur[0], Ur[1]]),
          T.push(S),
          j1(Br, fe, $i),
          ex(Br, Br, fe, rc * -De),
          (P = [Br[0], Br[1]]),
          M.push(P));
      ((v = S), (b = P), ye && (B = !0));
      continue;
    }
    if (((B = !1), et)) {
      (R0($i, Le), C0($i, $i, D), T.push(Fr(fe, $i)), M.push(Ls(fe, $i)));
      continue;
    }
    (f3($i, Ce, Le, Be),
      R0($i, $i),
      C0($i, $i, D),
      D0(Ur, fe, $i),
      (S = [Ur[0], Ur[1]]),
      (re <= 1 || $1(v, S) > g) && (T.push(S), (v = S)),
      j1(Br, fe, $i),
      (P = [Br[0], Br[1]]),
      (re <= 1 || $1(b, P) > g) && (M.push(P), (b = P)),
      (x = Z),
      (C = Le));
  }
  let k = [i[0].point[0], i[0].point[1]],
    G =
      i.length > 1 ? [i[i.length - 1].point[0], i[i.length - 1].point[1]] : Ls(i[0].point, [1, 1]),
    j = [],
    K = [];
  if (i.length === 1) {
    if (!(y || p) || c) return h3(k, R || D);
  } else {
    y || (p && i.length === 1) || (f ? j.push(...u3(k, M[0], 13)) : j.push(...d3(k, T[0], M[0])));
    let re = ax(r3(i[i.length - 1].vector));
    p || (y && i.length === 1)
      ? K.push(G)
      : u
        ? K.push(...p3(G, re, D, 29))
        : K.push(...m3(G, re, D));
  }
  return T.concat(K, M.reverse(), j);
}

function sx(i) {
  return i != null && i >= 0;
}

function x3(i, e = {}) {
  let { streamline: t = 0.5, size: n = 16, last: s = !1 } = e;
  if (i.length === 0) return [];
  let r = 0.15 + (1 - t) * 0.85,
    a = Array.isArray(i[0]) ? i : i.map(({ x: u, y: d, pressure: m = Q1 }) => [u, d, m]);
  if (a.length === 2) {
    let u = a[1];
    a = a.slice(0, -1);
    for (let d = 1; d < 5; d++) a.push(tx(a[0], u, d / 4));
  }
  a.length === 1 && (a = [...a, [...Ls(a[0], q1), ...a[0].slice(2)]]);
  let o = [
      {
        point: [a[0][0], a[0][1]],
        pressure: sx(a[0][2]) ? a[0][2] : 0.25,
        vector: [...q1],
        distance: 0,
        runningLength: 0,
      },
    ],
    l = !1,
    c = 0,
    f = o[0],
    h = a.length - 1;
  for (let u = 1; u < a.length; u++) {
    let d = s && u === h ? [a[u][0], a[u][1]] : tx(f.point, a[u], r);
    if (o3(f.point, d)) continue;
    let m = c3(d, f.point);
    if (((c += m), u < h && !l)) {
      if (c < n) continue;
      l = !0;
    }
    (D0(nx, f.point, d),
      (f = {
        point: d,
        pressure: sx(a[u][2]) ? a[u][2] : Q1,
        vector: ox(nx),
        distance: m,
        runningLength: c,
      }),
      o.push(f));
  }
  return ((o[0].vector = o[1]?.vector || [0, 0]), o);
}

function cx(i, e = {}) {
  return v3(x3(i, e), e);
}

function S3(i) {
  let e = [],
    t = 0,
    n = 0;
  for (let s of i) {
    let r = Math.round(s[0] * 2),
      a = Math.round(s[1] * 2);
    (e.push(ux(r - t).toString(36), ux(a - n).toString(36)), (t = r), (n = a));
  }
  return e.join(" ");
}

function mx(i) {
  let e = i.split(" "),
    t = [],
    n = 0,
    s = 0;
  for (let r = 0; r + 1 < e.length && t.length < 1200; r += 2) {
    let a = parseInt(e[r], 36),
      o = parseInt(e[r + 1], 36);
    if (!isFinite(a) || !isFinite(o)) break;
    ((n += dx(a)), (s += dx(o)), t.push([n / 2, s / 2]));
  }
  return t;
}

function P0(i) {
  if (!i || typeof i != "object") return null;
  let e = {
    id: (typeof i.i == "string" && i.i.slice(0, 16)) || I0(),
    k: i.k === "d" ? "d" : "t",
    x: ps(i.x, -200, gi + 200, 1e3),
    y: ps(i.y, -200, Mi + 200, 440),
    s: ps(i.s, 0.25, 5, 1),
    r: ps(i.r, -7, 7, 0),
    z: ps(i.z, 0, 1e15, 0),
    g: Math.floor(ps(i.g, 0, 999, 0)),
  };
  if (e.k === "t") {
    if (((e.t = String(i.t ?? "").slice(0, Ji.chars)), !e.t.trim())) return null;
    ((e.f = Math.floor(ps(i.f, 0, In.length - 1, 0))),
      (e.c = Math.floor(ps(i.c, 0, Nr.length - 1, 0))),
      (e.w = ps(i.w, 0, 1900, 0)));
  } else if (
    !Array.isArray(i.q) ||
    ((e.q = i.q
      .slice(0, 60)
      .map((t) =>
        t && typeof t.p == "string" && t.p.length < 16e3
          ? {
              c: Math.floor(ps(t.c, 0, Nr.length - 1, 0)),
              w: ps(t.w, 0.8, 30, 4),
              e: t.p,
              p: null,
              pr: !!t.r,
            }
          : null,
      )
      .filter(Boolean)),
    !e.q.length)
  )
    return null;
  return e;
}

function A3(i) {
  if (i.k === "t") {
    let e = In[i.f],
      t = y3 * e.k,
      n = t * e.lh;
    Ia.font = `${t}px ${gu(i.f)}`;
    let s = [],
      r = i.w || 0;
    if (r)
      for (let f of i.t.split(/\s+/))
        f && (r = Math.max(r, Math.min(460, Ia.measureText(f).width + 1)));
    for (let f of i.t.split(`
`)) {
      if (!i.w) {
        s.push(f);
        continue;
      }
      let h = "";
      for (let u of f.split(/(\s+)/))
        if (u)
          for (
            h && Ia.measureText((h + u).trimEnd()).width > r
              ? (s.push(h.trimEnd()), (h = u.trimStart()))
              : (h += u);
            Ia.measureText(h).width > r && h.length > 1;

          ) {
            let d = h.length - 1;
            for (; d > 1 && Ia.measureText(h.slice(0, d)).width > r; ) d--;
            (s.push(h.slice(0, d)), (h = h.slice(d)));
          }
      s.push(h);
    }
    let a = Ia.measureText("Hg"),
      o = a.fontBoundingBoxAscent ?? t * 0.9,
      l = a.fontBoundingBoxDescent ?? t * 0.3,
      c = r;
    if (!i.w) for (let f of s) c = Math.max(c, Ia.measureText(f).width);
    ((i._lines = s),
      (i._w = Math.max(24, c) + 10),
      (i._h = Math.max(1, s.length) * n + 8),
      (i._lh = n),
      (i._px = t),
      (i._base = (n - (o + l)) / 2 + o),
      (i._ox = 0),
      (i._oy = 0));
  } else {
    let e = 1e9,
      t = 1e9,
      n = -1e9,
      s = -1e9;
    for (let a of i.q) {
      let o = a.p || (a.p = mx(a.e));
      for (let l of o)
        (l[0] < e && (e = l[0]),
          l[0] > n && (n = l[0]),
          l[1] < t && (t = l[1]),
          l[1] > s && (s = l[1]));
      e -= 0;
    }
    let r = 8;
    ((i._w = Math.max(16, n - e) + r * 2),
      (i._h = Math.max(16, s - t) + r * 2),
      (i._ox = (e + n) / 2),
      (i._oy = (t + s) / 2));
  }
  i._ok = !0;
}

function gx(i) {
  if (i._path) return i._path;
  let e = i.p || (i.p = mx(i.e)),
    t = cx(e, {
      size: i.w * 2,
      thinning: i.pr ? 0.7 : 0.55,
      smoothing: 0.6,
      streamline: 0.35,
      simulatePressure: !i.pr,
      last: !0,
    }),
    n = new Path2D();
  if (t.length) {
    n.moveTo(t[0][0], t[0][1]);
    for (let s = 1; s < t.length; s++) {
      let r = t[s],
        a = t[(s + 1) % t.length];
      n.quadraticCurveTo(r[0], r[1], (r[0] + a[0]) / 2, (r[1] + a[1]) / 2);
    }
    n.closePath();
  }
  return (i._path = n);
}

function mu(i, e, t) {
  if ((en(e), i.save(), i.translate(e.x, e.y), i.rotate(e.r), i.scale(e.s, e.s), e.k === "t")) {
    let n = Nr[e.c];
    if (t && !n.m) {
      i.restore();
      return;
    }
    ((i.fillStyle = t ? "rgb(112,74,255)" : n.c),
      (i.font = `${e._px}px ${gu(e.f)}`),
      (i.textBaseline = "alphabetic"),
      (i.textAlign = "left"),
      e._lines.forEach((s, r) =>
        i.fillText(s, -e._w / 2 + 5, -e._h / 2 + 4 + r * e._lh + e._base),
      ));
  } else
    for (let n of e.q) {
      let s = Nr[n.c];
      (t && !s.m) || ((i.fillStyle = t ? "rgb(112,74,255)" : s.c), i.fill(gx(n)));
    }
  i.restore();
}

function ko(i) {
  en(i);
  let e = Math.abs(Math.cos(i.r)),
    t = Math.abs(Math.sin(i.r)),
    n = i._w * i.s,
    s = i._h * i.s,
    r = (n * e + s * t) / 2,
    a = (n * t + s * e) / 2,
    o = i.x + (i._ox * Math.cos(i.r) - i._oy * Math.sin(i.r)) * i.s,
    l = i.y + (i._ox * Math.sin(i.r) + i._oy * Math.cos(i.r)) * i.s;
  return [o - r, l - a, o + r, l + a];
}

function vx({
  eng: i,
  conn: e,
  store: t,
  dom: n,
  flat: s,
  onExit: r,
  onStatus: a,
  toast: o,
  sample: l,
}) {
  let c = n.ink,
    f = n.ui,
    h = n.ta,
    u = n.bar,
    d = n.hint,
    m = n.tip,
    y = c.getContext("2d"),
    p = f.getContext("2d"),
    g = matchMedia("(pointer:coarse)").matches,
    T = g && Math.min(innerWidth, innerHeight) < 700,
    M = [],
    x = new Map(),
    D = 0,
    R = "move",
    C = null,
    v = null,
    b = null,
    S = null,
    P = null,
    B = null,
    k = !1,
    G = !1,
    giftMode = !1,
    j = innerWidth,
    K = innerHeight,
    re = e.role === "signer" || e.role === "unsure",
    Z = 0,
    fe = 0,
    Le = 1,
    _e = null,
    Ze = null,
    et = !1,
    he = !1,
    te = { cx: gi / 2, cy: Mi / 2, z: 0.4 },
    Ce = { stack: ["[]"], i: 0 };
  try {
    let E = JSON.parse(localStorage.getItem("bdaycard.prefs") || "{}");
    ((Z = ti(E.f | 0, 0, In.length - 1)),
      (fe = ti(E.c | 0, 0, Nr.length - 1)),
      (Le = ti(E.s ?? 1, 0, 2)));
  } catch {}
  let Be = () => {
    try {
      localStorage.setItem("bdaycard.prefs", JSON.stringify({ f: Z, c: fe, s: Le }));
    } catch {}
  };
  function O(E) {
    let F = !1;
    for (let H of E) {
      if (H === e.uid) continue;
      let xe = t.docs.get(H),
        Ae = x.get(H);
      if ((Ae && Ae.some((ht) => ht.g === D) && (F = !0), !xe)) {
        x.delete(H);
        continue;
      }
      let ze = xe.slice(0, Ji.items).map(P0).filter(Boolean);
      (ze.forEach((ht) => {
        ((ht.u = H), V(ht));
      }),
        ze.length ? x.set(H, ze) : x.delete(H),
        ze.some((ht) => ht.g === D) && (F = !0),
        C && v === H && ((C = null), (v = null)));
    }
    (F && (k ? Q() : rt()), Ge());
  }
  function ye(E, F) {
    ((M = (E || []).slice(0, Ji.items).map(P0).filter(Boolean)),
      F
        ? ((C = null),
          b && ct(!0),
          (Ce.stack = [JSON.stringify(M.map(Pa))]),
          (Ce.i = 0),
          k ? Q() : rt(),
          Ge())
        : ((Ce.stack = [JSON.stringify(M.map(Pa))]), (Ce.i = 0)));
  }
  let De = (E) => {
    let F = M.filter((H) => H.g === E);
    for (let H of x.values()) for (let xe of H) xe.g === E && F.push(xe);
    return F.sort((H, xe) => H.z - xe.z);
  };
  function Pe() {
    let E = 0;
    for (let F of M) E = Math.max(E, F.g + 1);
    for (let F of x.values()) for (let H of F) E = Math.max(E, H.g + 1);
    return Math.max(1, E);
  }
  let ne = () => {
    let E = Pe();
    return k && re && De(E - 1).length ? E + 1 : E;
  };
  function ge(E) {
    let F = M.map(Pa),
      H = JSON.stringify(F);
    (H !== Ce.stack[Ce.i] &&
      ((Ce.stack.length = Ce.i + 1),
      Ce.stack.push(H),
      Ce.stack.length > 60 && Ce.stack.shift(),
      (Ce.i = Ce.stack.length - 1)),
      H.length > Ji.bytes && o("Este mensaje es demasiado grande. Borra algunos trazos."),
      t.save(F, E),
      Ge());
  }
  function w(E) {
    let F = C && !v ? C.id : null;
    ((M = JSON.parse(E).map(P0).filter(Boolean)),
      (C = M.find((H) => H.id === F) || null),
      (v = null),
      (S = null),
      t.save(M.map(Pa)),
      Q(),
      Ge());
  }
  function I(E) {
    let F = 0;
    for (let H of De(E)) {
      let xe = ko(H);
      F += (xe[2] - xe[0]) * (xe[3] - xe[1]);
    }
    return F / (gi * Mi);
  }
  function Y(E, F = 270, H = 150) {
    let xe = De(E).map(ko);
    xe.push([pu.x0, pu.y0, pu.x1, pu.y1]);
    for (let Ae = 0; Ae < 400; Ae++) {
      let ze = 60 + F / 2 + Math.random() * (gi - F - 120),
        ht = 60 + H / 2 + Math.random() * (Mi - H - 120),
        tt = [ze - F / 2, ht - H / 2, ze + F / 2, ht + H / 2];
      if (
        !(
          Math.abs(ze - 500) < F / 2 + 14 ||
          Math.abs(ze - 1500) < F / 2 + 14 ||
          Math.abs(ht - 440) < H / 2 + 10
        ) &&
        !xe.some((ut) => px(tt, ut, 8))
      )
        return [ze, ht];
    }
    return null;
  }
  let ee = (E) => De(E).length < Ji.perPage && I(E) < 1 / 3;
  function le() {
    let E = Pe(),
      F = [];
    for (let H = 0; H < E && F.length < 2; H++)
      if (ee(H)) {
        let xe = Y(H);
        xe && F.push({ g: H, s: xe });
      }
    return F.length
      ? F[Math.floor(Math.random() * F.length)]
      : { g: De(E - 1).length ? E : E - 1, s: Y(E) || [gi / 2, 560] };
  }
  let Ue = () => ({
      t: giftMode ? (T ? 24 : 34) : T ? 54 : 58,
      b: u.offsetHeight ? u.offsetHeight + (giftMode ? 22 : 34) : giftMode ? 84 : 150,
    }),
    Se = () => {
      let E = Ue();
      return Math.min((j - 24) / gi, (K - E.t - E.b) / Mi);
    };
  function U() {
    let E = Ue();
    if (giftMode && j < 640 && K > j) {
      let fitH = (K - E.t - E.b) / Mi;
      let readZ = Math.min(fitH, (j - 18) / 570);
      te.z = Math.max(Se(), readZ);
      te.cx = Math.min(gi / 2, j / 2 / te.z + 18);
      te.cy = Mi / 2 + (E.b - E.t) / 2 / te.z;
      J();
      return;
    }
    ((te.z = Se()), (te.cx = gi / 2), (te.cy = Mi / 2 + (E.b - E.t) / 2 / te.z), J());
  }
  function _(E, F, H) {
    let xe = Ue();
    ((te.z = ti(H, Se() * 0.8, 5)), (te.cx = E), (te.cy = F + (xe.b - xe.t) / 2 / te.z), J());
  }
  function J() {
    let E = Se();
    te.z = ti(te.z, E * 0.8, Math.max(4, E * 8));
    let F = j / 2 / te.z,
      H = K / 2 / te.z;
    ((te.cx = ti(te.cx, Math.min(gi / 2, F * 0.5), Math.max(gi / 2, gi - F * 0.5))),
      (te.cy = ti(te.cy, Math.min(Mi / 2, H * 0.25), Math.max(Mi / 2, Mi + H * 0.5))),
      i.setSignView(te.cx, te.cy, te.z),
      Q(),
      b && Ie());
  }
  let ce = (E, F) => [te.cx + (E - j / 2) / te.z, te.cy + (F - K / 2) / te.z],
    we = (E, F) => [j / 2 + (E - te.cx) * te.z, K / 2 + (F - te.cy) * te.z];
  function A() {
    if (!C || v || C.g !== D) return;
    let E = Ee(C),
      F = [...E.c, E.rot],
      H = Ue(),
      xe = T ? 30 : 22,
      Ae = 1e9,
      ze = 1e9,
      ht = -1e9,
      tt = -1e9;
    for (let Vi of F)
      ((Ae = Math.min(Ae, Vi[0])),
        (ht = Math.max(ht, Vi[0])),
        (ze = Math.min(ze, Vi[1])),
        (tt = Math.max(tt, Vi[1])));
    let ut = j - 2 * xe,
      Ke = K - H.t - H.b - 2 * xe;
    if (ut < 40 || Ke < 40 || (Ae >= xe && ht <= j - xe && ze >= H.t + xe && tt <= K - H.b - xe))
      return;
    let Tt = Math.min(1, ut / (ht - Ae), Ke / (tt - ze)),
      Jt = ce((Ae + ht) / 2, (ze + tt) / 2);
    te.z *= Tt;
    let Gt = ti((Ae + ht) / 2, xe + ((ht - Ae) * Tt) / 2, j - xe - ((ht - Ae) * Tt) / 2),
      fi = ti((ze + tt) / 2, H.t + xe + ((tt - ze) * Tt) / 2, K - H.b - xe - ((tt - ze) * Tt) / 2);
    ((te.cx = Jt[0] - (Gt - j / 2) / te.z), (te.cy = Jt[1] - (fi - K / 2) / te.z), J());
  }
  function W(E, F, H) {
    let [xe, Ae] = ce(E, F);
    ((te.z = ti(te.z * H, Se() * 0.8, Math.max(4, Se() * 8))),
      (te.cx = xe - (E - j / 2) / te.z),
      (te.cy = Ae - (F - K / 2) / te.z),
      J());
  }
  let q = 0;
  function Q() {
    q ||
      (q = requestAnimationFrame(() => {
        ((q = 0), ae());
      }));
  }
  function Re(E) {
    let F = Math.min(3, devicePixelRatio || 1),
      H = Math.round(j * F),
      xe = Math.round(K * F);
    return ((E.width !== H || E.height !== xe) && ((E.width = H), (E.height = xe)), F);
  }
  function ae() {
    if (!k || !G) return;
    let E = Re(c);
    (Re(f),
      y.setTransform(1, 0, 0, 1, 0, 0),
      y.clearRect(0, 0, c.width, c.height),
      y.setTransform(
        E * te.z,
        0,
        0,
        E * te.z,
        E * (j / 2 - te.cx * te.z),
        E * (K / 2 - te.cy * te.z),
      ),
      s && y.drawImage(i.sheet.base, 0, 0, gi, Mi),
      y.save(),
      y.beginPath(),
      y.rect(0, 0, gi, Mi),
      y.clip());
    for (let H of De(D)) H !== b && mu(y, H);
    (S && !M.includes(S) && mu(y, S),
      P && ((y.fillStyle = Nr[P.c].c), y.fill(gx({ p: P.p, w: P.w, pr: P.pr }))),
      y.restore(),
      p.setTransform(1, 0, 0, 1, 0, 0),
      p.clearRect(0, 0, f.width, f.height),
      (p.fillStyle = "rgba(0,0,0,0.004)"),
      p.fillRect(0, 0, 1, 1),
      p.setTransform(E, 0, 0, E, 0, 0));
    let F = "#2f6fed";
    if (_e && _e.g === D && !b && !M.length) {
      let [H, xe] = we(_e.x, _e.y),
        Ae = 250 * te.z,
        ze = 110 * te.z;
      (p.setLineDash([6, 5]),
        (p.strokeStyle = "rgba(40,50,90,.55)"),
        (p.lineWidth = 1.5),
        ve(p, H - Ae / 2, xe - ze / 2, Ae, ze, 10),
        p.stroke(),
        p.setLineDash([]),
        (p.fillStyle = "rgba(40,50,90,.7)"),
        (p.font = `${Math.max(12, 30 * te.z)}px ${gu(Z)}`),
        (p.textAlign = "center"),
        (p.textBaseline = "middle"),
        p.fillText(g ? "Toca para escribir aquí" : "Haz clic para escribir aquí", H, xe));
    }
    if (B && R === "draw") {
      let [H, xe] = we(B[0], B[1]),
        [Ae, ze] = we(B[2], B[3]);
      (p.setLineDash([5, 5]),
        (p.strokeStyle = "rgba(40,50,90,.4)"),
        (p.lineWidth = 1),
        p.strokeRect(H, xe, Ae - H, ze - xe),
        p.setLineDash([]));
    }
    if (C && C.g === D && !b) {
      let H = Ee(C);
      if (
        ((p.strokeStyle = v ? "#c0392b" : F),
        (p.lineWidth = 1.5),
        p.beginPath(),
        H.c.forEach((xe, Ae) => (Ae ? p.lineTo(xe[0], xe[1]) : p.moveTo(xe[0], xe[1]))),
        p.closePath(),
        p.stroke(),
        !v)
      ) {
        (p.beginPath(),
          p.moveTo(H.top[0], H.top[1]),
          p.lineTo(H.rot[0], H.rot[1]),
          p.stroke(),
          (p.fillStyle = "#fff"));
        for (let xe of H.c)
          (p.beginPath(), p.rect(xe[0] - 5, xe[1] - 5, 10, 10), p.fill(), p.stroke());
        if (
          (p.beginPath(), p.arc(H.rot[0], H.rot[1], 6.5, 0, 7), p.fill(), p.stroke(), C.k === "t")
        )
          for (let xe of [H.l, H.r])
            (p.beginPath(), ve(p, xe[0] - 4, xe[1] - 9, 8, 18, 4), p.fill(), p.stroke());
      }
    }
  }
  function ve(E, F, H, xe, Ae, ze) {
    (E.beginPath(),
      E.moveTo(F + ze, H),
      E.arcTo(F + xe, H, F + xe, H + Ae, ze),
      E.arcTo(F + xe, H + Ae, F, H + Ae, ze),
      E.arcTo(F, H + Ae, F, H, ze),
      E.arcTo(F, H, F + xe, H, ze),
      E.closePath());
  }
  function Ee(E) {
    en(E);
    let F = Math.cos(E.r),
      H = Math.sin(E.r),
      xe = E.s,
      Ae = (Ke, Tt) =>
        we(
          E.x + ((Ke + E._ox) * F - (Tt + E._oy) * H) * xe,
          E.y + ((Ke + E._ox) * H + (Tt + E._oy) * F) * xe,
        ),
      ze = E._w / 2,
      ht = E._h / 2,
      tt = Ae(0, -ht),
      ut = [Math.sin(E.r), -Math.cos(E.r)];
    return {
      c: [Ae(-ze, -ht), Ae(ze, -ht), Ae(ze, ht), Ae(-ze, ht)],
      l: Ae(-ze, 0),
      r: Ae(ze, 0),
      top: tt,
      rot: [tt[0] + ut[0] * 30, tt[1] + ut[1] * 30],
      ctr: Ae(0, 0),
    };
  }
  let Fe = (E, F, H) => {
    en(E);
    let xe = F - E.x,
      Ae = H - E.y,
      ze = Math.cos(-E.r),
      ht = Math.sin(-E.r);
    return [(xe * ze - Ae * ht) / E.s - E._ox, (xe * ht + Ae * ze) / E.s - E._oy];
  };
  function z(E, F, H = 0) {
    let xe = De(D);
    for (let Ae = xe.length - 1; Ae >= 0; Ae--) {
      let ze = xe[Ae],
        [ht, tt] = Fe(ze, E, F);
      if (Math.abs(ht) <= ze._w / 2 + H / ze.s && Math.abs(tt) <= ze._h / 2 + H / ze.s) return ze;
    }
    return null;
  }
  function be() {
    if (s) return;
    let E = De(D);
    i.sheet.commit(
      (F) => {
        for (let H of E) mu(F, H);
      },
      (F) => {
        for (let H of E) mu(F, H, !0);
      },
    );
  }
  let We = 0;
  function rt() {
    We ||
      (We = setTimeout(() => {
        ((We = 0), k || be());
      }, 1200));
  }
  function V(E) {
    if (E.u === "oliver") {
      ((E._ok = !1), en(E));
      return;
    }
    ((E._ok = !1), en(E), E.k === "t" && !E.w && E._w > 470 && ((E.w = 460), (E._ok = !1), en(E)));
    let F = Math.min(_a / E._w, ac / E._h);
    E.s > F && (E.s = Math.max(0.25, F));
    let H = ko(E),
      xe = (H[2] - H[0]) / 2,
      Ae = (H[3] - H[1]) / 2,
      ze = (H[0] + H[2]) / 2,
      ht = (H[1] + H[3]) / 2,
      tt = ti(ze, Math.min(xe + 6, gi / 2), Math.max(gi - xe - 6, gi / 2)),
      ut = ti(ht, Math.min(Ae + 6, Mi / 2), Math.max(Mi - Ae - 6, Mi / 2));
    ((E.x += tt - ze), (E.y += ut - ht));
  }
  let Ne = (E) => {
    en(E);
    let F = Math.cos(E.r),
      H = Math.sin(E.r),
      xe = (E._w / 2) * E.s,
      Ae = (E._h / 2) * E.s;
    return [E.x - xe * F + Ae * H, E.y - xe * H - Ae * F];
  };
  function Me(E, F) {
    let H = Ne(E);
    ((E.x += F[0] - H[0]), (E.y += F[1] - H[1]));
  }
  function Ie() {
    let E = b;
    if (!E) return;
    en(E);
    let F = Ne(E),
      [H, xe] = we(F[0], F[1]),
      Ae = E.s * te.z;
    ((h.style.font = `${E._px}px ${gu(E.f)}`),
      (h.style.lineHeight = E._lh + "px"),
      (h.style.color = Nr[E.c].c),
      (h.style.width = (E.w ? E.w + 10 : Math.max(E._w + 60, 180)) + "px"),
      (h.style.height = E._h + 4 + "px"),
      (h.style.whiteSpace = E.w ? "pre-wrap" : "pre"),
      (h.style.transform = `translate(${H}px,${xe}px) rotate(${E.r}rad) scale(${Ae})`),
      (h.style.outlineWidth = 1.5 / Ae + "px"));
  }
  function Je() {
    if (!b || !T) return;
    let E = Ne(b),
      F = u.getBoundingClientRect().bottom + 14,
      H = window.visualViewport,
      xe = H ? H.width : j;
    ((te.cx = E[0] + (b._w * b.s) / 2),
      (te.cy = E[1] + (K / 2 - F) / te.z),
      i.setSignView(te.cx, te.cy, te.z),
      Q(),
      Ie());
  }
  function je(E, F) {
    (b && ct(),
      !(e.role === "unsure" && t.dead) &&
        (Ni("type", !0),
        (b = E),
        (C = E),
        (v = null),
        (E._new = F),
        (E._tl = Ne(E)),
        (h.value = E.t),
        (h.hidden = !1),
        u.classList.toggle("typing", T),
        Ie(),
        T &&
          ((te.z = ti((j - 28) / ((E.w || 300) + 24), 0.6, 1.3)),
          i.setSignView(te.cx, te.cy, te.z),
          Je()),
        Q(),
        Ge()));
  }
  function vt() {
    try {
      h.focus({ preventScroll: !0 });
      let E = h.value.length;
      h.setSelectionRange(E, E);
    } catch {}
  }
  function ct(E) {
    let F = b;
    F &&
      ((b = null),
      (h.hidden = !0),
      h.blur(),
      u.classList.remove("typing"),
      (F.t = F.t.replace(/\s+$/, "")),
      F.t.trim() ? ((F._ok = !1), V(F)) : ((M = M.filter((H) => H !== F)), C === F && (C = null)),
      delete F._new,
      E ||
        (ge(),
        Q(),
        Ge(),
        setTimeout(() => {
          C === F && !b && A();
        }, 80)));
  }
  (h.addEventListener("input", () => {
    let E = b;
    if (E) {
      (h.value.length > Ji.chars && (h.value = h.value.slice(0, Ji.chars)),
        (E.t = h.value),
        (E._ok = !1),
        en(E),
        !E.w && E._w > 470 && ((E.w = 460), (E._ok = !1), en(E)),
        Me(E, E._tl));
      {
        let F = ko(E),
          H = 0,
          xe = 0;
        (F[2] > gi - 8 && (H = gi - 8 - F[2]),
          F[0] + H < 8 && (H = 8 - F[0]),
          F[3] > Mi - 8 && (xe = Mi - 8 - F[3]),
          F[1] + xe < 8 && (xe = 8 - F[1]),
          (H || xe) && ((E.x += H), (E.y += xe), (E._tl = Ne(E))));
      }
      (E.t.trim() &&
        !M.includes(E) &&
        (M.length >= Ji.items ? o(`Puedes dejar hasta ${Ji.items} notas.`) : M.push(E)),
        Ie(),
        M.includes(E) && t.save(M.map(Pa), !0),
        ue());
    }
  }),
    h.addEventListener("keydown", (E) => {
      (E.key === "Escape" && (E.preventDefault(), ct(), Ni("move")), E.stopPropagation());
    }));
  function vi(E, F) {
    if (M.length >= Ji.items) {
      o(`Puedes dejar hasta ${Ji.items} notas. Edita o borra una.`);
      return;
    }
    let H = {
      id: I0(),
      k: "t",
      x: E,
      y: F,
      s: 1,
      r: 0,
      z: Date.now(),
      g: D,
      t: "",
      f: Z,
      c: fe,
      w: T ? 300 : 0,
    };
    (en(H),
      (H.x = ti(E + (T ? 0 : H._w / 2 - 12), H._w / 2 + 12, gi - H._w / 2 - 12)),
      (H.y = ti(F, 40, Mi - 40)),
      (_e = null),
      je(H, !0));
  }
  function zt(E) {
    ((E._ok = !1), en(E));
    let F = E._ox,
      H = E._oy;
    if (!F && !H) return;
    for (let ze of E.q) {
      for (let ht of ze.p) ((ht[0] -= F), (ht[1] -= H));
      ((ze.e = null), (ze._path = null));
    }
    let xe = Math.cos(E.r),
      Ae = Math.sin(E.r);
    ((E.x += (F * xe - H * Ae) * E.s), (E.y += (F * Ae + H * xe) * E.s), (E._ok = !1), en(E));
  }
  function Ti() {
    let E = S;
    ((S = null),
      (B = null),
      (P = null),
      E && E.q.length && (zt(E), V(E), (C = E), (v = null), ge()),
      Q());
  }
  let ai = new Map(),
    bt = null,
    Fi = null,
    wn = (E) => (E.pointerType === "touch" ? 22 : 11);
  function Fs(E, F, H) {
    if (!C || v || C.g !== D) return null;
    let xe = Ee(C),
      Ae = (ze, ht = 1) => Math.hypot(ze[0] - E, ze[1] - F) <= H * ht;
    if (Ae(xe.rot, 1.1)) return { kind: "rot" };
    for (let ze = 0; ze < 4; ze++) if (Ae(xe.c[ze])) return { kind: "scale", i: ze };
    if (C.k === "t") {
      if (Ae(xe.l)) return { kind: "wrap", side: -1 };
      if (Ae(xe.r)) return { kind: "wrap", side: 1 };
    }
    return null;
  }
  f.addEventListener("pointerdown", (E) => {
    if (!k || !G) return;
    (E.preventDefault(), E.isPrimary && ai.clear(), ai.set(E.pointerId, [E.clientX, E.clientY]));
    try {
      f.setPointerCapture(E.pointerId);
    } catch {}
    if ((Un(), He(), ai.size === 2)) {
      (P && (P = null), bt && bt.undo && bt.undo(), (bt = null));
      let Ke = [...ai.values()];
      ((Fi = {
        d: Math.hypot(Ke[0][0] - Ke[1][0], Ke[0][1] - Ke[1][1]),
        mx: (Ke[0][0] + Ke[1][0]) / 2,
        my: (Ke[0][1] + Ke[1][1]) / 2,
      }),
        Q());
      return;
    }
    if (ai.size > 2) return;
    let F = E.clientX,
      H = E.clientY,
      [xe, Ae] = ce(F, H),
      ze = wn(E),
      ht = () => ({ kind: "pan", px: F, py: H, cx: te.cx, cy: te.cy });
    if (he || E.button === 1) {
      bt = ht();
      return;
    }
    if (!re) {
      ((bt = ht()), (bt.tapItem = z(xe, Ae, 6)));
      return;
    }
    if (R === "draw") {
      if (xe < 0 || Ae < 0 || xe > gi || Ae > Mi) {
        bt = ht();
        return;
      }
      if (!S) {
        if (M.length >= Ji.items) {
          (o(`Puedes dejar hasta ${Ji.items} notas. Edita o borra una.`), (bt = ht()));
          return;
        }
        S = { id: I0(), k: "d", x: 0, y: 0, s: 1, r: 0, z: Date.now(), g: D, q: [] };
        let Jt = ti(xe - _a / 2, 8, gi - _a - 8),
          Gt = ti(Ae - ac / 2, 8, Mi - ac - 8);
        B = [Jt, Gt, Jt + _a, Gt + ac];
      }
      if (S.q.length >= 60) {
        o("Este dibujo está lleno. Toca Terminar dibujo para empezar otro.");
        return;
      }
      let Ke = E.pointerType === "pen" && E.pressure > 0 && E.pressure !== 0.5,
        Tt = kr(xe, Ae);
      ((P = {
        c: fe,
        w: ti(hx[Le] / te.z, 0.8, 30),
        p: [[Tt[0], Tt[1], Ke ? E.pressure : 0.5]],
        pr: Ke,
      }),
        (bt = { kind: "stroke" }),
        (_e = null),
        Q());
      return;
    }
    let tt = Fs(F, H, ze);
    if (tt) {
      let Ke = C,
        Tt = Ee(Ke),
        Jt = { x: Ke.x, y: Ke.y, s: Ke.s, r: Ke.r, w: Ke.w };
      if (
        ((bt = {
          ...tt,
          it: Ke,
          s0: Jt,
          px: F,
          py: H,
          moved: !1,
          undo() {
            (Object.assign(Ke, Jt), (Ke._ok = !1));
          },
        }),
        tt.kind === "scale")
      ) {
        let Gt = ce(...Tt.c[(tt.i + 2) % 4]);
        ((bt.opp = Gt),
          (bt.d0 = Math.hypot(xe - Gt[0], Ae - Gt[1]) || 1),
          (bt.ctr0 = ce(...Tt.ctr)));
      }
      if (
        (tt.kind === "rot" &&
          ((bt.ctr = ce(...Tt.ctr)), (bt.a0 = Math.atan2(Ae - bt.ctr[1], xe - bt.ctr[0]) - Ke.r)),
        tt.kind === "wrap")
      ) {
        ((bt.w0 = Ke.w || Ke._w - 10), (bt.tl = Ne(Ke)));
        let Gt = Math.cos(Ke.r),
          fi = Math.sin(Ke.r);
        bt.tr = [bt.tl[0] + Ke._w * Ke.s * Gt, bt.tl[1] + Ke._w * Ke.s * fi];
      }
      return;
    }
    let ut = z(xe, Ae, E.pointerType === "touch" ? 10 : 4);
    if (R === "type") {
      if (ut && !ut.u) {
        (b !== ut && je(ut), (bt = { kind: "focus" }));
        return;
      }
      if (xe < 0 || Ae < 0 || xe > gi || Ae > Mi) {
        bt = ht();
        return;
      }
      bt = { kind: "place", px: F, py: H, sx: xe, sy: Ae };
      return;
    }
    if ((b && ct(), ut && !ut.u)) {
      let Ke = C === ut;
      ((C = ut), (v = null));
      let Tt = { x: ut.x, y: ut.y };
      bt = {
        kind: "move",
        it: ut,
        px: F,
        py: H,
        sx: xe,
        sy: Ae,
        s0: Tt,
        was: Ke,
        moved: !1,
        undo() {
          ((ut.x = Tt.x), (ut.y = Tt.y));
        },
      };
    } else
      ut && ut.u
        ? ((bt = ht()), (bt.tapItem = ut))
        : ((bt = ht()),
          (bt.deselect = !0),
          (bt.sx = xe),
          (bt.sy = Ae),
          (bt.inSheet = xe > 0 && Ae > 0 && xe < gi && Ae < Mi));
    (Q(), Ge());
  });
  function kr(E, F) {
    let H = B;
    return [ti(E, H[0], H[2]), ti(F, H[1], H[3])];
  }
  f.addEventListener("pointermove", (E) => {
    if (!k) return;
    if (!ai.has(E.pointerId)) {
      E.pointerType === "mouse" && ts(E);
      return;
    }
    if ((ai.set(E.pointerId, [E.clientX, E.clientY]), Fi && ai.size >= 2)) {
      let ut = [...ai.values()],
        Ke = Math.hypot(ut[0][0] - ut[1][0], ut[0][1] - ut[1][1]),
        Tt = (ut[0][0] + ut[1][0]) / 2,
        Jt = (ut[0][1] + ut[1][1]) / 2,
        [Gt, fi] = ce(Fi.mx, Fi.my);
      ((te.z = ti((te.z * Ke) / (Fi.d || 1), Se() * 0.8, Math.max(4, Se() * 8))),
        (te.cx = Gt - (Tt - j / 2) / te.z),
        (te.cy = fi - (Jt - K / 2) / te.z),
        (Fi.d = Ke),
        (Fi.mx = Tt),
        (Fi.my = Jt),
        J());
      return;
    }
    let F = bt;
    if (!F) return;
    let H = E.clientX,
      xe = E.clientY,
      [Ae, ze] = ce(H, xe),
      ht = E.pointerType === "touch" ? 22 : 8;
    if (F.kind === "stroke" && P) {
      let ut = E.getCoalescedEvents ? E.getCoalescedEvents() : [E];
      for (let Ke of ut.length ? ut : [E]) {
        let [Tt, Jt] = ce(Ke.clientX, Ke.clientY),
          Gt = kr(Tt, Jt),
          fi = P.p[P.p.length - 1];
        Math.hypot(Gt[0] - fi[0], Gt[1] - fi[1]) > 0.9 / te.z &&
          P.p.length < 900 &&
          P.p.push([Gt[0], Gt[1], (P.pr && Ke.pressure) || 0.5]);
      }
      Q();
      return;
    }
    if (F.kind === "pan") {
      (Math.hypot(H - F.px, xe - F.py) > ht && (F.moved = !0),
        F.moved && ((te.cx = F.cx - (H - F.px) / te.z), (te.cy = F.cy - (xe - F.py) / te.z), J()));
      return;
    }
    if (F.kind === "place") {
      Math.hypot(H - F.px, xe - F.py) > ht &&
        (bt = { kind: "pan", px: F.px, py: F.py, cx: te.cx, cy: te.cy, moved: !0 });
      return;
    }
    if (!F.moved && Math.hypot(H - F.px, xe - F.py) < (F.kind === "move" ? ht : 3)) return;
    F.moved = !0;
    let tt = F.it;
    if (F.kind === "move")
      ((tt.x = F.s0.x + (Ae - F.sx)), (tt.y = F.s0.y + (ze - F.sy)), (tt._ok = !0));
    else if (F.kind === "scale") {
      en(tt);
      let ut = Math.hypot(Ae - F.opp[0], ze - F.opp[1]),
        Ke = ti((F.s0.s * ut) / F.d0, 0.25, Math.min(_a / tt._w, ac / tt._h, 5));
      tt.s = Ke;
      let Tt = Ke / F.s0.s,
        Jt = F.ctr0,
        Gt = F.opp[0] + (Jt[0] - F.opp[0]) * Tt,
        fi = F.opp[1] + (Jt[1] - F.opp[1]) * Tt;
      ((tt.x = F.s0.x + (Gt - Jt[0])), (tt.y = F.s0.y + (fi - Jt[1])));
    } else if (F.kind === "rot") {
      let ut = Math.atan2(ze - F.ctr[1], Ae - F.ctr[0]) - F.a0;
      ((ut = Math.atan2(Math.sin(ut), Math.cos(ut))), Math.abs(ut) < 0.07 && (ut = 0));
      let Ke = ce(...Ee(tt).ctr);
      tt.r = ut;
      let Tt = ce(...Ee(tt).ctr);
      ((tt.x += Ke[0] - Tt[0]), (tt.y += Ke[1] - Tt[1]));
    } else if (F.kind === "wrap") {
      let ut = Math.cos(tt.r),
        Ke = Math.sin(tt.r);
      if (F.side > 0) {
        let Tt = ((Ae - F.tl[0]) * ut + (ze - F.tl[1]) * Ke) / tt.s;
        ((tt.w = ti(Tt - 10, 50, Math.min(470, _a / tt.s - 10))),
          (tt._ok = !1),
          en(tt),
          Me(tt, F.tl));
      } else {
        let Tt = ((F.tr[0] - Ae) * ut + (F.tr[1] - ze) * Ke) / tt.s;
        ((tt.w = ti(Tt - 10, 50, Math.min(470, _a / tt.s - 10))), (tt._ok = !1), en(tt));
        let Jt = [F.tr[0] - tt._w * tt.s * ut, F.tr[1] - tt._w * tt.s * Ke];
        Me(tt, Jt);
      }
    }
    (Q(), ue());
  });
  let Ns = (E) => {
    if (!ai.has(E.pointerId)) return;
    if ((ai.delete(E.pointerId), Fi)) {
      ai.size < 2 && ((Fi = null), ai.clear());
      return;
    }
    let F = bt;
    if (((bt = null), !!F)) {
      if (E.type === "pointercancel") {
        (F.undo && F.undo(), (P = null), Q());
        return;
      }
      if (F.kind === "stroke") {
        if (P) {
          P.p.length === 1 && P.p.push([P.p[0][0] + 0.3, P.p[0][1] + 0.3, P.p[0][2]]);
          let H = { c: P.c, w: P.w, p: P.p.map((Ae) => [Ae[0], Ae[1], Ae[2]]), e: null, pr: P.pr },
            xe = S;
          (xe.q.push(H), (xe._ok = !1), M.includes(xe) || M.push(xe), (P = null), ge(!0));
        }
      } else if (F.kind === "focus") vt();
      else if (F.kind === "place")
        if (b && !b.t.trim()) {
          let H = b;
          ((H.x = ti(F.sx + H._w / 2 - 12, 40, gi - 40)),
            (H.y = ti(F.sy, 40, Mi - 40)),
            (H._tl = Ne(H)),
            Ie(),
            T && Je(),
            vt());
        } else (b && ct(), vi(F.sx, F.sy), vt());
      else if (F.kind === "pan") {
        if (!F.moved) {
          if (F.tapItem && F.tapItem.u)
            (ur(F.tapItem, E.clientX, E.clientY), e.editor && ((C = F.tapItem), (v = F.tapItem.u)));
          else if (F.deselect) {
            let H = !M.length && F.inSheet && re;
            ((C = null), (v = null), H && (vi(F.sx, F.sy), vt()));
          }
        }
      } else
        F.kind === "move"
          ? F.moved
            ? (V(F.it), ge())
            : F.was && F.it.k === "t" && (je(F.it), vt())
          : F.moved && (V(F.it), ge());
      ((F.kind === "move" || F.kind === "scale" || F.kind === "rot" || F.kind === "wrap") && A(),
        Q(),
        Ge());
    }
  };
  (f.addEventListener("pointerup", Ns),
    f.addEventListener("pointercancel", Ns),
    f.addEventListener("mousedown", (E) => E.preventDefault()),
    f.addEventListener(
      "wheel",
      (E) => {
        k &&
          (E.preventDefault(),
          E.ctrlKey || E.metaKey
            ? W(E.clientX, E.clientY, Math.exp(-E.deltaY * 0.01))
            : ((te.cx += E.deltaX / te.z), (te.cy += E.deltaY / te.z), J()));
      },
      { passive: !1 },
    ));
  function ts(E) {
    let [F, H] = ce(E.clientX, E.clientY),
      xe = re && R === "move" ? Fs(E.clientX, E.clientY, 11) : null,
      Ae = z(F, H, 3);
    ((f.style.cursor = he
      ? "grab"
      : xe
        ? xe.kind === "rot"
          ? "crosshair"
          : xe.kind === "wrap"
            ? "ew-resize"
            : "nwse-resize"
        : R === "draw" && re
          ? "crosshair"
          : R === "type" && re
            ? "text"
            : Ae && !Ae.u && re
              ? "move"
              : "default"),
      Ae && Ae.u ? ur(Ae, E.clientX, E.clientY) : Un());
  }
  async function ur(E, F, H) {
    if (giftMode) return;
    ((Ze = E.u),
      (m.hidden = !1),
      (m.style.left = ti(F + 14, 8, j - 180) + "px"),
      (m.style.top = ti(H + 16, 8, K - 40) + "px"));
    let xe = K1(E.u);
    if (((m.textContent = xe === void 0 ? "\u2026" : xe || "Alguien"), xe === void 0)) {
      let Ae = await Y1(e, [E.u]);
      Ze === E.u && (m.textContent = Ae[E.u] || "Alguien");
    }
    g &&
      setTimeout(() => {
        Ze === E.u && Un();
      }, 2200);
  }
  function Un() {
    ((Ze = null), (m.hidden = !0));
  }
  (addEventListener("keydown", (E) => {
    if (!k || (E.key === " " && !b && ((he = !0), E.preventDefault()), b)) return;
    let F = E.metaKey || E.ctrlKey;
    if (F && E.key.toLowerCase() === "z") (E.preventDefault(), E.shiftKey ? ks() : Or());
    else if (F && E.key.toLowerCase() === "y") (E.preventDefault(), ks());
    else if ((E.key === "Delete" || E.key === "Backspace") && C) (E.preventDefault(), zr());
    else if (E.key === "Escape") S ? Ti() : C ? ((C = null), (v = null), Q(), Ge()) : st();
    else if (C && !v && E.key.startsWith("Arrow")) {
      E.preventDefault();
      let H = E.shiftKey ? 10 : 2;
      ((C.x += E.key === "ArrowLeft" ? -H : E.key === "ArrowRight" ? H : 0),
        (C.y += E.key === "ArrowUp" ? -H : E.key === "ArrowDown" ? H : 0),
        V(C),
        ge(),
        Q());
    } else
      E.key === "v"
        ? Ni("move")
        : E.key === "d" || E.key === "p"
          ? Ni("draw")
          : E.key === "t" && Ni("type");
  }),
    addEventListener("keyup", (E) => {
      E.key === " " && (he = !1);
    }));
  function Or() {
    (b && ct(), Ce.i > 0 && (Ce.i--, w(Ce.stack[Ce.i])));
  }
  function ks() {
    Ce.i < Ce.stack.length - 1 && (Ce.i++, w(Ce.stack[Ce.i]));
  }
  async function zr() {
    if (C) {
      if (v) {
        let E = (t.docs.get(v) || []).filter((H) => H && H.i !== C.id);
        ((await t.moderate(v, E)) || o("No se pudo eliminar esa nota."), (C = null), (v = null));
      } else
        (b === C && ((b = null), (h.hidden = !0), u.classList.remove("typing")),
          S === C && ((S = null), (B = null)),
          (M = M.filter((E) => E !== C)),
          (C = null),
          ge());
      (Q(), Ge());
    }
  }
  function Ni(E, F) {
    if (re) {
      if (
        (R === "draw" && E !== "draw" && Ti(),
        E !== "type" && b && ct(),
        (R = E),
        He(),
        (E === "draw" || E === "type") && !ee(D) && !M.some((H) => H.g === D))
      ) {
        let H = le();
        H.g !== D && (gs(H.g), o(`Esa página está llena; aquí tienes la página ${H.g + 1}.`));
      }
      (E === "type" && !F && C && !v && C.k === "t" && (je(C), setTimeout(vt, 0)),
        E === "draw" && ((C = null), (v = null)),
        Ge(),
        Q());
    }
  }
  function gs(E) {
    (b && ct(),
      S && Ti(),
      (D = ti(E, 0, ne() - 1)),
      (C = null),
      (v = null),
      (_e = null),
      Q(),
      Ge());
  }
  function L(E) {
    ((fe = E),
      Be(),
      b ? ((b.c = E), Ie(), t.save(M.map(Pa), !0)) : C && !v && C.k === "t" && ((C.c = E), ge()),
      Ge(),
      Q());
  }
  async function ie(E) {
    ((Z = E), Be(), He());
    try {
      await document.fonts.load(`20px "${In[E].n}"`);
    } catch {}
    let F = b || (C && !v && C.k === "t" ? C : null);
    if (F) {
      let H = Ne(F);
      ((F.f = E),
        (F._ok = !1),
        en(F),
        Me(F, H),
        b ? ((F._tl = Ne(F)), Ie(), vt(), t.save(M.map(Pa), !0)) : (V(F), ge()));
    }
    (Ge(), Q());
  }
  let me = {
      move: '<path d="M5 3l14 7-6 2-2 6z"/>',
      draw: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 6l3 3"/>',
      type: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
      undo: '<path d="M9 7L4 12l5 5"/><path d="M4 12h10a5 5 0 010 10h-2"/>',
      redo: '<path d="M15 7l5 5-5 5"/><path d="M20 12H10a5 5 0 000 10h2"/>',
      del: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
      prev: '<path d="M14 6l-6 6 6 6"/>',
      next: '<path d="M10 6l6 6-6 6"/>',
      fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    },
    de = (E) =>
      `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${me[E]}</svg>`;
  u.innerHTML = `
    <div class="row main">
      <div class="seg" role="group" aria-label="Herramienta">
        <button id="t-move" data-tool="move" title="Mover (V)">${de("move")}<span>Mover</span></button>
        <button id="t-draw" data-tool="draw" title="Dibujar (D)">${de("draw")}<span>Dibujar</span></button>
        <button id="t-type" data-tool="type" title="Escribir (T)">${de("type")}<span>Escribir</span></button>
      </div>
      <button id="b-undo" class="icon" title="Deshacer" aria-label="Deshacer">${de("undo")}</button>
      <button id="b-redo" class="icon" title="Rehacer" aria-label="Rehacer">${de("redo")}</button>
      <button id="b-del" class="icon" title="Borrar nota" aria-label="Borrar nota">${de("del")}</button>
      <span class="grow"></span>
      <div class="pager" id="pager"><button id="b-prev" class="icon" aria-label="Página anterior">${de("prev")}</button><span id="pg-label">Página 1</span><button id="b-next" class="icon" aria-label="Página siguiente">${de("next")}</button></div>
      <button id="b-fit" class="icon" title="Ajustar hoja" aria-label="Ajustar hoja">${de("fit")}</button>
      <button id="b-done" class="primary">Listo</button>
    </div>
    <div class="row sub" id="sub">
      <button id="b-font" class="fontbtn" aria-haspopup="true"></button>
      <div class="sizes" id="sizes" role="group" aria-label="Grosor">${hx.map((E, F) => `<button data-size="${F}" aria-label="Grosor ${F + 1}"><i style="width:${5 + F * 5}px;height:${5 + F * 5}px"></i></button>`).join("")}</div>
      <div class="inks" id="inks" role="group" aria-label="Tinta">${Nr.map((E, F) => `<button data-ink="${F}" title="${E.n}" aria-label="Tinta ${E.n}" class="${E.m ? "metal" : ""}" style="--c:${E.c}"></button>`).join("")}</div>
      <button id="b-finish" class="ghost">Terminar dibujo</button>
    </div>
    <div class="fonts" id="fonts" hidden>${In.map((E, F) => `<button data-font="${F}" style="font-family:'${E.n}',cursive;font-size:${Math.round(21 * E.k)}px">${l || "Feliz Navidad"}<small>${E.n}</small></button>`).join("")}</div>`;
  let $ = (E) => u.querySelector("#" + E);
  (u.addEventListener("pointerdown", (E) => {
    b && E.target.closest("button") && E.preventDefault();
  }),
    u.addEventListener("click", (E) => {
      let F = E.target.closest("button");
      F &&
        (F.dataset.tool
          ? Ni(F.dataset.tool)
          : F.dataset.ink
            ? L(+F.dataset.ink)
            : F.dataset.size
              ? ((Le = +F.dataset.size), Be(), Ge())
              : F.dataset.font
                ? ie(+F.dataset.font)
                : F.id === "b-font"
                  ? ((et = !et),
                    ($("fonts").hidden = !et),
                    et && In.forEach((H) => document.fonts.load(`20px "${H.n}"`).catch(() => {})))
                  : F.id === "b-undo"
                    ? Or()
                    : F.id === "b-redo"
                      ? ks()
                      : F.id === "b-del"
                        ? zr()
                        : F.id === "b-prev"
                          ? gs(D - 1)
                          : F.id === "b-next"
                            ? gs(D + 1)
                            : F.id === "b-fit"
                              ? U()
                              : F.id === "b-finish"
                                ? (Ti(), Ni("move"))
                                : F.id === "b-done" &&
                                  (b ? (ct(), Ni("move")) : S ? (Ti(), Ni("move")) : st()));
    }));
  function He() {
    et && ((et = !1), ($("fonts").hidden = !0));
  }
  function Ge() {
    if (!k) return;
    u.classList.toggle("readonly", !re);
    u.classList.toggle("gift", giftMode);
    for (let ze of ["move", "draw", "type"]) $("t-" + ze).classList.toggle("on", R === ze);
    (($("b-undo").disabled = Ce.i <= 0),
      ($("b-redo").disabled = Ce.i >= Ce.stack.length - 1),
      ($("b-del").disabled = !C));
    let E = ne();
    (($("pager").hidden = E < 2),
      ($("pg-label").textContent = `Página ${D + 1} de ${E}`),
      ($("b-prev").disabled = D <= 0),
      ($("b-next").disabled = D >= E - 1));
    let F = R === "type" || (C && !v && C.k === "t" && R === "move");
    (($("sub").hidden = !re || !(R === "draw" || F)),
      ($("b-font").hidden = !F),
      ($("sizes").hidden = R !== "draw"),
      ($("b-finish").hidden = !(R === "draw" && S && S.q.length)));
    let H = b ? b.f : C && C.k === "t" && !v ? C.f : Z,
      xe = b ? b.c : C && C.k === "t" && !v && R !== "draw" ? C.c : fe;
    $("b-font").innerHTML = "";
    let Ae = document.createElement("span");
    ((Ae.textContent = In[H].n),
      (Ae.style.fontFamily = `'${In[H].n}',cursive`),
      (Ae.style.fontSize = Math.round(19 * In[H].k) + "px"),
      $("b-font").append(Ae, Object.assign(document.createElement("i"), { textContent: "\u25BE" })),
      u
        .querySelectorAll("[data-ink]")
        .forEach((ze) => ze.classList.toggle("on", +ze.dataset.ink === xe)),
      u
        .querySelectorAll("[data-size]")
        .forEach((ze) => ze.classList.toggle("on", +ze.dataset.size === Le)),
      u
        .querySelectorAll("[data-font]")
        .forEach((ze) => ze.classList.toggle("on", +ze.dataset.font === H)),
      document.documentElement.style.setProperty("--barh", u.offsetHeight + "px"),
      (d.style.visibility = u.classList.contains("typing") || giftMode ? "hidden" : ""),
      ($("b-done").textContent = b || (S && S.q.length) ? "Listo" : "Volver a la tarjeta"),
      ue());
  }
  function ue() {
    let E = "";
    if (!re) E = "Solo lectura. Arrastra para mover, pellizca o desplaza para acercar.";
    else if (b)
      E =
        b.t.length >= Ji.chars
          ? `Llegaste al límite de ${Ji.chars} caracteres.`
          : "Escribe tu mensaje. Elige fuente o tinta abajo y pulsa Listo.";
    else if (R === "draw")
      E =
        S && S.q.length
          ? "Sigue dibujando dentro del recuadro o pulsa Terminar dibujo."
          : g
            ? "Dibuja con el dedo. Dos dedos para mover y hacer zoom."
            : "Dibuja con el ratón o lápiz óptico.";
    else if (R === "type")
      E = g
        ? "Toca el papel donde quieras colocar tu mensaje."
        : "Haz clic en el papel donde quieras colocar tu mensaje.";
    else if (C && v) E = "Nota de otra persona. Como editor puedes borrarla.";
    else if (C) {
      let F = ko(C),
        H = !1;
      for (let xe of x.values()) for (let Ae of xe) Ae.g === D && px(F, ko(Ae), -6) && (H = !0);
      E = H
        ? "Se superpone con otra nota. Puedes dejarla así o moverla."
        : C.k === "t"
          ? "Arrastra para mover. Esquinas cambian tamaño, el círculo gira. Toca de nuevo para editar."
          : "Arrastra para mover. Esquinas cambian tamaño, el círculo gira.";
    } else
      M.length
        ? (E = "Elige una nota para moverla o añade otra con Dibujar o Escribir.")
        : x.has("oliver")
          ? (E = g
              ? "Pellizca para acercar y leer la carta. Si quieres responder, elige Escribir o Dibujar."
              : "Acerca o desplaza para leer la carta. Si quieres responder, elige Escribir o Dibujar.")
          : (E = g
              ? "Toca el papel para escribir o elige Dibujar."
              : "Haz clic en el papel para escribir o elige Dibujar.");
    d.textContent = E;
  }
  function nt() {
    ((j = innerWidth),
      (K = innerHeight),
      k && (b && T ? Je() : giftMode ? U() : J()));
  }
  (addEventListener("resize", nt),
    window.visualViewport &&
      visualViewport.addEventListener("resize", () => {
        k && b && T && Je();
      }));
  function xt() {
    if (!k) {
      if (
        ((k = !0),
        (G = !1),
        (j = innerWidth),
        (K = innerHeight),
        (R = "move"),
        (C = null),
        (v = null),
        (_e = null),
        (re = !giftMode && (e.role === "signer" || e.role === "unsure") && !t.dead),
        (u.hidden = !1),
        (d.hidden = giftMode),
        Ge(),
        re && M.length)
      ) {
        let E = M.reduce((F, H) => (H.z > F.z ? H : F));
        ((D = E.g), (C = E), T ? _(E.x, E.y, Math.min(1.1, (j - 40) / 380)) : U());
      } else if (re && x.has("oliver") && !M.length) {
        ((D = 0), (_e = null), U());
      } else if (re) {
        let E = le();
        ((D = E.g),
          (_e = { g: E.g, x: E.s[0], y: E.s[1] }),
          T ? _(E.s[0], E.s[1], Math.min(1, (j - 40) / 380)) : U());
      } else U();
      (i.enterSign(), Ge());
    }
  }
  function gt() {
    k && ((G = !0), s || i.sheet.commit(), (c.hidden = !1), (f.hidden = !1), J(), Ge());
  }
  function st() {
    k &&
      (b && ct(),
      S && Ti(),
      t.flush(),
      (k = !1),
      (G = !1),
      (c.hidden = !0),
      (f.hidden = !0),
      (u.hidden = !0),
      (d.hidden = !0),
      Un(),
      He(),
      (h.hidden = !0),
      be(),
      i.exitSign(),
      r && r());
  }
  In.slice(0, 4).forEach((E) => document.fonts.load(`20px "${E.n}"`).catch(() => {}));
  function _t() {
    let E = new Set();
    for (let F of M) F.k === "t" && E.add(F.f);
    for (let F of x.values()) for (let H of F) H.k === "t" && E.add(H.f);
    return Promise.all([...E].map((F) => document.fonts.load(`20px "${In[F].n}"`).catch(() => {})));
  }
  let ii = 0;
  function jt() {
    (clearTimeout(ii),
      (ii = setTimeout(
        () =>
          _t().then(() => {
            for (let E of M) E._ok = !1;
            for (let E of x.values()) for (let F of E) F._ok = !1;
            k ? Q() : be();
          }),
        200,
      )));
  }
  return {
    enter: xt,
    exit: st,
    arrived: gt,
    setOthers(E) {
      (O(E), jt());
    },
    setMine(E, F) {
      (ye(E, F), jt());
    },
    paint3D: be,
    setRole(E) {
      ((e.role = E),
        (re = (E === "signer" || E === "unsure") && !t.dead),
        re || (b && ct(!0), (S = null), (C = null), (R = "move")),
        Ge(),
        Q());
    },
    setGiftMode(on) {
      ((giftMode = !!on),
        giftMode && ((re = !1), b && ct(!0), (S = null), (C = null), (R = "move")),
        Ge(),
        Q());
    },
    get active() {
      return k;
    },
    get page() {
      return D;
    },
    pagesUsed: Pe,
    setPage(E) {
      D = ti(E, 0, Pe() - 1);
    },
    get count() {
      let E = M.length ? 1 : 0;
      return ((E += x.size), E);
    },
    get mineCount() {
      return M.length;
    },
    debug: {
      geom: Ee,
      get ghost() {
        return _e;
      },
      get mine() {
        return M;
      },
      get view() {
        return te;
      },
      toScreen: we,
      get sel() {
        return C;
      },
      get tool() {
        return R;
      },
      others: x,
    },
  };
}
