function uu(i, e, t, n) {
  if ((i.beginPath(), n)) {
    i.moveTo(e * 0.1, t * 0.9);
    for (let r = 0; r <= 8; r++) i.lineTo(e * (0.1 + r * 0.1), t * (r % 2 ? 0.98 : 0.78));
    i.bezierCurveTo(e * 0.86, t * 0.1, e * 0.14, t * 0.1, e * 0.1, t * 0.9);
  } else {
    i.moveTo(e * 0.08, t * 0.45);
    for (let r = 0; r <= 8; r++) i.lineTo(e * (0.08 + r * 0.105), t * (r % 2 ? 0.3 : 0.47));
    i.bezierCurveTo(e * 0.98, t * 0.98, e * 0.02, t * 0.98, e * 0.08, t * 0.45);
  }
  (i.closePath(), (i.fillStyle = qe.egg), i.fill(), i.save(), i.clip(), (i.fillStyle = qe.eggD));
  let s = Nt(n ? 3 : 9);
  for (let r = 0; r < 16; r++) (Rt.ell(i, s() * e, s() * t, 2 + s() * 4), i.fill());
  ((i.fillStyle = "rgba(255,255,255,.35)"),
    Rt.ell(i, e * 0.3, t * (n ? 0.4 : 0.62), e * 0.1, t * 0.16, -0.4),
    i.fill(),
    i.restore());
}

function T0(i, e, t = [qe.leafD, qe.leaf, qe.leafL], n = 1) {
  let s = new pt(),
    r = Math.min(e * 0.72, i * 1.05),
    a = se({
      w: i * 0.3,
      h: e - r * 0.5,
      res: 2,
      thick: 0.035,
      edge: "#e8c9a0",
      draw(f, h, u) {
        (oe(
          f,
          Ye(
            [
              [h * 0.3, u],
              [h * 0.36, u * 0.1],
              [h * 0.64, u * 0.1],
              [h * 0.7, u],
            ],
            0.2,
          ),
          qe.bark,
          { box: [0, 0, h, u] },
        ),
          (f.strokeStyle = "#8a5a3a"),
          (f.lineWidth = 2.4));
        for (let d of [0.4, 0.62, 0.8])
          (f.beginPath(), f.moveTo(h * 0.42, u * d), f.lineTo(h * 0.5, u * (d + 0.04)), f.stroke());
      },
    }),
    o = Ei({ w: i, h: r, color: t[0], kind: "crown", seed: n, thick: 0.04, n: 11 });
  o.position.set(0, e - r, 0.02);
  let l = Ei({
    w: i * 0.74,
    h: r * 0.72,
    color: t[1],
    kind: "crown",
    seed: n + 5,
    thick: 0.035,
    n: 9,
  });
  l.position.set(-i * 0.05, e - r + r * 0.16, 0.07);
  let c = Ei({
    w: i * 0.42,
    h: r * 0.4,
    color: t[2],
    kind: "crown",
    seed: n + 9,
    thick: 0.03,
    n: 7,
  });
  return (c.position.set(i * 0.08, e - r + r * 0.36, 0.115), s.add(a, o, l, c), s);
}

function JE(i, e) {
  return se({
    w: 0.5,
    h: i,
    res: 2,
    thick: 0.05,
    edge: "#ffffff",
    draw(t, n, s) {
      (Rt.rr(t, 8, 0, 34, s + 20, 10), (t.fillStyle = "#fbf7ee"), t.fill(), t.save(), t.clip());
      let r = Nt(e);
      t.fillStyle = "#5a5048";
      for (let a = 0; a < s / 24; a++) {
        let o = r() * s,
          l = 6 + r() * 14;
        t.fillRect(r() < 0.5 ? 8 : 42 - l, o, l, 3 + r() * 3);
      }
      ((t.fillStyle = "rgba(90,80,70,.12)"), t.fillRect(32, 0, 10, s), t.restore());
    },
  });
}

