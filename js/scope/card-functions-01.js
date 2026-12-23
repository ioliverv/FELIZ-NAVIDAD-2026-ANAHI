function Rn(i, e) {
  let t = document.createElement("canvas");
  return ((t.width = Math.max(2, Math.round(i))), (t.height = Math.max(2, Math.round(e))), t);
}

function Nt(i) {
  let e = i >>> 0 || 1;
  return () => (
    (e ^= e << 13),
    (e >>>= 0),
    (e ^= e >>> 17),
    (e ^= e << 5),
    (e >>>= 0),
    e / 4294967296
  );
}

function ME(i, e, t, n = 127.5) {
  let s = new Int32Array(2 * e * t).fill(-1),
    r = (l, c, f) =>
      f === 0
        ? 2 * (c * e + l)
        : f === 1
          ? 2 * (c * e + l + 1) + 1
          : f === 2
            ? 2 * ((c + 1) * e + l)
            : 2 * (c * e + l) + 1;
  for (let l = 0; l < t - 1; l++) {
    let c = l * e;
    for (let f = 0; f < e - 1; f++, c++) {
      let h =
        (i[c] > n ? 8 : 0) |
        (i[c + 1] > n ? 4 : 0) |
        (i[c + e + 1] > n ? 2 : 0) |
        (i[c + e] > n ? 1 : 0);
      if (h === 0 || h === 15) continue;
      let u = AE[h];
      for (let d = 0; d < u.length; d += 2) s[r(f, l, u[d])] = r(f, l, u[d + 1]);
    }
  }
  let a = (l, c) => {
      let f = l & 1,
        h = l >> 1,
        u = h % e,
        d = (h / e) | 0;
      if (f) {
        let m = i[h],
          y = i[h + e];
        c.push(u - 0.5, d + (n - m) / (y - m) - 0.5);
      } else {
        let m = i[h],
          y = i[h + 1];
        c.push(u + (n - m) / (y - m) - 0.5, d - 0.5);
      }
    },
    o = [];
  for (let l = 0; l < s.length; l++) {
    if (s[l] < 0) continue;
    let c = [],
      f = l,
      h = 0;
    for (; s[f] >= 0 && h++ < 4e6; ) {
      a(f, c);
      let u = s[f];
      ((s[f] = -1), (f = u));
    }
    c.length >= 6 && o.push(c);
  }
  return o;
}

function TE(i, e) {
  let t = i.length / 2;
  if (t < 8) return i;
  let n = 0,
    s = -1;
  for (let h = 1; h < t; h++) {
    let u = i[2 * h] - i[0],
      d = i[2 * h + 1] - i[1],
      m = u * u + d * d;
    m > s && ((s = m), (n = h));
  }
  let r = new Uint8Array(t + 1);
  r[0] = r[n] = r[t] = 1;
  let a = (h) => i[2 * (h % t)],
    o = (h) => i[2 * (h % t) + 1],
    l = [0, n, n, t],
    c = e * e;
  for (; l.length; ) {
    let h = l.pop(),
      u = l.pop();
    if (h - u < 2) continue;
    let d = a(u),
      m = o(u),
      y = a(h),
      p = o(h),
      g = y - d,
      T = p - m,
      M = g * g + T * T || 1e-9,
      x = -1,
      D = -1;
    for (let R = u + 1; R < h; R++) {
      let C = a(R) - d,
        v = o(R) - m,
        b = (C * g + v * T) / M;
      b = b < 0 ? 0 : b > 1 ? 1 : b;
      let S = C - b * g,
        P = v - b * T,
        B = S * S + P * P;
      B > x && ((x = B), (D = R));
    }
    x > c && ((r[D] = 1), l.push(u, D, D, h));
  }
  let f = [];
  for (let h = 0; h < t; h++) r[h] && f.push(i[2 * h], i[2 * h + 1]);
  return f;
}

function bE(i, e, t) {
  let n = !1,
    s = i.length / 2;
  for (let r = 0, a = s - 1; r < s; a = r++) {
    let o = i[2 * r],
      l = i[2 * r + 1],
      c = i[2 * a],
      f = i[2 * a + 1];
    l > t != f > t && e < ((c - o) * (t - l)) / (f - l) + o && (n = !n);
  }
  return n;
}

function c1(i, e, t, n = 0.3, s = 6) {
  let r = i.width,
    a = i.height,
    o = i.getContext("2d").getImageData(0, 0, r, a).data,
    l = r + 2,
    c = a + 2,
    f = new Uint8Array(l * c);
  for (let x = 0; x < a; x++)
    for (let D = 0, R = (x + 1) * l + 1, C = x * r * 4 + 3; D < r; D++, R++, C += 4) f[R] = o[C];
  let h = ME(f, l, c)
    .map((x) => {
      for (let D = 0; D < x.length; D++) x[D] -= 1;
      return TE(x, n);
    })
    .filter((x) => x.length >= 6);
  if (!h.length) return [];
  let u = h.map((x) => ({ l: x, a: wE(x) })).filter((x) => Math.abs(x.a) > s);
  if (!u.length) return [];
  let d = u[0];
  for (let x of u) Math.abs(x.a) > Math.abs(d.a) && (d = x);
  let m = Math.sign(d.a),
    y = u.filter((x) => Math.sign(x.a) === m),
    p = u.filter((x) => Math.sign(x.a) !== m),
    g = e / r,
    T = t / a,
    M = (x, D) => {
      let R = new D(),
        C = x.length / 2;
      for (let v = 0; v < C; v++) {
        let b = x[2 * v] * g - e / 2,
          S = t - x[2 * v + 1] * T;
        v ? R.lineTo(b, S) : R.moveTo(b, S);
      }
      return (R.closePath(), R);
    };
  y.forEach((x) => {
    x.shape = M(x.l, vn);
  });
  for (let x of p) {
    let D = null;
    for (let R of y)
      Math.abs(R.a) > Math.abs(x.a) &&
        bE(R.l, x.l[0], x.l[1]) &&
        (!D || Math.abs(R.a) < Math.abs(D.a)) &&
        (D = R);
    D && D.shape.holes.push(M(x.l, er));
  }
  return y.map((x) => x.shape);
}

function f1() {
  if (us) return us;
  let i = 1024,
    e = Nt(77),
    t = new Float32Array(i * i);
  for (let d = 0; d < t.length; d++) t[d] = (e() - 0.5) * 0.55;
  for (let d = 0; d < i; d++)
    for (let m = 0; m < i; m++) {
      let y = (m / i) * 6.2832,
        p = (d / i) * 6.2832;
      t[d * i + m] +=
        0.22 * Math.sin(3 * y + 1.3 * Math.sin(2 * p)) * Math.cos(2 * p + 0.7) +
        0.16 * Math.sin(7 * y + 5 * p + 1.1) +
        0.12 * Math.cos(11 * p - 4 * y);
    }
  let n = Rn(i, i),
    s = n.getContext("2d");
  ((s.fillStyle = "#808080"), s.fillRect(0, 0, i, i), (s.lineCap = "round"));
  let r = (d, m, y) => {
    let p = e() * i,
      g = e() * i,
      T = e() * 6.283,
      M = (e() - 0.5) * 1.6,
      x = p + Math.cos(T) * d,
      D = g + Math.sin(T) * d,
      R = (p + x) / 2 - Math.sin(T) * M * d * 0.3,
      C = (g + D) / 2 + Math.cos(T) * M * d * 0.3;
    ((s.strokeStyle = e() < 0.55 ? `rgba(255,255,255,${y})` : `rgba(0,0,0,${y})`),
      (s.lineWidth = m));
    for (let v of [-i, 0, i])
      for (let b of [-i, 0, i])
        p + v < -d - 4 ||
          p + v > i + d + 4 ||
          g + b < -d - 4 ||
          g + b > i + d + 4 ||
          (s.beginPath(),
          s.moveTo(p + v, g + b),
          s.quadraticCurveTo(R + v, C + b, x + v, D + b),
          s.stroke());
  };
  for (let d = 0; d < 5200; d++) r(8 + e() * 16, 0.8 + e() * 0.7, 0.16 + e() * 0.2);
  for (let d = 0; d < 1900; d++) r(24 + e() * 44, 1.1 + e() * 1.3, 0.14 + e() * 0.2);
  let a = s.getImageData(0, 0, i, i).data;
  for (let d = 0; d < t.length; d++) t[d] += ((a[d * 4] - 128) / 128) * 1.25;
  let o = new Float32Array(i * i);
  for (let d = 0; d < i; d++)
    for (let m = 0; m < i; m++) {
      let y = (m + i - 1) % i,
        p = (m + 1) % i,
        g = (d + i - 1) % i,
        T = (d + 1) % i;
      o[d * i + m] =
        (t[d * i + m] * 4 +
          t[d * i + y] * 2 +
          t[d * i + p] * 2 +
          t[g * i + m] * 2 +
          t[T * i + m] * 2 +
          t[g * i + y] +
          t[g * i + p] +
          t[T * i + y] +
          t[T * i + p]) /
        16;
    }
  let l = Rn(i, i),
    c = l.getContext("2d");
  ((c.fillStyle = "#808080"), c.fillRect(0, 0, i, i));
  for (let d = 0; d < 260; d++) {
    let m = e() * i,
      y = e() * i,
      p = 30 + e() * 90,
      g = c.createRadialGradient(m, y, 0, m, y, p),
      T = e() < 0.5;
    (g.addColorStop(0, T ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.1)"),
      g.addColorStop(1, "rgba(128,128,128,0)"),
      (c.fillStyle = g));
    for (let M of [-i, 0, i])
      for (let x of [-i, 0, i])
        m + M < -p ||
          m + M > i + p ||
          y + x < -p ||
          y + x > i + p ||
          (c.setTransform(1, 0, 0, 1, M, x), c.fillRect(m - p, y - p, p * 2, p * 2));
  }
  (c.setTransform(1, 0, 0, 1, 0, 0),
    (c.globalAlpha = 0.85),
    c.drawImage(n, 0, 0),
    (c.globalAlpha = 1),
    (c.globalCompositeOperation = "source-over"));
  for (let d = 0; d < 380; d++)
    ((c.fillStyle = `rgba(40,25,10,${0.18 + e() * 0.3})`),
      c.beginPath(),
      c.arc(e() * i, e() * i, 0.5 + e() * 1.1, 0, 7),
      c.fill());
  let f = c.getImageData(0, 0, i, i).data,
    h = new Uint8Array(i * i * 4),
    u = 2.9;
  for (let d = 0; d < i; d++)
    for (let m = 0; m < i; m++) {
      let y = (m + i - 1) % i,
        p = (m + 1) % i,
        g = (d + i - 1) % i,
        T = (d + 1) % i,
        M = (o[d * i + p] - o[d * i + y]) * u,
        x = (o[T * i + m] - o[g * i + m]) * u,
        D = 1 / Math.hypot(M, x, 1),
        R = ((i - 1 - d) * i + m) * 4;
      ((h[R] = (-M * D * 0.5 + 0.5) * 255),
        (h[R + 1] = (x * D * 0.5 + 0.5) * 255),
        (h[R + 2] = (D * 0.5 + 0.5) * 255),
        (h[R + 3] = Xn(128 + (f[(d * i + m) * 4] - 128) * 1.15, 0, 255)));
    }
  return (
    (n.width = n.height = l.width = l.height = 0),
    (us = new Oi(h, i, i, ui)),
    (us.wrapS = us.wrapT = Cn),
    (us.minFilter = an),
    (us.magFilter = Ut),
    (us.generateMipmaps = !0),
    (us.anisotropy = rr.maxAniso),
    (us.needsUpdate = !0),
    us
  );
}

