function Jl(i, e = "match", t = "all") {
  let n = "#c3bdd2",
    s = "#8f89a8",
    r = "#f3ebdf",
    a = "#f0a0b0",
    o = [20, 10, 90, 140];
  if (t === "all" || t === "body") {
    (Ot(
      i,
      [
        [86, 136],
        [100, 140],
        [106, 130],
        [113, 136],
      ],
      a,
      3.6,
    ),
      oe(i, it(54, 145, 11, 5), a, { box: o }),
      oe(i, it(79, 145, 11, 5), a, { box: o }),
      oe(
        i,
        Ye([
          [66, 76],
          [88, 94],
          [93, 122],
          [82, 142],
          [50, 142],
          [39, 122],
          [44, 94],
        ]),
        n,
        { box: o },
      ),
      oe(i, it(66, 119, 15, 19), r, { box: o, lo: 0.12 }),
      oe(
        i,
        Ye(
          [
            [48, 92],
            [66, 100],
            [84, 92],
            [88, 118],
            [66, 126],
            [44, 118],
          ],
          0.3,
        ),
        "#a51c2c",
        { box: o },
      ),
      (i.fillStyle = "#f3d27c"));
    for (let l of [106, 115]) (mt.ell(i, 66, l, 2), i.fill());
    (Ot(
      i,
      [
        [84, 98],
        [96, 110],
        [88, 122],
      ],
      s,
      8,
    ),
      e === "match"
        ? ((i.strokeStyle = "#e8d2a0"),
          (i.lineWidth = 3.2),
          i.beginPath(),
          i.moveTo(34, 62),
          i.lineTo(13.5, 24),
          i.stroke(),
          (i.fillStyle = "#b3202f"),
          mt.ell(i, 12.5, 22, 3.6, 4.6, -0.5),
          i.fill(),
          Ot(
            i,
            [
              [50, 96],
              [38, 82],
              [33, 62],
            ],
            n,
            9,
          ),
          oe(i, it(33, 60, 6.5), a, { box: o }))
        : (Ot(
            i,
            [
              [50, 96],
              [34, 86],
              [30, 70],
            ],
            n,
            9,
          ),
          oe(i, it(30, 68, 6.5), a, { box: o }),
          Ot(
            i,
            [
              [84, 98],
              [98, 86],
              [102, 70],
            ],
            n,
            9,
          ),
          oe(i, it(102, 68, 6.5), a, { box: o })),
      (i.fillStyle = "#1a1d3a"),
      mt.poly(i, [
        [66, 88],
        [54, 82],
        [54, 94],
      ]),
      i.fill(),
      mt.poly(i, [
        [66, 88],
        [78, 82],
        [78, 94],
      ]),
      i.fill(),
      mt.ell(i, 66, 88, 3),
      i.fill());
  }
  if (t === "all" || t === "head") {
    (i.save(),
      e === "match" && (i.translate(66, 62), i.rotate(-0.14), i.translate(-66, -62)),
      oe(i, it(43, 36, 17), n, { box: o }),
      oe(i, it(89, 36, 17), n, { box: o }),
      oe(i, it(43, 36, 10), a, { box: o }),
      oe(i, it(89, 36, 10), a, { box: o }),
      oe(i, it(66, 58, 27, 23.5), n, { box: o }),
      oe(i, it(66, 67, 11, 8), r, { box: o }),
      oe(i, it(66, 62.5, 3.8, 3), "#e2718a", { box: o }),
      Yn(i, 54.5, 54, 4.2),
      Yn(i, 77.5, 54, 4.2),
      Mn(i, 47, 64, 8),
      Mn(i, 85, 64, 8),
      Ot(
        i,
        [
          [60, 69],
          [66, 73],
          [72, 69],
        ],
        "rgba(40,30,60,.8)",
        1.5,
      ),
      (i.strokeStyle = "rgba(40,30,60,.5)"),
      (i.lineWidth = 1));
    for (let l of [-1, 1])
      for (let c of [-3, 3])
        (i.beginPath(), i.moveTo(66 + l * 13, 66), i.lineTo(66 + l * 30, 66 + c), i.stroke());
    i.restore();
  }
}