function $E(i) {
  let e = [0, 0, 170, 320],
    t = "#ef8a3c";
  ((i.strokeStyle = t),
    (i.lineWidth = 6),
    (i.lineCap = "round"),
    (i.lineJoin = "round"),
    i.beginPath(),
    i.moveTo(70, 212),
    i.lineTo(66, 262),
    i.lineTo(72, 308),
    i.moveTo(72, 308),
    i.lineTo(54, 312),
    i.moveTo(72, 308),
    i.lineTo(90, 312),
    i.stroke(),
    i.beginPath(),
    i.moveTo(92, 212),
    i.lineTo(100, 258),
    i.lineTo(96, 308),
    i.moveTo(96, 308),
    i.lineTo(80, 312),
    i.moveTo(96, 308),
    i.lineTo(114, 312),
    i.stroke(),
    Ot(
      i,
      [
        [84, 160],
        [70, 120],
        [84, 86],
        [80, 58],
      ],
      "#ffffff",
      22,
    ),
    oe(
      i,
      Ye(
        [
          [40, 190],
          [58, 150],
          [104, 146],
          [132, 176],
          [120, 214],
          [70, 222],
        ],
        0.5,
      ),
      "#ffffff",
      { box: e, lo: 0.22 },
    ),
    oe(
      i,
      Ye(
        [
          [70, 170],
          [112, 164],
          [150, 196],
          [142, 214],
          [100, 206],
          [74, 196],
        ],
        0.45,
      ),
      "#2a2f45",
      { box: [70, 160, 84, 60] },
    ),
    oe(
      i,
      Ye(
        [
          [76, 174],
          [108, 170],
          [128, 190],
          [100, 194],
        ],
        0.45,
      ),
      "#fbf7ee",
      { box: [70, 160, 60, 40] },
    ),
    oe(i, it(80, 52, 23, 21), "#ffffff", { box: [56, 30, 48, 44] }),
    oe(
      i,
      Ye(
        [
          [58, 50],
          [8, 76],
          [10, 82],
          [60, 66],
        ],
        0.12,
      ),
      t,
      { box: [6, 48, 56, 36], lo: 0.2 },
    ),
    Yn(i, 74, 48, 4.6),
    Mn(i, 88, 60, 8),
    oe(
      i,
      Ye(
        [
          [58, 40],
          [64, 22],
          [92, 18],
          [104, 34],
          [102, 40],
        ],
        0.35,
      ),
      "#2c5aa0",
      { box: [56, 16, 50, 26] },
    ),
    (i.fillStyle = "#1f3a5f"),
    Rt.rr(i, 44, 36, 60, 8, 4),
    i.fill(),
    (i.fillStyle = "#ffe3a0"),
    Rt.ell(i, 82, 28, 4.5),
    i.fill(),
    (i.strokeStyle = "#e59aa0"),
    (i.lineWidth = 3),
    i.beginPath(),
    i.moveTo(14, 80),
    i.lineTo(20, 104),
    i.stroke(),
    oe(
      i,
      Ye(
        [
          [2, 116],
          [20, 100],
          [40, 116],
          [38, 146],
          [20, 156],
          [4, 146],
        ],
        0.5,
      ),
      qe.blush,
      { box: [0, 98, 42, 60] },
    ),
    (i.fillStyle = "#e59aa0"),
    Rt.poly(i, [
      [12, 102],
      [20, 92],
      [28, 102],
    ]),
    i.fill(),
    (i.fillStyle = "#fffaf0"));
  for (let [n, s] of [
    [14, 126],
    [28, 134],
    [18, 144],
  ])
    (Rt.ell(i, n, s, 2.6), i.fill());
}

function e3(i) {
  let e = [0, 0, 200, 170],
    t = (n, s, r, a, o, l, c, f) => {
      i.fillStyle = l;
      for (let h = 0; h <= o; h++) {
        let u = c + ((f - c) * h) / o,
          d = n + Math.cos(u) * r,
          m = s + Math.sin(u) * a,
          y = Math.cos(u),
          p = Math.sin(u);
        (Rt.poly(i, [
          [d - p * 10, m + y * 10],
          [d + y * 19, m + p * 19],
          [d + p * 10, m - y * 10],
        ]),
          i.fill());
      }
    };
  (t(88, 96, 70, 62, 17, "#5d4030", Math.PI * 0.98, Math.PI * 2.12),
    oe(
      i,
      Ye(
        [
          [18, 150],
          [22, 84],
          [70, 36],
          [128, 44],
          [156, 96],
          [150, 150],
        ],
        0.5,
      ),
      "#7a563c",
      { box: e },
    ),
    t(90, 100, 52, 44, 11, "#a37a55", Math.PI * 1.02, Math.PI * 1.98),
    t(92, 106, 32, 26, 7, "#c79f74", Math.PI * 1.05, Math.PI * 1.95),
    oe(
      i,
      Ye(
        [
          [112, 150],
          [112, 96],
          [140, 72],
          [172, 88],
          [194, 112],
          [176, 128],
          [168, 150],
        ],
        0.45,
      ),
      "#f1dcc0",
      { box: [110, 70, 86, 82], lo: 0.16 },
    ),
    oe(i, it(134, 78, 11), "#c79f74", { box: [122, 66, 24, 24] }),
    oe(i, it(135, 79, 5.5), qe.pink, { box: [128, 72, 14, 14] }),
    Yn(i, 158, 100, 5.4),
    Mn(i, 150, 118, 9),
    oe(i, it(193, 111, 6.5, 5.5), "#2a1a18", { box: [186, 104, 14, 12], hi: 0.5 }),
    Ot(
      i,
      [
        [168, 126],
        [176, 132],
        [186, 126],
      ],
      "#2a1a18",
      2,
    ),
    oe(i, it(70, 158, 17, 8), "#5d4030", { box: e }),
    oe(i, it(132, 158, 17, 8), "#5d4030", { box: e }),
    Ot(
      i,
      [
        [120, 124],
        [140, 134],
        [150, 122],
      ],
      "#e3c7a2",
      12,
    ),
    oe(i, it(151, 120, 8), "#5d4030", { box: [142, 112, 18, 18] }));
}