function EE() {
  if (Bs) return Bs;
  let i = 256,
    e = Nt(5),
    t = new Uint8Array(i * i * 4);
  for (let n = 0; n < i * i; n++) {
    let s = e() * 6.283,
      r = e() * 0.75;
    ((t[n * 4] = 128 + Math.cos(s) * r * 127),
      (t[n * 4 + 1] = 128 + Math.sin(s) * r * 127),
      (t[n * 4 + 2] = 255 * Math.sqrt(1 - r * r * 0.8)),
      (t[n * 4 + 3] = 255));
  }
  return (
    (Bs = new Oi(t, i, i, ui)),
    (Bs.wrapS = Bs.wrapT = Cn),
    (Bs.magFilter = Bs.minFilter = Kt),
    (Bs.generateMipmaps = !1),
    (Bs.needsUpdate = !0),
    Bs
  );
}

function DE(i, e) {
  let t = (i.userData.u = {
    tGrain: { value: f1() },
    uGrainK: { value: e.grain ?? 0.5 },
    uBump: { value: e.bump ?? 0.022 },
    uHolo: { value: 0 },
    uAlb: { value: e.alb ?? 0.85 },
    tMask: { value: e.mask || null },
    uMaskTexel: { value: new pe(1, 1) },
  });
  return (
    e.mask && (i.defines.P_MASK = ""),
    e.noHolo && (i.defines.P_NOHOLO = ""),
    (i.onBeforeCompile = (n) => {
      (Object.assign(n.uniforms, t),
        (n.vertexShader =
          CE +
          n.vertexShader.replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
 vGuv = guv; vPuv = uv;`,
          )),
        (n.fragmentShader =
          RE +
          n.fragmentShader
            .replace(
              "#include <metalnessmap_fragment>",
              `#include <metalnessmap_fragment>
        vec4 pg = texture2D(tGrain, vGuv);
        #ifdef P_MASK
          vec4 pm = texture2D(tMask, vPuv);
          roughnessFactor = pm.g; metalnessFactor = pm.b;
        #endif
        diffuseColor.rgb *= mix(1.0, pg.a * 2.0, uAlb * (1.0 - metalnessFactor));`,
            )
            .replace(
              "#include <normal_fragment_maps>",
              `#include <normal_fragment_maps>
        {
          vec3 gn = pg.xyz * 2.0 - 1.0; gn.xy *= uGrainK * (1.0 - 0.8 * metalnessFactor);
          normal = normalize(pFrame(-vViewPosition, normal, vGuv) * gn);
        }
        #ifdef P_MASK
        {
          float h0 = pm.r;
          float hx = texture2D(tMask, vPuv + dFdx(vPuv)).r; float hy = texture2D(tMask, vPuv + dFdy(vPuv)).r;
          normal = pBump(-vViewPosition, normal, vec2(hx - h0, hy - h0) * uBump * 2.0, faceDirection);
          #ifndef P_NOHOLO
          if (pm.a > 0.01) {
            vec3 pV = normalize(vViewPosition);
            float hp = dot(normal, pV) * 2.6 + vPuv.x * 3.1 + vPuv.y * 2.3 + dot(pV.xy, vec2(1.7, 1.1));
            vec3 holo = 0.74 + 0.3 * cos(6.2832 * (hp + vec3(0.0, 0.33, 0.67)));
            diffuseColor.rgb = mix(diffuseColor.rgb, holo, pm.a);
          }
          #endif
        }
        #endif`,
            )));
    }),
    (i.customProgramCacheKey = () => "paper" + (e.mask ? "M" : "") + (e.noHolo ? "N" : "")),
    i
  );
}

function ei(i = {}) {
  let t =
    !i.map && !i.mask && !i.nocache
      ? JSON.stringify([
          i.color,
          i.rough,
          i.metal,
          i.grain,
          i.sheen,
          i.spec,
          i.opacity,
          i.side,
          i.clearcoat,
          i.emissive,
        ])
      : null;
  if (t && Po.has(t)) return Po.get(t);
  let n = new Oe(i.color ?? 16777215),
    s = new tr({
      color: i.map ? 16777215 : n,
      map: i.map || null,
      roughness: i.rough ?? 0.88,
      metalness: i.metal ?? 0,
      specularIntensity: i.spec ?? 0.5,
      sheen: i.sheen ?? 0.3,
      sheenRoughness: 0.75,
      sheenColor: i.map ? new Oe(0.55, 0.52, 0.5) : n.clone().lerp(new Oe(1, 1, 1), 0.45),
      clearcoat: i.clearcoat ?? 0,
      clearcoatRoughness: i.clearcoatRoughness ?? 0.12,
      side: i.side ?? Nn,
      transparent: (i.opacity ?? 1) < 1,
      opacity: i.opacity ?? 1,
    });
  return (
    i.emissive &&
      ((s.emissive = new Oe(i.emissive)), (s.emissiveIntensity = i.emissiveIntensity ?? 1)),
    DE(s, i),
    t && Po.set(t, s),
    s
  );
}

function Io(i = 16177546) {
  let e = "glit" + i;
  if (Po.has(e)) return Po.get(e);
  let t = EE(),
    n = new ga({
      color: i,
      metalness: 1,
      roughness: 0.32,
      normalMap: t,
      normalScale: new pe(1.1, 1.1),
    });
  return ((n.userData.glitter = !0), Po.set(e, n), n);
}

function IE(i, e, t, n) {
  let s = i.attributes.position,
    r = i.attributes.normal,
    a = s.count,
    o = new Float32Array(a * 2),
    l = new Float32Array(a * 2),
    c = Math.random() * 7,
    f = Math.random() * 7,
    h = 1 / 3.4;
  for (let u = 0; u < a; u++) {
    let d = s.getX(u),
      m = s.getY(u),
      y = s.getZ(u);
    ((o[2 * u] = d / e + 0.5),
      (o[2 * u + 1] = m / t),
      Math.abs(r.getZ(u)) > 0.5
        ? ((l[2 * u] = d * h + c), (l[2 * u + 1] = m * h + f))
        : ((l[2 * u] = (d * r.getY(u) - m * r.getX(u)) * h + c), (l[2 * u + 1] = y * h + f)));
  }
  return (
    i.setAttribute("uv", new Mt(o, 2)),
    i.setAttribute("guv", new Mt(l, 2)),
    n === "center" ? i.translate(0, -t / 2, 0) : n === "top" && i.translate(0, -t, 0),
    i
  );
}

function UE(i, e) {
  let t = i.getContext("2d"),
    n = Rn(i.width, i.height);
  (n.getContext("2d").drawImage(i, 0, 0),
    t.save(),
    t.setTransform(1, 0, 0, 1, 0, 0),
    (t.globalCompositeOperation = "destination-over"));
  for (let s of [1, 2, 4, 7])
    for (let r = 0; r < 8; r++)
      t.drawImage(n, Math.round(Math.cos(r * 0.7854) * s), Math.round(Math.sin(r * 0.7854) * s));
  (e && ((t.fillStyle = e), t.fillRect(0, 0, i.width, i.height)),
    t.restore(),
    (n.width = n.height = 0));
}