function iu(i, e, t, n, s, r, a, o, l = 9) {
  (mt.rr(i, e, t, n, s, l), (i.fillStyle = r), i.fill());
}

function ba(i, e, t, n, s, r, a = 16, o = 9) {
  let l = Nt(r),
    c = Math.round(n / 15);
  ((i.fillStyle = s),
    i.beginPath(),
    i.moveTo(e, t - 3),
    i.lineTo(e + n, t - 3),
    i.lineTo(e + n, t + o));
  for (let f = c; f > 0; f--) {
    let h = e + (n * f) / c,
      u = e + (n * (f - 1)) / c,
      d = o + (l() < 0.55 ? a * (0.4 + l() * 0.9) : 3);
    i.bezierCurveTo(h - 1, t + d, u + 1, t + d, u, t + o);
  }
  (i.closePath(), i.fill());
}

function su(i, e) {
  let t = "#8b5a3a",
    n = "#d8b089",
    s = "#5f3a23",
    r = "#b3202f",
    a = "#6d1320",
    o = [40, 0, 200, 345];
  if (
    (e === "tails" &&
      oe(
        i,
        Ye(
          [
            [96, 236],
            [164, 236],
            [182, 300],
            [150, 312],
            [130, 286],
            [110, 312],
            [78, 300],
          ],
          0.35,
        ),
        a,
        { box: o },
      ),
    e === "body")
  ) {
    for (let l of [100, 160])
      (oe(i, An(l - 19, 262, 38, 50, 14), "#f3ead6", { box: o, lo: 0.2 }),
        oe(
          i,
          Ye(
            [
              [l - 20, 300],
              [l + 20, 300],
              [l + 22, 330],
              [l + (l < 130 ? -34 : 34) * 0.9, 334],
              [l + (l < 130 ? -36 : 36), 340],
              [l - (l < 130 ? -20 : 20), 340],
            ],
            0.3,
          ),
          "#1b1a24",
          { box: o, hi: 0.35 },
        ),
        (i.fillStyle = "#f3d27c"),
        i.fillRect(l - 20, 300, 40, 4));
    (oe(
      i,
      Ye(
        [
          [130, 142],
          [176, 150],
          [196, 190],
          [194, 246],
          [172, 276],
          [130, 282],
          [88, 276],
          [66, 246],
          [64, 190],
          [84, 150],
        ],
        0.5,
      ),
      r,
      { box: o },
    ),
      oe(
        i,
        Ye(
          [
            [130, 150],
            [152, 160],
            [150, 250],
            [130, 268],
            [110, 250],
            [108, 160],
          ],
          0.3,
        ),
        "#fbf5e6",
        { box: o, lo: 0.12 },
      ),
      oe(
        i,
        Ye(
          [
            [111, 206],
            [130, 212],
            [149, 206],
            [150, 250],
            [130, 266],
            [110, 250],
          ],
          0.3,
        ),
        "#1d2550",
        { box: o, lo: 0.25 },
      ),
      oe(
        i,
        Ye(
          [
            [108, 152],
            [122, 176],
            [112, 236],
            [92, 196],
          ],
          0.3,
        ),
        a,
        { box: o },
      ),
      oe(
        i,
        Ye(
          [
            [152, 152],
            [138, 176],
            [148, 236],
            [168, 196],
          ],
          0.3,
        ),
        a,
        { box: o },
      ),
      Ot(
        i,
        [
          [78, 166],
          [50, 204],
          [74, 240],
        ],
        r,
        30,
      ),
      Ot(
        i,
        [
          [78, 166],
          [50, 204],
          [74, 240],
        ],
        "rgba(60,0,10,.25)",
        3,
      ),
      oe(i, it(78, 242, 15, 13), t, { box: o }),
      (i.fillStyle = "#f3d27c"),
      i.save(),
      i.translate(66, 232),
      i.rotate(0.6),
      i.fillRect(-13, -4, 26, 7),
      i.restore(),
      (i.fillStyle = "#f3d27c"));
    for (let l of [222, 236, 250]) (mt.ell(i, 130, l, 3.2), i.fill());
    ((i.fillStyle = "#f3d27c"),
      oe(
        i,
        Ye(
          [
            [58, 150],
            [96, 142],
            [100, 160],
            [62, 172],
          ],
          0.4,
        ),
        "#f3d27c",
        { box: o },
      ),
      (i.fillStyle = "#1a1d3a"),
      mt.poly(i, [
        [130, 156],
        [108, 144],
        [108, 168],
      ]),
      i.fill(),
      mt.poly(i, [
        [130, 156],
        [152, 144],
        [152, 168],
      ]),
      i.fill(),
      mt.ell(i, 130, 156, 5.5),
      i.fill());
  }
  if (e === "bodyFoil") {
    (i.fillRect(80, 300, 40, 4),
      i.fillRect(140, 300, 40, 4),
      mt.blob(
        i,
        [
          [58, 150],
          [96, 142],
          [100, 160],
          [62, 172],
        ],
        !0,
        0.4,
      ),
      i.fill());
    for (let l of [222, 236, 250]) (mt.ell(i, 130, l, 3.2), i.fill());
    (i.save(), i.translate(66, 232), i.rotate(0.6), i.fillRect(-13, -4, 26, 7), i.restore());
  }
  (e === "head" &&
    (oe(i, it(86, 66, 19), t, { box: o }),
    oe(i, it(174, 66, 19), t, { box: o }),
    oe(i, it(86, 67, 10.5), n, { box: o, lo: 0.15 }),
    oe(i, it(174, 67, 10.5), n, { box: o, lo: 0.15 }),
    oe(
      i,
      Ye(
        [
          [130, 52],
          [172, 66],
          [184, 104],
          [168, 140],
          [130, 152],
          [92, 140],
          [76, 104],
          [88, 66],
        ],
        0.5,
      ),
      t,
      { box: o },
    ),
    oe(i, it(130, 122, 31, 23), n, { box: o, lo: 0.14 }),
    oe(i, it(130, 109, 12.5, 9), "#2a1a18", { box: o, hi: 0.4 }),
    (i.strokeStyle = "#2a1a18"),
    (i.lineWidth = 2.2),
    i.beginPath(),
    i.moveTo(130, 118),
    i.lineTo(130, 126),
    i.stroke(),
    Ot(
      i,
      [
        [114, 127],
        [122, 135],
        [130, 127],
        [138, 135],
        [146, 127],
      ],
      "#2a1a18",
      2.2,
    ),
    oe(
      i,
      Ye(
        [
          [130, 121],
          [144, 116],
          [160, 122],
          [170, 114],
          [166, 128],
          [150, 132],
          [136, 127],
        ],
        0.5,
      ),
      s,
      { box: o, speck: 0 },
    ),
    oe(
      i,
      Ye(
        [
          [130, 121],
          [116, 116],
          [100, 122],
          [90, 114],
          [94, 128],
          [110, 132],
          [124, 127],
        ],
        0.5,
      ),
      s,
      { box: o, speck: 0 },
    ),
    Yn(i, 110, 96, 6.2),
    Yn(i, 150, 96, 6.2),
    Ot(
      i,
      [
        [100, 83],
        [110, 79],
        [119, 83],
      ],
      s,
      3,
    ),
    Ot(
      i,
      [
        [141, 83],
        [150, 79],
        [160, 83],
      ],
      s,
      3,
    ),
    Mn(i, 96, 114, 13),
    Mn(i, 164, 114, 13)),
    e === "hat" &&
      (i.save(),
      i.translate(130, 62),
      i.rotate(-0.1),
      i.translate(-130, -62),
      oe(
        i,
        Ye(
          [
            [98, 6],
            [162, 6],
            [160, 62],
            [100, 62],
          ],
          0.12,
        ),
        "#1c1b26",
        { box: [90, 0, 80, 70], hi: 0.4 },
      ),
      oe(i, An(99, 44, 62, 14, 2), r, { box: [90, 30, 80, 40] }),
      oe(i, it(130, 62, 54, 9.5), "#1c1b26", { box: [70, 50, 120, 24], hi: 0.45 }),
      (i.fillStyle = "#f3d27c"),
      mt.star(i, 130, 51, 6.5),
      i.fill(),
      i.restore()),
    e === "hatFoil" &&
      (i.save(),
      i.translate(130, 62),
      i.rotate(-0.1),
      i.translate(-130, -62),
      mt.star(i, 130, 51, 6.5),
      i.fill(),
      i.fillRect(99, 43, 62, 1.6),
      i.fillRect(99, 57, 62, 1.6),
      i.restore()));
}