function i3(i) {
  let e = i.outer,
    t = 500,
    n = 268,
    s = 322,
    r = 222,
    a = se({
      w: 10,
      h: 7,
      anchor: "center",
      res: 1,
      thick: 0.03,
      edge: 16775920,
      draw(v) {
        ((v.fillStyle = qe.sky),
          v.fillRect(0, 0, 1e3, 700),
          (v.fillStyle = qe.skyL),
          Rt.ell(v, 500, 380, 300, 170),
          v.fill(),
          (v.fillStyle = qe.mint),
          Rt.ell(v, 330, 520, 260, 130),
          v.fill(),
          (v.fillStyle = "#b5ddb8"),
          Rt.ell(v, 700, 540, 260, 120),
          v.fill());
      },
      foil(v) {
        v.lineWidth = 1.8;
        let b = Nt(9);
        for (let S = 0; S < 9; S++) {
          let P = 250 + b() * 500,
            B = 90 + b() * 150,
            k = 7 + b() * 6;
          for (let G = 0; G < 7; G++) {
            let j = -Math.PI * (0.15 + G * 0.116);
            (v.beginPath(),
              v.moveTo(P, B),
              v.lineTo(P + Math.cos(j) * k, B + Math.sin(j) * k),
              v.stroke());
          }
          (v.beginPath(), v.moveTo(P, B), v.lineTo(P + 2, B + k * 1.3), v.stroke());
        }
      },
    });
  e.add(a);
  let o = se({
    w: 9.84,
    h: 6.84,
    anchor: "center",
    thick: 0.7,
    face: 15722454,
    edge: 16775920,
    draw(v, b, S) {
      ((v.fillStyle = "#000"), v.fillRect(0, 0, b, S), v.clearRect(20, 20, b - 40, S - 40));
    },
  });
  ((o.position.z = 0.03), e.add(o));
  let l = se({
    w: 1.1,
    h: 1.1,
    anchor: "center",
    res: 3,
    thick: 0.02,
    face: 0,
    mat: ci(16771496, 1.5),
    edge: ci(16765040, 1.5),
    cast: !1,
    draw(v) {
      ((v.fillStyle = "#000"), Rt.ell(v, 55, 55, 50), v.fill());
    },
  });
  (l.position.set(1.75, 1.75, 0.04), e.add(l));
  let c = cr({
    cx: t,
    cy: n,
    rx: s - 4,
    ry: r - 4,
    puff: 74,
    n: 15,
    seed: 4,
    face: qe.leafD,
    out: 0.12,
  });
  ((c.position.z = 0.13), e.add(c));
  let f = cr({
    cx: t,
    cy: n,
    rx: s - 2,
    ry: r - 2,
    puff: 58,
    n: 17,
    seed: 9,
    face: qe.leaf,
    out: 0.3,
  });
  ((f.position.z = 0.29), e.add(f));
  let h = new pt();
  (h.position.set(-0.1, -1.78, 0.2), e.add(h));
  let u = se({
    w: 6,
    h: 0.6,
    res: 2,
    thick: 0.05,
    edge: "#e8c9a0",
    draw(v) {
      (v.beginPath(),
        v.moveTo(0, 26),
        v.bezierCurveTo(180, 4, 400, 52, 600, 18),
        v.lineTo(600, 44),
        v.bezierCurveTo(400, 76, 180, 30, 0, 54),
        (v.fillStyle = qe.bark),
        v.fill(),
        v.save(),
        v.clip(),
        (v.fillStyle = "#8a5a3a"),
        v.fillRect(0, 44, 600, 30),
        v.restore());
    },
  });
  (u.position.set(0.1, -0.2, 0), h.add(u));
  let d = N1(3.2, 2.4);
  ((d.scale.z = 0.32), d.position.set(0, 0, 0.02), h.add(d));
  let m = Zi(
    {
      sp: "chick",
      fur: "#ffd95a",
      belly: "#fff0a8",
      arms: "up",
      face: "happy",
      bw: 1.12,
      hs: 1.12,
      thick: 0.03,
      res: 2.8,
    },
    1.06,
  );
  (m.position.set(0, 0.55, 0.06), h.add(m), (i.coverChick = m));
  let y = se({
    w: 1.5,
    h: 1.2,
    res: 3,
    thick: 0.035,
    edge: "#ffffff",
    draw: (v) => uu(v, 150, 120, !1),
  });
  (y.scale.setScalar(1.2), y.position.set(0, 0.42, 0.11), h.add(y));
  let p = se({
    w: 1,
    h: 0.8,
    res: 3.4,
    thick: 0.03,
    anchor: "center",
    edge: "#ffffff",
    draw: (v) => uu(v, 100, 80, !0),
  });
  (p.position.set(0.75, 2.95, 0.16), (p.rotation.z = -0.5), h.add(p), (i.coverCap = p));
  let g = cr({ cx: t, cy: n, rx: s, ry: r, puff: 42, n: 21, seed: 6, face: qe.leafL, out: 0.45 });
  ((g.position.z = 0.52), e.add(g));
  let T = (v) => (b) => {
      (b.moveTo(t + s + v, n), b.ellipse(t, n, s + v, r + v, 0, 0, 6.2832));
    },
    M = se({
      w: 10,
      h: 7,
      anchor: "center",
      res: 1.25,
      thick: 0.04,
      face: 0,
      mat: M0(),
      edge: M0(),
      draw(v, b, S) {
        ((v.fillStyle = "#000"), v.beginPath(), v.rect(0, 0, b, S), T(4)(v), v.fill("evenodd"));
      },
    });
  ((M.position.z = 0.66), e.add(M));
  let x = (v, b) => {
      let S = Nt(3);
      for (let P = 0; P < 90; P++) {
        let B = S() * 1e3,
          k = S() * 700,
          G = S() * 6.3;
        Math.hypot((B - t) / (s + 50), (k - n) / (r + 50)) < 1 ||
          (k > 560 && B > 130 && B < 870) ||
          B < 56 ||
          B > 944 ||
          k < 56 ||
          k > 644 ||
          (v.save(),
          v.translate(B, k),
          v.rotate(G),
          v.beginPath(),
          v.ellipse(0, 0, 12, 5.5, 0, 0, 7),
          b ? v.fill() : v.stroke(),
          v.restore());
      }
    },
    D = se({
      w: 10,
      h: 7,
      anchor: "center",
      res: 2.2,
      thick: 0.06,
      edge: 16775920,
      bump: 0.03,
      draw(v) {
        (v.beginPath(),
          v.rect(0, 0, 1e3, 700),
          T(14)(v),
          v.save(),
          v.clip("evenodd"),
          (v.fillStyle = qe.cream),
          v.fillRect(0, 0, 1e3, 700),
          (v.fillStyle = "#bcd8b6"),
          x(v, !0),
          v.restore());
      },
      foil(v) {
        ((v.lineWidth = 4),
          Rt.rr(v, 26, 26, 948, 648, 22),
          v.stroke(),
          (v.lineWidth = 2.4),
          v.beginPath(),
          v.ellipse(t, n, s + 26, r + 26, 0, 0, 7),
          v.stroke());
        for (let b of [-1, 1])
          (Rt.star(v, 500 + b * 408, 630, 10),
            v.fill(),
            Rt.star(v, 500 + b * 432, 604, 6),
            v.fill());
      },
      deboss(v) {
        x(v, !0);
      },
      foilTint: "#ffd9c4",
    });
  ((D.position.z = 0.72), e.add(D));
  let R = se({
    w: 8,
    h: 1,
    res: 2.6,
    thick: 0.05,
    face: 0,
    mat: ei({ color: 3103300 }),
    edge: M0(0.3),
    tol: 0.25,
    draw(v) {
      ((v.fillStyle = "#000"),
        (v.textAlign = "center"),
        (v.textBaseline = "alphabetic"),
        ji(v, Tn.cover, 84, Ir.round, 5, 740, "800 "),
        Ht(v, Tn.cover, 400, 80, 5));
    },
  });
  (R.position.set(0, -3.24, 0.78), e.add(R));
  for (let [v, b, S, P] of [
    [-4.1, 2.75, 0.3, qe.pink],
    [-4.5, 2.2, 0.2, "#ffffff"],
    [4.2, -0.7, 0.26, "#ffffff"],
    [4.5, -0.1, 0.18, qe.pink],
    [-4.3, -1, 0.2, qe.butter],
  ]) {
    let B = sc(S, P);
    (B.position.set(v, b, 0.8), e.add(B));
  }
  let C = se({
    w: 2.4,
    h: 1,
    res: 3,
    thick: 0.035,
    anchor: "center",
    edge: "#fff9ea",
    draw(v) {
      ((v.fillStyle = qe.blush),
        Rt.rr(v, 2, 2, 236, 96, 10),
        v.fill(),
        (v.globalCompositeOperation = "destination-out"),
        Rt.ell(v, 18, 50, 6),
        v.fill(),
        (v.globalCompositeOperation = "source-over"),
        (v.strokeStyle = "#c9756c"),
        (v.lineWidth = 1.6),
        v.setLineDash([5, 4]),
        Rt.rr(v, 34, 10, 196, 80, 6),
        v.stroke(),
        v.setLineDash([]),
        (v.textAlign = "left"),
        (v.textBaseline = "middle"),
        (v.fillStyle = qe.deep),
        ji(v, Tn.tag1, 14, Ir.sans, 1.4, 172, "600 "),
        Ht(v, Tn.tag1, 46, 38, 1.4),
        (v.fillStyle = "#b55a50"),
        ji(v, Tn.tag2, 12, Ir.sans, 1.2, 172, "600 "),
        Ht(v, Tn.tag2, 46, 64, 1.2));
    },
  });
  (C.position.set(3.75, 2.72, 0.82), (C.rotation.z = -0.1), e.add(C));
}