function eu(i) {
  let e = i.w,
    t = i.h,
    n = i.res ?? 1,
    s = e * a0,
    r = t * a0,
    a = Rn(s * n, r * n),
    o = a.getContext("2d");
  (o.scale(a.width / s, a.height / r),
    (o.lineJoin = o.lineCap = "round"),
    i.draw ? i.draw(o, s, r) : ((o.fillStyle = l1(i.face ?? "#fff")), o.fillRect(0, 0, s, r)));
  let l = i.face === void 0,
    c = {},
    f = !1;
  for (let D of ["foil", "holo", "gloss", "emboss", "deboss"]) {
    if (!i[D]) continue;
    f = !0;
    let R = Rn(a.width, a.height),
      C = R.getContext("2d");
    if (
      (C.scale(a.width / s, a.height / r),
      (C.lineJoin = C.lineCap = "round"),
      (C.fillStyle = C.strokeStyle = "#000"),
      i[D](C, s, r),
      C.setTransform(1, 0, 0, 1, 0, 0),
      (C.globalCompositeOperation = "destination-in"),
      C.drawImage(a, 0, 0),
      D === "foil" || D === "holo")
    ) {
      let v = Rn(a.width, a.height),
        b = v.getContext("2d");
      (b.drawImage(R, 0, 0),
        (b.globalCompositeOperation = "source-in"),
        (b.fillStyle = l1(D === "holo" ? "#e9e4f2" : (i.foilTint ?? "#ffe3a0"))),
        b.fillRect(0, 0, v.width, v.height),
        o.save(),
        o.setTransform(1, 0, 0, 1, 0, 0),
        (o.globalCompositeOperation = "source-atop"),
        o.drawImage(v, 0, 0),
        o.restore(),
        (v.width = v.height = 0));
    }
    ((c[D] = BE(R)), (R.width = R.height = 0));
  }
  let h = i.shapes;
  if (
    (h || (h = c1(a, e, t, (i.tol ?? 0.3) * Math.max(1, n * 0.8), i.minArea ?? 6 * n * n)),
    !h.length)
  ) {
    let D = new vn();
    (D.moveTo(-e / 2, 0), D.lineTo(e / 2, 0), D.lineTo(e / 2, t), D.lineTo(-e / 2, t), (h = [D]));
  }
  let u = i.thick ?? 0.03,
    d = IE(new Ao(h, { depth: u, bevelEnabled: !1, curveSegments: 1, steps: 1 }), e, t, i.anchor),
    m = null,
    y = null,
    p = i.rough ?? 0.88;
  if (
    ((l || f) &&
      (UE(a, i.smearBase),
      (m = new cs(a)),
      (m.colorSpace = wt),
      (m.anisotropy = rr.maxAniso),
      (m.generateMipmaps = !0),
      (m.minFilter = an),
      (m.onUpdate = () => {
        ((a.width = a.height = 0), (m.onUpdate = null));
      })),
    f)
  ) {
    let D = a.width,
      R = a.height,
      C = D * R,
      v = new Uint8Array(C * 4),
      b = new Float32Array(C),
      S = i.foilRough ?? 0.26;
    for (let B = 0; B < C; B++) {
      let k = (c.foil ? c.foil[B] : 0) / 255,
        G = (c.holo ? c.holo[B] : 0) / 255,
        j = (c.gloss ? c.gloss[B] : 0) / 255,
        K = (c.emboss ? c.emboss[B] : 0) / 255,
        re = (c.deboss ? c.deboss[B] : 0) / 255,
        Z = Math.max(k, G);
      b[B] = 0.5 + 0.5 * K - 0.5 * re - 0.3 * Z * (1 - K) + 0.22 * j;
      let fe = o0(p, S, Z);
      ((fe = o0(fe, 0.22, j * (1 - Z))),
        (v[B * 4 + 1] = fe * 255),
        (v[B * 4 + 2] = Z * 255),
        (v[B * 4 + 3] = G * 255));
    }
    for (let B = 0; B < (i.blur ?? 2); B++) {
      let k = new Float32Array(C);
      for (let G = 0; G < R; G++)
        for (let j = 0; j < D; j++) {
          let K = G * D + j,
            re = j ? K - 1 : K,
            Z = j < D - 1 ? K + 1 : K;
          k[K] = (b[re] + b[K] * 2 + b[Z]) / 4;
        }
      for (let G = 0; G < R; G++)
        for (let j = 0; j < D; j++) {
          let K = G * D + j,
            re = G ? K - D : K,
            Z = G < R - 1 ? K + D : K;
          b[K] = (k[re] + k[K] * 2 + k[Z]) / 4;
        }
    }
    let P = new Uint8Array(C * 4);
    for (let B = 0; B < R; B++)
      for (let k = 0; k < D; k++) {
        let G = B * D + k,
          j = ((R - 1 - B) * D + k) * 4;
        ((P[j] = Xn(b[G]) * 255),
          (P[j + 1] = v[G * 4 + 1]),
          (P[j + 2] = v[G * 4 + 2]),
          (P[j + 3] = v[G * 4 + 3]));
      }
    ((y = new Oi(P, D, R, ui)),
      (y.minFilter = an),
      (y.magFilter = Ut),
      (y.generateMipmaps = !0),
      (y.anisotropy = rr.maxAniso),
      (y.needsUpdate = !0));
  }
  let g;
  (i.mat
    ? (g = i.mat)
    : m
      ? (g = ei({
          map: m,
          mask: y,
          rough: p,
          bump: i.bump,
          grain: i.grain,
          sheen: i.sheen,
          clearcoat: i.clearcoat,
          opacity: i.opacity,
          side: i.side,
        }))
      : (g = ei({
          color: o1(i.face),
          rough: p,
          grain: i.grain,
          sheen: i.sheen,
          clearcoat: i.clearcoat,
          opacity: i.opacity,
          side: i.side,
        })),
    m || (a.width = a.height = 0));
  let T,
    M = i.edge ?? 16051936;
  M === "gilt"
    ? (T = di(16768920, 0.3))
    : M && M.isMaterial
      ? (T = M)
      : (T = ei({ color: o1(M), rough: 0.95, grain: 0.3, sheen: 0.15 }));
  let x = new kt(d, [g, T]);
  return (
    (x.castShadow = i.cast !== !1),
    (x.receiveShadow = i.receive !== !1),
    (x.userData.w = e),
    (x.userData.h = t),
    (x.userData.thick = u),
    x
  );
}

function Uo(i, e, t = {}) {
  let n = new vn(),
    s = t.radius ?? 0;
  return (
    s
      ? (n.moveTo(-i / 2 + s, 0),
        n.lineTo(i / 2 - s, 0),
        n.absarc(i / 2 - s, s, s, -Math.PI / 2, 0),
        n.lineTo(i / 2, e - s),
        n.absarc(i / 2 - s, e - s, s, 0, Math.PI / 2),
        n.lineTo(-i / 2 + s, e),
        n.absarc(-i / 2 + s, e - s, s, Math.PI / 2, Math.PI),
        n.lineTo(-i / 2, s),
        n.absarc(-i / 2 + s, s, s, Math.PI, Math.PI * 1.5))
      : (n.moveTo(-i / 2, 0),
        n.lineTo(i / 2, 0),
        n.lineTo(i / 2, e),
        n.lineTo(-i / 2, e),
        n.closePath()),
    eu({ w: i, h: e, shapes: [n], ...t })
  );
}

function Dn(i, e, t = 12) {
  let n = new kt(Dn.g || (Dn.g = new ma(1, 14, 10)), e);
  return (n.scale.setScalar(i), n);
}

function l0(i = 14, e = 22) {
  let t = Dt.shadowmap_pars_fragment;
  if (t.includes("pcssShadow")) return;
  let n = `
  float pcssIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  float pcssShadow(sampler2D shadowMap, vec2 mapSize, float k, vec4 coord){
    vec2 uv = coord.xy; float zR = coord.z;
    float rot = pcssIGN(gl_FragCoord.xy) * 6.2831853;
    vec2 texel = 1.0 / mapSize;
    float searchR = max(k * 0.085, texel.x * 2.0);
    float sum = 0.0; float cnt = 0.0;
    for (int i = 0; i < ${i}; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / ${i}.0); float a = fi * 2.3999632 + rot;
      float d = unpackRGBAToDepth(texture2D(shadowMap, uv + vec2(cos(a), sin(a)) * r * searchR));
      if (d < zR) { sum += d; cnt += 1.0; }
    }
    if (cnt < 0.5) return 1.0;
    float zB = sum / cnt;
    float pen = clamp((zR - zB) * k, texel.x * 1.1, searchR * 1.4);
    float lit = 0.0;
    for (int i = 0; i < ${e}; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / ${e}.0); float a = fi * 2.3999632 + rot * 1.7 + 1.3;
      lit += step(zR, unpackRGBAToDepth(texture2D(shadowMap, uv + vec2(cos(a), sin(a)) * r * pen)));
    }
    return lit / ${e}.0;
  }
  float getShadow(`;
  t = t.replace("float getShadow(", n);
  let s = t.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),
    r = t.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )");
  ((t =
    t.slice(0, s) +
    `#if defined( SHADOWMAP_TYPE_PCF )
 shadow = pcssShadow( shadowMap, shadowMapSize, shadowRadius, shadowCoord );
` +
    t.slice(r)),
    (Dt.shadowmap_pars_fragment = t));
}

function c0(i, e) {
  let t = new ls();
  t.background = new Oe(e.ambient ?? 723472);
  let n = new os(1, 1);
  for (let a of e.list) {
    let o = new kt(n, new On({ color: new Oe(a.color).multiplyScalar(a.k), side: oi }));
    (o.position.set(...a.pos),
      o.scale.set(a.size[0], a.size[1], 1),
      o.lookAt(0, a.aimY ?? 0, 0),
      t.add(o));
  }
  let s = new ha(i),
    r = s.fromScene(t, 0.012, 0.1, 200);
  return (s.dispose(), r.texture);
}