function h0(i, e) {
  if (e) {
    (mt.ell(i, 131, 14, 6),
      i.fill(),
      i.save(),
      i.translate(78, 92),
      i.rotate(-0.98),
      i.fillRect(-16, -4, 32, 7),
      i.restore());
    return;
  }
  ((i.strokeStyle = "#1c1b26"),
    (i.lineWidth = 5),
    i.beginPath(),
    i.moveTo(86, 96),
    i.lineTo(130, 16),
    i.stroke(),
    (i.fillStyle = "#f3d27c"),
    mt.ell(i, 131, 14, 6),
    i.fill(),
    Ot(
      i,
      [
        [26, 164],
        [50, 132],
        [84, 92],
      ],
      "#b3202f",
      30,
    ),
    Ot(
      i,
      [
        [32, 170],
        [58, 140],
        [90, 102],
      ],
      "rgba(60,0,10,.28)",
      4,
    ),
    i.save(),
    i.translate(78, 92),
    i.rotate(-0.98),
    (i.fillStyle = "#f3d27c"),
    i.fillRect(-16, -4, 32, 7),
    i.restore(),
    oe(i, it(90, 84, 15, 13.5), "#8b5a3a", { box: [70, 66, 40, 36] }));
}

function u0(i, e) {
  let t = "#e2772c",
    n = "#a94e17",
    s = "#fbf0dc",
    r = "#1f7a74",
    a = [30, 20, 200, 300];
  if (
    (e === "tail" &&
      (oe(
        i,
        Ye(
          [
            [150, 214],
            [196, 196],
            [236, 150],
            [240, 104],
            [214, 120],
            [196, 158],
            [164, 186],
          ],
          0.5,
        ),
        t,
        { box: a },
      ),
      oe(
        i,
        Ye(
          [
            [240, 104],
            [236, 146],
            [218, 150],
            [214, 120],
          ],
          0.5,
        ),
        s,
        { box: a, lo: 0.1 },
      )),
    e === "body")
  ) {
    ((i.strokeStyle = "#1c1b26"),
      (i.lineWidth = 6),
      i.beginPath(),
      i.moveTo(130, 268),
      i.lineTo(130, 206),
      i.stroke(),
      (i.strokeStyle = "#f3d27c"),
      (i.lineWidth = 2),
      i.beginPath(),
      i.moveTo(130, 262),
      i.lineTo(130, 210),
      i.stroke(),
      oe(i, An(104, 196, 52, 13, 6), "#1c1b26", { box: [100, 190, 60, 24], hi: 0.4 }),
      Ot(
        i,
        [
          [118, 196],
          [100, 228],
          [112, 262],
        ],
        t,
        17,
      ),
      Ot(
        i,
        [
          [142, 196],
          [162, 222],
          [150, 252],
        ],
        t,
        17,
      ),
      oe(i, it(110, 266, 15, 8), "#3a2a26", { box: a }),
      oe(i, it(152, 256, 15, 8), "#3a2a26", { box: a }),
      oe(
        i,
        Ye(
          [
            [130, 118],
            [160, 130],
            [166, 176],
            [152, 204],
            [108, 204],
            [94, 176],
            [100, 130],
          ],
          0.5,
        ),
        t,
        { box: a },
      ),
      oe(
        i,
        Ye(
          [
            [130, 132],
            [146, 140],
            [150, 196],
            [110, 196],
            [114, 140],
          ],
          0.4,
        ),
        s,
        { box: a, lo: 0.12 },
      ),
      oe(
        i,
        Ye(
          [
            [100, 132],
            [122, 150],
            [118, 204],
            [100, 200],
            [94, 172],
          ],
          0.35,
        ),
        r,
        { box: a },
      ),
      oe(
        i,
        Ye(
          [
            [160, 132],
            [138, 150],
            [142, 204],
            [160, 200],
            [166, 172],
          ],
          0.35,
        ),
        r,
        { box: a },
      ),
      (i.fillStyle = "#f3d27c"));
    for (let o of [164, 180]) (mt.ell(i, 119, o, 2.6), i.fill());
    (Ot(
      i,
      [
        [102, 140],
        [72, 136],
        [56, 104],
      ],
      t,
      16,
    ),
      Ot(
        i,
        [
          [158, 140],
          [188, 136],
          [204, 104],
        ],
        t,
        16,
      ),
      oe(i, it(55, 100, 10.5), "#3a2a26", { box: a }),
      oe(i, it(205, 100, 10.5), "#3a2a26", { box: a }),
      (i.fillStyle = "#fbf5e6"));
    for (let o = -3; o <= 3; o++)
      (mt.ell(i, 130 + o * 9.5, 128 + Math.abs(o) * 1.4, 7.5, 6), i.fill());
  }
  if (e === "head") {
    (oe(
      i,
      Ye(
        [
          [92, 78],
          [84, 28],
          [118, 54],
        ],
        0.2,
      ),
      t,
      { box: a },
    ),
      oe(
        i,
        Ye(
          [
            [168, 78],
            [176, 28],
            [142, 54],
          ],
          0.2,
        ),
        t,
        { box: a },
      ),
      oe(
        i,
        Ye(
          [
            [94, 62],
            [89, 38],
            [106, 54],
          ],
          0.2,
        ),
        "#3a2a26",
        { box: a, speck: 0 },
      ),
      oe(
        i,
        Ye(
          [
            [166, 62],
            [171, 38],
            [154, 54],
          ],
          0.2,
        ),
        "#3a2a26",
        { box: a, speck: 0 },
      ),
      oe(
        i,
        Ye(
          [
            [130, 46],
            [164, 62],
            [184, 92],
            [158, 108],
            [130, 126],
            [102, 108],
            [76, 92],
            [96, 62],
          ],
          0.45,
        ),
        t,
        { box: a },
      ),
      oe(
        i,
        Ye(
          [
            [76, 92],
            [104, 90],
            [122, 104],
            [130, 126],
            [102, 110],
          ],
          0.4,
        ),
        s,
        { box: a, lo: 0.1 },
      ),
      oe(
        i,
        Ye(
          [
            [184, 92],
            [156, 90],
            [138, 104],
            [130, 126],
            [158, 110],
          ],
          0.4,
        ),
        s,
        { box: a, lo: 0.1 },
      ),
      oe(i, it(130, 121, 7.5, 6), "#221a1c", { box: a, hi: 0.5 }),
      Ot(
        i,
        [
          [104, 84],
          [112, 77],
          [120, 84],
        ],
        "#221a1c",
        3.2,
      ),
      Ot(
        i,
        [
          [140, 84],
          [148, 77],
          [156, 84],
        ],
        "#221a1c",
        3.2,
      ),
      Mn(i, 98, 98, 10),
      Mn(i, 162, 98, 10),
      oe(
        i,
        Ye(
          [
            [112, 54],
            [134, 2],
            [152, 50],
          ],
          0.1,
        ),
        "#2c3a7c",
        { box: [108, 0, 48, 56] },
      ),
      i.save(),
      mt.blob(
        i,
        [
          [112, 54],
          [134, 2],
          [152, 50],
        ],
        !0,
        0.1,
      ),
      i.clip(),
      (i.strokeStyle = "#f3d27c"),
      (i.lineWidth = 4));
    for (let o = 0; o < 5; o++)
      (i.beginPath(), i.moveTo(100, 50 - o * 12), i.lineTo(160, 38 - o * 12), i.stroke());
    (i.restore(), (i.fillStyle = "#f3d27c"), mt.ell(i, 134, 4, 5.5), i.fill());
  }
  if (e === "headFoil") {
    (i.save(),
      mt.blob(
        i,
        [
          [112, 54],
          [134, 2],
          [152, 50],
        ],
        !0,
        0.1,
      ),
      i.clip(),
      (i.lineWidth = 4));
    for (let o = 0; o < 5; o++)
      (i.beginPath(), i.moveTo(100, 50 - o * 12), i.lineTo(160, 38 - o * 12), i.stroke());
    (i.restore(), mt.ell(i, 134, 4, 5.5), i.fill());
  }
}

