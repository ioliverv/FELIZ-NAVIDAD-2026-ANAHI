function QE(i) {
  let e = se({
    w: 10,
    h: 7,
    res: 1,
    thick: 0.012,
    edge: 16183264,
    draw(I) {
      ((I.fillStyle = Qe.sky),
        I.fillRect(0, 0, 1e3, 700),
        (I.fillStyle = Qe.skyD),
        I.fillRect(0, 0, 1e3, 120),
        (I.fillStyle = "#7cc7ea"),
        I.fillRect(0, 120, 1e3, 90),
        (I.fillStyle = "#a6dcf3"),
        I.fillRect(0, 380, 1e3, 120),
        (I.fillStyle = Qe.skyL),
        I.fillRect(0, 500, 1e3, 200));
    },
    foil(I) {
      ((I.lineWidth = 3), lt.rr(I, 20, 20, 960, 660, 14), I.stroke(), (I.lineWidth = 2.6));
      for (let [Y, ee, le] of [
        [130, 330, 1],
        [190, 372, 0.7],
        [860, 330, 0.9],
        [800, 380, 0.7],
        [905, 420, 0.6],
        [90, 440, 0.6],
        [700, 90, 0.7],
        [748, 122, 0.5],
      ])
        (I.beginPath(),
          I.moveTo(Y - 16 * le, ee),
          I.quadraticCurveTo(Y - 7 * le, ee - 12 * le, Y, ee),
          I.quadraticCurveTo(Y + 7 * le, ee - 12 * le, Y + 16 * le, ee),
          I.stroke());
    },
  });
  i.inner.add(e);
  let t = se({
    w: 10,
    h: 2.6,
    res: 1,
    thick: 0.012,
    anchor: "center",
    edge: 16183264,
    draw(I) {
      ((I.fillStyle = Qe.grass), I.fillRect(0, 0, 1e3, 260));
      let Y = Nt(4);
      I.fillStyle = "#9ad6a0";
      for (let ee = 0; ee < 26; ee++)
        (lt.ell(I, Y() * 1e3, Y() * 260, 40 + Y() * 60, 10 + Y() * 14), I.fill());
      I.fillStyle = Qe.grassD;
      for (let ee = 0; ee < 240; ee++) {
        let le = Y() * 1e3,
          Ue = Y() * 260;
        I.fillRect(le, Ue, 2, 7);
      }
    },
  });
  ((t.position.z = 0.001), i.floor.add(t));
  let n = D1(0.78);
  (n.position.set(-3.35, 5.45, 0.014), i.inner.add(n));
  for (let [I, Y, ee, le] of [
    [3, 5.95, 2, 3],
    [-1.3, 6.2, 1.5, 6],
    [3.75, 3.7, 1.4, 9],
  ]) {
    let Ue = Ei({ w: ee, h: ee * 0.38, color: "#e4f3fb", seed: le, thick: 0.03 });
    (Ue.position.set(I, Y, 0.014), i.inner.add(Ue));
    let Se = Ei({ w: ee * 0.66, h: ee * 0.3, color: "#ffffff", seed: le + 2, thick: 0.035 });
    (Se.position.set(I - ee * 0.1, Y - 0.02, 0.05), i.inner.add(Se));
  }
  let s = se({
    w: 0.9,
    h: 1.3,
    res: 3,
    thick: 0.03,
    edge: "#ffffff",
    draw: (I) => cu(I, 90, 130, [Qe.teal, Qe.cream, Qe.mustard]),
  });
  (s.position.set(3.25, 4.55, 0.05), i.inner.add(s));
  let r = new pt();
  i.slot.add(r);
  let a = Ei({ w: 8.8, h: 1.9, color: "#ffffff", seed: 14, thick: 0.024, n: 15 });
  (a.position.set(-0.3, 6.45, -0.13), r.add(a));
  let o = Ei({ w: 3.6, h: 1.3, color: "#e4f3fb", seed: 21, thick: 0.02 });
  (o.position.set(3.2, 6.35, -0.1), r.add(o));
  let l = 7,
    c = 1,
    f = (I) => 62 + Math.sin((I / (l * 100)) * Math.PI * 2.2) * 9,
    h = se({
      w: l,
      h: 1.25,
      res: 2,
      thick: 0.018,
      edge: "#ffd2c8",
      draw(I) {
        let Y = l * 100;
        (I.beginPath(), I.moveTo(4, f(4) - 46));
        for (let ee = 4; ee <= Y - 4; ee += 10) I.lineTo(ee, f(ee) - 46);
        I.lineTo(Y - 4, f(Y) + 46);
        for (let ee = Y - 4; ee >= 4; ee -= 10) I.lineTo(ee, f(ee) + 46);
        (I.lineTo(46, f(0)),
          I.closePath(),
          (I.fillStyle = Qe.coral),
          I.fill(),
          I.save(),
          I.clip(),
          (I.fillStyle = "#d95a48"));
        for (let ee of [150, 400, 560])
          (I.beginPath(),
            I.moveTo(ee, 0),
            I.lineTo(ee + 40, 0),
            I.lineTo(ee + 10, 125),
            I.lineTo(ee - 30, 125),
            I.fill());
        I.restore();
      },
      foil(I) {
        let Y = l * 100;
        I.lineWidth = 3;
        for (let ee of [-38, 38]) {
          I.beginPath();
          for (let le = 60; le <= Y - 14; le += 10)
            le === 60 ? I.moveTo(le, f(le) + ee) : I.lineTo(le, f(le) + ee);
          I.stroke();
        }
      },
    });
  (h.position.set(-1, 7.25, -0.075), h.scale.set(c, c, 1), r.add(h));
  let u = p0({
    w: l,
    h: 1.25,
    text: Li.title,
    px: 80,
    font: Qn.fat,
    sp: 9,
    max: 590,
    x0: l * 50 + 16,
    yOf: (I) => f(I) + 27,
    mat: ei({ color: 16775920 }),
    thick: 0.03,
    edge: "gilt",
  });
  (u.position.set(-1, 7.25, -0.052), u.scale.set(c, c, 1), r.add(u));
  let d = se({
    w: 1.9,
    h: 1.3,
    res: 3,
    thick: 0.035,
    edge: "#ffffff",
    draw(I) {
      ((I.fillStyle = "#f3ead6"),
        lt.ell(I, 172, 66, 9, 34),
        I.fill(),
        oe(
          I,
          Ye(
            [
              [14, 60],
              [60, 48],
              [150, 50],
              [172, 66],
              [150, 84],
              [70, 86],
              [22, 72],
            ],
            0.4,
          ),
          Qe.red,
          { box: [10, 40, 170, 50] },
        ),
        oe(
          I,
          Ye(
            [
              [8, 30],
              [34, 34],
              [44, 62],
              [14, 62],
            ],
            0.3,
          ),
          Qe.mustard,
          { box: [6, 28, 40, 36] },
        ),
        (I.fillStyle = Qe.cream),
        lt.rr(I, 70, 22, 96, 11, 5),
        I.fill(),
        lt.rr(I, 76, 88, 86, 10, 5),
        I.fill(),
        (I.fillStyle = Qe.navy));
      for (let Y of [88, 146]) I.fillRect(Y, 32, 4, 57);
      ((I.fillStyle = "#2a2f45"),
        lt.ell(I, 120, 108, 12),
        I.fill(),
        (I.fillStyle = "#f3ead6"),
        lt.ell(I, 120, 108, 5),
        I.fill(),
        I.fillRect(118, 86, 4, 14),
        I.save(),
        I.translate(86, 20),
        I.scale(0.3, 0.3),
        $l(I, { sp: "cat", fur: "#e9a04a", belly: "#fbe9c8", part: "head" }),
        y0(I, "head"),
        I.restore(),
        (I.fillStyle = "#fffaf0"),
        lt.ell(I, 62, 66, 9),
        I.fill());
    },
    foil(I) {
      (lt.ell(I, 172, 66, 4), I.fill(), I.fillRect(70, 30, 96, 2.5));
    },
  });
  (d.position.set(4, 7.35, -0.06),
    d.scale.set(0.86, 0.86, 1),
    r.add(d),
    Gi(
      r,
      [
        [2.46, 7.9, -0.045],
        [2.85, 7.8, -0.04],
        [3.3, 7.9, -0.035],
      ],
      2046559,
      0.02,
      10,
    ));
  let m = [],
    y = (I) => {
      let Y = new pt();
      i.slot.add(Y);
      let ee = [],
        le = (Ue, Se, U, _) => (Ue.position.set(I * Se, U, _), Y.add(Ue), ee.push(Ue), Ue);
      if (
        (le(
          Ei({ w: 3.3, h: 2.5, color: "#bfe6d4", kind: "hill", skew: I * 0.06, thick: 0.024 }),
          0,
          0,
          -0.1,
        ),
        le(
          Ei({ w: 2.7, h: 1.55, color: "#8fd09c", kind: "hill", skew: I * -0.05, thick: 0.022 }),
          0.35,
          0,
          -0.072,
        ),
        le(
          Ei({ w: 1.9, h: 0.8, color: Qe.grassD, kind: "bush", seed: 30 + I, thick: 0.02 }),
          0.75,
          0,
          -0.046,
        ),
        I < 0)
      ) {
        let Ue = se({
          w: 1.5,
          h: 2.7,
          res: 2.6,
          thick: 0.022,
          edge: "#ffffff",
          draw(U) {
            ((U.fillStyle = Qe.navy),
              lt.rr(U, 20, 20, 9, 250, 4),
              U.fill(),
              U.save(),
              U.beginPath(),
              U.moveTo(29, 24),
              U.lineTo(140, 44),
              U.lineTo(140, 70),
              U.lineTo(29, 84),
              U.closePath(),
              U.clip());
            for (let _ = 0; _ < 6; _++)
              ((U.fillStyle = _ % 2 ? "#fffaf0" : Qe.coral), U.fillRect(29 + _ * 19, 0, 19, 120));
            (U.restore(), (U.fillStyle = Qe.mustard), lt.ell(U, 24, 16, 9), U.fill());
          },
          foil(U) {
            (lt.ell(U, 24, 16, 9), U.fill());
          },
        });
        le(Ue, 0.75, 1.3, -0.05);
        let Se = se({
          w: 1.3,
          h: 1.6,
          res: 2.8,
          thick: 0.022,
          edge: "#ffffff",
          draw(U) {
            (oe(
              U,
              Ye(
                [
                  [65, 6],
                  [120, 70],
                  [65, 150],
                  [10, 70],
                ],
                0.06,
              ),
              Qe.coral,
              { box: [10, 0, 110, 150] },
            ),
              (U.fillStyle = Qe.mustard),
              lt.poly(U, [
                [65, 6],
                [120, 70],
                [65, 70],
              ]),
              U.fill(),
              (U.fillStyle = Qe.teal),
              lt.poly(U, [
                [65, 150],
                [10, 70],
                [65, 70],
              ]),
              U.fill());
          },
        });
        (le(Se, -0.45, 3.9, -0.06),
          (Se.rotation.z = 0.25),
          Gi(
            Y,
            [
              [0.43, 4, -0.05],
              [0.2, 3, -0.05],
              [-0.3, 1.5, -0.05],
            ],
            2046559,
            0.012,
            10,
          ));
        for (let [U, _, J] of [
          [-0.33, 3.5, Qe.mustard],
          [-0.19, 2.95, Qe.teal],
          [0, 2.3, Qe.red],
        ]) {
          let ce = se({
            w: 0.28,
            h: 0.16,
            res: 5,
            thick: 0.015,
            anchor: "center",
            face: J,
            edge: "#ffffff",
            draw(we) {
              ((we.fillStyle = "#000"),
                lt.poly(we, [
                  [0, 0],
                  [14, 8],
                  [0, 16],
                ]),
                we.fill(),
                lt.poly(we, [
                  [28, 0],
                  [14, 8],
                  [28, 16],
                ]),
                we.fill());
            },
          });
          le(ce, U, _, -0.04);
        }
      } else {
        let Ue = se({
          w: 1.2,
          h: 1.75,
          res: 2.6,
          thick: 0.024,
          edge: "#ffffff",
          draw: (U) => cu(U, 120, 175, [Qe.blue, Qe.cream, Qe.mustard]),
        });
        (le(Ue, -0.2, 3.1, -0.06),
          Gi(
            Y,
            [
              [-0.2, 3.14, -0.05],
              [-0.12, 2.8, -0.05],
              [0.05, 2.46, -0.05],
            ],
            9071176,
            0.012,
            8,
          ));
        let Se = se({
          w: 0.9,
          h: 1.7,
          res: 2.6,
          thick: 0.022,
          edge: "#ffffff",
          draw(U) {
            ((U.fillStyle = "#8a5a3a"),
              lt.rr(U, 40, 90, 10, 80, 3),
              U.fill(),
              oe(U, it(45, 60, 34, 54), Qe.teal, { box: [10, 6, 70, 110] }));
          },
        });
        le(Se, 0.95, 0.85, -0.05);
      }
      ((Y.userData = { s: I, x0: I * 3.3, x1: I * 6.05, a: 0.4 + (I > 0 ? 0.05 : 0), b: 0.74 }),
        m.push(Y));
    };
  (y(-1), y(1));
  let p = (I, Y) => ({ x: I, y: Y, w: 0.22 }),
    g = i.layer(0.45, { struts: [p(-4.4, 1.3), p(4.4, 1.3)] });
  g.add(fr({ w: 9.9, h: 2.5, color: "#bfe6d4", seed: 3, dip: 0.62, kind: "hill" }));
  let T = Ei({ w: 3.4, h: 1.2, color: "#ffffff", seed: 40, thick: 0.03 });
  (T.position.set(-3.1, 1.75, -0.04), g.add(T));
  let M = i.layer(0.95, { struts: [p(-4.4, 1.2), p(4.4, 1.2)] });
  for (let [I, Y, ee, le] of [
    [-3.1, 4.2, 2.3, 9],
    [3.2, 4.3, 2.6, 12],
  ]) {
    let Ue = Ei({ w: Y, h: ee, color: "#ffffff", seed: le, thick: 0.045, n: 9 });
    (Ue.position.set(I, 0, 0), M.add(Ue));
  }
  let x = Ei({ w: 4, h: 1.7, color: "#eef8fd", seed: 17, thick: 0.045 });
  (x.position.set(0, 0, 0.06), M.add(x));
  let D = fr({ w: 9.7, h: 1.5, color: "#8fd09c", seed: 12, dip: 0.5, kind: "hill" });
  ((D.position.z = 0.14), M.add(D));
  let R = i.layer(1.5, { struts: [p(-0.3, 1.25), p(0.3, 1.25)] }),
    C = new pt();
  R.add(C);
  let v = C1(4, 4.3, [Qe.coral, Qe.cream, Qe.mustard], { thick: 0.05, res: 2 });
  ((v.position.y = 2.25), C.add(v));
  let b = se({
    w: 1.2,
    h: 0.3,
    res: 3,
    thick: 0.03,
    face: "#9a6c38",
    edge: "#f3dcb8",
    draw(I) {
      ((I.fillStyle = "#000"), lt.rr(I, 4, 4, 112, 26, 8), I.fill());
    },
  });
  (b.position.set(0, 1.52, 0), C.add(b));
  let S = Zi(
    {
      sp: "goose",
      fur: "#ffffff",
      belly: "#f3efe6",
      arms: "wave",
      scarf: Qe.red,
      extra: y0,
      thick: 0.035,
    },
    0.62,
  );
  (S.position.set(0, 0.98, 0.04), C.add(S));
  let P = R1(1.3, 0.95);
  (P.position.set(0, 0.8, 0.14), C.add(P));
  let B = ec({
    text: Li.basket,
    w: 2.9,
    fill: Qe.mustard,
    dark: "#d0932a",
    ink: Qe.navy,
    font: `600 15px ${Qn.sans}`,
    sp: 1.6,
    sag: 12,
  });
  (B.position.set(-2, 2.45, 0.1),
    (B.rotation.z = -0.12),
    C.add(B),
    Gi(
      C,
      [
        [-0.6, 1.7, 0.14],
        [-0.66, 2.2, 0.12],
        [-0.7, 2.6, 0.12],
      ],
      9071176,
      0.01,
      4,
    ));
  for (let I of [-1, -0.4, 0.4, 1])
    Gi(
      C,
      lr([I * 0.52, 2.36, 0.06], [I * 0.6, 1.62, 0.16], 0.03 + Math.abs(I) * 0.02),
      9071176,
      0.012,
      8,
    );
  let k = se({
    w: 0.4,
    h: 0.5,
    res: 5,
    thick: 0.02,
    face: 0,
    mat: ci(16757066, 5),
    edge: ci(16742944, 5),
    cast: !1,
    draw(I) {
      ((I.fillStyle = "#000"),
        I.beginPath(),
        I.moveTo(20, 2),
        I.bezierCurveTo(38, 22, 36, 44, 20, 48),
        I.bezierCurveTo(4, 44, 2, 22, 20, 2),
        I.fill());
    },
  });
  (k.position.set(0, 1.86, 0.03), C.add(k));
  for (let I of [-1, 1]) {
    let Y = se({
      w: 0.26,
      h: 0.4,
      res: 5,
      thick: 0.03,
      edge: "#ffffff",
      draw(ee) {
        ((ee.strokeStyle = "#8a6a48"),
          (ee.lineWidth = 2),
          ee.beginPath(),
          ee.moveTo(13, 0),
          ee.lineTo(13, 14),
          ee.stroke(),
          oe(
            ee,
            Ye(
              [
                [6, 14],
                [20, 14],
                [24, 36],
                [2, 36],
              ],
              0.4,
            ),
            Qe.mustard,
            { box: [0, 10, 26, 30] },
          ));
      },
    });
    (Y.position.set(I * 0.62, 1.02, 0.2), C.add(Y));
  }
  let G = i.layer(2, { struts: [p(-3.4, 0.45), p(2.75, 0.45)] }),
    j = [],
    K = (I, Y, ee, le, Ue = 0, Se = 0) => {
      let U = Zi(Y, le);
      return (U.position.set(ee, Se, Ue), I.add(U), j.push(U), U);
    },
    re = K(
      G,
      {
        sp: "bear",
        fur: "#8b5a3a",
        belly: "#ecd6b4",
        arms: "hold",
        vest: Qe.teal,
        bw: 1.18,
        bh: 1.05,
        face: "wow",
      },
      -3.35,
      1.08,
    );
  re.rotation.z = 0.13;
  let Z = K(
    G,
    {
      sp: "rabbit",
      fur: "#b7a9cf",
      belly: "#f3ebf6",
      arms: "hold",
      face: "happy",
      vest: Qe.mustard,
      bw: 0.88,
      bh: 1.14,
    },
    2.75,
    0.98,
  );
  ((Z.rotation.z = -0.12),
    Gi(
      G,
      lr([-0.5, 0.98, -0.44], [-3.2, 0.86, 0.12], 0.34, 10).concat([
        [-3.6, 0.5, 0.12],
        [-4, 0.12, 0.1],
      ]),
      9071176,
      0.016,
      28,
    ),
    Gi(
      G,
      lr([0.5, 0.98, -0.44], [2.6, 0.8, 0.12], 0.3, 10).concat([
        [3.05, 0.4, 0.12],
        [3.4, 0.1, 0.1],
      ]),
      9071176,
      0.016,
      28,
    ));
  let fe = se({
    w: 1.7,
    h: 1,
    res: 2.6,
    thick: 0.05,
    edge: "#ffffff",
    draw(I) {
      let Y = (ee, le, Ue, Se, U) => {
        (oe(I, An(ee, le, Ue, Se, 8), U, { box: [ee, le, Ue, Se] }),
          (I.strokeStyle = "rgba(0,0,0,.25)"),
          (I.lineWidth = 3),
          I.strokeRect(ee + Ue * 0.2, le, Ue * 0.1, Se),
          I.strokeRect(ee + Ue * 0.7, le, Ue * 0.1, Se));
      };
      (Y(8, 52, 154, 46, Qe.teal),
        Y(30, 12, 110, 40, Qe.coral),
        (I.fillStyle = "#fffaf0"),
        I.save(),
        I.translate(120, 76),
        I.rotate(-0.2),
        I.fillRect(-16, -11, 32, 22),
        I.restore(),
        (I.fillStyle = Qe.mustard),
        lt.ell(I, 50, 74, 11),
        I.fill());
    },
    foil(I) {
      (I.fillRect(8, 52, 154, 4), I.fillRect(30, 12, 110, 4));
    },
  });
  (fe.position.set(1.3, 0, -0.02), G.add(fe));
  let Le = K(
      G,
      {
        sp: "penguin",
        fur: "#2a2f45",
        belly: "#ffffff",
        arms: "wave",
        bw: 1.16,
        bh: 0.86,
        hs: 1.06,
      },
      1.3,
      0.74,
      0.02,
      0.86,
    ),
    _e = se({
      w: 0.5,
      h: 0.5,
      res: 4,
      thick: 0.02,
      anchor: "center",
      face: "#ffffff",
      edge: "#ffffff",
      draw(I) {
        ((I.fillStyle = "#000"),
          lt.poly(I, [
            [4, 10],
            [40, 2],
            [48, 40],
            [26, 30],
            [10, 46],
          ]),
          I.fill());
      },
    });
  (_e.position.set(0.72, 1.78, 0.08), Le.add(_e));
  let Ze = i.layer(2.3, {}),
    et = K(
      Ze,
      {
        sp: "dog",
        fur: "#c99a5a",
        belly: "#f3e0bc",
        arms: "wave",
        scarf: Qe.coral,
        bw: 1.05,
        bh: 0.92,
      },
      -2.2,
      0.8,
    ),
    he = E1(Li.sign1, Qe.red, 1.7);
  (he.position.set(0.66, 1.12, -0.03), et.add(he));
  let te = K(
      Ze,
      { sp: "mouse", fur: "#c3bdd2", belly: "#f3ebdf", arms: "wave", face: "happy", hs: 1.1 },
      -0.75,
      0.52,
    ),
    Ce = E1(Li.sign2, Qe.blue, 1.5);
  (Ce.scale.setScalar(1.25), Ce.position.set(0.62, 1.05, -0.03), te.add(Ce));
  let Be = se({
    w: 2.3,
    h: 2.5,
    res: 2.6,
    thick: 0.045,
    edge: "#ffffff",
    draw(I) {
      ((I.fillStyle = "#b98a4e"), lt.rr(I, 108, 10, 14, 240, 4), I.fill());
      let Y = (ee, le, Ue, Se) => {
        I.fillStyle = Se;
        let U = Ue > 0 ? 44 : 6,
          _ = Ue > 0 ? 224 : 186;
        (I.beginPath(),
          Ue > 0
            ? (I.moveTo(U, ee),
              I.lineTo(_ - 18, ee),
              I.lineTo(_, ee + 18),
              I.lineTo(_ - 18, ee + 36),
              I.lineTo(U, ee + 36))
            : (I.moveTo(_, ee),
              I.lineTo(U + 18, ee),
              I.lineTo(U, ee + 18),
              I.lineTo(U + 18, ee + 36),
              I.lineTo(_, ee + 36)),
          I.fill(),
          (I.fillStyle = "#fffaf0"),
          (I.textAlign = "center"),
          (I.textBaseline = "middle"),
          (I.font = `600 13px ${Qn.sans}`));
        let J = [...le].reduce((ce, we) => ce + I.measureText(we).width + 1, 0);
        (J > 142 && (I.font = `600 ${1846 / J}px ${Qn.sans}`),
          Ht(I, le, Ue > 0 ? 128 : 102, ee + 19, 1));
      };
      (Y(22, Li.post[0], 1, Qe.coral),
        Y(70, Li.post[1], -1, Qe.navy),
        Y(118, Li.post[2], 1, Qe.teal),
        (I.fillStyle = Qe.mustard),
        lt.ell(I, 115, 10, 9),
        I.fill());
    },
    foil(I) {
      (lt.ell(I, 115, 10, 9), I.fill());
    },
  });
  (Be.position.set(4.2, 0, 0), Be.scale.setScalar(0.84), Ze.add(Be));
  let O = se({
    w: 1.2,
    h: 0.8,
    res: 3,
    thick: 0.045,
    edge: "#ffffff",
    draw(I) {
      (oe(I, An(6, 20, 108, 58, 8), "#8a5a3a", { box: [6, 20, 108, 58] }),
        (I.fillStyle = "#6b4226"),
        I.fillRect(6, 40, 108, 6),
        (I.fillStyle = "#f3d27c"));
      for (let Y of [22, 92]) I.fillRect(Y, 20, 8, 58);
      (lt.rr(I, 50, 34, 20, 18, 3),
        I.fill(),
        (I.strokeStyle = "#6b4226"),
        (I.lineWidth = 5),
        I.beginPath(),
        I.arc(60, 20, 14, Math.PI, 0),
        I.stroke());
    },
    foil(I) {
      for (let Y of [22, 92]) I.fillRect(Y, 20, 8, 58);
      (lt.rr(I, 50, 34, 20, 18, 3), I.fill());
    },
  });
  (O.position.set(-4.3, 0, 0), Ze.add(O));
  let ye = i.layer(2.52, {}),
    De = se({
      w: 9.8,
      h: 0.26,
      res: 2,
      thick: 0.03,
      face: Qe.grassD,
      edge: "#bfe6c4",
      draw(I) {
        ((I.fillStyle = "#000"), I.beginPath(), I.moveTo(0, 26));
        let Y = Nt(8);
        for (let ee = 0; ee <= 980; ee += 9) (I.lineTo(ee + 4, 6 + Y() * 12), I.lineTo(ee + 9, 18));
        (I.lineTo(980, 26), I.fill());
      },
    });
  ye.add(De);
  let Pe = se({
    w: 9.4,
    h: 0.4,
    res: 2.4,
    thick: 0.02,
    edge: "#ffffff",
    draw(I) {
      let Y = Nt(8);
      for (let ee = 0; ee < 11; ee++) {
        let le = 30 + ee * 86 + Y() * 30,
          Ue = 22 + Y() * 8;
        I.fillStyle = "#ffffff";
        for (let Se = 0; Se < 6; Se++)
          (lt.ell(I, le + Math.cos(Se * 1.047) * 6, Ue + Math.sin(Se * 1.047) * 6, 4), I.fill());
        ((I.fillStyle = "#ffd86b"), lt.ell(I, le, Ue, 3.4), I.fill());
      }
    },
  });
  (Pe.position.set(0, -0.08, 0.035), ye.add(Pe));
  let ne = [];
  for (let [I, Y] of [[-2.45, 3.75]]) {
    let ee = YE();
    (ee.position.set(I, Y, 0.5),
      (ee.rotation.z = I < 0 ? 0.25 : -0.2),
      I > 0 && (ee.scale.x = -1),
      g.add(ee),
      ne.push(ee));
  }
  let ge = -9;
  i.addClick(
    C,
    (I) => {
      ((ge = I.t), i.celebrate());
    },
    (I) => I.p > 0.9,
  );
  let w = -9;
  (i.addClick(
    te,
    (I) => {
      w = I.t;
    },
    (I) => I.p > 0.9,
  ),
    (i.tickTheme = (I, Y) => {
      let ee = Y.p,
        le = Y.reduced ? 0 : 1;
      (r.position.set(0, m0(-3.95, 0, i.pops(ee, 0.34, 0.66, 1.15)), 0),
        (d.rotation.z = Math.sin(I * 1.3) * 0.03 * le),
        (d.position.y = 7.35 + Math.sin(I * 1.3) * 0.03 * le));
      for (let J of m) {
        let ce = J.userData,
          we = i.pops(ee, ce.a, ce.b, 1.1),
          A = Xn(we);
        ((J.position.x = m0(ce.x0, ce.x1, we)),
          (J.position.y = m0(0.05, -0.33, A)),
          (J.position.z = -0.12 * A),
          (J.scale.z = 1 + 2.2 * A));
      }
      let Ue = Y.t - ge,
        Se = Ue > 0 && Ue < 1.6 ? Math.sin((Ue / 1.6) * Math.PI) * 0.22 : 0;
      ((C.position.y = Se + Math.sin(I * 0.8) * 0.05 * le),
        (C.rotation.z = Math.sin(I * 0.6) * 0.012 * le));
      let U = 1 + Math.sin(I * 13) * 0.1 * le;
      (k.scale.set(2 - U, U * (1 + Se * 2), 1),
        (n.userData.rays[0].rotation.z = I * 0.05 * le),
        (n.userData.rays[1].rotation.z = -I * 0.04 * le),
        ne.forEach((J, ce) => {
          J.position.y += Math.sin(I * (0.9 + ce * 0.2) + ce) * 8e-4 * le;
        }),
        j.forEach((J, ce) => {
          J.userData.head.rotation.z = Math.sin(I * (1.1 + ce * 0.17) + ce * 2) * 0.05 * le;
        }),
        (re.rotation.z = 0.13 + Math.sin(I * 0.8) * 0.02 * le),
        (Z.rotation.z = -0.12 - Math.sin(I * 0.8) * 0.02 * le),
        (_e.rotation.z = Math.sin(I * 5) * 0.35 * le));
      let _ = Y.t - w;
      ((te.position.y = _ > 0 && _ < 0.6 ? Math.sin((_ / 0.6) * Math.PI) * 0.4 : 0),
        i.coverHero && (i.coverHero.position.y = -1.12 + Math.sin(I * 0.9) * 0.025 * le));
    }));
}