function zE(i, e = 2048, t) {
  let n = Rn(e, e),
    s = n.getContext("2d"),
    r = Nt(21);
  if (i === "snow") {
    let a = s.createLinearGradient(0, 0, e, e);
    (a.addColorStop(0, "#f7f9f8"),
      a.addColorStop(0.52, "#edf2f4"),
      a.addColorStop(1, "#e5ebef"),
      (s.fillStyle = a),
      s.fillRect(0, 0, e, e));
    for (let o = 0; o < 2600; o++) {
      let l = r() * 2.8 + 0.4;
      ((s.fillStyle =
        r() < 0.72 ? `rgba(255,255,255,${r() * 0.3})` : `rgba(142,158,171,${r() * 0.1})`),
        s.beginPath(),
        s.arc(r() * e, r() * e, l, 0, 6.2832),
        s.fill());
    }
    return n;
  }
  if (i === "felt") {
    ((s.fillStyle = t || "#9db59a"), s.fillRect(0, 0, e, e));
    let isDarkCrimson =
      typeof t === "string" &&
      t.startsWith("#") &&
      t.length === 7 &&
      parseInt(t.slice(1, 3), 16) < 130 &&
      parseInt(t.slice(3, 5), 16) < 50;
    let fiberCount = isDarkCrimson ? 14e3 : 52e3;
    for (let l = 0; l < fiberCount; l++) {
      let c = r() * 6.283,
        f = 4 + r() * 14,
        h = r() * e,
        u = r() * e;
      ((s.strokeStyle = isDarkCrimson
        ? r() < 0.5
          ? `rgba(128,22,40,${0.06 + r() * 0.1})`
          : `rgba(22,3,8,${0.08 + r() * 0.14})`
        : r() < 0.5
          ? `rgba(255,255,245,${0.04 + r() * 0.09})`
          : `rgba(30,50,34,${0.04 + r() * 0.1})`),
        (s.lineWidth = 0.7 + r() * 1.1),
        s.beginPath(),
        s.moveTo(h, u),
        s.quadraticCurveTo(
          h + Math.cos(c) * f * 0.5 + (r() - 0.5) * 6,
          u + Math.sin(c) * f * 0.5 + (r() - 0.5) * 6,
          h + Math.cos(c) * f,
          u + Math.sin(c) * f,
        ),
        s.stroke());
    }
    return n;
  }
  if (i === "oak") {
    let c = e / 5;
    for (let f = 0; f < 5; f++) {
      let h = f * c,
        u = Nt(500 + f * 7),
        d = 77 + u() * 4,
        m = 32 + u() * 5;
      (s.save(),
        s.beginPath(),
        s.rect(0, h, e, c),
        s.clip(),
        (s.fillStyle = `hsl(${m},24%,${d}%)`),
        s.fillRect(0, h, e, c));
      let y = h + c * (0.3 + u() * 0.4),
        p = 1 + Math.floor(u() * 2),
        g = u() * 6.3,
        T = u() * 6.3;
      for (let M = 0; M < 40; M++) {
        let x = (M - 20) * (c / 34) * (1 + Math.abs(M - 20) * 0.05);
        ((s.strokeStyle =
          M % 3 ? `rgba(130,96,62,${0.05 + u() * 0.09})` : `rgba(255,240,215,${0.08 + u() * 0.1})`),
          (s.lineWidth = 0.8 + u() * 2.4),
          s.beginPath());
        for (let D = 0; D <= e; D += 16) {
          let R = (D / e) * 6.283,
            C = Math.sin(R * p + g) * c * 0.2 + Math.sin(R * 3 + T) * c * 0.05,
            v = y + C + x * (1 + 0.5 * Math.sin(R * 2 + g + M * 0.05));
          D ? s.lineTo(D, v) : s.moveTo(D, v);
        }
        s.stroke();
      }
      for (let M = 0; M < 2600; M++)
        ((s.fillStyle = `rgba(120,88,54,${0.04 + u() * 0.09})`),
          s.fillRect(u() * e, h + u() * c, 3 + u() * 10, 0.7 + u() * 0.6));
      (s.restore(),
        (s.fillStyle = "rgba(110,80,50,.4)"),
        s.fillRect(0, h - 1, e, 2.2),
        (s.fillStyle = "rgba(255,245,225,.25)"),
        s.fillRect(0, h + 1.4, e, 1.2));
    }
    return n;
  }
  if (i === "linen") {
    ((s.fillStyle = t || "#d9cfbd"), s.fillRect(0, 0, e, e));
    for (let l = 0; l < e; l += 4) {
      let c = 0.05 + r() * 0.1,
        f = 1.6 + r() * 1.2;
      ((s.fillStyle = `rgba(${r() < 0.5 ? "255,252,244" : "110,92,70"},${c})`),
        s.fillRect(l + r() * 1.5, 0, f, e),
        (s.fillStyle = `rgba(${r() < 0.5 ? "255,252,244" : "110,92,70"},${0.05 + r() * 0.1})`),
        s.fillRect(0, l + r() * 1.5, e, f));
    }
    for (let l = 0; l < 900; l++) {
      s.fillStyle = `rgba(120,100,76,${0.1 + r() * 0.16})`;
      let c = r() < 0.5;
      s.fillRect(r() * e, r() * e, c ? 8 + r() * 30 : 1.6, c ? 1.6 : 8 + r() * 30);
    }
    return n;
  }
  let a = 6,
    o = e / a;
  for (let l = 0; l < a; l++) {
    let c = l * o,
      f = 25 + r() * 6,
      h = 20 + r() * 6,
      u = Nt(1e3 + l * 10);
    (s.save(),
      s.beginPath(),
      s.rect(0, c, e, o),
      s.clip(),
      (s.fillStyle = `hsl(${h},30%,${f}%)`),
      s.fillRect(0, c, e, o));
    let d = c + o * (0.3 + u() * 0.4),
      m = 1 + Math.floor(u() * 2),
      y = u() * 6.3,
      p = u() * 6.3;
    for (let g = 0; g < 46; g++) {
      let T = (g - 23) * (o / 40) * (1 + Math.abs(g - 23) * 0.05),
        M = g % 3 !== 0;
      ((s.strokeStyle = M
        ? `rgba(26,12,5,${0.12 + u() * 0.2})`
        : `rgba(200,150,105,${0.05 + u() * 0.08})`),
        (s.lineWidth = 0.8 + u() * 2.6),
        s.beginPath());
      for (let x = 0; x <= e; x += 16) {
        let D = (x / e) * 6.283,
          R = Math.sin(D * m + y) * o * 0.22 + Math.sin(D * 3 + p) * o * 0.06,
          C = d + R + T * (1 + 0.55 * Math.sin(D * 2 + y + g * 0.05));
        x ? s.lineTo(x, C) : s.moveTo(x, C);
      }
      s.stroke();
    }
    for (let g = 0; g < 3200; g++)
      ((s.fillStyle = `rgba(16,7,3,${0.14 + u() * 0.3})`),
        s.fillRect(u() * e, c + u() * o, 3 + u() * 9, 0.7 + u() * 0.7));
    (s.restore(),
      (s.fillStyle = "rgba(8,4,2,.85)"),
      s.fillRect(0, c - 1.2, e, 2.6),
      (s.fillStyle = "rgba(255,200,150,.06)"),
      s.fillRect(0, c + 1.6, e, 1.4));
  }
  return n;
}