function p1(i) {
  ((i.strokeStyle = "#1c1b26"),
    (i.lineWidth = 9),
    mt.ell(i, 55, 55, 48),
    i.stroke(),
    (i.strokeStyle = "#d9d2c4"),
    (i.lineWidth = 2.4),
    mt.ell(i, 55, 55, 41.5),
    i.stroke(),
    (i.strokeStyle = "#8f89a8"),
    (i.lineWidth = 2));
  for (let e = 0; e < 8; e++) {
    let t = (e * Math.PI) / 8;
    (i.beginPath(),
      i.moveTo(55 - Math.cos(t) * 44, 55 - Math.sin(t) * 44),
      i.lineTo(55 + Math.cos(t) * 44, 55 + Math.sin(t) * 44),
      i.stroke());
  }
  ((i.fillStyle = "#d9b25a"), mt.ell(i, 55, 55, 8), i.fill());
}

function m1(i, e) {
  let t = ["#f2a3b3", "#9fd6c2", "#f6ead0"][e % 3];
  (oe(
    i,
    Ye(
      [
        [8, 26],
        [36, 26],
        [31, 48],
        [13, 48],
      ],
      0.1,
    ),
    ["#2c3a7c", "#b3202f", "#1f7a74"][e % 3],
    { box: [6, 24, 32, 26] },
  ),
    (i.strokeStyle = "rgba(255,255,255,.35)"),
    (i.lineWidth = 1.4));
  for (let n = 0; n < 5; n++)
    (i.beginPath(), i.moveTo(12 + n * 5, 28), i.lineTo(14 + n * 4, 47), i.stroke());
  (oe(
    i,
    Ye(
      [
        [22, 6],
        [34, 14],
        [40, 24],
        [34, 30],
        [10, 30],
        [4, 24],
        [10, 14],
      ],
      0.5,
    ),
    t,
    { box: [2, 4, 40, 28], lo: 0.2 },
  ),
    (i.fillStyle = mt.rg(i, 21, 4, 1, 6, ["#ff9a9a", "#b3202f"])),
    mt.ell(i, 22, 5.5, 4.6),
    i.fill());
}

