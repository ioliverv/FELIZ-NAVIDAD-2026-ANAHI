var Bi = {};

wu(Bi, {
  D: () => LE,
  PPU: () => a0,
  Q: () => rr,
  acetateMat: () => PE,
  board: () => Uo,
  clamp: () => Xn,
  cut: () => eu,
  easeInOut: () => SE,
  easeOutBack: () => yE,
  foilMat: () => di,
  getGrain: () => f1,
  glitterMat: () => Io,
  glowMat: () => ci,
  installSoftShadows: () => l0,
  lerp: () => o0,
  makeEnv: () => c0,
  mkCanvas: () => Rn,
  paperMat: () => ei,
  rng: () => Nt,
  shapesFromCanvas: () => c1,
  smooth: () => xE,
  sphere: () => Dn,
  tint: () => _n,
  vellumMat: () => _E,
});

var a0;

var Xn;

var o0;

var xE;

var yE;

var SE;

var rr;

var AE;

var wE;

var us;

var Bs;

var CE;

var RE;

var Po;

var di;

var ci;

var _E;

var PE;

var o1;

var l1;

var _n;

var BE;

var LE;

var ar = Xi(() => {
  Bt();
  a0 = 100;
  ((Xn = (i, e = 0, t = 1) => Math.min(t, Math.max(e, i))),
    (o0 = (i, e, t) => i + (e - i) * t),
    (xE = (i, e, t) => {
      let n = Xn((t - i) / (e - i));
      return n * n * (3 - 2 * n);
    }),
    (yE = (i, e = 1.5) => {
      i = Xn(i);
      let t = i - 1;
      return 1 + t * t * ((e + 1) * t + e);
    }),
    (SE = (i) => ((i = Xn(i)), i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2)),
    (rr = { phone: !1, maxAniso: 8 }),
    (AE = (() => {
      let i = [];
      for (let e = 0; e < 16; e++) {
        let t = [!!(e & 8), !!(e & 4), !!(e & 2), !!(e & 1)],
          n = [];
        for (let s = 0; s < 4; s++)
          if (!t[s] && t[(s + 1) % 4]) {
            let r = (s + 1) % 4;
            for (; !(t[r] && !t[(r + 1) % 4]); ) r = (r + 1) % 4;
            n.push(r, s);
          }
        i.push(n);
      }
      return i;
    })()));
  wE = (i) => {
    let e = 0,
      t = i.length / 2;
    for (let n = 0, s = t - 1; n < t; s = n++)
      e += i[2 * s] * i[2 * n + 1] - i[2 * n] * i[2 * s + 1];
    return e / 2;
  };
  us = null;
  Bs = null;
  ((CE = `attribute vec2 guv; varying vec2 vGuv; varying vec2 vPuv;
`),
    (RE = `varying vec2 vGuv; varying vec2 vPuv; uniform sampler2D tGrain; uniform float uGrainK; uniform float uBump; uniform float uHolo; uniform float uAlb; uniform vec2 uMaskTexel;
#ifdef P_MASK
uniform sampler2D tMask;
#endif
mat3 pFrame(vec3 eye_pos, vec3 N, vec2 uv){
  vec3 q0 = dFdx(eye_pos); vec3 q1 = dFdy(eye_pos); vec2 st0 = dFdx(uv); vec2 st1 = dFdy(uv);
  vec3 q1p = cross(q1, N); vec3 q0p = cross(N, q0);
  vec3 T = q1p*st0.x + q0p*st1.x; vec3 B = q1p*st0.y + q0p*st1.y;
  float det = max(dot(T,T), dot(B,B)); float sc = det == 0.0 ? 0.0 : inversesqrt(det);
  return mat3(T*sc, B*sc, N);
}
vec3 pBump(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd){
  vec3 vSigmaX = dFdx(surf_pos); vec3 vSigmaY = dFdy(surf_pos); vec3 vN = surf_norm;
  vec3 R1 = cross(vSigmaY, vN); vec3 R2 = cross(vN, vSigmaX);
  float fDet = dot(vSigmaX, R1) * fd;
  vec3 vGrad = sign(fDet) * (dHdxy.x*R1 + dHdxy.y*R2);
  return normalize(abs(fDet)*surf_norm - vGrad);
}
`));
  Po = new Map();
  di = (i = 16771508, e = 0.2) =>
    ei({ color: i, rough: e, metal: 1, grain: 0.1, sheen: 0, spec: 1 });
  ((ci = (i, e = 6) => {
    let t = new Oe(i).multiplyScalar(e);
    return new On({ color: t, toneMapped: !1, fog: !1 });
  }),
    (_E = (i = 16777215, e = 0.75) =>
      ei({ color: i, opacity: e, rough: 0.6, side: oi, nocache: !0 })),
    (PE = () =>
      new tr({
        color: 16777215,
        transparent: !0,
        opacity: 0.16,
        roughness: 0.08,
        metalness: 0,
        side: oi,
        depthWrite: !1,
      })),
    (o1 = (i) => (typeof i == "number" ? i : new Oe(i).getHex())),
    (l1 = (i) => (typeof i == "string" ? i : "#" + new Oe(i).getHexString())),
    (_n = (i, e, t = 16777215) => new Oe(i).lerp(new Oe(t), e).getHex()));
  BE = (i) => {
    let e = i.getContext("2d").getImageData(0, 0, i.width, i.height).data,
      t = new Uint8Array(i.width * i.height);
    for (let n = 0; n < t.length; n++) t[n] = e[n * 4 + 3];
    return t;
  };
  LE = {
    blob(i, e, t = !0, n = 0.5) {
      let s = e.length;
      i.beginPath();
      let r = (o) => e[t ? (o + s) % s : Xn(o, 0, s - 1)];
      i.moveTo(r(0)[0], r(0)[1]);
      let a = t ? s : s - 1;
      for (let o = 0; o < a; o++) {
        let l = r(o - 1),
          c = r(o),
          f = r(o + 1),
          h = r(o + 2),
          u = (n / 3) * 2;
        i.bezierCurveTo(
          c[0] + ((f[0] - l[0]) * u) / 2,
          c[1] + ((f[1] - l[1]) * u) / 2,
          f[0] - ((h[0] - c[0]) * u) / 2,
          f[1] - ((h[1] - c[1]) * u) / 2,
          f[0],
          f[1],
        );
      }
      t && i.closePath();
    },
    ell(i, e, t, n, s = n, r = 0) {
      (i.beginPath(), i.ellipse(e, t, n, s, r, 0, 6.2832));
    },
    rr(i, e, t, n, s, r) {
      ((r = Math.min(r, n / 2, s / 2)),
        i.beginPath(),
        i.moveTo(e + r, t),
        i.arcTo(e + n, t, e + n, t + s, r),
        i.arcTo(e + n, t + s, e, t + s, r),
        i.arcTo(e, t + s, e, t, r),
        i.arcTo(e, t, e + n, t, r),
        i.closePath());
    },
    star(i, e, t, n, s = n * 0.45, r = 5, a = -Math.PI / 2) {
      i.beginPath();
      for (let o = 0; o < r * 2; o++) {
        let l = a + (o * Math.PI) / r,
          c = o % 2 ? s : n;
        i.lineTo(e + Math.cos(l) * c, t + Math.sin(l) * c);
      }
      i.closePath();
    },
    burst(i, e, t, n, s, r, a = 0) {
      i.beginPath();
      for (let o = 0; o < r; o++) {
        let l = a + (o * 6.2832) / r,
          c = (3.1416 / r) * 0.55;
        (i.moveTo(e + Math.cos(l - c) * s, t + Math.sin(l - c) * s),
          i.lineTo(e + Math.cos(l) * n, t + Math.sin(l) * n),
          i.lineTo(e + Math.cos(l + c) * s, t + Math.sin(l + c) * s),
          i.closePath());
      }
    },
    poly(i, e) {
      (i.beginPath(),
        e.forEach((t, n) => (n ? i.lineTo(t[0], t[1]) : i.moveTo(t[0], t[1]))),
        i.closePath());
    },
    lg(i, e, t, n, s, r) {
      let a = i.createLinearGradient(e, t, n, s);
      return (
        r.forEach((o, l) =>
          a.addColorStop(Array.isArray(o) ? o[0] : l / (r.length - 1), Array.isArray(o) ? o[1] : o),
        ),
        a
      );
    },
    rg(i, e, t, n, s, r) {
      let a = i.createRadialGradient(e, t, n, e, t, s);
      return (
        r.forEach((o, l) =>
          a.addColorStop(Array.isArray(o) ? o[0] : l / (r.length - 1), Array.isArray(o) ? o[1] : o),
        ),
        a
      );
    },
    arcText(i, e, t, n, s, r, a = 1, o = !1) {
      let l = [...e].map((h) => i.measureText(h).width * a),
        c = l.reduce((h, u) => h + u, 0),
        f = r - ((o ? -1 : 1) * c) / s / 2;
      (i.save(),
        (i.textAlign = "center"),
        (i.textBaseline = "middle"),
        [...e].forEach((h, u) => {
          let d = (l[u] / s / 2) * (o ? -1 : 1);
          ((f += d),
            i.save(),
            i.translate(t + Math.cos(f) * s, n + Math.sin(f) * s),
            i.rotate(f + ((o ? -1 : 1) * Math.PI) / 2),
            i.fillText(h, 0, 0),
            i.restore(),
            (f += d));
        }),
        i.restore());
    },
    speckle(i, e, t, n, s, r, a, o = 0.6, l = 1.6, c = 3) {
      let f = Nt(c);
      i.fillStyle = a;
      for (let h = 0; h < r; h++)
        (i.beginPath(), i.arc(e + f() * n, t + f() * s, o + f() * (l - o), 0, 6.3), i.fill());
    },
  };
});