function u1(i, e, t = {}) {
  let n = t.reduced ?? matchMedia("(prefers-reduced-motion: reduce)").matches,
    s =
      t.phone ??
      (matchMedia("(pointer:coarse)").matches && Math.min(innerWidth, innerHeight) < 820),
    r = !!t.shots,
    a = !!t.lite;
  rr.phone = s;
  let o = new El({
    canvas: i,
    antialias: !1,
    powerPreference: "high-performance",
    stencil: !1,
    depth: !1,
    alpha: !1,
  });
  ((rr.maxAniso = Math.min(8, o.capabilities.getMaxAnisotropy())),
    (o.shadowMap.enabled = !0),
    (o.shadowMap.type = Xl),
    (o.toneMapping = as),
    (o.outputColorSpace = wt),
    l0(a ? 4 : 8, a ? 6 : 12));
  let l = a ? 1 : Math.min(devicePixelRatio || 1, 1.5),
    c = 1,
    f = new ls(),
    h = new Oe(e.bg ?? 789010);
  ((f.background = h), (f.fog = new po(h, e.fog?.[0] ?? 30, e.fog?.[1] ?? 62)));
  let u = new hi(26, 1, 2, 220);
  ((f.environment = c0(o, e.env)), (f.environmentIntensity = e.envIntensity ?? 0.58));
  let d = new bo(e.keyColor ?? 16773340, e.keyIntensity ?? 2.9);
  ((d.castShadow = !0),
    d.shadow.mapSize.setScalar(a ? 1024 : 2048),
    (d.shadow.camera.near = 8),
    (d.shadow.camera.far = 70),
    (d.shadow.bias = -5e-4),
    (d.shadow.normalBias = 0.02),
    f.add(d, d.target));
  let m = e.lightSize ?? 0.055,
    y = (X) => {
      let Te = new N(mi(-0.6, -0.66, X), mi(1, 0.86, X), mi(-0.42, 0.78, X)).normalize(),
        Xe = new N(0, mi(0, 2.5, X), mi(0, 1.4, X));
      (d.target.position.copy(Xe), d.position.copy(Xe).addScaledVector(Te, 36));
      let ke = mi(7.6, 14.5, X),
        St = d.shadow.camera;
      (Math.abs(St.right - ke) > 0.001 &&
        ((St.left = -ke),
        (St.right = ke),
        (St.top = ke),
        (St.bottom = -ke),
        St.updateProjectionMatrix()),
        (d.shadow.radius = (m * (St.far - St.near)) / (2 * ke)));
    },
    p = new wo(e.innerLight ?? 16763274, 0, 4.2, 1.8);
  (p.position.set(...(e.innerLightPos ?? [0, 2.4, -1.3])), f.add(p));
  let g = zE(e.table ?? "walnut", 2048, e.tableBase),
    T = e.table ?? "walnut",
    M = T === "linen" || T === "felt" || T === "snow",
    x = T === "linen" ? 36 : T === "felt" ? 22 : T === "snow" ? 6 : T === "oak" ? 10 : 12,
    D = new cs(g);
  ((D.colorSpace = wt), (D.wrapS = D.wrapT = Cn), D.repeat.set(x, x), (D.anisotropy = rr.maxAniso));
  let R = new cs(g);
  ((R.wrapS = R.wrapT = Cn), R.repeat.set(x, x));
  let C = new kt(
    new os(420, 420),
    new tr({
      map: D,
      bumpMap: R,
      bumpScale: T === "felt" ? 1.4 : M ? 0.9 : 0.5,
      roughness: e.tableRoughness ?? (T === "felt" ? 1 : M ? 0.95 : T === "oak" ? 0.52 : 0.6),
      metalness: 0,
      clearcoat: M ? 0 : T === "oak" ? 0.2 : 0.28,
      clearcoatRoughness: 0.4,
      sheen: e.tableSheen ?? (T === "felt" ? 0.9 : M ? 0.5 : 0),
      sheenRoughness: e.tableSheenRoughness ?? 0.6,
      sheenColor: new Oe(e.tableSheenColor ?? 16774368),
      color: e.tableTint ?? 16777215,
    }),
  );
  ((C.rotation.x = -Math.PI / 2), (C.rotation.z = 0.06), (C.receiveShadow = !0), f.add(C));
  let v = h1,
    b = new pt();
  f.add(b);
  let S = e.stock ?? 1712450,
    P = e.stockEdge ?? 2831718,
    B = (X) => ((X.rotation.x = -Math.PI / 2), X),
    k = B(
      Uo(v.W - 0.02, v.D - 0.03, {
        anchor: "center",
        thick: v.BASE_T,
        face: S,
        edge: e.sheetEdge ?? 15985366,
      }),
    );
  (k.position.set(0, 0, -0.015), b.add(k));
  let G = Uo(v.W, v.SP - 0.01, { thick: 0.04, face: S, edge: P });
  (G.position.set(0, 0, -v.D / 2 - 0.04), b.add(G));
  let j = B(new pt());
  (j.position.set(0, v.BASE_T, -v.D / 2 + v.STAGE / 2), b.add(j));
  let K = new pt();
  (K.position.set(0, v.SP, -v.D / 2), b.add(K));
  let re = new pt();
  ((re.rotation.x = Math.PI / 2), K.add(re));
  let Z = new pt();
  ((Z.rotation.x = Math.PI / 2), (Z.position.y = 0.065), K.add(Z));
  let fe = new pt();
  ((fe.rotation.x = -Math.PI / 2), fe.position.set(0, 0.17, v.D / 2), K.add(fe));
  let Le = Uo(v.W, v.D, { thick: 0.04, face: S, edge: P });
  ((Le.position.z = -0.04), re.add(Le));
  let _e = Uo(v.W, v.D, { anchor: "center", thick: 0.05, face: S, edge: P });
  ((_e.position.z = -0.05), fe.add(_e));
  let Ze = new pt();
  b.add(Ze);
  let et = [],
    he = [],
    te = ei({ color: e.strut ?? 15327436 }),
    Ce = new Cs(1, 0.012, 1);
  (Ce.translate(0, 0, 0.5),
    Ce.setAttribute("guv", new Mt(new Float32Array(Ce.attributes.position.count * 2), 2)));
  function Be(X, Te = {}) {
    let Xe = new pt(),
      ke = new pt();
    ((ke.rotation.x = Math.PI / 2), Xe.add(ke), Ze.add(Xe));
    let St = { depth: X, hinge: Xe, art: ke, idx: et.length, delay: Te.delay ?? 0, struts: [] };
    et.push(St);
    for (let Wt of Te.struts || []) {
      let Xt = new kt(Ce, te);
      ((Xt.castShadow = Xt.receiveShadow = !0),
        (Xt.scale.x = Wt.w ?? 0.35),
        Ze.add(Xt),
        St.struts.push({ m: Xt, x: Wt.x, y: Wt.y }),
        he.push(Xt));
    }
    return ke;
  }
  let O = 4096,
    ye = Math.round((4096 * v.SHEET_H) / v.SHEET_W),
    De = Rn(O, ye),
    Pe = De.getContext("2d"),
    ne = Rn(O, ye),
    ge = Rn(O / 2, ye / 2),
    w = ge.getContext("2d"),
    I = Rn(O / 2, ye / 2),
    Y = new cs(De);
  ((Y.colorSpace = wt), (Y.anisotropy = rr.maxAniso));
  let ee = new cs(ge);
  ee.anisotropy = 4;
  let le = ei({ map: Y, mask: ee, bump: 0.012, grain: 0.22, alb: 0.38, noHolo: !0 }),
    Ue = e.sheetEdge === "gilt" ? di(15254894, 0.3) : ei({ color: e.sheetEdge ?? 15985366 });
  function Se(X, Te, Xe, ke, St, Wt) {
    let Xt = new Cs(X, v.PANEL_T, Te);
    Xt.translate(0, v.PANEL_T / 2, Te / 2);
    let xi = Xt.attributes.position,
      hn = Xt.attributes.normal,
      Zn = Xt.attributes.uv,
      Wi = new Float32Array(xi.count * 2),
      Hr = Math.random() * 5,
      un = Math.random() * 5;
    for (let tn = 0; tn < xi.count; tn++) {
      let xs = xi.getX(tn),
        ys = xi.getZ(tn),
        pr = hn.getY(tn);
      ((Wi[2 * tn] = xs / 3 + Hr),
        (Wi[2 * tn + 1] = ys / 3 + un),
        pr > 0.5
          ? Zn.setXY(tn, (Xe + (xs + X / 2) * 100) / v.SHEET_W, 1 - (ke + ys * 100) / v.SHEET_H)
          : pr < -0.5 &&
            (Wt === "x"
              ? Zn.setXY(tn, (xs + X / 2) / X, ys / Te)
              : Zn.setXY(tn, 1 - (xs + X / 2) / X, 1 - ys / Te)));
    }
    Xt.setAttribute("guv", new Mt(Wi, 2));
    let Os = new kt(Xt, [Ue, Ue, le, St, Ue, Ue]);
    return ((Os.castShadow = Os.receiveShadow = !0), Os);
  }
  let U = new pt();
  b.add(U);
  let _ = e.underMaterials
      ? e.underMaterials(Bi)
      : { flap: ei({ color: 15985366 }), door: ei({ color: 15985366 }) },
    J = -v.D / 2 + v.STAGE,
    ce = v.PANEL_T,
    we = v.BASE_T,
    A = Se(10, v.ROW, 500, 0, _.door);
  (A.position.set(0, we, J), U.add(A));
  let W = (X, Te, Xe, ke, St, Wt) => {
      let Xt = new pt();
      (Xt.position.set(X * 5, Xe, ke), Te.add(Xt));
      let xi = Se(5, v.ROW, X < 0 ? 0 : 1500, St, _.door, "z");
      return (xi.position.set(X * 2.5, Wt, 0), Xt.add(xi), Xt);
    },
    q = (we + 2 * ce + 0.004 + 0.002) / 2,
    Q = W(-1, U, q, J, 0, -q + 0.002),
    Re = W(1, U, q, J, 0, -q + 0.002),
    ae = (we + 4 * ce + 0.008 + 0.002) / 2,
    ve = new pt();
  (ve.position.set(0, ae, v.D / 2), U.add(ve));
  let Ee = Se(10, v.ROW, 500, 440, _.flap, "x");
  (Ee.position.set(0, -ae + 0.002, 0), ve.add(Ee));
  let Fe = W(-1, ve, -ae + 0.004 + ce, 0, 440, -ce - 0.002),
    z = W(1, ve, -ae + 0.004 + ce, 0, 440, -ce - 0.002);
  function be(X, Te) {
    (Pe.setTransform(1, 0, 0, 1, 0, 0),
      (Pe.globalCompositeOperation = "source-over"),
      Pe.drawImage(ne, 0, 0),
      w.setTransform(1, 0, 0, 1, 0, 0),
      w.drawImage(I, 0, 0),
      X && (Pe.save(), Pe.scale(O / v.SHEET_W, ye / v.SHEET_H), X(Pe, O / v.SHEET_W), Pe.restore()),
      Te &&
        (w.save(),
        w.scale(O / 2 / v.SHEET_W, ye / 2 / v.SHEET_H),
        Te(w, O / 2 / v.SHEET_W),
        w.restore()),
      (Y.needsUpdate = !0),
      (ee.needsUpdate = !0),
      (gt = !0));
  }
  let V = Array.isArray(e.confetti) ? { cols: e.confetti } : e.confetti || {},
    We = n ? 80 : V.shape === "snowflake" ? 120 : 280,
    rt = (X) => (
      X.setAttribute("guv", new Mt(new Float32Array(X.attributes.position.count * 2), 2)),
      X
    ),
    Ne = {
      plane: [
        [-0.13, 0.02],
        [0.13, 0.1],
        [0.03, -0.1],
        [-0.01, -0.02],
      ],
      leaf: [
        [-0.12, 0],
        [-0.05, 0.055],
        [0.04, 0.06],
        [0.12, 0],
        [0.04, -0.06],
        [-0.05, -0.055],
      ],
      pennant: [
        [-0.1, 0.08],
        [0.1, 0.08],
        [0, -0.11],
      ],
      heart: [
        [0, -0.1],
        [-0.1, 0],
        [-0.1, 0.06],
        [-0.05, 0.1],
        [0, 0.06],
        [0.05, 0.1],
        [0.1, 0.06],
        [0.1, 0],
      ],
      snowflake: [
        [0, -0.12],
        [0.025, -0.035],
        [0.1, -0.1],
        [0.06, -0.012],
        [0.12, 0],
        [0.06, 0.012],
        [0.1, 0.1],
        [0.025, 0.035],
        [0, 0.12],
        [-0.025, 0.035],
        [-0.1, 0.1],
        [-0.06, 0.012],
        [-0.12, 0],
        [-0.06, -0.012],
        [-0.1, -0.1],
        [-0.025, -0.035],
      ],
    }[V.shape],
    Me = rt(new os(0.2, 0.11)),
    Ie = rt(new So(0.075, 12)),
    Je = (() => {
      let X = new vn();
      if (Ne) Ne.forEach((Te, Xe) => (Xe ? X.lineTo(Te[0], Te[1]) : X.moveTo(Te[0], Te[1])));
      else
        for (let Te = 0; Te < 10; Te++) {
          let Xe = -Math.PI / 2 + (Te * Math.PI) / 5,
            ke = Te % 2 ? 0.045 : 0.11;
          Te
            ? X.lineTo(Math.cos(Xe) * ke, Math.sin(Xe) * ke)
            : X.moveTo(Math.cos(Xe) * ke, Math.sin(Xe) * ke);
        }
      return rt(new Mo(X));
    })(),
    je =
      V.shapeColor !== void 0
        ? ei({ color: V.shapeColor, side: oi, nocache: !0 })
        : Io(V.glitter ?? 16773316).clone();
  je.side = oi;
  let vt = [
      new $s(Me, ei({ color: 16777215, side: oi, nocache: !0 }), We),
      new $s(Ie, ei({ color: 16777215, side: oi, nocache: !0 }), We),
      new $s(
        Me,
        ei({
          color: V.foil ?? 16770728,
          metal: 1,
          rough: 0.26,
          grain: 0.05,
          sheen: 0,
          spec: 1,
          side: oi,
          nocache: !0,
        }),
        We,
      ),
      new $s(Je, je, We),
    ],
    ct = Nt(99),
    vi = (V.cols ?? [14168650, 15906891, 3116931, 16051416, 15235482, 3888808]).map(
      (X) => new Oe(X),
    ),
    zt = [],
    Ti = [0, 0, 0, 0],
    ai = (X, Te) => X < -10.5 || X > 10.5 || Te < -4.6 || Te > 8.4;
  for (let X = 0; X < We; X++) {
    let Te = V.shape === "snowflake" ? 3 : [0, 1, 0, 2, 1, 0, 3, 2][X % 8],
      Xe = X % 3 === 0,
      ke = {
        m: Te,
        idx: Ti[Te]++,
        resting: Xe,
        p: new N(),
        v: new N(),
        e: new ln(ct() * 6, ct() * 6, ct() * 6),
        w: new N((ct() - 0.5) * 14, (ct() - 0.5) * 14, (ct() - 0.5) * 14),
        s: 0.7 + ct() * 0.7,
        live: !1,
        land: 0,
        sc: 1,
        ph: ct() * 6.3,
      };
    if (Xe) {
      let St,
        Wt,
        Xt = 0;
      do {
        let xi = ct() * 6.283,
          hn = 4.5 + ct() * 9;
        ((St = Math.cos(xi) * hn), (Wt = 1.2 + Math.sin(xi) * hn));
      } while (!ai(St, Wt) && Xt++ < 40);
      (ai(St, Wt) || (St = (ct() < 0.5 ? -1 : 1) * (10.8 + ct() * 2.5)),
        ke.p.set(St, 0.006 + ct() * 0.01, Wt),
        ke.e.set(-Math.PI / 2 + (ct() - 0.5) * 0.16, 0, ct() * 6.3));
    } else ke.sc = 0;
    (Te < 2 && vt[Te].setColorAt(ke.idx, vi[X % vi.length]), zt.push(ke));
  }
  vt.forEach((X, Te) => {
    ((X.count = Ti[Te]),
      (X.castShadow = !0),
      (X.receiveShadow = Te < 2),
      (X.frustumCulled = !1),
      f.add(X));
  });
  let bt = new Qt();
  function Fi() {
    for (let X of zt)
      (bt.position.copy(X.p),
        bt.rotation.copy(X.e),
        bt.scale.setScalar(X.s * X.sc),
        bt.updateMatrix(),
        vt[X.m].setMatrixAt(X.idx, bt.matrix));
    for (let X of vt) X.instanceMatrix.needsUpdate = !0;
  }
  function wn(X = new N(0, 2.5, -2.2), Te = 1) {
    if (!n)
      for (let Xe of zt) {
        if (Xe.resting) continue;
        ((Xe.live = !0),
          (Xe.land = 0),
          (Xe.sc = 1),
          Xe.p.copy(X).add(new N((ct() - 0.5) * 5, ct() * 1.5, (ct() - 0.5) * 0.6)));
        let ke = (ct() - 0.5) * 2.4,
          St = 9 + ct() * 9;
        Xe.v.set(Math.sin(ke) * (4 + ct() * 9), St, 1.5 + ct() * 7.5).multiplyScalar(Te);
      }
  }
  function Fs(X, Te) {
    let Xe = !1;
    for (let ke of zt) {
      if (!ke.live) {
        ke.land > 0 &&
          ke.sc > 0 &&
          ke.onCard &&
          ((ke.land += X), ke.land > 2 && ((ke.sc = Math.max(0, ke.sc - X * 2.5)), (Xe = !0)));
        continue;
      }
      ((Xe = !0), (ke.v.y -= 16 * X));
      let St = Math.exp(-1.9 * X);
      (ke.v.multiplyScalar(St),
        (ke.v.x += Math.sin(Te * 5 + ke.ph) * 2.2 * X),
        (ke.v.z += Math.cos(Te * 4.3 + ke.ph) * 2.2 * X),
        ke.v.y < -2.6 && (ke.v.y = -2.6),
        ke.p.addScaledVector(ke.v, X),
        (ke.e.x += ke.w.x * X),
        (ke.e.y += ke.w.y * X),
        (ke.e.z += ke.w.z * X));
      let Wt = !ai(ke.p.x, ke.p.z),
        Xt = Wt ? (ke.p.z < -0.9 ? 0.06 : 0.09) : 0.008;
      ke.p.y <= Xt &&
        ke.v.y < 0 &&
        ((ke.p.y = Xt + (ke.idx % 7) * 0.0015),
        (ke.live = !1),
        (ke.land = 0.001),
        (ke.onCard = Wt),
        ke.e.set(-Math.PI / 2 + (ct() - 0.5) * 0.12, 0, ke.e.z));
    }
    return (Xe && Fi(), Xe);
  }
  function kr(X) {
    for (let Te of zt) Te.resting || ((Te.live = !1), (Te.sc = 0), (Te.land = 0));
    if (X && !n) {
      wn();
      for (let Te = 0; Te < 260; Te++) Fs(1 / 30, Te / 30);
    }
    Fi();
  }
  Fi();
  let Ns = 64,
    ts = new Float32Array(Ns * 3),
    ur = [];
  for (let X = 0; X < Ns; X++)
    ur.push([(ct() - 0.5) * 26, 0.6 + ct() * 9, -5 + ct() * 14, ct() * 6.3, 0.15 + ct() * 0.3]);
  let Un = new Et();
  Un.setAttribute("position", new Mt(ts, 3));
  let Or = (() => {
      let X = Rn(32, 32),
        Te = X.getContext("2d"),
        Xe = Te.createRadialGradient(16, 16, 0, 16, 16, 16);
      return (
        Xe.addColorStop(0, "rgba(255,255,255,1)"),
        Xe.addColorStop(0.4, "rgba(255,255,255,.35)"),
        Xe.addColorStop(1, "rgba(255,255,255,0)"),
        (Te.fillStyle = Xe),
        Te.fillRect(0, 0, 32, 32),
        new cs(X)
      );
    })(),
    ks = new da({
      size: 0.11,
      map: Or,
      transparent: !0,
      depthWrite: !1,
      blending: ul,
      color: new Oe(e.dust ?? 16769712).multiplyScalar(0.55),
      opacity: 1,
      fog: !1,
    }),
    zr = new go(Un, ks);
  ((zr.frustumCulled = !1), f.add(zr));
  let Ni = new Yv(o, { frameBufferType: Vn, multisampling: 0 });
  Ni.addPass(new $v(f, u));
  let gs = new $h(f, u, 2, 2);
  (Object.assign(gs.configuration, {
    aoRadius: 0.9,
    intensity: e.aoIntensity ?? 2.8,
    distanceFalloff: 1,
    halfRes: !0,
    depthAwareUpsampling: !0,
    aoSamples: 8,
    denoiseSamples: 4,
    denoiseRadius: 10,
    color: new Oe(e.aoTint ?? 656914),
    gammaCorrection: !1,
  }),
    Ni.addPass(gs),
    a && (gs.enabled = !1));
  let me = new qv({
      luminanceThreshold: 1.35,
      luminanceSmoothing: 0.3,
      intensity: e.bloom ?? 1,
      mipmapBlur: !0,
      radius: 0.72,
    }),
    de = new n1({ mode: xn.NEUTRAL }),
    $ = new s1({ darkness: e.vignette ?? 0.62, offset: 0.3 }),
    He = new t1({ blendFunction: Ft.OVERLAY, premultiply: !1 });
  He.blendMode.opacity.value = 0.07;
  let Ge = [me, de, $, He];
  (s && Ge.push(new i1()), Ni.addPass(new n0(u, ...Ge)));
  let ue = {
      p: 0,
      target: 0,
      sign: 0,
      signTarget: 0,
      t: 0,
      open: 0,
      reduced: n,
      phone: s,
      door: 0,
    },
    nt = 0,
    xt = null,
    gt = !0,
    st = 2,
    _t = 2,
    ii = !1,
    jt = -1,
    E = { az: 0, el: 0, zoom: 1, vaz: 0, vel: 0, px: 0, py: 0 },
    F = { cx: 1e3, cy: 440, z: 0.5 },
    H = { frame: [], state: [] },
    xe = [];
  function Ae(X) {
    let Te = Lo(Sn(X / 0.42));
    if (X > 0.42) {
      let Xe = X - 0.42;
      Te += 0.035 * Math.sin(Xe * 46) * Math.exp(-Xe * 13);
    }
    return Te;
  }
  let ze = (X, Te, Xe, ke = 1.4) => FE(Sn((X - Te) / (Xe - Te)), ke);
  function ht(X) {
    let Te = Ae(X),
      Xe = (Te * Math.PI) / 2;
    ((ue.open = Te), (K.rotation.x = -Xe));
    let ke = mi(0.1, 1, Bo(0.05, 0.6, Te));
    Ze.visible = X > 0.004;
    for (let Wi of et) {
      let Hr = (1 - Bo(0.25, 0.9, Te)) * (0.14 + Wi.idx * 0.012);
      (Wi.hinge.position.set(0, v.BASE_T + Hr, -v.D / 2 + Wi.depth * ke),
        (Wi.hinge.rotation.x = -Xe),
        (Wi.art.scale.z = mi(0.12, 1, Bo(0.3, 0.95, Te))));
      for (let un of Wi.struts) {
        let Os = Math.max(0.1, un.y - (v.SP - v.BASE_T)),
          tn = v.SP + Os * Math.sin(Xe),
          xs = -v.D / 2 + Os * Math.cos(Xe),
          ys = v.BASE_T + Hr + un.y * Math.sin(Xe),
          pr = -v.D / 2 + Wi.depth * ke + un.y * Math.cos(Xe);
        (un.m.position.set(un.x, tn, xs),
          un.m.lookAt(b.localToWorld(new N(un.x, ys, pr))),
          (un.m.scale.z = Math.hypot(ys - tn, pr - xs)),
          (un.m.visible = Te > 0.02));
      }
    }
    let St = Lo(Sn((X - 0.44) / 0.28)),
      Wt = Lo(Sn((X - 0.68) / 0.29)) * (1 - ue.door),
      Xt = Lo(Sn((X - 0.72) / 0.28)) * (1 - ue.door),
      xi = (1 - ue.sign) * 0.035;
    ve.rotation.x = -(1 - St) * Math.PI;
    let hn = (1 - Wt) * Math.PI + Wt * xi,
      Zn = (1 - Xt) * Math.PI + Xt * xi;
    ((Q.rotation.z = -hn),
      (Fe.rotation.z = -hn),
      (Re.rotation.z = Zn),
      (z.rotation.z = Zn),
      y(Bo(0.05, 0.5, X)),
      (p.intensity = (e.innerLightK ?? 14) * Bo(0.3, 0.8, X)));
  }
  let tt = { pos: new N(), quat: new bi(), fov: 26 },
    ut = new hi();
  function Ke(X, Te, Xe, ke, St, Wt, Xt, xi) {
    let hn = new N(Math.sin(Te) * Math.cos(Xe), Math.sin(Xe), Math.cos(Te) * Math.cos(Xe)),
      Zn = hn.clone().negate(),
      Wi = new N().crossVectors(Zn, new N(0, 1, 0)).normalize(),
      Hr = new N().crossVectors(Wi, Zn),
      un = Math.tan((St * Math.PI) / 360),
      Os = un * Wt,
      tn = -1 + 2 * xi.l,
      xs = 1 - 2 * xi.r,
      ys = -1 + 2 * xi.b,
      pr = 1 - 2 * xi.t,
      Mu = ke.clone(),
      zo = 30;
    for (let W0 = 0; W0 < 5; W0++) {
      let X0 = 1,
        hc = 1e9,
        uc = -1e9,
        dc = 1e9,
        pc = -1e9;
      for (let _x of X) {
        let Tu = _x.clone().sub(Mu),
          Y0 = zo - Tu.dot(hn),
          K0 = Tu.dot(Wi) / (Y0 * Os),
          Q0 = Tu.dot(Hr) / (Y0 * un);
        ((hc = Math.min(hc, K0)),
          (uc = Math.max(uc, K0)),
          (dc = Math.min(dc, Q0)),
          (pc = Math.max(pc, Q0)));
      }
      X0 = Math.max((uc - hc) / (xs - tn), (pc - dc) / (pr - ys)) * Xt;
      let Rx = (hc + uc) / 2 - (tn + xs) / 2,
        Dx = (dc + pc) / 2 - (ys + pr) / 2;
      (Mu.addScaledVector(Wi, Rx * zo * Os).addScaledVector(Hr, Dx * zo * un), (zo *= X0));
    }
    return { tgt: Mu, dir: hn, dist: zo };
  }
  let Tt = [],
    Jt = [],
    Gt = [];
  for (let X of [-5, 5])
    for (let Te of [-3.6, 3.5]) for (let Xe of [0, 1]) Tt.push(new N(X, Xe, Te));
  let fi = e.extents ?? { top: 9.2, side: 6.6, sideY: 5.2 };
  for (let X of [-8.6, 8.6]) for (let Te of [-0.9, 7.3]) Jt.push(new N(X, 0, Te));
  for (let X of [-fi.side, fi.side]) Jt.push(new N(X, fi.sideY, -3.5));
  for (let X of [-3, 3]) Jt.push(new N(X, fi.top, -3.5));
  for (let X of [-5.4, 5.4]) Gt.push(new N(X, 0.2, -3.5), new N(X, fi.sideY, -3.5));
  for (let X of [-3, 3]) Gt.push(new N(X, fi.top, -3.5));
  for (let X of [-5, 5]) Gt.push(new N(X, 0, 3.6));
  let Vi = null,
    Ba = null,
    vu = { l: 0, r: 0, t: 0.02, b: 0.1 };
  function U0() {
    let X = st / _t,
      Te = X < 0.9;
    ((Vi = Ke(Tt, -0.14, (62 * Math.PI) / 180, new N(0, 0.4, 0), 26, X, Te ? 1.1 : 1.2, vu)),
      (Ba = Ke(
        Te ? Gt : Jt,
        0,
        ((Te ? 24 : 21) * Math.PI) / 180,
        new N(0, 3, 0.5),
        26,
        X,
        Te ? 1.03 : 1.06,
        vu,
      )));
  }
  function Mx(X, Te) {
    let Xe = 1 - Math.pow(1 - Sn(X / 0.6), 2.6),
      ke = mi(-0.14, 0, Xe),
      St = (mi(62, st / _t < 0.9 ? 24 : 21, Xe) * Math.PI) / 180,
      Wt = E.zoom,
      Xt = ke + E.az + E.px * 0.05 + Math.sin(ue.t * 0.13) * 0.018 * (n ? 0 : 1),
      xi = Sn(St + E.el + E.py * 0.03 + Math.sin(ue.t * 0.17 + 1) * 0.008 * (n ? 0 : 1), 0.1, 1.45),
      hn = Vi.tgt.clone().lerp(Ba.tgt, Xe),
      Zn = mi(Vi.dist, Ba.dist, Xe) * Wt;
    Wt < 1 && hn.lerp(new N(0, mi(0.5, 3.2, Xe), mi(0, -1.6, Xe)), Sn((1 - Wt) * 1.6));
    let Wi = new N(Math.sin(Xt) * Math.cos(xi), Math.sin(xi), Math.cos(Xt) * Math.cos(xi));
    return (
      Te.pos.copy(hn).addScaledVector(Wi, Zn),
      ut.position.copy(Te.pos),
      ut.up.set(0, 1, 0),
      ut.lookAt(hn),
      Te.quat.copy(ut.quaternion),
      (Te.fov = 26),
      (Te.focus = Zn),
      Te
    );
  }
  let Tx = new bi().setFromEuler(new ln(-Math.PI / 2, 0, 0));
  function wx(X) {
    let Te = (F.cx - 1e3) / 100,
      Xe = F.cy / 100 - 0.9;
    return (
      X.pos.set(Te, tu + 0.05, Xe),
      X.quat.copy(Tx),
      (X.fov = (2 * Math.atan(_t / (2 * F.z * 100 * tu)) * 180) / Math.PI),
      (X.focus = tu),
      X
    );
  }
  let dr = { pos: new N(), quat: new bi(), fov: 26 },
    lc = { pos: new N(), quat: new bi(), fov: 26 };
  function bx() {
    Mx(ue.p, dr);
    let X = Lo(ue.sign);
    X > 0
      ? (wx(lc),
        u.position.lerpVectors(dr.pos, lc.pos, X),
        u.quaternion.slerpQuaternions(dr.quat, lc.quat, X),
        (u.fov = Math.exp(mi(Math.log(dr.fov), Math.log(lc.fov), X))))
      : (u.position.copy(dr.pos), u.quaternion.copy(dr.quat), (u.fov = dr.fov));
    let Te = u.position.length();
    ((f.fog.near = Te + (e.fog?.[0] ?? 16)),
      (f.fog.far = Te + (e.fog?.[1] ?? 58)),
      (u.near = Math.max(1, Te * 0.25)),
      (u.far = Te + 120),
      (u.aspect = st / _t),
      u.updateProjectionMatrix());
    ks.opacity = 1 - X;
  }
  function La() {
    let X = i.getBoundingClientRect();
    ((st = Math.max(2, Math.round(X.width))), (_t = Math.max(2, Math.round(X.height))));
    let Te = ue.sign > 0.5 ? l : l * c;
    (o.setPixelRatio(Te), o.setSize(st, _t, !1), Ni.setSize(st, _t), U0(), (gt = !0), fc());
  }
  function Ex(X) {
    (Object.assign(vu, X), U0(), (gt = !0));
  }
  let B0 = performance.now(),
    L0 = !0,
    E3 = 1 / 0,
    cc = 0,
    xu = 0,
    yu = 0,
    Su = 0;
  function F0(X) {
    if (((ue.t += X), ue.p !== ue.target)) {
      let ke = Math.sign(ue.target - ue.p),
        St = n ? 0.6 : ke > 0 ? NE : kE,
        Wt = ue.p;
      ((ue.p = Sn(ue.p + (ke * X) / St, Math.min(Wt, ue.target), Math.max(Wt, ue.target))),
        ke > 0 && Wt < 0.36 && ue.p >= 0.36 && wn(),
        ue.p === ue.target && H.state.forEach((Xt) => Xt(ue)),
        (gt = !0));
    }
    if (ue.sign !== ue.signTarget) {
      let ke = Math.sign(ue.signTarget - ue.sign),
        St = ue.sign;
      ((ue.sign = Sn(
        ue.sign + (ke * X) / (n ? 0.3 : OE),
        Math.min(St, ue.signTarget),
        Math.max(St, ue.signTarget),
      )),
        ue.sign === ue.signTarget &&
          (H.state.forEach((Wt) => Wt(ue)), (ue.sign === 1 || ue.sign === 0) && La()),
        (gt = !0));
    }
    if (nt > 0) {
      if (((nt += X / (n ? 0.5 : 1.7)), nt >= 0.5 && xt)) {
        let ke = xt;
        ((xt = null), ke());
      }
      ((ue.door = nt >= 1 ? 0 : Lo(Math.sin(Math.PI * nt))), nt >= 1 && (nt = 0), (gt = !0));
    }
    ((E.az += E.vaz * X), (E.el += E.vel * X));
    let Te = Math.exp(-6 * X);
    if (((E.vaz *= Te), (E.vel *= Te), !Oo && ue.p !== 0 && ue.p !== 1)) {
      let ke = 1 - Math.exp(-1.2 * X);
      ((E.az = mi(E.az, 0, ke)), (E.el = mi(E.el, 0, ke)));
    }
    if (
      ue.sign < 1 &&
      (ht(ue.p),
      (!n || jt !== ue.p) && e.tick && e.tick(ue.t, ue, vs),
      (jt = ue.p),
      Fs(X, ue.t) && (gt = !0),
      !n)
    ) {
      for (let ke = 0; ke < Ns; ke++) {
        let St = ur[ke];
        ((ts[3 * ke] = St[0] + Math.sin(ue.t * St[4] + St[3]) * 1.2),
          (ts[3 * ke + 1] = St[1] + Math.sin(ue.t * St[4] * 0.7 + St[3] * 2) * 0.5),
          (ts[3 * ke + 2] = St[2] + Math.cos(ue.t * St[4] * 0.8 + St[3]) * 1));
      }
      ((Un.attributes.position.needsUpdate = !0), (gt = !0));
    }
    H.frame.forEach((ke) => ke(X, ue));
  }
  function fc() {
    (bx(), Ni.render(), (gt = !1));
  }
  function N0(X) {
    if (!L0) return;
    requestAnimationFrame(N0);
    if (document.hidden) {
      B0 = X;
      return;
    }
    let Te = Math.min(0.05, (X - B0) / 1e3);
    if (
      ((B0 = X),
      !r &&
        (F0(Te),
        (gt || (ue.sign < 1 && !n)) && fc(),
        ue.sign === 0 && !document.hidden && ((yu += Te), yu > 3 && ((cc += Te), xu++, cc > 2))))
    ) {
      let Xe = xu / cc;
      ((cc = xu = 0),
        Xe < 35 &&
          Su < 5 &&
          (Su++, Su === 1 ? (gs.enabled = !1) : ((c = Math.max(0.6, c * 0.88)), La()), (yu = 1.5)));
    }
  }
  let Oo = !1,
    Cx = null,
    Au = 0,
    k0 = new Wl(),
    O0 = new pe();
  function z0(X) {
    let Te = i.getBoundingClientRect();
    (O0.set(
      ((X.clientX - Te.left) / Te.width) * 2 - 1,
      -(((X.clientY - Te.top) / Te.height) * 2 - 1),
    ),
      k0.setFromCamera(O0, u));
    for (let Xe of xe)
      if ((!Xe.when || Xe.when(ue)) && k0.intersectObject(Xe.obj, !0).length) return Xe;
    return null;
  }
  let qn = new Map(),
    H0 = 0,
    G0 = 1;
  (i.addEventListener("pointerdown", (X) => {
    if (!(ue.sign > 0)) {
      if ((X.isPrimary && qn.clear(), qn.set(X.pointerId, [X.clientX, X.clientY]), qn.size === 2)) {
        let Te = [...qn.values()];
        ((H0 = Math.hypot(Te[0][0] - Te[1][0], Te[0][1] - Te[1][1])), (G0 = E.zoom));
      }
      ((Oo = !0), (Cx = [X.clientX, X.clientY]), (Au = 0), i.setPointerCapture(X.pointerId));
    }
  }),
    i.addEventListener("pointermove", (X) => {
      if (ue.sign > 0) return;
      let Te = i.getBoundingClientRect();
      if (
        (X.pointerType === "mouse" &&
          ((E.px = mi(E.px, ((X.clientX - Te.left) / Te.width) * 2 - 1, 0.2)),
          (E.py = mi(E.py, ((X.clientY - Te.top) / Te.height) * 2 - 1, 0.2))),
        !Oo || !qn.has(X.pointerId))
      )
        return;
      let Xe = qn.get(X.pointerId),
        ke = X.clientX - Xe[0],
        St = X.clientY - Xe[1];
      if ((qn.set(X.pointerId, [X.clientX, X.clientY]), qn.size === 2)) {
        let Wt = [...qn.values()],
          Xt = Math.hypot(Wt[0][0] - Wt[1][0], Wt[0][1] - Wt[1][1]);
        E.zoom = Sn((G0 * H0) / Math.max(Xt, 1), 0.45, 1.25);
        return;
      }
      ((Au += Math.abs(ke) + Math.abs(St)),
        (E.az -= ke * 0.0045),
        (E.el += St * 0.003),
        (E.vaz = -ke * 0.12),
        (E.vel = St * 0.06),
        (E.az = Sn(E.az, -0.9, 0.9)),
        (E.el = Sn(E.el, -0.26, 0.55)));
    }));
  let V0 = (X) => {
    if (
      qn.has(X.pointerId) &&
      (qn.delete(X.pointerId),
      !qn.size && ((Oo = !1), !(ue.sign > 0) && Au < (X.pointerType === "touch" ? 22 : 8)))
    ) {
      let Te = z0(X);
      Te ? Te.fn(ue, vs) : ue.p === 0 && ue.target === 0 && vs.open();
    }
  };
  (i.addEventListener("pointerup", V0),
    i.addEventListener("pointercancel", V0),
    i.addEventListener(
      "wheel",
      (X) => {
        ue.sign > 0 ||
          (X.preventDefault(), (E.zoom = Sn(E.zoom * Math.exp(X.deltaY * 0.0012), 0.45, 1.25)));
      },
      { passive: !1 },
    ),
    i.addEventListener("pointermove", (X) => {
      ue.sign > 0 ||
        Oo ||
        X.pointerType !== "mouse" ||
        (i.style.cursor = z0(X) || ue.p === 0 ? "pointer" : "grab");
    }));
  let vs = {
    K: Bi,
    CARD: h1,
    THREE: Is,
    scene: f,
    camera: u,
    renderer: o,
    st: ue,
    card: b,
    cover: K,
    floor: j,
    inner: re,
    slot: Z,
    outer: fe,
    layer: Be,
    pops: ze,
    burst: wn,
    key: d,
    innerLight: p,
    sheet: { ctx: Pe, base: ne, maskBase: I, commit: be, W: O, H: ye },
    addClick(X, Te, Xe) {
      xe.push({ obj: X, fn: Te, when: Xe });
    },
    on(X, Te) {
      H[X].push(Te);
    },
    open() {
      ue.sign > 0 || ((ue.target = 1), H.state.forEach((X) => X(ue)));
    },
    close() {
      ((ue.signTarget = 0), (ue.target = 0), H.state.forEach((X) => X(ue)));
    },
    toggle() {
      ue.target ? vs.close() : vs.open();
    },
    enterSign() {
      (ue.p < 1 && (ue.target = 1), (ue.signTarget = 1));
      for (let X of zt) !X.resting && !ai(X.p.x, X.p.z) && ((X.live = !1), (X.sc = 0));
      (Fi(), H.state.forEach((X) => X(ue)));
    },
    exitSign() {
      ((ue.signTarget = 0), H.state.forEach((X) => X(ue)));
    },
    setSignView(X, Te, Xe) {
      ((F.cx = X), (F.cy = Te), (F.z = Xe), (gt = !0));
    },
    flipDoors(X) {
      if (ue.p < 1 || ue.sign > 0) {
        X();
        return;
      }
      if (nt > 0) {
        xt = X;
        return;
      }
      ((nt = 1e-4), (xt = X));
    },
    signView: F,
    resize: La,
    setInsets: Ex,
    renderNow: fc,
    invalidate() {
      gt = !0;
    },
    get size() {
      return { W: st, H: _t };
    },
    celebrate() {
      (wn(new N(0, 3.4, -2.4), 1.1), e.celebrate && e.celebrate(ue, vs));
    },
    jump(X, Te = 0) {
      ((ue.p = ue.target = X),
        (ue.sign = ue.signTarget = Te),
        (E.az = E.el = 0),
        (E.zoom = 1),
        ht(X),
        e.tick && e.tick(ue.t, ue, vs),
        kr(X >= 0.36),
        H.state.forEach((Xe) => Xe(ue)),
        La());
    },
    orbit(X, Te, Xe = 1) {
      ((E.az = X), (E.el = Te), (E.zoom = Xe));
    },
    frames(X = 1, Te = 1 / 30) {
      for (let Xe = 0; Xe < X; Xe++) F0(Te);
      fc();
    },
    stop() {
      L0 = !1;
    },
  };
  return (
    e.build(vs),
    ht(0),
    e.tick && e.tick(0, ue, vs),
    new ResizeObserver(() => La()).observe(i),
    La(),
    requestAnimationFrame(N0),
    vs
  );
}