function g1(i) {
  (i.beginPath(),
    i.arc(82, 85, 76, 0, 6.2832),
    (i.fillStyle = mt.lg(i, 0, 0, 160, 170, ["#fff3c4", "#f1d27a", "#d9a441"])),
    i.fill(),
    i.save(),
    i.clip(),
    mt.speckle(i, 0, 0, 160, 170, 120, "rgba(255,255,255,.2)", 0.5, 1.6, 5),
    (i.fillStyle = "rgba(180,120,30,.18)"));
  for (let [e, t, n] of [
    [30, 60, 9],
    [24, 100, 6],
    [44, 130, 8],
    [50, 34, 5],
  ])
    (mt.ell(i, e, t, n), i.fill());
  (i.restore(),
    Ot(
      i,
      [
        [34, 72],
        [40, 76],
        [46, 72],
      ],
      "#8a5a22",
      2.2,
    ),
    Ot(
      i,
      [
        [32, 100],
        [40, 108],
        [50, 106],
      ],
      "#8a5a22",
      2.2,
    ),
    Mn(i, 28, 90, 8),
    (i.globalCompositeOperation = "destination-out"),
    (i.fillStyle = "#000"),
    i.beginPath(),
    i.arc(128, 78, 70, 0, 6.2832),
    i.fill(),
    (i.globalCompositeOperation = "source-over"));
}