var Sn;

var mi;

var Bo;

var Lo;

var FE;

var h1;

var NE;

var kE;

var OE;

var tu;

var d1 = Xi(() => {
  Bt();
  s0();
  a1();
  ar();
  (({ clamp: Sn, lerp: mi, smooth: Bo, easeInOut: Lo, easeOutBack: FE } = Bi),
    (h1 = {
      W: 10,
      D: 7,
      BASE_T: 0.012,
      SP: 0.34,
      STAGE: 2.6,
      ROW: 4.4,
      SHEET_W: 2e3,
      SHEET_H: 880,
      PANEL_T: 0.03,
    }),
    (NE = 5.6),
    (kE = 3.6),
    (OE = 1.3),
    (tu = 44));
});

var mt;

var qi;

var Pi;

var se;

var Pr;

var it;

var Ye;

var An;

var ds;

var Ea = Xi(() => {
  Bt();
  ar();
  (({ D: mt } = Bi),
    (qi = {
      stock: 1514818,
      stockEdge: 3029624,
      stockCss: "#171d42",
      ink: "#1a1d3a",
      navy: "#1d2550",
      royal: "#2c3a7c",
      redD: "#5e0f1c",
      red: "#a51c2c",
      redL: "#cf3a44",
      cream: "#f6ead0",
      white: "#fbf5e6",
      gold: "#d9a441",
      teal: "#1f7a74",
      mint: "#9fd6c2",
      pink: "#f2a3b3",
      coral: "#ef6f5e",
    }),
    (Pi = {
      deco: 'Limelight, "Abril Fatface", Georgia, serif',
      fat: '"Abril Fatface", Georgia, serif',
      sans: '"Josefin Sans", "Trebuchet MS", sans-serif',
      serif: '"Playfair Display", Georgia, serif',
    }),
    (se = (i) => eu({ res: 2, thick: 0.03, edge: 16183264, ...i })));
  Pr = [0, 1, 2].map(() => {
    let i = ci(16767392, 1);
    return ((i.userData.base = new Oe(16761975).multiplyScalar(5.2)), i);
  });
  ((it =
    (i, e, t, n = t, s = 0) =>
    (r) =>
      mt.ell(r, i, e, t, n, s)),
    (Ye =
      (i, e = 0.5) =>
      (t) =>
        mt.blob(t, i, !0, e)),
    (An = (i, e, t, n, s) => (r) => mt.rr(r, i, e, t, n, s)));
  ds = {
    flame(i, e, t, n) {
      ((i.fillStyle = "#000"),
        i.beginPath(),
        i.moveTo(e, t - n),
        i.bezierCurveTo(e + n * 0.42, t - n * 0.45, e + n * 0.34, t, e, t),
        i.bezierCurveTo(e - n * 0.34, t, e - n * 0.42, t - n * 0.45, e, t - n),
        i.fill());
    },
    christmasTree(i) {
      const tiers = [
        [115, 32, 82, 148, 96],
        [115, 58, 66, 164, 146],
        [115, 88, 48, 182, 196],
        [115, 118, 28, 202, 244],
      ];
      for (let e = 0; e < tiers.length; e++) {
        let [t, n, s, r, a] = tiers[e],
          o = i.createLinearGradient(s, n, r, a);
        (o.addColorStop(0, e % 2 ? "#278055" : "#318b5e"),
          o.addColorStop(0.55, "#176b49"),
          o.addColorStop(1, "#0b4d38"),
          i.beginPath(),
          i.moveTo(t, n),
          i.lineTo(s + 16, a - 20),
          i.quadraticCurveTo(s + 2, a - 2, t, a),
          i.quadraticCurveTo(r - 2, a - 2, r - 16, a - 20),
          i.closePath(),
          (i.fillStyle = o),
          i.fill(),
          (i.strokeStyle = "rgba(255,255,255,.55)"),
          (i.lineWidth = 3),
          i.beginPath(),
          i.moveTo(t, n + 4),
          i.lineTo(s + 16, a - 20),
          i.stroke());
      }

      (i.fillStyle = "#725035", i.fillRect(105, 226, 20, 42));
      (i.strokeStyle = "#e9c46a", i.lineWidth = 3.5);
      for (let [e, t, n, s] of [
        [81, 102, 149, 112],
        [65, 153, 165, 165],
        [45, 202, 185, 210],
      ]) {
        (i.beginPath(),
          i.moveTo(e, t),
          i.quadraticCurveTo(115, n - 14, s, n),
          i.stroke());
      }

      for (let [e, t, n] of [
        [99, 82, "#cf3a44"],
        [133, 111, "#f1c85b"],
        [91, 137, "#f6ead0"],
        [145, 161, "#cf3a44"],
        [77, 179, "#e9c46a"],
        [119, 190, "#cf3a44"],
        [164, 202, "#f6ead0"],
      ]) {
        ((i.fillStyle = n), mt.ell(i, e, t, 5), i.fill());
      }
      ((i.fillStyle = "#f3ca69"), mt.star(i, 115, 30, 17, 7, 5), i.fill());

      (i.fillStyle = "rgba(255,255,255,.72)",
        mt.rr(i, 20, 246, 78, 42, 5),
        i.fill(),
        (i.fillStyle = "#b3202f"),
        mt.rr(i, 20, 246, 78, 42, 5),
        i.fill(),
        (i.fillStyle = "#f3d27c"),
        i.fillRect(51, 246, 12, 42),
        i.fillRect(20, 261, 78, 11),
        mt.rr(i, 137, 238, 72, 50, 5),
        (i.fillStyle = "#f6ead0"),
        i.fill(),
        (i.fillStyle = "#b3202f"),
        i.fillRect(166, 238, 12, 50),
        i.fillRect(137, 257, 72, 11),
        (i.strokeStyle = "#f3d27c"),
        (i.lineWidth = 4));
      for (let e of [57, 172]) {
        (i.beginPath(),
          i.ellipse(e - 8, 239, 8, 5, -0.5, 0, Math.PI * 2),
          i.ellipse(e + 8, 239, 8, 5, 0.5, 0, Math.PI * 2),
          i.stroke());
      }
    },
    christmasTreeFoil(i) {
      ((i.strokeStyle = "#f6d985"), (i.lineWidth = 3.2));
      for (let [e, t, n, s, r] of [
        [115, 32, 82, 148, 96],
        [115, 58, 66, 164, 146],
        [115, 88, 48, 182, 196],
        [115, 118, 28, 202, 244],
      ]) {
        (i.beginPath(),
          i.moveTo(e, t),
          i.lineTo(n + 16, r - 20),
          i.quadraticCurveTo(n + 2, r - 2, e, r),
          i.quadraticCurveTo(s - 2, r - 2, s - 16, r - 20),
          i.stroke());
      }
      ((i.beginPath(),
        i.moveTo(81, 102),
        i.quadraticCurveTo(115, 88, 149, 112),
        i.moveTo(65, 153),
        i.quadraticCurveTo(115, 139, 165, 165),
        i.moveTo(45, 202),
        i.quadraticCurveTo(115, 188, 185, 210),
        i.stroke()),
        mt.star(i, 115, 30, 17, 7, 5),
        i.stroke(),
        i.strokeRect(20, 246, 78, 42),
        i.strokeRect(137, 238, 72, 50));
    },
    christmasTreeGloss(i) {
      (i.fillStyle = "#000");
      for (let [e, t, n, s, r] of [
        [115, 32, 82, 148, 96],
        [115, 58, 66, 164, 146],
        [115, 88, 48, 182, 196],
        [115, 118, 28, 202, 244],
      ]) {
        (i.beginPath(),
          i.moveTo(e, t),
          i.lineTo(n + 16, r - 20),
          i.quadraticCurveTo(n + 2, r - 2, e, r),
          i.quadraticCurveTo(s - 2, r - 2, s - 16, r - 20),
          i.closePath(),
          i.fill());
      }
      (i.fillRect(20, 246, 78, 42), i.fillRect(137, 238, 72, 50));
    },
    tier: iu,
    drip: ba,
  };
});