function Ht(i, e, t, n, s) {
  let r = [...e],
    a = r.map((f) => i.measureText(f).width),
    o = a.reduce((f, h) => f + h, 0) + s * (r.length - 1),
    l = i.textAlign,
    c = l === "center" ? t - o / 2 : l === "right" ? t - o : t;
  return (
    (i.textAlign = "left"),
    r.forEach((f, h) => {
      (i.fillText(f, c, n), (c += a[h] + s));
    }),
    (i.textAlign = l),
    o
  );
}

function f0(i, e, t, n, s, r, a, o, l, c = 1) {
  let f = Nt(c);
  ((i.fillStyle = a), i.fillRect(e, n, t - e, s - n));
  let h = (t - e) / r,
    u = e;
  for (; u < t; ) {
    let d = h * (0.7 + f() * 0.6);
    ((i.fillStyle = o),
      i.fillRect(u, n, d * 0.2, s - n),
      (i.fillStyle = l),
      i.fillRect(u + d * 0.5, n, d * 0.16, s - n),
      (u += d));
  }
}

function nu(i, e, t, n, s, r, a, o, l = 0) {
  let c = Nt(o);
  for (let f = e; f < t; f += r) {
    let h = 0.85 + c() * 0.3,
      u = (c() - 0.5) * r * 0.14,
      d = (c() - 0.5) * 5,
      m = (c() - 0.5) * 5,
      y = r * a * h,
      p = f + u + l * r;
    (i.beginPath(),
      i.moveTo(p, n),
      i.lineTo(p + y, n),
      i.lineTo(p + y + d, s),
      i.lineTo(p + m, s),
      i.closePath(),
      i.fill());
  }
}