function v1(i) {
  let e = "#fbf5e6",
    t = "#d8cdb8",
    n = [10, 0, 70, 130];
  (oe(
    i,
    Ye(
      [
        [30, 46],
        [24, 8],
        [36, 4],
        [42, 44],
      ],
      0.4,
    ),
    e,
    { box: n },
  ),
    oe(
      i,
      Ye(
        [
          [50, 44],
          [58, 4],
          [70, 10],
          [60, 48],
        ],
        0.4,
      ),
      e,
      { box: n },
    ),
    oe(
      i,
      Ye(
        [
          [31, 40],
          [28, 14],
          [35, 12],
          [38, 40],
        ],
        0.4,
      ),
      "#f2a3b3",
      { box: n, lo: 0.1 },
    ),
    oe(
      i,
      Ye(
        [
          [53, 40],
          [59, 12],
          [66, 16],
          [58, 42],
        ],
        0.4,
      ),
      "#f2a3b3",
      { box: n, lo: 0.1 },
    ),
    oe(
      i,
      Ye(
        [
          [46, 62],
          [66, 72],
          [70, 96],
          [58, 106],
          [34, 106],
          [22, 96],
          [26, 72],
        ],
        0.5,
      ),
      e,
      { box: n, lo: 0.22 },
    ),
    oe(i, it(34, 110, 9, 14, 0.15), e, { box: n, lo: 0.25 }),
    oe(i, it(58, 110, 9, 14, -0.15), e, { box: n, lo: 0.25 }),
    oe(i, it(34, 121, 9, 6), t, { box: n }),
    oe(i, it(58, 121, 9, 6), t, { box: n }),
    oe(i, it(45, 52, 21, 18), e, { box: n, lo: 0.2 }),
    Yn(i, 37, 50, 3.4),
    Yn(i, 53, 50, 3.4),
    (i.fillStyle = "#e2718a"),
    mt.poly(i, [
      [42, 57],
      [48, 57],
      [45, 61],
    ]),
    i.fill(),
    Ot(
      i,
      [
        [41, 64],
        [45, 62],
        [49, 64],
      ],
      "#8a6a5a",
      1.3,
    ),
    Mn(i, 31, 58, 6),
    Mn(i, 59, 58, 6),
    oe(
      i,
      Ye(
        [
          [28, 68],
          [46, 74],
          [64, 68],
          [64, 76],
          [46, 82],
          [28, 76],
        ],
        0.4,
      ),
      "#b3202f",
      { box: n },
    ),
    oe(
      i,
      Ye(
        [
          [56, 76],
          [66, 78],
          [68, 96],
          [58, 94],
        ],
        0.3,
      ),
      "#b3202f",
      { box: n },
    ),
    Ot(
      i,
      [
        [28, 84],
        [22, 92],
        [30, 98],
      ],
      e,
      7,
    ));
}