var at;

var d0;

var HE;

var ru;

var M1 = Xi(() => {
  Bt();
  ar();
  Ea();
  ({ D: at, lerp: d0, clamp: HE, smooth: ru } = Bi);
});

var qt;

var Pn;

var Fo;

var T1 = Xi(() => {
  ar();
  M1();
  Ea();
  (({ D: qt } = Bi),
    (Pn = {
      title: "Feliz Navidad, Anahí",
      cover1: "FELIZ NAVIDAD",
      cover2: "ANAHÍ",
      coverTop: "PARA ANAHÍ",
      ticket1: "NOCHEBUENA",
      ticket2: "CON AMOR",
      ticket3: "PAZ \xB7 AMOR \xB7 MAGIA",
      headline1: "FELIZ NAVIDAD",
      headline2: "ANAHÍ",
      banner: "QUE LA MAGIA DE LA NAVIDAD ILUMINE SIEMPRE TU CAMINO",
      sign: "CON AMOR",
      flap1: "UN DESEO PARA TI",
      flap2: "abre la carta y deja tu mensaje con cariño",
      sheetTitle: "FELIZ NAVIDAD, ANAHÍ",
      sheetSub: "Nuestra primera Navidad juntos · Escrita con todo mi amor",
    }));
  Fo = {
    title: Pn.title,
    copy: Pn,
    bg: 0x4b0815,
    table: "felt",
    tableBase: "#460713",
    tableTint: 0xffffff,
    tableRoughness: 0.98,
    tableSheen: 0.06,
    tableSheenRoughness: 0.9,
    tableSheenColor: 0x7c1024,
    stock: 0x151114,
    stockEdge: 0x2e262b,
    sheetEdge: 16183004,
    fonts: [
      '400 20px "Great Vibes"',
      '400 20px Caveat',
      '400 20px Sacramento',
      '400 20px Limelight',
      '400 20px "Abril Fatface"',
      '600 20px "Josefin Sans"',
      '500 20px "Josefin Sans"',
      '600 20px "Playfair Display"',
      'italic 500 20px "Playfair Display"',
    ],
    keyColor: 16773340,
    keyIntensity: 3.35,
    envIntensity: 0.44,
    bloom: 0.9,
    vignette: 0.48,
    aoTint: 0x26040a,
    dust: 0xffe49e,
    fog: [3, 18],
    innerLight: 16763274,
    innerLightK: 1.05,
    innerLightPos: [0, 1.35, -0.8],
    extents: { top: 9.3, side: 7.4, sideY: 6.3 },
    env: {
      ambient: 1709586,
      list: [
        { pos: [0, 42, 0.5], size: [16, 10], color: 16773852, k: 3.2 },
        { pos: [3, 30, -15], size: [12, 7], color: 16772301, k: 5 },
        { pos: [-9, 24, -19], size: [5, 4], color: 16777215, k: 16 },
        { pos: [-14, 22, -16], size: [24, 11], color: 16773596, k: 3.6 },
        { pos: [-2, 26, -22], size: [9, 5], color: 16777215, k: 10 },
        { pos: [16, 18, -10], size: [9, 14], color: 12570879, k: 1.6 },
        { pos: [0, 30, 6], size: [16, 16], color: 16774890, k: 1 },
        { pos: [-9, -11, 27], size: [6, 4], color: 16769200, k: 22 },
        { pos: [5, -14, 26], size: [4, 3], color: 16775920, k: 34 },
        { pos: [15, -9, 23], size: [4, 5], color: 16766628, k: 14 },
        { pos: [10, -13, 26], size: [5, 4], color: 16773336, k: 26 },
        { pos: [-20, -7, 19], size: [4, 6], color: 16771272, k: 12 },
        { pos: [0, -19, 22], size: [14, 1.6], color: 16777215, k: 26 },
        { pos: [-3, -5, 32], size: [3, 2], color: 16777215, k: 24 },
        { pos: [0, 5, 36], size: [34, 5], color: 16770756, k: 0.6 },
      ],
    },
    confetti: {
      shape: "snowflake",
      shapeColor: 0xfff8ef,
    },
    ui: {
      encore: "¡Más magia!",
      sample: "Feliz Navidad, Anahí",
      vars: {
        load1: "#8a1529",
        load2: "#3e0611",
      },
    },
    underMaterials() {
      let i = se({
          w: 10,
          h: 4.4,
          res: 1.3,
          thick: 0.01,
          draw(t) {
            ((t.fillStyle = "#8a1626"),
              t.fillRect(0, 0, 1e3, 440),
              (t.fillStyle = qt.rg(t, 500, 220, 60, 620, [
                "rgba(220,70,80,.35)",
                "rgba(40,0,10,.4)",
              ])),
              t.fillRect(0, 0, 1e3, 440),
              (t.fillStyle = qi.cream),
              (t.font = `italic 500 25px ${Pi.serif}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              t.fillText(Pn.flap2, 500, 290));
          },
          foil(t) {
            ((t.lineWidth = 3),
              qt.rr(t, 28, 28, 944, 384, 14),
              t.stroke(),
              (t.lineWidth = 1.2),
              qt.rr(t, 38, 38, 924, 364, 9),
              t.stroke(),
              (t.font = `62px ${Pi.deco}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              Ht(t, Pn.flap1, 500, 205, 5));
            for (let n = -2; n <= 2; n++) (qt.star(t, 500 + n * 46, 118, n ? 11 : 16), t.fill());
            (t.beginPath(),
              t.moveTo(482, 338),
              t.lineTo(500, 360),
              t.lineTo(518, 338),
              (t.lineWidth = 3.5),
              t.stroke());
          },
        }).material[0],
        e = se({
          w: 5,
          h: 4.4,
          res: 1.5,
          thick: 0.01,
          bump: 0,
          draw(t) {
            ((t.fillStyle = "#7d1424"), t.fillRect(0, 0, 500, 440), (t.fillStyle = "#6a0f1d"));
            for (let n = 0; n < 5; n++)
              for (let s = 0; s < 6; s++) {
                let r = s * 100 + (n % 2 ? 50 : 0),
                  a = n * 110;
                (qt.poly(t, [
                  [r, a - 55],
                  [r + 50, a],
                  [r, a + 55],
                  [r - 50, a],
                ]),
                  t.fill());
              }
          },
          foil(t) {
            t.lineWidth = 3.4;
            for (let n = -6; n < 12; n++)
              (t.beginPath(),
                t.moveTo(n * 100 + 50, 0),
                t.lineTo(n * 100 + 50 + 200, 440),
                t.moveTo(n * 100 + 50, 0),
                t.lineTo(n * 100 + 50 - 200, 440),
                t.stroke());
            ((t.lineWidth = 6), t.strokeRect(16, 16, 468, 408));
            for (let n = 0; n < 5; n++)
              for (let s = 0; s < 6; s++)
                (qt.star(t, s * 100 + (n % 2 ? 50 : 0), n * 110, 9), t.fill());
          },
        }).material[0];
      return { flap: i, door: e };
    },
    build(i) {
      (GE(i), A1(i, Pn));
      let e = i.sheet;
      (Fo.printSheet(e.base.getContext("2d"), e.W / 2e3, e.maskBase.getContext("2d")), e.commit());
    },
    printSheet(i, e, t) {
      (i.save(),
        i.scale(e, e),
        (i.fillStyle = "#fcf6e8"),
        i.fillRect(0, 0, 2e3, 880),
        (i.fillStyle = qt.rg(i, 1e3, 440, 300, 1250, [
          "rgba(255,255,255,0)",
          "rgba(170,130,70,.08)",
        ])),
        i.fillRect(0, 0, 2e3, 880));
      let n = (s, r, a, o) => {
        ((i.strokeStyle = "rgba(90,60,30,.16)"),
          (i.lineWidth = 2.2),
          i.beginPath(),
          i.moveTo(s, r),
          i.lineTo(a, o),
          i.stroke(),
          (i.strokeStyle = "rgba(255,255,255,.5)"),
          (i.lineWidth = 1.2),
          i.beginPath(),
          i.moveTo(s + 2, r + 2),
          i.lineTo(a + 2, o + 2),
          i.stroke());
      };
      (n(500, 0, 500, 880),
        n(1500, 0, 1500, 880),
        (i.strokeStyle = "#7a1829"),
        (i.lineWidth = 3.2),
        qt.rr(i, 20, 20, 1960, 840, 16),
        i.stroke(),
        (i.strokeStyle = "#c99c3e"),
        (i.lineWidth = 1.4),
        qt.rr(i, 30, 30, 1940, 820, 11),
        i.stroke(),
        (i.textAlign = "center"),
        (i.textBaseline = "middle"),
        (i.fillStyle = "#c99c3e"),
        (i.font = `600 50px ${Pi.serif}`));
      const tw = Ht(i, Pn.sheetTitle, 1e3, 84, 6);
      for (let s of [-1, 1])
        for (let r = 0; r < 3; r++)
          (qt.star(i, 1e3 + s * (tw / 2 + 40 + r * 32), 82, 12 - r * 3), i.fill());
      ((i.fillStyle = "#16332c"),
        (i.font = `italic 500 24px ${Pi.serif}`),
        i.fillText(Pn.sheetSub, 1e3, 134));
      for (let [s, r, a, o] of [
        [52, 52, 1, 1],
        [1948, 52, -1, 1],
        [52, 828, 1, -1],
        [1948, 828, -1, -1],
      ]) {
        (i.save(), i.translate(s, r), i.scale(a, o));
        (i.strokeStyle = "rgba(201,156,62,.55)", (i.lineWidth = 1.6));
        for (let l of [28, 48]) (i.beginPath(), i.arc(0, 0, l, 0, Math.PI / 2), i.stroke());
        // Holly sprig in corner
        (i.fillStyle = "#1b543b");
        for (let ang of [0.35, 1.2]) {
          (i.save(),
            i.rotate(ang),
            i.beginPath(),
            i.ellipse(26, 0, 18, 8, 0, 0, Math.PI * 2),
            i.fill(),
            i.restore());
        }
        (i.fillStyle = "#a51c2c");
        for (let [bx, by] of [
          [10, 10],
          [18, 7],
          [7, 18],
        ])
          (qt.ell(i, bx, by, 4.2), i.fill());
        i.restore();
      }
      if ((i.restore(), !!t)) {
        (t.save(),
          t.scale(e / 2, e / 2),
          (t.fillStyle = "rgb(128,226,0)"),
          t.fillRect(0, 0, 2e3, 880),
          (t.fillStyle = "rgb(105,70,255)"),
          (t.textAlign = "center"),
          (t.textBaseline = "middle"),
          (t.font = `600 50px ${Pi.serif}`));
        const tw2 = Ht(t, Pn.sheetTitle, 1e3, 84, 6);
        for (let s of [-1, 1])
          for (let r = 0; r < 3; r++)
            (qt.star(t, 1e3 + s * (tw2 / 2 + 40 + r * 32), 82, 12 - r * 3), t.fill());
        t.restore();
      }
    },
    tick(i, e, t) {
      t.tickInside && t.tickInside(i, e);
      let n = 1 + Math.sin(i * 11) * 0.06 + Math.sin(i * 17.3) * 0.05;
      t.matchGlow && t.matchGlow.scale.set(n, 2 - n, 1);
      let s = t.celebrateT !== void 0 && e.t - t.celebrateT < 2.6,
        r = s ? 14 : 2.4;
      Pr.forEach((a, o) => {
        let l = e.reduced ? 1 : 0.5 + 0.5 * Math.sin(i * r - o * 2.094);
        a.color.copy(a.userData.base).multiplyScalar(0.5 + 0.8 * l * l);
      });
    },
    celebrate(i, e) {
      e.celebrateT = i.t;
    },
  };
});

var w1 = {};

wu(w1, {
  bank: () => Ei,
  castPiece: () => Zi,
  critter: () => $l,
  dieLetters: () => au,
  fitFont: () => ji,
  hang: () => VE,
  holeFrame: () => WE,
  pathLetters: () => p0,
  puffFrame: () => cr,
  ribbon: () => ec,
  rope: () => Gi,
  row: () => fr,
  sag: () => lr,
  sheetPrint: () => Ca,
});

var Kn;

var lr;

var tc = Xi(() => {
  Bt();
  ar();
  Ea();
  ({ D: Kn } = Bi);
  lr = (i, e, t, n = 7) =>
    Array.from({ length: n + 1 }, (s, r) => {
      let a = r / n;
      return [
        i[0] + (e[0] - i[0]) * a,
        i[1] + (e[1] - i[1]) * a - t * 4 * a * (1 - a),
        (i[2] || 0) + ((e[2] || 0) - (i[2] || 0)) * a,
      ];
    });
});

var lt;

var m0;

var Qe;

var Qn;

var Li;

var g0;

var fu;

var lu;

var x0;

var y0;

var YE;

var E1;

var _1;

var P1 = Xi(() => {
  Bt();
  ar();
  Ea();
  tc();
  (({ D: lt, lerp: m0 } = Bi),
    (Qe = {
      sky: "#8fd0ee",
      skyD: "#6dbde6",
      skyL: "#c9ecf8",
      cream: "#fbf3e2",
      navy: "#1f3a5f",
      coral: "#f0705c",
      mustard: "#f5bd4a",
      teal: "#2f9c8c",
      red: "#d8413f",
      blue: "#2c5aa0",
      grass: "#86cc8e",
      grassD: "#4fa56c",
      hill: "#a9dcc4",
    }),
    (Qn = {
      fat: '"Abril Fatface", Georgia, serif',
      sans: '"Josefin Sans", "Trebuchet MS", sans-serif',
      serif: '"Playfair Display", Georgia, serif',
    }),
    (Li = {
      title: "BON VOYAGE",
      plaque: "BY BALLOON MAIL",
      tag1: "TO: THE NEXT ADVENTURE",
      tag2: "FROM: ALL OF US",
      stamp: "FIRST CLASS",
      sign1: ["WE MISS YOU", "ALREADY"],
      sign2: ["SEND", "SNACKS"],
      post: ["NEXT ADVENTURE", "OLD DESK", "SNACKS"],
      basket: "WE WILL TRY TO COPE",
      flap1: "PARTING WORDS",
      flap2: "unfold, read, and add yours",
      sheetTitle: "PARTING WORDS",
      sheetSub: "Leave one for the road",
    }),
    (g0 = (i = 0.26) => di(16771508, i)));
  ((fu = 9), (lu = (i) => Math.sin(((-90 + (i * 180) / fu) * Math.PI) / 180)));
  x0 = (i, e) => {
    let t = i / 2 - 6,
      n = t + 6,
      s = Math.min(1, Math.abs((e - i / 2) / t));
    return n - t * 0.04 + t * 0.2 * Math.sqrt(1 - s * s);
  };
  y0 = (i, e) => {
    if (e === "head") {
      oe(
        i,
        Ye(
          [
            [42, 78],
            [46, 54],
            [80, 42],
            [114, 54],
            [118, 78],
            [100, 64],
            [60, 64],
          ],
          0.4,
        ),
        "#8a5a3a",
        { box: [40, 40, 80, 40] },
      );
      for (let t of [62, 98])
        ((i.fillStyle = "#f3d27c"),
          lt.ell(i, t, 60, 12),
          i.fill(),
          (i.fillStyle = "#cfeaf8"),
          lt.ell(i, t, 60, 8.5),
          i.fill());
      ((i.fillStyle = "#6b4226"), i.fillRect(72, 57, 16, 6));
    }
  };
  ((YE = () =>
    se({
      w: 0.7,
      h: 0.4,
      res: 4,
      thick: 0.02,
      anchor: "center",
      edge: 16777215,
      draw(i) {
        ((i.fillStyle = "#fbf7ee"),
          lt.poly(i, [
            [2, 14],
            [68, 2],
            [36, 38],
          ]),
          i.fill(),
          (i.fillStyle = "#e3dccb"),
          lt.poly(i, [
            [2, 14],
            [36, 38],
            [30, 22],
          ]),
          i.fill(),
          (i.fillStyle = "#d2cab6"),
          lt.poly(i, [
            [30, 22],
            [36, 38],
            [42, 24],
          ]),
          i.fill());
      },
    })),
    (E1 = (i, e, t = 1.5) =>
      se({
        w: t,
        h: 1.5,
        res: 3,
        thick: 0.035,
        edge: "#ffffff",
        draw(n) {
          let s = t * 100;
          ((n.fillStyle = "#b98a4e"),
            n.fillRect(s / 2 - 4, 60, 8, 90),
            lt.rr(n, 2, 2, s - 4, 66, 7),
            (n.fillStyle = "#fffaf0"),
            n.fill(),
            (n.strokeStyle = e),
            (n.lineWidth = 2.6),
            lt.rr(n, 8, 8, s - 16, 54, 4),
            n.stroke(),
            (n.fillStyle = e),
            (n.textAlign = "center"),
            (n.textBaseline = "middle"),
            i.forEach((r, a) => {
              (ji(n, r, 17, Qn.sans, 1.4, s - 34, "600 "),
                Ht(n, r, s / 2, i.length === 1 ? 35 : 24 + a * 22, 1.4));
            }));
        },
      })));
  _1 = {
    id: "farewell",
    label: "Farewell",
    blurb: "Bon Voyage: a hot-air balloon send-off",
    title: "Bon Voyage",
    copy: Li,
    day: !0,
    bg: 592656,
    table: "linen",
    tableBase: "#dbe3ea",
    tableTint: 2168851,
    stock: 16051417,
    stockEdge: 16775920,
    sheetEdge: 16775920,
    strut: 8834190,
    fonts: [
      '400 20px "Abril Fatface"',
      '600 20px "Josefin Sans"',
      'italic 500 20px "Playfair Display"',
    ],
    keyColor: 16774372,
    keyIntensity: 2.7,
    envIntensity: 0.42,
    bloom: 0.5,
    vignette: 0.26,
    innerLightK: 0,
    aoIntensity: 2.3,
    aoTint: 2896962,
    dust: 16777215,
    fog: [22, 70],
    confetti: {
      cols: [15757404, 16104778, 3120268, 16775920, 2906784, 14172479],
      shape: "plane",
      shapeColor: 16775920,
      foil: 16770728,
    },
    ui: {
      encore: "Lift off",
      sample: "Bon voyage",
      vars: {
        gold: "#ffd27a",
        cta1: "#ff8a72",
        cta2: "#e85f4c",
        ctaInk: "#fffaf0",
        panel: "#1f3a5f",
        panel2: "#2a4d7c",
        line: "#5f84ae",
        pill: "rgba(31,58,95,.9)",
        muted: "#c9dcee",
        display: '"Abril Fatface",Georgia,serif',
        load1: "#8fd0ee",
        load2: "#1f3a5f",
      },
    },
    extents: { top: 8.95, side: 7.3, sideY: 5.2 },
    env: {
      ambient: 9411236,
      list: [
        { pos: [-14, 24, -14], size: [26, 14], color: 16774886, k: 4.5 },
        { pos: [0, 42, 0.5], size: [18, 12], color: 16777215, k: 3 },
        { pos: [3, 30, -15], size: [12, 7], color: 16777215, k: 5 },
        { pos: [-9, 24, -19], size: [5, 4], color: 16777215, k: 16 },
        { pos: [16, 16, -8], size: [10, 16], color: 13625087, k: 2.2 },
        { pos: [-9, -11, 27], size: [6, 4], color: 16773328, k: 20 },
        { pos: [5, -14, 26], size: [4, 3], color: 16777215, k: 30 },
        { pos: [15, -9, 23], size: [4, 5], color: 16773336, k: 12 },
        { pos: [0, -19, 22], size: [14, 1.6], color: 16777215, k: 22 },
        { pos: [0, 6, 36], size: [40, 10], color: 15397624, k: 1.2 },
      ],
    },
    underMaterials() {
      let i = se({
          w: 10,
          h: 4.4,
          res: 1.3,
          thick: 0.01,
          draw(t) {
            ((t.fillStyle = Qe.navy),
              t.fillRect(0, 0, 1e3, 440),
              (t.fillStyle = Qe.cream),
              (t.font = `italic 500 25px ${Qn.serif}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              t.fillText(Li.flap2, 500, 290));
          },
          foil(t) {
            ((t.lineWidth = 3),
              lt.rr(t, 28, 28, 944, 384, 14),
              t.stroke(),
              (t.font = `66px ${Qn.fat}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              Ht(t, Li.flap1, 500, 200, 6),
              t.beginPath(),
              t.moveTo(482, 338),
              t.lineTo(500, 360),
              t.lineTo(518, 338),
              (t.lineWidth = 3.5),
              t.stroke());
          },
        }).material[0],
        e = se({
          w: 5,
          h: 4.4,
          res: 1.5,
          thick: 0.01,
          bump: 0,
          draw(t) {
            ((t.fillStyle = "#fbf3e2"),
              t.fillRect(0, 0, 500, 440),
              t.save(),
              t.beginPath(),
              t.rect(0, 0, 500, 440),
              t.rect(34, 34, 432, 372),
              t.clip("evenodd"));
            for (let n = -20; n < 40; n++)
              (n % 4 === 1 || n % 4 === 2) &&
                ((t.fillStyle = n % 2 ? Qe.red : Qe.blue),
                t.beginPath(),
                t.moveTo(n * 30, 0),
                t.lineTo(n * 30 + 30, 0),
                t.lineTo(n * 30 - 410, 440),
                t.lineTo(n * 30 - 440, 440),
                t.fill());
            t.restore();
          },
          foil(t) {
            ((t.lineWidth = 3.4),
              lt.ell(t, 250, 220, 90),
              t.stroke(),
              lt.ell(t, 250, 220, 70),
              t.stroke(),
              lt.star(t, 250, 220, 62, 16, 4),
              t.fill(),
              lt.star(t, 250, 220, 40, 12, 4, Math.PI / 4 - Math.PI / 2),
              t.fill());
          },
        }).material[0];
      return { flap: i, door: e };
    },
    printSheet(i, e, t) {
      Ca(i, e, t, {
        title: Li.sheetTitle,
        sub: Li.sheetSub,
        font: Qn.fat,
        line: Qe.blue,
        titleInk: Qe.navy,
        accent: Qe.coral,
        ink: Qe.navy,
        px: 56,
        sp: 6,
        mark(n, s, r, a, o) {
          (n.beginPath(),
            n.moveTo(s - o * a, r - a * 0.5),
            n.lineTo(s + o * a, r),
            n.lineTo(s - o * a * 0.3, r + a * 0.8),
            n.lineTo(s - o * a * 0.4, r + a * 0.1),
            n.closePath(),
            n.fill());
        },
      });
    },
    build(i) {
      (KE(i), QE(i));
      let e = i.sheet;
      (this.printSheet(e.base.getContext("2d"), e.W / 2e3, e.maskBase.getContext("2d")),
        e.commit());
    },
    tick(i, e, t) {
      t.tickTheme && t.tickTheme(i, e);
    },
    celebrate() {},
  };
});

var yt;

var nc;

var dt;

var es;

var Ci;

var I1;

var S0;

var Da;

var qE;

var U1;

var No;

var B1;

var L1 = Xi(() => {
  Bt();
  ar();
  Ea();
  tc();
  (({ D: yt, lerp: nc } = Bi),
    (dt = {
      night: "#16324a",
      indigo: "#3f3f8c",
      violet: "#7b6cc0",
      lav: "#a996d8",
      rose: "#f29aa6",
      peach: "#fbc59a",
      gold: "#ffe3a0",
      teal: "#1f5a6b",
      tealL: "#3d8a94",
      slate: "#5b7f9c",
      slateD: "#44637d",
      snow: "#fbf7f0",
      orange: "#ef7d3c",
      red: "#d8413f",
      pine: "#1d4a44",
      pineL: "#2f6f5e",
      wood: "#8a5a3a",
      cream: "#fbf3e2",
    }),
    (es = {
      slab: '"Alfa Slab One", "Abril Fatface", Georgia, serif',
      sans: '"Josefin Sans", "Trebuchet MS", sans-serif',
      serif: '"Playfair Display", Georgia, serif',
    }),
    (Ci = {
      cover1: "ANOTHER YEAR,",
      cover2: "ANOTHER SUMMIT",
      badge: "EXPEDITION TEAM",
      tag1: "ELEVATION: IMPRESSIVE",
      tag2: "OXYGEN: OPTIONAL",
      head1: "HAPPY",
      head2: "WORKIVERSARY",
      banner: "STILL CLIMBING. STILL OUR FAVOURITE ROPE PARTNER.",
      flag: "+1",
      camp: "BASE CAMP",
      trail: "SUMMIT LOG",
      flap1: "THE SUMMIT LOG",
      flap2: "unfold, read, and sign in",
      sheetTitle: "THE SUMMIT LOG",
      sheetSub: "Everyone who made the climb signs here",
    }),
    (I1 = (i = 0.22) => di(16771508, i)),
    (S0 = [
      "#3f3f8c",
      "#5a50a4",
      "#7b6cc0",
      "#b07fc4",
      "#e08fb0",
      "#f6a79c",
      "#fbc59a",
      "#ffdca4",
      "#ffeebe",
    ]),
    (Da = (i) => (e) => {
      (e.beginPath(),
        i.forEach((t, n) => (n ? e.lineTo(t[0], t[1]) : e.moveTo(t[0], t[1]))),
        e.closePath());
    }),
    (qE = (i, e, t) => Da([[0, t], ...i, [e, t]])));
  ((U1 = (i, e, t = 1.1) =>
    se({
      w: t,
      h: 1.5,
      res: 3.2,
      thick: 0.03,
      edge: "#ffffff",
      draw(n) {
        ((n.fillStyle = "#b98a4e"),
          yt.rr(n, 6, 6, 6, 142, 3),
          n.fill(),
          (n.fillStyle = e),
          yt.poly(n, [
            [12, 8],
            [t * 100 - 4, 30],
            [12, 56],
          ]),
          n.fill(),
          (n.fillStyle = "#fffaf0"),
          (n.font = `19px ${es.slab}`),
          (n.textAlign = "left"),
          (n.textBaseline = "middle"),
          n.fillText(i, 20, 32),
          (n.fillStyle = "#ffe3a0"),
          yt.ell(n, 9, 6, 6),
          n.fill());
      },
      foil(n) {
        (yt.ell(n, 9, 6, 6), n.fill());
      },
    })),
    (No =
      (i, e, t, n, s = 0) =>
      (r) => {
        let a = t - s * 1.15,
          o = n - s,
          l = a - o * 0.8;
        (r.moveTo(i - l, e - o),
          r.lineTo(i + l, e - o),
          r.lineTo(i + a, e),
          r.lineTo(i + l, e + o),
          r.lineTo(i - l, e + o),
          r.lineTo(i - a, e),
          r.closePath());
      }));
  B1 = {
    id: "anniversary",
    label: "Work anniversary",
    blurb: "The Summit Log: another year, another summit",
    title: "The Summit Log",
    copy: Ci,
    bg: 592656,
    table: "oak",
    tableTint: 2168851,
    stock: 1454666,
    stockEdge: 3102840,
    sheetEdge: 16183004,
    strut: 8088768,
    fonts: [
      '400 20px "Alfa Slab One"',
      '600 20px "Josefin Sans"',
      'italic 500 20px "Playfair Display"',
    ],
    keyColor: 16773346,
    keyIntensity: 2.7,
    envIntensity: 0.44,
    bloom: 0.9,
    vignette: 0.3,
    innerLight: 16758888,
    innerLightK: 0,
    innerLightPos: [-2, 3.2, -2.9],
    aoIntensity: 2.4,
    aoTint: 2759724,
    dust: 16770760,
    fog: [22, 70],
    confetti: {
      cols: [16513008, 15695164, 4033172, 15899302, 8088768, 14172479],
      shape: "pennant",
      shapeColor: 14172479,
      foil: 16770728,
    },
    ui: {
      encore: "Cheers",
      sample: "Onwards",
      vars: {
        gold: "#ffd27a",
        cta1: "#ffa25e",
        cta2: "#ef7d3c",
        ctaInk: "#2a1406",
        panel: "#16324a",
        panel2: "#1f4563",
        line: "#4f7896",
        pill: "rgba(22,50,74,.9)",
        muted: "#c6d6e2",
        display: '"Alfa Slab One",Georgia,serif',
        load1: "#f29aa6",
        load2: "#16324a",
      },
    },
    extents: { top: 9.3, side: 7.4, sideY: 4.4 },
    env: {
      ambient: 8946826,
      list: [
        { pos: [-14, 24, -14], size: [26, 14], color: 16773864, k: 4.2 },
        { pos: [0, 42, 0.5], size: [18, 12], color: 16774378, k: 2.8 },
        { pos: [3, 30, -15], size: [12, 7], color: 16772829, k: 5 },
        { pos: [-9, 24, -19], size: [5, 4], color: 16777215, k: 16 },
        { pos: [16, 16, -8], size: [10, 16], color: 14076159, k: 2.2 },
        { pos: [-9, -11, 27], size: [6, 4], color: 16769200, k: 22 },
        { pos: [5, -14, 26], size: [4, 3], color: 16775920, k: 32 },
        { pos: [15, -9, 23], size: [4, 5], color: 16773336, k: 14 },
        { pos: [0, -19, 22], size: [14, 1.6], color: 16777215, k: 24 },
        { pos: [0, 6, 36], size: [40, 10], color: 16051948, k: 1.1 },
      ],
    },
    underMaterials() {
      let i = se({
          w: 10,
          h: 4.4,
          res: 1.3,
          thick: 0.01,
          draw(t) {
            ((t.fillStyle = dt.teal),
              t.fillRect(0, 0, 1e3, 440),
              (t.fillStyle = dt.cream),
              (t.font = `italic 500 25px ${es.serif}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              t.fillText(Ci.flap2, 500, 290));
          },
          foil(t) {
            ((t.lineWidth = 3),
              yt.rr(t, 28, 28, 944, 384, 14),
              t.stroke(),
              (t.font = `60px ${es.slab}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              Ht(t, Ci.flap1, 500, 200, 5),
              t.beginPath(),
              t.moveTo(482, 338),
              t.lineTo(500, 360),
              t.lineTo(518, 338),
              (t.lineWidth = 3.5),
              t.stroke());
          },
        }).material[0],
        e = se({
          w: 5,
          h: 4.4,
          res: 1.5,
          thick: 0.01,
          bump: 0,
          draw(t) {
            ((t.fillStyle = dt.night), t.fillRect(0, 0, 500, 440), (t.fillStyle = "#1d4160"));
            for (let n = 0; n < 6; n++)
              for (let s = 0; s < 6; s++) {
                let r = s * 100 + (n % 2 ? 50 : 0),
                  a = n * 80 + 30;
                (yt.poly(t, [
                  [r - 40, a + 30],
                  [r, a - 30],
                  [r + 40, a + 30],
                ]),
                  t.fill());
              }
          },
          foil(t) {
            t.lineWidth = 3.2;
            for (let n = 0; n < 6; n++)
              for (let s = 0; s < 6; s++) {
                let r = s * 100 + (n % 2 ? 50 : 0),
                  a = n * 80 + 30;
                (t.beginPath(),
                  t.moveTo(r - 40, a + 30),
                  t.lineTo(r, a - 30),
                  t.lineTo(r + 40, a + 30),
                  t.stroke());
              }
            ((t.lineWidth = 6), t.strokeRect(16, 16, 468, 408));
          },
        }).material[0];
      return { flap: i, door: e };
    },
    printSheet(i, e, t) {
      Ca(i, e, t, {
        title: Ci.sheetTitle,
        sub: Ci.sheetSub,
        font: es.slab,
        line: "#1f5a6b",
        titleInk: dt.teal,
        accent: dt.orange,
        ink: dt.night,
        px: 50,
        sp: 5,
        mark(n, s, r, a) {
          (n.beginPath(),
            n.moveTo(s - a, r + a * 0.8),
            n.lineTo(s, r - a),
            n.lineTo(s + a, r + a * 0.8),
            n.closePath(),
            n.fill());
        },
      });
    },
    build(i) {
      (ZE(i), jE(i));
      let e = i.sheet;
      (this.printSheet(e.base.getContext("2d"), e.W / 2e3, e.maskBase.getContext("2d")),
        e.commit());
    },
    tick(i, e, t) {
      t.tickTheme && t.tickTheme(i, e);
    },
    celebrate() {},
  };
});

var Rt;

var hu;

var qe;

var Ir;

var Tn;

var M0;

var sc;

var t3;

var k1;

var O1 = Xi(() => {
  Bt();
  ar();
  Ea();
  tc();
  (({ D: Rt, lerp: hu } = Bi),
    (qe = {
      sky: "#d3eef2",
      skyL: "#eaf7f4",
      sage: "#a9c9a4",
      leaf: "#6fae7c",
      leafD: "#4c8d60",
      leafL: "#97cfa0",
      mint: "#c6e6c8",
      blush: "#f8cfc8",
      pink: "#f2a3b3",
      butter: "#ffe08a",
      cream: "#fbf3e2",
      egg: "#9fd8d8",
      eggD: "#74c0c2",
      brown: "#8a5a3a",
      bark: "#a9794e",
      deep: "#2f5a44",
    }),
    (Ir = {
      round: '"Baloo 2", "Trebuchet MS", sans-serif',
      sans: '"Josefin Sans", "Trebuchet MS", sans-serif',
      serif: '"Playfair Display", Georgia, serif',
    }),
    (Tn = {
      cover: "HELLO, LITTLE ONE",
      tag1: "SPECIAL DELIVERY",
      tag2: "HANDLE WITH WONDER",
      head1: "WELCOME",
      head2: "LITTLE ONE",
      post: "FIRST CLASS",
      flap1: "NOTES FOR THE NEST",
      flap2: "unfold, read, and add yours",
      sheetTitle: "NOTES FOR THE NEST",
      sheetSub: "Wishes, advice and doodles welcome",
    }),
    (M0 = (i = 0.22) => di(16767428, i)));
  sc = (i = 0.28, e = qe.pink) =>
    se({
      w: i * 2.2,
      h: i * 2.2,
      res: 4,
      thick: 0.03,
      anchor: "center",
      edge: "#ffffff",
      draw(t, n, s) {
        t.fillStyle = e;
        for (let r = 0; r < 5; r++)
          (Rt.ell(
            t,
            n / 2 + Math.cos(r * 1.2566 - 1.57) * i * 52,
            s / 2 + Math.sin(r * 1.2566 - 1.57) * i * 52,
            i * 44,
          ),
            t.fill());
        ((t.fillStyle = qe.butter), Rt.ell(t, n / 2, s / 2, i * 26), t.fill());
      },
    });
  t3 = (i, e, t, n) =>
    se({
      w: t,
      h: t * 1.18,
      res: 3.4,
      thick: 0.035,
      anchor: "top",
      edge: "#ffffff",
      draw(s, r, a) {
        let o = r / 2 - 3;
        s.fillStyle = e;
        for (let l = 0; l < 14; l++)
          (Rt.ell(
            s,
            r / 2 + Math.cos(l * 0.4488) * o * 0.86,
            a - r / 2 + Math.sin(l * 0.4488) * o * 0.86,
            o * 0.2,
          ),
            s.fill());
        (Rt.ell(s, r / 2, a - r / 2, o * 0.9),
          s.fill(),
          s.fillRect(r / 2 - 2, 0, 4, a - r + 8),
          (s.fillStyle = qe.deep),
          (s.textAlign = "center"),
          (s.textBaseline = "alphabetic"),
          (s.font = `800 ${r * 0.66}px ${n}`),
          s.fillText(i, r / 2, a - r / 2 + r * 0.225));
      },
      foil(s, r, a) {
        ((s.lineWidth = 2.2), Rt.ell(s, r / 2, a - r / 2, (r / 2 - 3) * 0.76), s.stroke());
      },
      foilTint: "#ffd9c4",
    });
  k1 = {
    id: "baby",
    label: "New baby",
    blurb: "The Nest: the whole wood welcomes a new arrival",
    title: "Hello, Little One",
    copy: Tn,
    day: !0,
    bg: 592656,
    table: "felt",
    tableBase: "#a9c2a4",
    tableTint: 2168851,
    stock: 16051417,
    stockEdge: 16775920,
    sheetEdge: 16775920,
    strut: 13889266,
    fonts: ['800 20px "Baloo 2"', '600 20px "Josefin Sans"', 'italic 500 20px "Playfair Display"'],
    keyColor: 16773856,
    keyIntensity: 2.6,
    envIntensity: 0.42,
    bloom: 0.5,
    vignette: 0.26,
    innerLightK: 0,
    aoIntensity: 2.3,
    aoTint: 2898476,
    dust: 16777215,
    fog: [22, 70],
    confetti: {
      cols: [15901619, 16769162, 10475736, 16775920, 9949088, 16306120],
      shape: "leaf",
      shapeColor: 7319164,
      foil: 16767428,
    },
    ui: {
      encore: "Peep",
      sample: "Welcome",
      vars: {
        gold: "#ffe08a",
        cta1: "#f8b7c2",
        cta2: "#ee92a6",
        ctaInk: "#3a1c24",
        panel: "#2f5a44",
        panel2: "#3b6f55",
        line: "#6f9d83",
        pill: "rgba(47,90,68,.9)",
        muted: "#d3e6d6",
        display: '"Baloo 2","Trebuchet MS",sans-serif',
        load1: "#c6e6c8",
        load2: "#2f5a44",
      },
    },
    extents: { top: 9.3, side: 7.4, sideY: 4.6 },
    env: {
      ambient: 9411220,
      list: [
        { pos: [-14, 24, -14], size: [26, 14], color: 16774886, k: 4.5 },
        { pos: [0, 42, 0.5], size: [18, 12], color: 16777215, k: 3 },
        { pos: [3, 30, -15], size: [12, 7], color: 16777215, k: 5 },
        { pos: [-9, 24, -19], size: [5, 4], color: 16777215, k: 16 },
        { pos: [16, 16, -8], size: [10, 16], color: 14676198, k: 2.2 },
        { pos: [-9, -11, 27], size: [6, 4], color: 16773328, k: 20 },
        { pos: [5, -14, 26], size: [4, 3], color: 16777215, k: 30 },
        { pos: [15, -9, 23], size: [4, 5], color: 16773336, k: 12 },
        { pos: [0, -19, 22], size: [14, 1.6], color: 16777215, k: 22 },
        { pos: [0, 6, 36], size: [40, 10], color: 15660270, k: 1.2 },
      ],
    },
    underMaterials() {
      let i = se({
          w: 10,
          h: 4.4,
          res: 1.3,
          thick: 0.01,
          draw(t) {
            ((t.fillStyle = qe.leafD),
              t.fillRect(0, 0, 1e3, 440),
              (t.fillStyle = qe.cream),
              (t.font = `italic 500 25px ${Ir.serif}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              t.fillText(Tn.flap2, 500, 290));
          },
          foil(t) {
            ((t.lineWidth = 3),
              Rt.rr(t, 28, 28, 944, 384, 22),
              t.stroke(),
              (t.font = `800 62px ${Ir.round}`),
              (t.textAlign = "center"),
              (t.textBaseline = "middle"),
              Ht(t, Tn.flap1, 500, 200, 5),
              t.beginPath(),
              t.moveTo(482, 338),
              t.lineTo(500, 360),
              t.lineTo(518, 338),
              (t.lineWidth = 3.5),
              t.stroke());
          },
          foilTint: "#ffd9c4",
        }).material[0],
        e = se({
          w: 5,
          h: 4.4,
          res: 1.5,
          thick: 0.01,
          bump: 0,
          draw(t) {
            ((t.fillStyle = qe.sage), t.fillRect(0, 0, 500, 440), (t.fillStyle = qe.leafL));
            for (let n = 0; n < 7; n++)
              for (let s = 0; s < 7; s++)
                (t.save(),
                  t.translate(s * 80 + (n % 2 ? 40 : 0), n * 70 + 20),
                  t.rotate((s + n) % 2 ? 0.6 : -0.6),
                  t.beginPath(),
                  t.ellipse(0, 0, 22, 10, 0, 0, 7),
                  t.fill(),
                  t.restore());
          },
          foil(t) {
            ((t.lineWidth = 6), Rt.rr(t, 16, 16, 468, 408, 16), t.stroke());
            for (let n = 0; n < 7; n++)
              for (let s = 0; s < 7; s++)
                (s + n) % 3 ||
                  (Rt.star(t, s * 80 + (n % 2 ? 40 : 0) + 30, n * 70 + 50, 8), t.fill());
          },
          foilTint: "#ffd9c4",
        }).material[0];
      return { flap: i, door: e };
    },
    printSheet(i, e, t) {
      Ca(i, e, t, {
        title: Tn.sheetTitle,
        sub: Tn.sheetSub,
        font: Ir.round,
        pre: "800 ",
        line: "#6fae7c",
        titleInk: qe.deep,
        accent: "#ee92a6",
        ink: qe.deep,
        px: 58,
        sp: 5,
        mark(n, s, r, a) {
          for (let o = 0; o < 5; o++)
            (Rt.ell(
              n,
              s + Math.cos(o * 1.2566 - 1.57) * a * 0.6,
              r + Math.sin(o * 1.2566 - 1.57) * a * 0.6,
              a * 0.5,
            ),
              n.fill());
        },
      });
    },
    build(i) {
      (i3(i), n3(i));
      let e = i.sheet;
      (this.printSheet(e.base.getContext("2d"), e.W / 2e3, e.maskBase.getContext("2d")),
        e.commit());
    },
    tick(i, e, t) {
      t.tickTheme && t.tickTheme(i, e);
    },
    celebrate() {},
  };
});

var hr;

var w0;

var z1 = Xi(() => {
  T1();
  P1();
  L1();
  O1();
  Fo.id = "birthday";
  Fo.label = "Navidad";
  Fo.blurb = "Una carta navideña especial para Anahí";
  ((hr = { birthday: Fo, farewell: _1, anniversary: B1, baby: k1 }),
    (w0 = ["birthday", "farewell", "anniversary", "baby"]));
});