function jl(i, e, t, n, s, r, a = 14, o = 13) {
  (i.save(),
    (i.lineWidth = 3.2),
    i.beginPath(),
    i.moveTo(e, t),
    i.bezierCurveTo(e + (n - e) * 0.2, t + r, n - (n - e) * 0.2, s + r, n, s),
    i.stroke(),
    (i.lineWidth = 1.5));
  for (let l = 0; l <= a; l++) {
    let c = l / a,
      f = 1 - c,
      h =
        f * f * f * e +
        3 * f * f * c * (e + (n - e) * 0.2) +
        3 * f * c * c * (n - (n - e) * 0.2) +
        c * c * c * n,
      u = f * f * f * t + 3 * f * f * c * (t + r) + 3 * f * c * c * (s + r) + c * c * c * s;
    (i.beginPath(), i.moveTo(h, u), i.lineTo(h, u + o), i.stroke());
  }
  i.restore();
}

function or(i, e, t, n, s, r, a = 1) {
  let o = Nt(a);
  for (let l = 0; l < r; l++) {
    let c = e + o() * n,
      f = t + o() * s,
      h = 2 + o() * 6;
    o() < 0.45
      ? (mt.ell(i, c, f, 1 + o() * 1.6), i.fill())
      : (i.beginPath(),
        i.moveTo(c, f - h),
        i.quadraticCurveTo(c, f, c + h, f),
        i.quadraticCurveTo(c, f, c, f + h),
        i.quadraticCurveTo(c, f, c - h, f),
        i.quadraticCurveTo(c, f, c, f - h),
        i.fill());
  }
}