function x1(i) {
  let e = "#6a4a6e",
    t = "#c9a98f",
    n = [10, 0, 130, 150];
  (oe(
    i,
    Ye(
      [
        [75, 20],
        [120, 40],
        [132, 100],
        [118, 150],
        [32, 150],
        [18, 100],
        [30, 40],
      ],
      0.5,
    ),
    e,
    { box: n },
  ),
    oe(
      i,
      Ye(
        [
          [34, 44],
          [28, 8],
          [58, 30],
        ],
        0.3,
      ),
      e,
      { box: n },
    ),
    oe(
      i,
      Ye(
        [
          [116, 44],
          [122, 8],
          [92, 30],
        ],
        0.3,
      ),
      e,
      { box: n },
    ),
    oe(
      i,
      Ye(
        [
          [75, 96],
          [104, 110],
          [104, 150],
          [46, 150],
          [46, 110],
        ],
        0.5,
      ),
      t,
      { box: n, lo: 0.15 },
    ),
    (i.fillStyle = "rgba(106,74,110,.5)"));
  for (let s = 0; s < 3; s++)
    for (let r = 0; r < 4 - (s % 2); r++)
      (i.beginPath(), i.arc(56 + r * 13 + (s % 2) * 6.5, 116 + s * 12, 5, 0, Math.PI), i.fill());
  (oe(i, it(52, 68, 25), "#f6ead0", { box: n, lo: 0.12 }),
    oe(i, it(98, 68, 25), "#f6ead0", { box: n, lo: 0.12 }),
    Yn(i, 54, 69, 10.5, [-0.2, -0.3]),
    Yn(i, 96, 69, 10.5, [-0.2, -0.3]),
    oe(
      i,
      Ye(
        [
          [75, 78],
          [84, 90],
          [75, 102],
          [66, 90],
        ],
        0.3,
      ),
      "#e0a23c",
      { box: n, lo: 0.2 },
    ),
    oe(
      i,
      Ye(
        [
          [118, 100],
          [140, 96],
          [144, 128],
          [124, 150],
          [108, 150],
        ],
        0.5,
      ),
      "#573a5c",
      { box: n },
    ));
}