function n3(i) {
  let e = se({
    w: 10,
    h: 7,
    res: 1,
    thick: 0.012,
    edge: 16775920,
    draw(O) {
      ((O.fillStyle = "#f0fbfa"),
        O.fillRect(0, 0, 1e3, 700),
        (O.fillStyle = "#e4f7f8"),
        O.fillRect(0, 0, 1e3, 120),
        (O.fillStyle = "#f3faea"),
        O.fillRect(0, 300, 1e3, 120),
        (O.fillStyle = "#fff6dc"),
        O.fillRect(0, 420, 1e3, 280),
        (O.fillStyle = "#cfecc8"));
      for (let [ye, De, Pe] of [
        [120, 470, 90],
        [300, 500, 70],
        [760, 460, 100],
        [920, 500, 70],
        [560, 510, 60],
      ])
        (Rt.ell(O, ye, De, Pe), O.fill(), O.fillRect(ye - 6, De, 12, 240));
    },
    foil(O) {
      ((O.lineWidth = 3), Rt.rr(O, 20, 20, 960, 660, 14), O.stroke());
      let ye = Nt(9);
      O.lineWidth = 1.8;
      for (let De = 0; De < 16; De++) {
        let Pe = 60 + ye() * 880,
          ne = 60 + ye() * 240,
          ge = 7 + ye() * 7;
        for (let w = 0; w < 7; w++) {
          let I = -Math.PI * (0.15 + w * 0.116);
          (O.beginPath(),
            O.moveTo(Pe, ne),
            O.lineTo(Pe + Math.cos(I) * ge, ne + Math.sin(I) * ge),
            O.stroke());
        }
        (O.beginPath(), O.moveTo(Pe, ne), O.lineTo(Pe + 2, ne + ge * 1.3), O.stroke());
      }
    },
    foilTint: "#ffd9c4",
  });
  i.inner.add(e);
  let t = se({
    w: 10,
    h: 2.6,
    res: 1,
    thick: 0.012,
    anchor: "center",
    edge: 16775920,
    draw(O) {
      ((O.fillStyle = "#b9dba6"), O.fillRect(0, 0, 1e3, 260));
      let ye = Nt(4);
      O.fillStyle = "#a6d09a";
      for (let De = 0; De < 22; De++)
        (Rt.ell(O, ye() * 1e3, ye() * 260, 40 + ye() * 50, 10 + ye() * 12), O.fill());
      for (let De = 0; De < 160; De++)
        ((O.fillStyle = De % 5 ? "#8fc49a" : "#ffffff"),
          Rt.ell(O, ye() * 1e3, ye() * 260, De % 5 ? 4 : 3),
          O.fill());
    },
  });
  ((t.position.z = 0.001), i.floor.add(t));
  let n = new pt();
  (n.position.set(2.35, 3.35, 0.014), n.scale.set(0.7, 0.7, 1), i.inner.add(n));
  let s = se({
    w: 2.6,
    h: 2.6,
    anchor: "center",
    res: 2,
    thick: 0.025,
    face: qe.butter,
    edge: "#fff7d8",
    draw(O) {
      ((O.fillStyle = "#000"), Rt.burst(O, 130, 130, 126, 66, 14), O.fill());
    },
  });
  n.add(s);
  let r = se({
    w: 1.5,
    h: 1.5,
    anchor: "center",
    res: 3,
    thick: 0.03,
    face: 0,
    mat: ci(16771496, 1.5),
    edge: ci(16765040, 1.5),
    cast: !1,
    draw(O) {
      ((O.fillStyle = "#000"), Rt.ell(O, 75, 75, 70), O.fill());
    },
  });
  ((r.position.z = 0.03), n.add(r));
  let a = new pt();
  i.slot.add(a);
  let o = Ei({ w: 9, h: 2.5, color: qe.leafD, kind: "bush", seed: 5, thick: 0.026, n: 13 });
  (o.position.set(0, 6.5, -0.1), a.add(o));
  let l = Ei({ w: 6.8, h: 1.9, color: qe.leaf, kind: "bush", seed: 15, thick: 0.022, n: 11 });
  (l.position.set(-0.5, 6.55, -0.072), a.add(l));
  let c = Ei({ w: 4, h: 1.3, color: qe.leafL, kind: "bush", seed: 25, thick: 0.02, n: 8 });
  (c.position.set(1.2, 6.6, -0.048), a.add(c));
  for (let [O, ye, De, Pe] of [
    [-3.2, 7.7, 0.24, qe.pink],
    [-1.6, 8.3, 0.2, "#ffffff"],
    [0.4, 7.6, 0.22, qe.pink],
    [2.6, 7.5, 0.18, "#ffffff"],
    [-2.3, 7.4, 0.15, "#ffffff"],
    [3.4, 7.95, 0.2, qe.pink],
    [-0.5, 8.55, 0.15, qe.butter],
  ]) {
    let ne = sc(De, Pe);
    ((ne.scale.z = 0.5), ne.position.set(O, ye, -0.03), a.add(ne));
  }
  let f = (O, ye, De) =>
      se({
        w: 0.9,
        h: 0.7,
        res: 4,
        thick: 0.02,
        edge: "#ffffff",
        draw(Pe) {
          De && (Pe.translate(90, 0), Pe.scale(-1, 1));
          let ne = 46,
            ge = 44;
          (oe(
            Pe,
            Ye(
              [
                [ne + 2, ge - 6],
                [ne + 24, ge - 2],
                [ne + 42, ge + 12],
                [ne + 12, ge + 12],
              ],
              0.4,
            ),
            ye,
            { box: [ne, ge - 8, 46, 26] },
          ),
            oe(Pe, it(ne, ge, 22, 18), O, { box: [ne - 22, ge - 18, 44, 36] }),
            oe(Pe, it(ne - 13, ge - 17, 13), O, { box: [ne - 26, ge - 30, 26, 26] }),
            (Pe.fillStyle = "#f0a23a"),
            Rt.poly(Pe, [
              [ne - 25, ge - 19],
              [ne - 36, ge - 15],
              [ne - 24, ge - 12],
            ]),
            Pe.fill(),
            (Pe.fillStyle = "#16121c"),
            Rt.ell(Pe, ne - 16, ge - 20, 2.6),
            Pe.fill(),
            (Pe.strokeStyle = "#f0a23a"),
            (Pe.lineWidth = 2),
            Pe.beginPath(),
            Pe.moveTo(ne - 4, ge + 17),
            Pe.lineTo(ne - 4, ge + 25),
            Pe.moveTo(ne + 6, ge + 17),
            Pe.lineTo(ne + 6, ge + 25),
            Pe.stroke());
        },
      }),
    h = f(qe.pink, "#e2718a", !1);
  (h.position.set(1.3, 8.72, -0.03), a.add(h));
  let u = [];
  for (let O of [-1, 1]) {
    let ye = new pt();
    i.slot.add(ye);
    let De = T0(2.6, O < 0 ? 4.4 : 3.8, [qe.leafD, qe.leaf, qe.leafL], 30 + O);
    ((De.scale.z = 0.45), De.position.set(O * 0.1, 0, -0.11), ye.add(De));
    let Pe = Ei({ w: 2.6, h: 1.4, color: qe.leaf, kind: "bush", seed: 40 + O, thick: 0.022 });
    (Pe.position.set(O * 0.6, 0, -0.058), ye.add(Pe));
    let ne = Ei({ w: 1.5, h: 0.75, color: qe.leafL, kind: "bush", seed: 50 + O, thick: 0.02 });
    (ne.position.set(O * 1.05, 0, -0.034), ye.add(ne));
    let ge = f(O < 0 ? qe.egg : qe.butter, O < 0 ? qe.eggD : "#e9bd4a", O > 0);
    (ge.position.set(O * 0.75, 1.3, -0.045), ye.add(ge));
    for (let [w, I, Y, ee] of [
      [0.5, 3.1, 0.17, qe.pink],
      [-0.5, 2.6, 0.14, "#ffffff"],
      [0.1, 3.6, 0.13, "#ffffff"],
    ]) {
      let le = sc(Y, ee);
      ((le.scale.z = 0.5), le.position.set(O * w, I + (O < 0 ? 0.5 : 0), -0.04), ye.add(le));
    }
    ((ye.userData = { s: O, x0: O * 3.4, x1: O * 6, a: 0.4 + (O > 0 ? 0.05 : 0), b: 0.74 }),
      u.push(ye));
  }
  let d = (O, ye) => ({ x: O, y: ye, w: 0.22 }),
    m = i.layer(0.45, { struts: [d(-4.45, 4.6), d(4.45, 4.6)] });
  m.add(fr({ w: 9.9, h: 2.4, color: qe.mint, seed: 3, dip: 0.55, kind: "hill" }));
  for (let O of [-1, 1]) {
    let ye = JE(6.8, 5 + O);
    (ye.position.set(O * 4.45, 0, 0.06), m.add(ye));
  }
  let y = [],
    p = (O, ye, De, Pe, ne, ge) => {
      let w = [-4.42, ye, ge],
        I = [4.42, ye, ge],
        Y = O.length,
        ee = lr(w, I, De, 24);
      (Gi(m, ee, 11106638, 0.012, 48),
        [...O].forEach((le, Ue) => {
          if (le === " ") return;
          let Se = (Ue + 1) / (Y + 1),
            U = hu(w[0], I[0], Se),
            _ = ye - De * 4 * Se * (1 - Se),
            J = new pt();
          J.position.set(U, _, ge + 0.02 + (Ue % 2) * 0.03);
          let ce = t3(le, ne[Ue % ne.length], Pe, Ir.round);
          ((ce.castShadow = !1), J.add(ce), m.add(J), y.push(J));
        }));
    };
  (p(Tn.head1, 6.6, 0.26, 0.98, [qe.blush, qe.butter, qe.egg, "#ffffff"], 0.16),
    p(Tn.head2, 5.46, 0.28, 0.78, [qe.butter, qe.egg, "#ffffff", qe.blush], 0.3));
  let g = i.layer(0.95, { struts: [d(-4.4, 1.2), d(4.4, 1.2)] }),
    T = T0(2.7, 4, [qe.leafD, qe.leaf, qe.leafL], 3);
  (T.position.set(-3.1, 0, 0), g.add(T));
  let M = T0(2.3, 3.4, [qe.leafD, qe.leaf, qe.leafL], 8);
  (M.position.set(3.25, 0, 0), g.add(M));
  for (let [O, ye, De, Pe] of [
    [-3.6, 3.3, 0.2, qe.pink],
    [-2.5, 2.7, 0.16, "#ffffff"],
    [3.6, 2.7, 0.18, qe.pink],
    [2.8, 2.3, 0.14, "#ffffff"],
  ]) {
    let ne = sc(De, Pe);
    (ne.position.set(O, ye, 0.16), g.add(ne));
  }
  let x = fr({ w: 9.7, h: 1.7, color: qe.leaf, seed: 9, dip: 0.5, kind: "bush" });
  ((x.position.z = 0.2), g.add(x));
  let D = i.layer(1.5, { struts: [d(-0.5, 0.8), d(0.5, 0.8)] }),
    R = se({
      w: 3,
      h: 1.5,
      res: 2,
      thick: 0.07,
      edge: "#f3dcb8",
      draw(O) {
        (oe(
          O,
          Ye(
            [
              [20, 150],
              [46, 44],
              [150, 28],
              [254, 44],
              [280, 150],
            ],
            0.25,
          ),
          qe.bark,
          { box: [20, 20, 260, 130] },
        ),
          oe(O, it(150, 44, 104, 24), "#e9c998", { box: [46, 20, 208, 48] }),
          (O.strokeStyle = "#c9a070"),
          (O.lineWidth = 2));
        for (let ye of [24, 52, 78])
          (O.beginPath(), O.ellipse(150, 44, ye, ye * 0.23, 0, 0, 7), O.stroke());
        ((O.strokeStyle = "#7c5334"), (O.lineWidth = 3));
        for (let ye of [76, 120, 180, 226])
          (O.beginPath(), O.moveTo(ye, 76), O.lineTo(ye + 4, 142), O.stroke());
        O.fillStyle = qe.leafL;
        for (let [ye, De, Pe] of [
          [40, 126, -0.5],
          [262, 120, 0.5],
        ])
          (O.save(),
            O.translate(ye, De),
            O.rotate(Pe),
            O.beginPath(),
            O.ellipse(0, 0, 20, 9, 0, 0, 7),
            O.fill(),
            O.restore());
      },
    });
  D.add(R);
  let C = N1(4.1);
  ((C.scale.z = 0.8), C.position.set(0, 0.85, 0.04), D.add(C));
  let v = new pt();
  (v.position.set(0, 1.5, 0.12), D.add(v));
  let b = Zi(
    {
      sp: "chick",
      fur: "#ffd95a",
      belly: "#fff0a8",
      arms: "up",
      face: "happy",
      bw: 1.12,
      hs: 1.14,
      thick: 0.05,
    },
    1.04,
  );
  v.add(b);
  let S = se({
    w: 1.9,
    h: 1.5,
    res: 2.6,
    thick: 0.045,
    edge: "#ffffff",
    draw: (O) => uu(O, 190, 150, !1),
    foil(O) {
      ((O.lineWidth = 3), O.beginPath(), O.moveTo(190 * 0.08, 150 * 0.45));
      for (let ye = 0; ye <= 8; ye++)
        O.lineTo(190 * (0.08 + ye * 0.105), 150 * (ye % 2 ? 0.3 : 0.47));
      O.stroke();
    },
    foilTint: "#ffd9c4",
  });
  (S.position.set(0, -0.12, 0.09), v.add(S));
  let P = se({
    w: 1.2,
    h: 0.95,
    res: 3,
    thick: 0.04,
    anchor: "center",
    edge: "#ffffff",
    draw: (O) => uu(O, 120, 95, !0),
  });
  (P.position.set(0.5, 2.42, 0.14), (P.rotation.z = -0.5), v.add(P));
  let B = i.layer(2, { struts: [d(3, 0.6), d(3.14, 0.6)] }),
    k = [],
    G = se({ w: 1.7, h: 3.2, res: 2.4, thick: 0.05, edge: "#fff6e6", draw: $E });
  (G.scale.setScalar(1.06), G.position.set(-3.5, -0.08, 0), B.add(G));
  let j = Zi(
    {
      sp: "fox",
      fur: "#e2772c",
      belly: "#fbf0dc",
      arms: "hold",
      face: "happy",
      vest: qe.deep,
      bh: 1.08,
    },
    1.02,
  );
  (j.position.set(3.05, 0, 0), B.add(j), k.push(j));
  let K = se({
    w: 0.8,
    h: 0.8,
    res: 4,
    thick: 0.04,
    anchor: "center",
    edge: "#ffffff",
    draw(O) {
      (oe(O, An(8, 22, 64, 52, 4), qe.egg, { box: [8, 22, 64, 52] }),
        (O.fillStyle = qe.butter),
        O.fillRect(34, 22, 12, 52),
        O.fillRect(8, 40, 64, 10),
        Rt.ell(O, 30, 16, 12, 7, -0.4),
        O.fill(),
        Rt.ell(O, 50, 16, 12, 7, 0.4),
        O.fill());
    },
    foil(O) {
      (O.fillRect(34, 22, 12, 52), O.fillRect(8, 40, 64, 10));
    },
  });
  (K.position.set(0, 0.76, 0.13), j.add(K));
  let re = i.layer(2.3, {}),
    Z = Zi(
      { sp: "rabbit", fur: "#fbf5e6", belly: "#ffffff", arms: "hold", scarf: qe.pink, bw: 0.92 },
      0.8,
    );
  (Z.position.set(-2.05, 0, 0), re.add(Z), k.push(Z));
  let fe = se({
    w: 0.8,
    h: 0.9,
    res: 4,
    thick: 0.03,
    anchor: "center",
    edge: "#ffffff",
    draw(O) {
      ((O.fillStyle = qe.leafD),
        Rt.poly(O, [
          [30, 86],
          [50, 86],
          [58, 46],
          [22, 46],
        ]),
        O.fill());
      for (let [ye, De, Pe] of [
        [26, 30, qe.pink],
        [54, 30, qe.butter],
        [40, 16, "#ffffff"],
        [40, 40, qe.egg],
      ]) {
        O.fillStyle = Pe;
        for (let ne = 0; ne < 5; ne++)
          (Rt.ell(O, ye + Math.cos(ne * 1.2566) * 7, De + Math.sin(ne * 1.2566) * 7, 6), O.fill());
        ((O.fillStyle = "#f0a23a"), Rt.ell(O, ye, De, 3.4), O.fill());
      }
    },
  });
  (fe.position.set(0, 0.72, 0.13), Z.add(fe));
  let Le = new pt();
  (Le.position.set(1.5, 0, 0), re.add(Le));
  let _e = se({ w: 2, h: 1.7, res: 2.6, thick: 0.05, edge: "#fff6e6", draw: e3 });
  (_e.scale.setScalar(0.78), (_e.position.y = -0.06), Le.add(_e));
  let Ze = se({
    w: 0.8,
    h: 1,
    res: 4,
    thick: 0.035,
    edge: "#ffffff",
    draw(O) {
      (oe(O, it(40, 44, 34, 40), qe.pink, { box: [0, 0, 80, 90], lo: 0.25 }),
        (O.fillStyle = "#e2718a"),
        Rt.poly(O, [
          [34, 84],
          [46, 84],
          [40, 94],
        ]),
        O.fill());
    },
    foil(O) {
      ((O.lineWidth = 2.4), O.beginPath(), O.arc(40, 44, 26, -2.4, -1.3), O.stroke());
    },
    foilTint: "#ffd9c4",
  });
  (Ze.position.set(0.5, 1.9, 0.06),
    Le.add(Ze),
    Gi(
      Le,
      [
        [0.4, 0.92, 0.06],
        [0.42, 1.4, 0.06],
        [0.5, 1.9, 0.06],
      ],
      16775920,
      0.008,
      8,
    ));
  let et = se({
    w: 1.4,
    h: 1.1,
    res: 3,
    thick: 0.045,
    edge: "#ffffff",
    draw(O) {
      let ye = (De, Pe, ne) => {
        ((O.fillStyle = "#fbf3e2"),
          Rt.rr(O, De - 9 * ne, Pe, 18 * ne, 44 * ne, 7 * ne),
          O.fill(),
          (O.fillStyle = "#e2584d"),
          O.beginPath(),
          O.arc(De, Pe + 4 * ne, 30 * ne, Math.PI, 0),
          O.fill(),
          (O.fillStyle = "#fffaf0"));
        for (let [ge, w, I] of [
          [-14, -10, 5],
          [6, -18, 6],
          [16, -6, 4],
        ])
          (Rt.ell(O, De + ge * ne, Pe + w * ne, I * ne), O.fill());
      };
      (ye(46, 56, 1.2), ye(100, 74, 0.8), ye(22, 84, 0.55));
    },
  });
  (et.position.set(-0.6, 0, 0), re.add(et));
  let he = se({
    w: 1.4,
    h: 1.9,
    res: 3,
    thick: 0.045,
    edge: "#ffffff",
    draw(O) {
      ((O.fillStyle = qe.bark),
        Rt.rr(O, 62, 84, 16, 106, 4),
        O.fill(),
        oe(
          O,
          Ye(
            [
              [14, 100],
              [14, 46],
              [70, 12],
              [126, 46],
              [126, 100],
            ],
            0.25,
          ),
          "#2c5aa0",
          { box: [14, 10, 112, 92] },
        ),
        (O.fillStyle = "#1f3a5f"),
        Rt.rr(O, 40, 52, 60, 9, 4),
        O.fill(),
        (O.fillStyle = "#fffaf0"),
        (O.textAlign = "center"),
        (O.textBaseline = "middle"),
        ji(O, Tn.post, 10, Ir.sans, 1, 88, "600 "),
        Ht(O, Tn.post, 70, 80, 1),
        (O.fillStyle = "#e2584d"),
        O.fillRect(124, 36, 6, 34),
        O.fillRect(124, 36, 18, 13));
    },
  });
  (he.position.set(4.4, 0, 0), re.add(he));
  let te = i.layer(2.52, {}),
    Ce = se({
      w: 9.8,
      h: 0.24,
      res: 2,
      thick: 0.03,
      face: qe.leafD,
      edge: "#bfe6c4",
      draw(O) {
        ((O.fillStyle = "#000"), O.beginPath(), O.moveTo(0, 24));
        let ye = Nt(8);
        for (let De = 0; De <= 980; De += 9)
          (O.lineTo(De + 4, 5 + ye() * 11), O.lineTo(De + 9, 16));
        (O.lineTo(980, 24), O.fill());
      },
    });
  te.add(Ce);
  for (let O = 0; O < 8; O++) {
    let ye = sc(0.09 + (O % 3) * 0.02, [qe.pink, "#ffffff", qe.butter][O % 3]);
    (ye.position.set(-4.3 + O * 1.22, 0.12 + (O % 2) * 0.05, 0.04), te.add(ye));
  }
  let Be = -9;
  (i.addClick(
    v,
    (O) => {
      ((Be = O.t), i.celebrate());
    },
    (O) => O.p > 0.9,
  ),
    k.push(b),
    (i.tickTheme = (O, ye) => {
      let De = ye.p,
        Pe = ye.reduced ? 0 : 1;
      a.position.set(0, hu(-3.6, 0, i.pops(De, 0.34, 0.66, 1.15)), 0);
      for (let w of u) {
        let I = w.userData,
          Y = i.pops(De, I.a, I.b, 1.1),
          ee = Xn(Y);
        ((w.position.x = hu(I.x0, I.x1, Y)),
          (w.position.y = hu(0.05, -0.33, ee)),
          (w.position.z = -0.12 * ee),
          (w.scale.z = 1 + 2.2 * ee));
      }
      (y.forEach((w, I) => {
        w.rotation.z = Math.sin(O * (1.1 + (I % 5) * 0.13) + I * 1.7) * 0.07 * Pe;
      }),
        (s.rotation.z = O * 0.04 * Pe),
        k.forEach((w, I) => {
          w.userData.head.rotation.z = Math.sin(O * (1.1 + I * 0.17) + I * 2) * 0.05 * Pe;
        }),
        (G.rotation.z = Math.sin(O * 0.7) * 0.015 * Pe),
        (_e.rotation.z = Math.sin(O * 1.3) * 0.02 * Pe));
      let ne = ye.t - Be,
        ge = ne > 0 && ne < 0.7 ? Math.sin((ne / 0.7) * Math.PI) : 0;
      ((b.position.y = ge * 0.3 + Math.abs(Math.sin(O * 1.6)) * 0.04 * Pe),
        (P.position.y = 2.42 + ge * 0.7 + Math.abs(Math.sin(O * 1.6)) * 0.04 * Pe),
        (P.rotation.z = -0.5 - ge * 0.4),
        (Ze.position.y = 1.9 + Math.sin(O * 1.1) * 0.04 * Pe),
        i.coverChick &&
          ((i.coverChick.position.y = 0.55 + Math.abs(Math.sin(O * 1.4)) * 0.03 * Pe),
          (i.coverCap.position.y = 2.95 + Math.abs(Math.sin(O * 1.4)) * 0.03 * Pe)));
    }));
}