function oe(i, e, t, n = {}) {
  if ((e(i), (i.fillStyle = t), i.fill(), n.flat)) return;
  let s = n.box || [0, 0, 300, 340];
  (i.save(), e(i), i.clip());
  let r = i.createLinearGradient(s[0], s[1], s[0] + s[2], s[1] + s[3]);
  (r.addColorStop(0, `rgba(255,250,235,${(n.hi ?? 0.2) * 0.3})`),
    r.addColorStop(0.45, "rgba(255,255,255,0)"),
    r.addColorStop(1, `rgba(20,5,40,${(n.lo ?? 0.3) * 0.35})`),
    (i.fillStyle = r),
    i.fillRect(s[0] - 5, s[1] - 5, s[2] + 10, s[3] + 10),
    i.restore(),
    n.line && (e(i), (i.strokeStyle = n.line), (i.lineWidth = n.lw ?? 1.6), i.stroke()));
}

function Yn(i, e, t, n = 5, s = [0.25, -0.3]) {
  ((i.fillStyle = "#16121c"),
    mt.ell(i, e, t, n, n * 1.08),
    i.fill(),
    (i.fillStyle = "#fff"),
    mt.ell(i, e + n * s[0] + n * 0.15, t + n * s[1], n * 0.36),
    i.fill());
}

function Mn(i, e, t, n) {
  ((i.fillStyle = mt.rg(i, e, t, 0, n, ["rgba(240,110,120,.5)", "rgba(240,110,120,0)"])),
    i.fillRect(e - n, t - n, 2 * n, 2 * n));
}

function Ot(i, e, t, n, s = !1) {
  (mt.blob(i, e, s, 0.5), (i.strokeStyle = t), (i.lineWidth = n), i.stroke());
}