function A0(i, e, t, n, s = dt.snow) {
  ((i.fillStyle = s),
    i.beginPath(),
    i.moveTo(e, t),
    i.lineTo(e + 34 * n, t + 46 * n),
    i.lineTo(e + 18 * n, t + 38 * n),
    i.lineTo(e + 6 * n, t + 54 * n),
    i.lineTo(e - 8 * n, t + 36 * n),
    i.lineTo(e - 22 * n, t + 50 * n),
    i.lineTo(e - 32 * n, t + 42 * n),
    i.closePath(),
    i.fill());
}

function Ra({
  w: i,
  h: e,
  pts: t,
  col: n,
  shade: s,
  caps: r = [],
  thick: a = 0.045,
  res: o = 1.3,
  facets: l = [],
}) {
  return se({
    w: i,
    h: e,
    res: o,
    thick: a,
    edge: 16183264,
    draw(c) {
      (Da(t)(c), (c.fillStyle = n), c.fill(), c.save(), c.clip(), (c.fillStyle = s));
      for (let f of l) (Da(f)(c), c.fill());
      (c.restore(), c.save(), Da(t)(c), c.clip(), r.forEach((f) => A0(c, ...f)), c.restore());
    },
  });
}

function ZE(i) {
  let e = i.outer,
    t = 500,
    n = 262,
    s = 345,
    r = 212,
    a = se({
      w: 10,
      h: 7,
      anchor: "center",
      res: 1,
      thick: 0.03,
      edge: 16183264,
      draw(x) {
        (S0.forEach((D, R) => {
          ((x.fillStyle = D), x.fillRect(0, 50 + R * 44, 1e3, 700));
        }),
          (x.fillStyle = S0[0]),
          x.fillRect(0, 0, 1e3, 94));
      },
      foil(x) {
        (or(x, 220, 60, 560, 70, 18, 5), (x.lineWidth = 3));
        for (let D = 0; D < 14; D++) {
          let R = Math.PI + ((D + 0.5) * Math.PI) / 14;
          (x.beginPath(),
            x.moveTo(335 + Math.cos(R) * 62, 262 + Math.sin(R) * 62),
            x.lineTo(
              335 + Math.cos(R) * (D % 2 ? 84 : 104),
              262 + Math.sin(R) * (D % 2 ? 84 : 104),
            ),
            x.stroke());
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
    edge: 16183264,
    draw(x, D, R) {
      ((x.fillStyle = "#000"), x.fillRect(0, 0, D, R), x.clearRect(20, 20, D - 40, R - 40));
    },
  });
  ((o.position.z = 0.03), e.add(o));
  let l = se({
    w: 1.2,
    h: 1.2,
    anchor: "center",
    res: 3,
    thick: 0.02,
    face: 0,
    mat: ci(16767370, 1.9),
    edge: ci(16760928, 1.9),
    cast: !1,
    draw(x) {
      ((x.fillStyle = "#000"), yt.ell(x, 60, 60, 56), x.fill());
    },
  });
  (l.position.set(-1.65, 0.88, 0.035), l.scale.set(0.9, 0.9, 1), e.add(l));
  let c = (x, D, R) => {
      let C = se({
        w: 10,
        h: 7,
        anchor: "center",
        res: 1.25,
        thick: 0.05,
        face: D,
        edge: _n(D, 0.5),
        draw(v, b, S) {
          ((v.fillStyle = "#000"),
            v.beginPath(),
            v.rect(0, 0, b, S),
            No(t, n, s, r, R)(v),
            v.fill("evenodd"));
        },
      });
      ((C.position.z = x), e.add(C));
    },
    f = (x, D, R, C, v, b, S) => {
      let P = se({
        w: 10,
        h: 7,
        anchor: "center",
        res: 1.4,
        thick: 0.045,
        edge: 16183264,
        draw(B) {
          (B.save(),
            B.beginPath(),
            No(t, n, s + 24, r + 24, b)(B),
            B.clip(),
            qE(C, 1e3, 700)(B),
            (B.fillStyle = D),
            B.fill(),
            B.save(),
            B.clip(),
            (B.fillStyle = R),
            (S || []).forEach((k) => {
              (Da(k)(B), B.fill());
            }),
            (v || []).forEach((k) => A0(B, k[0], k[1], k[2])),
            B.restore(),
            B.restore());
        },
      });
      ((P.position.z = x), e.add(P));
    };
  (f(
    0.07,
    dt.lav,
    dt.violet,
    [
      [150, 330],
      [250, 230],
      [320, 290],
      [400, 180],
      [470, 270],
      [560, 200],
      [640, 280],
      [730, 190],
      [850, 330],
    ],
    [
      [400, 180, 0.9],
      [730, 190, 0.9],
      [250, 230, 0.7],
      [560, 200, 0.7],
    ],
    60,
    [
      [
        [400, 180],
        [470, 270],
        [470, 700],
        [420, 700],
      ],
      [
        [730, 190],
        [850, 330],
        [850, 700],
        [760, 700],
      ],
    ],
  ),
    c(0.14, dt.indigo, 62),
    f(
      0.22,
      "#5f79b4",
      "#4c6399",
      [
        [160, 400],
        [240, 320],
        [330, 380],
        [420, 300],
        [520, 400],
        [640, 310],
        [740, 370],
        [850, 300],
        [850, 420],
      ],
      [
        [420, 300, 0.7],
        [640, 310, 0.7],
      ],
      38,
      [
        [
          [640, 310],
          [740, 370],
          [760, 700],
          [660, 700],
        ],
      ],
    ),
    c(0.3, dt.violet, 38),
    f(
      0.37,
      dt.slate,
      dt.slateD,
      [
        [160, 470],
        [330, 440],
        [430, 330],
        [500, 268],
        [560, 320],
        [690, 440],
        [850, 460],
      ],
      [[500, 268, 1.25]],
      14,
      [
        [
          [500, 268],
          [560, 320],
          [690, 440],
          [700, 700],
          [520, 700],
        ],
      ],
    ));
  let h = se({
    w: 10,
    h: 7,
    anchor: "center",
    res: 1.5,
    thick: 0.035,
    face: dt.pine,
    edge: "#6fa79a",
    draw(x) {
      (x.save(), x.beginPath(), No(t, n, s + 24, r + 24, 14)(x), x.clip(), (x.fillStyle = "#000"));
      let D = Nt(4);
      for (let R = 150; R < 860; R += 24 + D() * 14) {
        if (Math.abs(R - 500) < 96) continue;
        let C = 36 + D() * 44,
          v = 480;
        (x.beginPath(), x.moveTo(R - 15, v), x.lineTo(R, v - C), x.lineTo(R + 15, v), x.fill());
      }
      (x.fillRect(150, 462, 700, 40), x.restore());
    },
  });
  ((h.position.z = 0.42), e.add(h));
  let u = Zi(
    {
      sp: "goat",
      fur: "#f3ece0",
      belly: "#ffffff",
      arms: "wave",
      scarf: dt.red,
      thick: 0.025,
      res: 3,
    },
    0.62,
  );
  (u.position.set(-0.05, 0.6, 0.42), e.add(u), (i.coverGoat = u));
  let d = U1(Ci.flag, dt.red, 1);
  (d.position.set(1.06, 1.15, 0.05), u.add(d), c(0.52, dt.rose, 16));
  let m = se({
    w: 10,
    h: 7,
    anchor: "center",
    res: 1.25,
    thick: 0.04,
    face: 0,
    mat: I1(),
    edge: I1(),
    draw(x, D, R) {
      ((x.fillStyle = "#000"),
        x.beginPath(),
        x.rect(0, 0, D, R),
        No(t, n, s, r, -4)(x),
        x.fill("evenodd"));
    },
  });
  ((m.position.z = 0.66), e.add(m));
  let y = (x) => {
      x.lineWidth = 2;
      for (let [D, R, C] of [
        [90, 250, 5],
        [910, 250, 5],
        [150, 610, 4],
        [850, 610, 4],
      ])
        for (let v = 1; v <= C; v++) {
          x.beginPath();
          for (let b = 0; b <= 40; b++) {
            let S = (b / 40) * 6.2832,
              P = v * 24 * (1 + 0.18 * Math.sin(S * 3 + v) + 0.1 * Math.cos(S * 2 - v)),
              B = D + Math.cos(S) * P * 1.2,
              k = R + Math.sin(S) * P;
            b ? x.lineTo(B, k) : x.moveTo(B, k);
          }
          (x.closePath(), x.stroke());
        }
    },
    p = se({
      w: 10,
      h: 7,
      anchor: "center",
      res: 2.2,
      thick: 0.06,
      edge: 15854040,
      bump: 0.03,
      draw(x) {
        (x.beginPath(),
          x.rect(0, 0, 1e3, 700),
          No(t, n, s, r, -14)(x),
          x.save(),
          x.clip("evenodd"),
          (x.fillStyle = dt.night),
          x.fillRect(0, 0, 1e3, 700),
          (x.strokeStyle = "#1f4563"),
          y(x),
          x.restore());
      },
      foil(x) {
        ((x.lineWidth = 4),
          yt.rr(x, 26, 26, 948, 648, 16),
          x.stroke(),
          (x.lineWidth = 2),
          yt.rr(x, 36, 36, 928, 628, 10),
          x.stroke(),
          (x.lineWidth = 2.6),
          x.beginPath(),
          No(t, n, s, r, -30)(x),
          x.stroke());
        for (let D of [-1, 1]) {
          (yt.star(x, 500 + D * 420, 262, 9), x.fill());
          for (let R = 0; R < 2; R++)
            (x.beginPath(),
              x.moveTo(500 + D * (388 + R * 30), 318),
              x.lineTo(500 + D * (403 + R * 30), 292),
              x.lineTo(500 + D * (418 + R * 30), 318),
              x.stroke());
        }
      },
      deboss(x) {
        (y(x), (x.lineWidth = 8), yt.rr(x, 14, 14, 972, 672, 22), x.stroke());
      },
    });
  ((p.position.z = 0.72), e.add(p));
  let g = au({
    w: 8.4,
    h: 1.75,
    font: es.slab,
    mat: di(16773320, 0.13),
    thick: 0.05,
    lines: [
      { t: Ci.cover1, px: 36, y: 72, sp: 8, max: 440 },
      { t: Ci.cover2, px: 72, y: 146, sp: 5, max: 720 },
    ],
  });
  (g.position.set(0, -3.14, 0.78), e.add(g));
  let T = se({
    w: 1.5,
    h: 1.5,
    res: 3.4,
    thick: 0.035,
    anchor: "center",
    edge: "#fff9ea",
    draw(x) {
      ((x.fillStyle = dt.orange),
        yt.ell(x, 75, 75, 72),
        x.fill(),
        (x.fillStyle = dt.night),
        yt.ell(x, 75, 75, 62),
        x.fill(),
        (x.fillStyle = dt.tealL),
        yt.poly(x, [
          [30, 100],
          [62, 52],
          [78, 74],
          [92, 58],
          [120, 100],
        ]),
        x.fill(),
        A0(x, 62, 52, 0.34),
        (x.fillStyle = "#fffaf0"),
        (x.font = `600 10.5px ${es.sans}`),
        yt.arcText(x, Ci.badge, 75, 75, 50, -Math.PI / 2, 1.42),
        (x.fillStyle = dt.gold),
        yt.star(x, 75, 116, 7),
        x.fill());
    },
    foil(x) {
      ((x.lineWidth = 2.4), yt.ell(x, 75, 75, 67), x.stroke(), yt.star(x, 75, 116, 7), x.fill());
    },
  });
  (T.position.set(-4.05, 2.6, 0.81), (T.rotation.z = 0.12), e.add(T));
  let M = se({
    w: 2.5,
    h: 1,
    res: 3,
    thick: 0.035,
    anchor: "center",
    edge: "#fff9ea",
    draw(x) {
      ((x.fillStyle = "#f6ead0"),
        yt.rr(x, 2, 2, 246, 96, 8),
        x.fill(),
        (x.globalCompositeOperation = "destination-out"),
        yt.ell(x, 18, 50, 6),
        x.fill(),
        (x.globalCompositeOperation = "source-over"),
        (x.strokeStyle = dt.orange),
        (x.lineWidth = 1.6),
        yt.rr(x, 34, 10, 206, 80, 4),
        x.stroke(),
        (x.textAlign = "left"),
        (x.textBaseline = "middle"),
        (x.fillStyle = dt.night),
        ji(x, Ci.tag1, 12.5, es.sans, 1.2, 184, "600 "),
        Ht(x, Ci.tag1, 44, 36, 1.2),
        (x.fillStyle = dt.orange),
        ji(x, Ci.tag2, 12.5, es.sans, 1.2, 184, "600 "),
        Ht(x, Ci.tag2, 44, 64, 1.2));
    },
  });
  (M.position.set(3.7, 2.75, 0.82), (M.rotation.z = -0.1), e.add(M));
}

function jE(i) {
  let e = se({
    w: 10,
    h: 7,
    res: 1,
    thick: 0.012,
    edge: 16183264,
    draw(w) {
      (S0.forEach((I, Y) => {
        ((w.fillStyle = I), w.fillRect(0, Y * 62, 1e3, 700));
      }),
        (w.fillStyle = "#ffd49a"),
        yt.ell(w, 215, 350, 190, 140),
        w.fill(),
        (w.fillStyle = "#ffe2ae"),
        yt.ell(w, 215, 350, 124, 92),
        w.fill());
    },
    foil(w) {
      ((w.lineWidth = 3),
        yt.rr(w, 20, 20, 960, 660, 14),
        w.stroke(),
        or(w, 40, 30, 920, 130, 46, 7),
        (w.lineWidth = 3));
      for (let I = 0; I < 26; I++) {
        let Y = (I * Math.PI) / 13;
        (w.beginPath(),
          w.moveTo(215 + Math.cos(Y) * 104, 350 + Math.sin(Y) * 104),
          w.lineTo(
            215 + Math.cos(Y) * (I % 2 ? 150 : 200),
            350 + Math.sin(Y) * (I % 2 ? 150 : 200),
          ),
          w.stroke());
      }
    },
  });
  i.inner.add(e);
  let t = se({
    w: 1.7,
    h: 1.7,
    anchor: "center",
    res: 3,
    thick: 0.02,
    face: 0,
    mat: ci(16767370, 2.1),
    edge: ci(16760928, 2.1),
    cast: !1,
    draw(w) {
      ((w.fillStyle = "#000"), yt.ell(w, 85, 85, 80), w.fill());
    },
  });
  (t.position.set(-2.85, 3.5, 0.014), i.inner.add(t));
  let n = se({
    w: 10,
    h: 2.6,
    res: 1,
    thick: 0.012,
    anchor: "center",
    edge: 16183264,
    draw(w) {
      ((w.fillStyle = "#eef1f6"), w.fillRect(0, 0, 1e3, 260));
      let I = Nt(4);
      w.fillStyle = "#d6dfea";
      for (let Y = 0; Y < 40; Y++)
        (yt.ell(w, I() * 1e3, I() * 260, 20 + I() * 50, 6 + I() * 10), w.fill());
      w.fillStyle = "#c3cfdd";
      for (let Y = 0; Y < 14; Y++) {
        let ee = 240 + Y * 22 + Math.sin(Y) * 20,
          le = 250 - Y * 18;
        (yt.ell(w, ee, le, 7, 4), w.fill(), yt.ell(w, ee + 16, le - 8, 7, 4), w.fill());
      }
    },
  });
  ((n.position.z = 0.001), i.floor.add(n));
  let s = new pt();
  i.slot.add(s);
  let r = Ra({
    w: 10,
    h: 3,
    thick: 0.03,
    col: dt.indigo,
    shade: "#34347a",
    pts: [
      [0, 300],
      [6, 170],
      [50, 96],
      [150, 120],
      [260, 70],
      [330, 70],
      [392, 14],
      [568, 14],
      [630, 80],
      [700, 66],
      [800, 110],
      [900, 84],
      [956, 96],
      [994, 170],
      [1e3, 300],
    ],
    caps: [],
    facets: [
      [
        [520, 14],
        [568, 14],
        [630, 80],
        [640, 300],
        [540, 300],
      ],
      [
        [900, 84],
        [960, 140],
        [960, 300],
        [920, 300],
      ],
      [
        [260, 70],
        [345, 96],
        [350, 300],
        [290, 300],
      ],
    ],
  });
  (r.position.set(0, 6.3, -0.09), s.add(r));
  let a = au({
    w: 9.2,
    h: 2.1,
    font: es.slab,
    mat: ei({ color: 16775920 }),
    thick: 0.04,
    lines: [
      { t: Ci.head1, px: 44, y: 76, sp: 12, max: 250 },
      { t: Ci.head2, px: 104, y: 180, sp: 5, max: 800 },
    ],
  });
  (a.position.set(0, 6.98, -0.055), s.add(a));
  let o = se({
    w: 9.2,
    h: 0.4,
    res: 2,
    thick: 0.02,
    face: "#2a2a66",
    edge: "#5a5aa8",
    draw(w) {
      w.fillStyle = "#000";
      for (let I = 80; I <= 840; I += 40) w.fillRect(I, 0, 4, 40);
      w.fillRect(76, 26, 772, 4);
    },
  });
  (o.position.set(0, 6.88, -0.058), s.add(o));
  let l = [];
  for (let w of [-1, 1]) {
    let I = new pt();
    i.slot.add(I);
    let Y = (Se) => (w > 0 ? Se.map((U) => [320 - U[0], U[1]]) : Se),
      ee = Ra({
        w: 3.2,
        h: 3.9,
        thick: 0.024,
        col: dt.lav,
        shade: dt.violet,
        pts: Y([
          [6, 390],
          [70, 170],
          [110, 200],
          [170, 14],
          [230, 170],
          [262, 150],
          [314, 390],
        ]),
        caps: [[w > 0 ? 150 : 170, 14, 1.1]],
        facets: [
          Y([
            [170, 14],
            [230, 170],
            [262, 150],
            [314, 390],
            [190, 390],
          ]),
        ],
      });
    (ee.position.set(0, 0, -0.1), I.add(ee));
    let le = Ra({
      w: 2.6,
      h: 2.5,
      thick: 0.022,
      col: "#5f79b4",
      shade: "#4c6399",
      pts: Y([
        [6, 250],
        [80, 90],
        [120, 120],
        [170, 30],
        [254, 250],
      ]).map((Se) => (w > 0 ? [Se[0] - 60, Se[1]] : Se)),
      caps: [[w > 0 ? 90 : 170, 30, 0.8]],
      facets: [],
    });
    (le.position.set(w * 0.45, 0, -0.072), I.add(le));
    let Ue = se({
      w: 2,
      h: 1.5,
      res: 2,
      thick: 0.02,
      face: dt.pineL,
      edge: "#8fc4b4",
      draw(Se) {
        Se.fillStyle = "#000";
        let U = Nt(50 + w);
        for (let _ = 0; _ < 6; _++) {
          let J = 24 + _ * 30 + U() * 8,
            ce = 70 + U() * 60 - Math.abs(_ - 2.5) * 12,
            we = 150;
          for (let A = 0; A < 3; A++)
            (Se.beginPath(),
              Se.moveTo(J - 20 + A * 4, we - A * ce * 0.28),
              Se.lineTo(J, we - ce * (0.5 + A * 0.25)),
              Se.lineTo(J + 20 - A * 4, we - A * ce * 0.28),
              Se.fill());
        }
        (yt.rr(Se, 8, 138, 184, 14, 6), Se.fill());
      },
    });
    (Ue.position.set(w * 0.8, 0, -0.046),
      I.add(Ue),
      (I.userData = { s: w, x0: w * 3.3, x1: w * 6, a: 0.4 + (w > 0 ? 0.05 : 0), b: 0.74 }),
      l.push(I));
  }
  let c = (w, I) => ({ x: w, y: I, w: 0.22 });
  i.layer(0.45, { struts: [c(-4.4, 2), c(4.4, 2)] }).add(
    Ra({
      w: 9.9,
      h: 4.6,
      col: dt.lav,
      shade: dt.violet,
      pts: [
        [0, 460],
        [0, 250],
        [90, 150],
        [170, 220],
        [300, 60],
        [400, 210],
        [500, 250],
        [610, 190],
        [700, 90],
        [790, 200],
        [880, 130],
        [990, 240],
        [990, 460],
      ],
      caps: [
        [300, 60, 1.2],
        [700, 90, 1.1],
        [90, 150, 0.8],
        [880, 130, 0.8],
      ],
      facets: [
        [
          [300, 60],
          [400, 210],
          [420, 460],
          [320, 460],
        ],
        [
          [700, 90],
          [790, 200],
          [800, 460],
          [720, 460],
        ],
        [
          [880, 130],
          [990, 240],
          [990, 460],
          [900, 460],
        ],
      ],
    }),
  );
  let h = i.layer(0.95, { struts: [c(-4.4, 1.4), c(4.4, 1.4)] });
  h.add(
    Ra({
      w: 9.7,
      h: 3.4,
      col: "#5f79b4",
      shade: "#4c6399",
      pts: [
        [0, 340],
        [0, 150],
        [110, 70],
        [230, 170],
        [330, 130],
        [470, 230],
        [600, 150],
        [720, 190],
        [850, 50],
        [970, 150],
        [970, 340],
      ],
      caps: [
        [110, 70, 0.9],
        [850, 50, 1.1],
      ],
      facets: [
        [
          [110, 70],
          [230, 170],
          [240, 340],
          [130, 340],
        ],
        [
          [850, 50],
          [970, 150],
          [970, 340],
          [870, 340],
        ],
      ],
    }),
  );
  let u = fr({ w: 9.6, h: 1.7, color: dt.pineL, seed: 12, dip: 0.5, kind: "pine" });
  ((u.position.z = 0.15), h.add(u));
  let d = [-4.25, 2.55, 0.32],
    m = [4.05, 4.75, 0.32],
    y = se({
      w: 0.8,
      h: 2.7,
      res: 2.6,
      thick: 0.035,
      face: dt.teal,
      edge: "#9fc8d0",
      draw(w) {
        ((w.strokeStyle = "#000"),
          (w.lineWidth = 7),
          w.beginPath(),
          w.moveTo(12, 270),
          w.lineTo(40, 14),
          w.lineTo(68, 270),
          w.moveTo(22, 180),
          w.lineTo(58, 180),
          w.moveTo(30, 100),
          w.lineTo(50, 100),
          w.moveTo(14, 16),
          w.lineTo(66, 16),
          w.stroke());
      },
    });
  (y.position.set(d[0], 0, 0.28), h.add(y));
  let p = se({
    w: 1.1,
    h: 0.9,
    res: 3,
    thick: 0.035,
    edge: "#ffffff",
    draw(w) {
      ((w.fillStyle = dt.wood),
        w.fillRect(20, 40, 70, 46),
        (w.fillStyle = dt.red),
        yt.poly(w, [
          [8, 44],
          [55, 8],
          [102, 44],
        ]),
        w.fill(),
        (w.fillStyle = dt.gold),
        w.fillRect(44, 56, 22, 20),
        (w.fillStyle = dt.snow),
        yt.poly(w, [
          [30, 28],
          [55, 8],
          [80, 28],
          [66, 26],
          [55, 18],
          [44, 26],
        ]),
        w.fill());
    },
    foil(w) {
      w.fillRect(44, 56, 22, 20);
    },
  });
  (p.position.set(m[0] + 0.1, 4.02, 0.22), h.add(p));
  let g = Ra({
    w: 2.1,
    h: 4.2,
    thick: 0.035,
    res: 1.8,
    col: "#55709f",
    shade: "#445c88",
    pts: [
      [4, 420],
      [26, 330],
      [14, 250],
      [46, 170],
      [34, 96],
      [60, 22],
      [150, 14],
      [176, 100],
      [160, 190],
      [196, 290],
      [206, 420],
    ],
    facets: [
      [
        [112, 14],
        [150, 14],
        [176, 100],
        [160, 190],
        [196, 290],
        [206, 420],
        [120, 420],
        [136, 240],
        [108, 120],
      ],
      [
        [26, 330],
        [70, 300],
        [60, 420],
        [4, 420],
      ],
    ],
  });
  (g.position.set(m[0] + 0.1, 0, 0.16), h.add(g));
  let T = se({
    w: 1.3,
    h: 0.3,
    res: 3,
    thick: 0.03,
    face: dt.snow,
    edge: "#ffffff",
    draw(w) {
      ((w.fillStyle = "#000"),
        yt.blob(
          w,
          [
            [4, 12],
            [40, 4],
            [90, 6],
            [126, 12],
            [110, 22],
            [86, 16],
            [64, 26],
            [40, 16],
            [18, 24],
          ],
          !0,
          0.4,
        ),
        w.fill());
    },
  });
  (T.position.set(m[0] + 0.12, 3.86, 0.2), h.add(T), Gi(h, [d, m], 2764613, 0.012, 2));
  let M = new pt();
  (h.add(M),
    Gi(
      M,
      [
        [0, 0, 0],
        [0, -0.3, 0],
      ],
      2764613,
      0.012,
      2,
    ));
  let x = se({
    w: 0.9,
    h: 0.8,
    res: 3.4,
    thick: 0.04,
    edge: "#ffffff",
    draw(w) {
      (oe(w, An(6, 14, 78, 60, 12), dt.red, { box: [6, 14, 78, 60] }),
        (w.fillStyle = "#ffe9b0"),
        yt.rr(w, 14, 24, 28, 24, 4),
        w.fill(),
        yt.rr(w, 48, 24, 28, 24, 4),
        w.fill(),
        (w.fillStyle = "#2a2f45"),
        w.fillRect(40, 0, 10, 16),
        (w.fillStyle = "#fffaf0"),
        w.fillRect(6, 56, 78, 5));
    },
    foil(w) {
      w.fillRect(6, 56, 78, 5);
    },
  });
  (x.position.set(0, -1.05, 0), M.add(x));
  let D = i.layer(1.5, { struts: [c(-0.6, 1.2), c(0.6, 1.2)] }),
    R = 6,
    C = 4.45,
    v = Ra({
      w: R,
      h: C,
      thick: 0.06,
      res: 1.5,
      col: dt.slate,
      shade: dt.slateD,
      pts: [
        [0, 445],
        [60, 360],
        [130, 330],
        [190, 220],
        [240, 190],
        [276, 62],
        [292, 44],
        [324, 44],
        [344, 70],
        [400, 200],
        [450, 240],
        [500, 340],
        [560, 370],
        [600, 445],
      ],
      facets: [
        [
          [324, 44],
          [344, 70],
          [400, 200],
          [450, 240],
          [500, 340],
          [560, 370],
          [600, 445],
          [350, 445],
          [316, 200],
        ],
      ],
    });
  D.add(v);
  let b = se({
    w: R,
    h: C,
    res: 1.8,
    thick: 0.035,
    face: dt.snow,
    edge: "#ffffff",
    draw(w) {
      ((w.fillStyle = "#000"),
        yt.poly(w, [
          [276, 62],
          [292, 44],
          [324, 44],
          [344, 70],
          [382, 160],
          [356, 140],
          [336, 176],
          [312, 138],
          [290, 180],
          [268, 150],
          [244, 178],
        ]),
        w.fill());
    },
  });
  ((b.position.z = 0.062), D.add(b));
  let S = se({
    w: R,
    h: 1.5,
    res: 1.6,
    thick: 0.05,
    edge: 16183264,
    draw(w) {
      (Da([
        [20, 150],
        [60, 90],
        [120, 70],
        [170, 110],
        [230, 60],
        [300, 96],
        [370, 54],
        [430, 100],
        [500, 76],
        [560, 110],
        [585, 150],
      ])(w),
        (w.fillStyle = "#48687f"),
        w.fill(),
        w.save(),
        w.clip(),
        (w.fillStyle = "#3b566b"));
      for (let I of [
        [
          [230, 60],
          [300, 96],
          [300, 150],
          [250, 150],
        ],
        [
          [370, 54],
          [430, 100],
          [440, 150],
          [390, 150],
        ],
        [
          [500, 76],
          [560, 110],
          [585, 150],
          [520, 150],
        ],
      ])
        (Da(I)(w), w.fill());
      w.fillStyle = dt.snow;
      for (let [I, Y, ee] of [
        [120, 70, 40],
        [230, 60, 34],
        [370, 54, 36],
        [500, 76, 30],
      ])
        (yt.ell(w, I, Y + 2, ee, 9), w.fill());
      w.restore();
    },
  });
  ((S.position.z = 0.12), D.add(S));
  let P = Zi(
    { sp: "goat", fur: "#f3ece0", belly: "#ffffff", arms: "wave", scarf: dt.red, thick: 0.05 },
    0.92,
  );
  (P.position.set(0.06, 4, 0.1), D.add(P));
  let B = U1(Ci.flag, dt.red, 1.15);
  (B.position.set(1.08, 1.14, 0.06), P.add(B));
  for (let w of [-1, 1]) {
    let I = [w * 0.22, 3.92, 0.2],
      Y = [w * 4.7, 2.2, 0.2],
      ee = lr(I, Y, 0.35, 12);
    Gi(D, ee, 16775920, 0.01, 24);
    for (let le = 1; le < 12; le++) {
      let Ue = ee[le],
        Se = le % 2 ? dt.red : dt.cream,
        U = se({
          w: 0.26,
          h: 0.3,
          res: 5,
          thick: 0.015,
          anchor: "top",
          face: Se,
          edge: "#ffffff",
          draw(_) {
            ((_.fillStyle = "#000"),
              yt.poly(_, [
                [0, 0],
                [26, 0],
                [13, 30],
              ]),
              _.fill());
          },
        });
      (U.position.set(Ue[0], Ue[1], 0.2),
        (U.rotation.z = Math.atan(
          (ee[le + 1][1] - ee[le - 1][1]) / (ee[le + 1][0] - ee[le - 1][0]),
        )),
        D.add(U));
    }
  }
  let k = ec({
    text: Ci.banner,
    w: 5.6,
    fill: dt.cream,
    dark: "#d9c39a",
    ink: dt.teal,
    font: `600 13.5px ${es.sans}`,
    sp: 1.2,
  });
  (k.position.set(0.05, 1.86, 0.22), k.scale.set(0.92, 0.92, 1), D.add(k));
  let G = i.layer(2, { struts: [c(-3.4, 0.8), c(3.3, 0.8)] }),
    j = se({
      w: 2.7,
      h: 1.9,
      res: 2.2,
      thick: 0.05,
      edge: "#ffffff",
      draw(w) {
        (oe(
          w,
          Ye(
            [
              [135, 10],
              [262, 186],
              [8, 186],
            ],
            0.05,
          ),
          dt.orange,
          { box: [8, 10, 254, 176] },
        ),
          (w.fillStyle = "#c45f22"),
          yt.poly(w, [
            [135, 10],
            [262, 186],
            [170, 186],
          ]),
          w.fill(),
          (w.fillStyle = "#ffe9b0"),
          yt.poly(w, [
            [135, 70],
            [178, 186],
            [92, 186],
          ]),
          w.fill(),
          (w.fillStyle = "#8a5a3a"),
          w.fillRect(131, 0, 8, 26));
      },
      foil(w) {
        ((w.lineWidth = 3),
          w.beginPath(),
          w.moveTo(135, 70),
          w.lineTo(178, 186),
          w.moveTo(135, 70),
          w.lineTo(92, 186),
          w.stroke());
      },
    });
  (j.position.set(-3.45, 0, 0), G.add(j));
  let K = Dn(0.09, ci(16761950, 4));
  (K.position.set(-3.45, 0.42, 0.1), G.add(K));
  let re = se({
    w: 1.7,
    h: 1.25,
    res: 3,
    thick: 0.04,
    edge: "#e8c9a0",
    draw(w) {
      ((w.fillStyle = "#8a5a3a"),
        yt.rr(w, 78, 40, 12, 86, 3),
        w.fill(),
        (w.fillStyle = "#6b4226"),
        yt.rr(w, 4, 6, 162, 46, 6),
        w.fill(),
        (w.fillStyle = "#fffaf0"),
        (w.textAlign = "center"),
        (w.textBaseline = "middle"),
        ji(w, Ci.camp, 21, es.slab, 2, 136),
        Ht(w, Ci.camp, 85, 30, 2));
    },
    foil(w) {
      ((w.lineWidth = 2), yt.rr(w, 10, 12, 150, 34, 4), w.stroke());
    },
  });
  (re.position.set(-2.5, 0, 0.12), re.scale.setScalar(0.86), G.add(re));
  let Z = [],
    fe = se({
      w: 2,
      h: 1.5,
      res: 2,
      thick: 0.05,
      edge: 16183264,
      draw(w) {
        (yt.blob(
          w,
          [
            [10, 150],
            [22, 70],
            [80, 18],
            [150, 32],
            [186, 100],
            [192, 150],
          ],
          !0,
          0.3,
        ),
          (w.fillStyle = "#7f97ad"),
          w.fill(),
          w.save(),
          w.clip(),
          (w.fillStyle = "#6a8298"),
          yt.poly(w, [
            [110, 20],
            [150, 32],
            [186, 100],
            [192, 150],
            [130, 150],
          ]),
          w.fill(),
          (w.fillStyle = dt.snow),
          yt.ell(w, 86, 22, 60, 12),
          w.fill(),
          w.restore());
      },
    });
  (fe.position.set(3.3, 0, 0.1), G.add(fe));
  let Le = Zi(
    { sp: "yeti", fur: "#f4f7fb", belly: "#dfe9f3", arms: "wave", face: "wow", bw: 1.2, hs: 1.1 },
    1.12,
  );
  (Le.position.set(3.35, 0.3, 0), G.add(Le), Z.push(Le));
  let _e = i.layer(2.3, {}),
    Ze = Zi(
      {
        sp: "squirrel",
        fur: "#a9703c",
        belly: "#f1dcc0",
        arms: "hold",
        vest: dt.teal,
        bw: 1.15,
        bh: 0.84,
        hs: 1.08,
      },
      0.74,
    );
  (Ze.position.set(-0.25, 0, 0.05), _e.add(Ze), Z.push(Ze));
  let et = se({
    w: 0.4,
    h: 0.4,
    res: 5,
    thick: 0.03,
    anchor: "center",
    edge: "#ffffff",
    draw(w) {
      (oe(w, An(8, 10, 20, 22, 4), "#fffaf0", { box: [8, 10, 20, 22] }),
        (w.strokeStyle = "#fffaf0"),
        (w.lineWidth = 3),
        w.beginPath(),
        w.arc(30, 20, 6, -1.2, 1.2),
        w.stroke(),
        (w.fillStyle = dt.red),
        w.fillRect(8, 18, 20, 4));
    },
  });
  (et.position.set(0, 0.62, 0.12), Ze.add(et));
  let he = Zi(
    {
      sp: "bear",
      fur: "#6f4a34",
      belly: "#e6cfae",
      arms: "hip",
      scarf: dt.orange,
      bw: 0.95,
      bh: 1.12,
      extra(w, I) {
        if (I === "head")
          (oe(
            w,
            Ye(
              [
                [44, 62],
                [52, 40],
                [80, 32],
                [108, 40],
                [116, 62],
                [80, 54],
              ],
              0.4,
            ),
            dt.tealL,
            { box: [44, 30, 72, 34] },
          ),
            (w.fillStyle = "#fffaf0"),
            yt.ell(w, 80, 28, 9),
            w.fill(),
            (w.fillStyle = dt.teal),
            w.fillRect(46, 56, 68, 8));
        else {
          ((w.strokeStyle = "#f3d27c"), (w.lineWidth = 5));
          for (let Y of [15, 9]) (w.beginPath(), w.arc(112, 170, Y, 0, 7), w.stroke());
        }
      },
    },
    0.84,
  );
  (he.position.set(1, 0, 0.02), _e.add(he), Z.push(he));
  let te = Zi(
    {
      sp: "dog",
      fur: "#f3ece0",
      belly: "#ffffff",
      dark: "#8a5a3a",
      arms: "down",
      bw: 1.2,
      bh: 0.9,
      extra(w, I) {
        I === "body" &&
          (oe(w, An(66, 122, 28, 22, 6), "#8a5a3a", { box: [66, 122, 28, 22] }),
          (w.fillStyle = "#f3d27c"),
          w.fillRect(70, 122, 4, 22),
          w.fillRect(86, 122, 4, 22),
          (w.fillStyle = dt.red),
          w.fillRect(48, 114, 64, 9));
      },
    },
    0.8,
  );
  (te.position.set(2.05, 0, 0.02), _e.add(te), Z.push(te));
  let Ce = se({
    w: 1.1,
    h: 0.5,
    res: 3.4,
    thick: 0.05,
    edge: "#d9b48a",
    draw(w) {
      ((w.lineCap = "round"),
        (w.lineWidth = 15),
        (w.strokeStyle = "#8a5a3a"),
        w.beginPath(),
        w.moveTo(14, 38),
        w.lineTo(96, 20),
        w.stroke(),
        (w.strokeStyle = "#6b4226"),
        w.beginPath(),
        w.moveTo(14, 20),
        w.lineTo(96, 38),
        w.stroke(),
        (w.fillStyle = "#e9c998"),
        yt.ell(w, 96, 20, 5, 7),
        w.fill(),
        yt.ell(w, 14, 20, 5, 7),
        w.fill());
    },
  });
  (Ce.position.set(-1.4, 0.1, 0.04), Ce.scale.setScalar(1.25), _e.add(Ce));
  let Be = se({
    w: 0.6,
    h: 0.9,
    res: 4,
    thick: 0.02,
    face: 0,
    mat: ci(16757066, 4),
    edge: ci(16742944, 4),
    cast: !1,
    draw(w) {
      ((w.fillStyle = "#000"),
        w.beginPath(),
        w.moveTo(30, 4),
        w.bezierCurveTo(56, 40, 54, 80, 30, 86),
        w.bezierCurveTo(6, 80, 4, 40, 30, 4),
        w.fill());
    },
  });
  Be.position.set(-1.4, 0.4, 0);
  let O = se({
    w: 1.7,
    h: 0.3,
    res: 3.4,
    thick: 0.05,
    edge: 16183264,
    draw(w) {
      for (let [I, Y, ee] of [
        [18, 20, "#7f97ad"],
        [50, 17, "#6a8298"],
        [122, 18, "#6a8298"],
        [152, 20, "#7f97ad"],
      ])
        oe(w, it(I, 20, Y, 11), ee, { box: [I - Y, 8, Y * 2, 24] });
    },
  });
  (O.position.set(-1.4, 0, 0.1), _e.add(O), _e.add(Be));
  let ye = se({
    w: 2,
    h: 1.7,
    res: 2.8,
    thick: 0.045,
    edge: "#ffffff",
    draw(w) {
      ((w.fillStyle = "#8a5a3a"),
        yt.rr(w, 93, 50, 14, 120, 4),
        w.fill(),
        (w.fillStyle = dt.cream),
        w.beginPath(),
        w.moveTo(8, 10),
        w.lineTo(192, 10),
        w.lineTo(192, 66),
        w.lineTo(112, 66),
        w.lineTo(100, 84),
        w.lineTo(88, 66),
        w.lineTo(8, 66),
        w.closePath(),
        w.fill(),
        (w.strokeStyle = dt.teal),
        (w.lineWidth = 2),
        yt.rr(w, 15, 17, 170, 42, 4),
        w.stroke(),
        (w.fillStyle = dt.teal),
        (w.textAlign = "center"),
        (w.textBaseline = "middle"),
        ji(w, Ci.trail, 22, es.slab, 1.5, 150),
        Ht(w, Ci.trail, 100, 39, 1.5));
    },
  });
  (ye.position.set(4.15, 0, 0), _e.add(ye));
  let De = se({
    w: 1,
    h: 1.1,
    res: 3,
    thick: 0.045,
    edge: "#ffffff",
    draw(w) {
      (oe(w, An(14, 20, 72, 86, 22), dt.teal, { box: [14, 20, 72, 86] }),
        oe(w, An(24, 58, 52, 36, 8), "#2a7d86", { box: [24, 58, 52, 36] }),
        (w.fillStyle = dt.orange),
        yt.rr(w, 20, 8, 60, 18, 9),
        w.fill(),
        (w.fillStyle = "#ffe3a0"),
        w.fillRect(46, 58, 8, 10));
    },
    foil(w) {
      w.fillRect(46, 58, 8, 10);
    },
  });
  (De.position.set(-4.4, 0, 0), _e.add(De));
  let Pe = i.layer(2.52, {}),
    ne = se({
      w: 9.8,
      h: 0.24,
      res: 2,
      thick: 0.03,
      face: "#ffffff",
      edge: "#ffffff",
      draw(w) {
        w.fillStyle = "#000";
        let I = Nt(5),
          Y = 0;
        for (w.fillRect(0, 14, 980, 10); Y < 980; ) {
          let ee = 40 + I() * 70;
          (yt.ell(w, Y + ee / 2, 16, ee / 2, 6 + I() * 8), w.fill(), (Y += ee * 0.8));
        }
      },
    });
  Pe.add(ne);
  let ge = -9;
  (i.addClick(
    Le,
    (w) => {
      ge = w.t;
    },
    (w) => w.p > 0.9,
  ),
    i.addClick(
      P,
      () => i.celebrate(),
      (w) => w.p > 0.9,
    ),
    Z.push(P),
    (i.tickTheme = (w, I) => {
      let Y = I.p,
        ee = I.reduced ? 0 : 1;
      s.position.set(0, nc(-3.4, 0, i.pops(Y, 0.34, 0.66, 1.15)), 0);
      for (let U of l) {
        let _ = U.userData,
          J = i.pops(Y, _.a, _.b, 1.1),
          ce = Xn(J);
        ((U.position.x = nc(_.x0, _.x1, J)),
          (U.position.y = nc(0.05, -0.33, ce)),
          (U.position.z = -0.12 * ce),
          (U.scale.z = 1 + 2.2 * ce));
      }
      let le = I.reduced ? 0.76 : 0.76 + 0.1 * Math.sin(w * 0.22);
      (M.position.set(nc(d[0], m[0], le), nc(d[1], m[1], le), 0.32),
        (M.rotation.z = Math.sin(w * 0.9) * 0.04 * ee),
        Z.forEach((U, _) => {
          U.userData.head.rotation.z = Math.sin(w * (1.1 + _ * 0.17) + _ * 2) * 0.05 * ee;
        }),
        (B.rotation.z = Math.sin(w * 2.4) * 0.05 * ee));
      let Ue = 1 + Math.sin(w * 11) * 0.08 * ee;
      Be.scale.set(2 - Ue, Ue, 1);
      let Se = I.t - ge;
      ((Le.position.y =
        0.3 +
        (Se > 0 && Se < 0.7 ? Math.sin((Se / 0.7) * Math.PI) * 0.5 : 0) -
        (1 - i.pops(Y, 0.6, 0.9)) * 1.2),
        i.coverGoat && (i.coverGoat.userData.head.rotation.z = Math.sin(w * 1.2) * 0.05 * ee));
    }));
}

function F1(i, e, t, n, s, r, a) {
  let o = Nt(a);
  i.lineCap = "round";
  for (let l = 0; l < r; l++) {
    let c = e + n * (0.06 + o() * 0.88),
      f = t + s * (0.12 + o() * 0.76),
      h = (o() - 0.5) * 0.9,
      u = n * (0.07 + o() * 0.1);
    ((i.strokeStyle = ["#8a5a3a", "#dcb98c", "#6b4226", "#c49a66"][l % 4]),
      (i.lineWidth = 3 + o() * 3),
      i.beginPath(),
      i.moveTo(c - Math.cos(h) * u, f - Math.sin(h) * u),
      i.lineTo(c + Math.cos(h) * u, f + Math.sin(h) * u),
      i.stroke());
  }
}

function N1(i, e = 2.2) {
  let t = new pt(),
    n = i * 100,
    s = i * 0.5,
    r = s * 100,
    a = se({
      w: i,
      h: s,
      res: e,
      thick: 0.05,
      edge: "#f3dcb8",
      draw(c) {
        (oe(c, it(n / 2, r * 0.34, n * 0.47, r * 0.24), "#9a6c38", { box: [0, 0, n, r] }),
          c.save(),
          Rt.ell(c, n / 2, r * 0.34, n * 0.47, r * 0.24),
          c.clip(),
          F1(c, 0, 0, n, r * 0.6, 26, 3),
          c.restore());
      },
    }),
    o = se({
      w: i,
      h: s,
      res: e,
      thick: 0.06,
      edge: "#f3dcb8",
      draw(c) {
        let f = Ye(
          [
            [n * 0.03, r * 0.36],
            [n * 0.5, r * 0.5],
            [n * 0.97, r * 0.36],
            [n * 0.86, r * 0.9],
            [n * 0.5, r * 0.98],
            [n * 0.14, r * 0.9],
          ],
          0.5,
        );
        (oe(c, f, "#b98a4e", { box: [0, r * 0.3, n, r * 0.7] }),
          c.save(),
          f(c),
          c.clip(),
          F1(c, 0, r * 0.3, n, r * 0.7, 60, 6),
          c.restore());
      },
    });
  o.position.z = 0.3;
  let l = se({
    w: i,
    h: s,
    res: e,
    thick: 0.04,
    edge: "#fff0d2",
    draw(c) {
      c.lineCap = "round";
      let f = Nt(11);
      for (let h = 0; h < 22; h++) {
        let u = n * (0.05 + (h / 21) * 0.9),
          d = r * (0.42 + Math.sin((h / 21) * Math.PI) * 0.1) + f() * 6,
          m = (f() - 0.5) * 1.1,
          y = n * (0.05 + f() * 0.05);
        ((c.strokeStyle = ["#dcb98c", "#8a5a3a", "#c49a66"][h % 3]),
          (c.lineWidth = 5 + f() * 3),
          c.beginPath(),
          c.moveTo(u - Math.cos(m) * y, d - Math.sin(m) * y),
          c.lineTo(u + Math.cos(m) * y, d + Math.sin(m) * y),
          c.stroke());
      }
      for (let [h, u, d] of [
        [0.12, 0.5, -0.5],
        [0.9, 0.52, 0.6],
        [0.3, 0.62, 0.2],
      ])
        (c.save(),
          c.translate(n * h, r * u),
          c.rotate(d),
          (c.fillStyle = qe.leafL),
          c.beginPath(),
          c.ellipse(0, 0, n * 0.05, n * 0.022, 0, 0, 7),
          c.fill(),
          c.restore());
    },
  });
  return ((l.position.z = 0.37), t.add(a, o, l), (t.userData = { w: i, h: s }), t);
}