function y1(i) {
  ((i.lineWidth = 4.5),
    mt.ell(i, 52, 68, 27),
    i.stroke(),
    mt.ell(i, 98, 68, 27),
    i.stroke(),
    i.beginPath(),
    i.moveTo(70, 60),
    i.quadraticCurveTo(75, 54, 80, 60),
    i.stroke(),
    (i.lineWidth = 4),
    i.beginPath(),
    i.moveTo(122, 80),
    i.lineTo(136, 112),
    i.stroke());
}

function S1(i) {
  let e = "#8fa3bf",
    t = "#b5a8c9",
    n = [0, 0, 190, 150],
    s = (r, a, o, l) => {
      (i.save(),
        i.translate(r, 0),
        i.scale(a, 1),
        i.translate(0, 0),
        i.rotate(l),
        oe(
          i,
          Ye(
            [
              [0, 62],
              [34, 78],
              [42, 120],
              [30, 150],
              [-30, 150],
              [-40, 118],
              [-30, 78],
            ],
            0.5,
          ),
          o,
          { box: [-45, 20, 90, 130] },
        ),
        oe(i, it(0, 46, 24, 23), o, { box: [-26, 20, 52, 52] }),
        i.save(),
        mt.blob(
          i,
          [
            [-22, 62],
            [0, 70],
            [22, 62],
            [26, 84],
            [0, 92],
            [-26, 84],
          ],
          !0,
          0.5,
        ),
        i.clip(),
        (i.fillStyle = mt.lg(i, -26, 0, 26, 0, ["#4fae9c", "#8b6fc0", "#4fae9c"])),
        (i.globalAlpha = 0.8),
        i.fillRect(-30, 58, 60, 40),
        i.restore(),
        oe(
          i,
          Ye(
            [
              [20, 42],
              [42, 50],
              [20, 56],
            ],
            0.2,
          ),
          "#f0b24a",
          { box: [18, 40, 26, 18] },
        ),
        (i.fillStyle = "#fbf5e6"),
        mt.ell(i, 9, 41, 7.5),
        i.fill(),
        (i.fillStyle = "#e06a3c"),
        mt.ell(i, 10, 41, 5.4),
        i.fill(),
        (i.fillStyle = "#16121c"),
        mt.ell(i, 11, 41, 2.9),
        i.fill(),
        (i.fillStyle = "#fff"),
        mt.ell(i, 12, 39.6, 1),
        i.fill(),
        i.restore());
    };
  (s(58, 1, e, -0.08),
    s(134, -1, t, -0.1),
    i.save(),
    i.translate(96, 112),
    i.rotate(-0.06),
    oe(i, An(-27, -24, 54, 46, 4), "#fbf5e6", { box: [-27, -24, 54, 46], lo: 0.12 }),
    (i.fillStyle = "#b3202f"),
    (i.font = `34px ${Pi.fat}`),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"),
    i.fillText("10", 0, 1),
    i.restore());
}
