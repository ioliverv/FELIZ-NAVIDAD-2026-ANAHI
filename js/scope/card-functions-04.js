function $l(i, e = {}) {
  let t = e.sp || "bear",
    n = e.fur || "#8b5a3a",
    s = e.belly || "#ecd6b4",
    r = e.dark || "#3a2a26",
    a = "#f2a3b3",
    o = e.part || "all",
    l = e.arms || "down",
    c = [8, 0, 144, 240],
    f = e.paw || (t === "penguin" || t === "goose" || t === "chick" || t === "stork" ? n : r);
  if (o !== "head") {
    (t === "fox" &&
      (oe(
        i,
        Ye([
          [104, 196],
          [140, 186],
          [154, 148],
          [146, 118],
          [130, 142],
          [118, 172],
        ]),
        n,
        { box: c },
      ),
      oe(
        i,
        Ye([
          [146, 118],
          [152, 146],
          [138, 150],
          [132, 136],
        ]),
        "#fbf0dc",
        { box: c },
      )),
      t === "squirrel" &&
        oe(
          i,
          Ye([
            [104, 204],
            [142, 196],
            [156, 150],
            [144, 108],
            [118, 104],
            [112, 126],
            [130, 134],
            [128, 164],
            [110, 184],
          ]),
          n,
          { box: c },
        ),
      t === "cat" &&
        Ot(
          i,
          [
            [110, 204],
            [136, 200],
            [142, 172],
            [132, 158],
          ],
          n,
          9,
        ),
      t === "mouse" &&
        Ot(
          i,
          [
            [108, 212],
            [128, 216],
            [136, 204],
            [146, 210],
          ],
          a,
          4,
        ),
      t === "rabbit" && oe(i, it(114, 198, 11), "#ffffff", { box: c }));
    let h = t === "penguin" || t === "goose" || t === "chick" || t === "stork" ? "#f0a23a" : r;
    if (t === "stork") {
      ((i.strokeStyle = h), (i.lineWidth = 5));
      for (let p of [68, 92]) (i.beginPath(), i.moveTo(p, 196), i.lineTo(p, 228), i.stroke());
    }
    (oe(i, it(62, 226, 17, 8), h, { box: c }), oe(i, it(98, 226, 17, 8), h, { box: c }));
    let u = t === "stork" ? -22 : 0;
    if (
      (oe(
        i,
        Ye([
          [80, 112],
          [112, 126],
          [121, 172],
          [108, 216 + u],
          [52, 216 + u],
          [39, 172],
          [48, 126],
        ]),
        n,
        { box: c },
      ),
      t === "hedgehog")
    ) {
      i.fillStyle = r;
      for (let p = 0; p < 9; p++) {
        let g = Math.PI * (1.05 + p * 0.11),
          T = 80 + Math.cos(g) * 44,
          M = 168 + Math.sin(g) * 56;
        (Kn.poly(i, [
          [T - 9, M + 8],
          [T + Math.cos(g) * 16, M + Math.sin(g) * 16],
          [T + 9, M + 8],
        ]),
          i.fill());
      }
    }
    if (
      (oe(i, it(80, 174 + u / 2, t === "penguin" ? 31 : 25, t === "penguin" ? 38 : 31 + u / 2), s, {
        box: c,
        lo: 0.12,
      }),
      e.vest)
    ) {
      (oe(
        i,
        Ye(
          [
            [50, 126],
            [74, 146],
            [70, 206],
            [50, 200],
            [41, 172],
          ],
          0.35,
        ),
        e.vest,
        { box: c },
      ),
        oe(
          i,
          Ye(
            [
              [110, 126],
              [86, 146],
              [90, 206],
              [110, 200],
              [119, 172],
            ],
            0.35,
          ),
          e.vest,
          { box: c },
        ),
        (i.fillStyle = "#ffe3a0"));
      for (let p of [166, 184]) (Kn.ell(i, 72, p, 3), i.fill());
    }
    let d = (p) => {
        Ot(i, p, n, 18);
        let g = p[p.length - 1];
        oe(i, it(g[0], g[1], 10.5), f, { box: [g[0] - 11, g[1] - 11, 22, 22] });
      },
      m = {
        down: [
          [52, 132],
          [36, 158],
          [42, 184],
        ],
        up: [
          [52, 132],
          [28, 110],
          [22, 80],
        ],
        hold: [
          [52, 134],
          [46, 160],
          [66, 170],
        ],
        hip: [
          [52, 132],
          [30, 152],
          [46, 174],
        ],
        wave: [
          [52, 132],
          [36, 158],
          [42, 184],
        ],
      }[l],
      y = {
        down: [
          [108, 132],
          [124, 158],
          [118, 184],
        ],
        up: [
          [108, 132],
          [132, 110],
          [138, 80],
        ],
        hold: [
          [108, 134],
          [114, 160],
          [94, 170],
        ],
        hip: [
          [108, 132],
          [130, 152],
          [114, 174],
        ],
        wave: [
          [108, 132],
          [134, 112],
          [142, 78],
        ],
      }[l];
    (d(m),
      d(y),
      e.scarf &&
        (oe(
          i,
          Ye(
            [
              [50, 116],
              [80, 128],
              [110, 116],
              [112, 130],
              [80, 142],
              [48, 130],
            ],
            0.4,
          ),
          e.scarf,
          { box: c },
        ),
        oe(
          i,
          Ye(
            [
              [98, 132],
              [112, 134],
              [116, 166],
              [102, 164],
            ],
            0.3,
          ),
          e.scarf,
          { box: c },
        )));
  }
  if (o !== "body") {
    let d = (p, g, T, M, x, D = 0) =>
      oe(
        i,
        Ye(
          [
            [p - T / 2, g],
            [p + D, g - M],
            [p + T / 2, g],
          ],
          0.15,
        ),
        x,
        { box: c },
      );
    if (t === "bear" || t === "hedgehog" || t === "squirrel") {
      let p = t === "bear" ? 16 : 11;
      for (let g of [-1, 1])
        (oe(i, it(80 + g * 32, 56, p), n, { box: c }),
          oe(i, it(80 + g * 32, 57, p * 0.55), t === "bear" ? s : a, { box: c }));
    }
    if (t === "squirrel") for (let p of [-1, 1]) d(80 + p * 32, 50, 10, 14, n);
    if (t === "mouse")
      for (let p of [-1, 1])
        (oe(i, it(80 + p * 36, 60, 22), n, { box: c }),
          oe(i, it(80 + p * 36, 60, 13), a, { box: c }));
    if (t === "rabbit")
      for (let p of [-1, 1])
        (oe(
          i,
          Ye(
            [
              [80 + p * 10, 60],
              [80 + p * 14, 2],
              [80 + p * 30, 4],
              [80 + p * 30, 62],
            ],
            0.5,
          ),
          n,
          { box: c },
        ),
          oe(
            i,
            Ye(
              [
                [80 + p * 15, 56],
                [80 + p * 18, 14],
                [80 + p * 26, 16],
                [80 + p * 26, 56],
              ],
              0.5,
            ),
            a,
            { box: c },
          ));
    if (t === "cat" || t === "fox")
      for (let p of [-1, 1])
        (d(80 + p * 26, 66, 30, 36, n, p * 6),
          d(80 + p * 26, 64, 16, 22, t === "fox" ? r : a, p * 5));
    if (t === "dog")
      for (let p of [-1, 1]) oe(i, it(80 + p * 38, 82, 12, 26, p * 0.25), r, { box: c });
    if (t === "goat")
      for (let p of [-1, 1])
        (Ot(
          i,
          [
            [80 + p * 14, 56],
            [80 + p * 26, 30],
            [80 + p * 44, 28],
          ],
          "#e9dcc0",
          9,
        ),
          oe(i, it(80 + p * 42, 78, 16, 8, p * -0.3), n, { box: c }));
    if (t === "owl") for (let p of [-1, 1]) d(80 + p * 26, 62, 22, 26, n, p * 8);
    if (t === "yeti") {
      i.fillStyle = n;
      for (let p = 0; p < 14; p++) {
        let g = (p / 14) * 6.283;
        (Kn.ell(i, 80 + Math.cos(g) * 36, 86 + Math.sin(g) * 33, 12), i.fill());
      }
    }
    if (
      (t === "chick" &&
        Ot(
          i,
          [
            [76, 52],
            [80, 38],
            [86, 50],
          ],
          n,
          5,
        ),
      oe(i, it(80, 86, t === "mouse" ? 34 : 38, t === "rabbit" ? 33 : 35), n, { box: c }),
      t === "hedgehog")
    ) {
      i.fillStyle = r;
      for (let p = 0; p < 9; p++) {
        let g = Math.PI * (1.08 + p * 0.105),
          T = 80 + Math.cos(g) * 34,
          M = 86 + Math.sin(g) * 31;
        (Kn.poly(i, [
          [T - 8, M + 6],
          [T + Math.cos(g) * 15, M + Math.sin(g) * 15],
          [T + 8, M + 6],
        ]),
          i.fill());
      }
      oe(i, it(80, 90, 30, 27), s, { box: c, lo: 0.1 });
    }
    if (
      (t === "penguin" &&
        oe(
          i,
          Ye(
            [
              [80, 74],
              [96, 62],
              [110, 80],
              [104, 108],
              [80, 116],
              [56, 108],
              [50, 80],
              [64, 62],
            ],
            0.5,
          ),
          "#ffffff",
          { box: c, lo: 0.08 },
        ),
      t === "fox")
    )
      for (let p of [-1, 1])
        oe(
          i,
          Ye(
            [
              [80 + p * 38, 88],
              [80 + p * 14, 88],
              [80 + p * 2, 104],
              [80, 120],
              [80 + p * 22, 112],
            ],
            0.4,
          ),
          "#fbf0dc",
          { box: c, lo: 0.08 },
        );
    if ((t === "yeti" && oe(i, it(80, 90, 26, 24), "#a8c4dc", { box: c, lo: 0.1 }), t === "owl"))
      for (let p of [-1, 1]) oe(i, it(80 + p * 15, 84, 16), s, { box: c, lo: 0.08 });
    (["bear", "dog", "cat", "mouse", "rabbit", "squirrel", "goat"].includes(t) &&
      oe(
        i,
        it(80, 100, t === "goat" ? 17 : 15, t === "goat" ? 14 : 11),
        t === "goat" ? "#f3e7d2" : s,
        { box: c, lo: 0.08 },
      ),
      t === "goat" &&
        oe(
          i,
          Ye(
            [
              [72, 114],
              [88, 114],
              [80, 136],
            ],
            0.3,
          ),
          "#f3e7d2",
          { box: c },
        ));
    let m = 83,
      y = 15;
    if (e.face === "happy")
      for (let p of [-1, 1])
        Ot(
          i,
          [
            [80 + p * y - 6, m + 2],
            [80 + p * y, m - 4],
            [80 + p * y + 6, m + 2],
          ],
          "#221a1c",
          3,
        );
    else
      for (let p of [-1, 1]) Yn(i, 80 + p * y, m, e.face === "wow" ? 6.4 : t === "owl" ? 7 : 5.2);
    if (t === "penguin" || t === "chick" || t === "owl")
      oe(
        i,
        Ye(
          [
            [72, 94],
            [88, 94],
            [80, 106],
          ],
          0.2,
        ),
        "#f0a23a",
        { box: c, lo: 0.1 },
      );
    else if (t === "goose")
      oe(
        i,
        Ye(
          [
            [65, 94],
            [80, 88],
            [95, 94],
            [90, 106],
            [70, 106],
          ],
          0.5,
        ),
        "#f0a23a",
        { box: c, lo: 0.1 },
      );
    else if (t === "stork")
      oe(
        i,
        Ye(
          [
            [72, 92],
            [88, 92],
            [82, 148],
            [78, 148],
          ],
          0.1,
        ),
        "#e8792e",
        { box: c, lo: 0.1 },
      );
    else {
      let p = t === "fox" ? 112 : 95;
      if (
        (oe(
          i,
          it(80, p, t === "bear" || t === "dog" ? 7 : 4.6, t === "bear" || t === "dog" ? 5 : 3.6),
          t === "rabbit" || t === "mouse" ? "#e2718a" : "#2a1a18",
          { box: c, hi: 0.5 },
        ),
        t !== "fox" &&
          (e.face === "wow"
            ? oe(i, it(80, p + 11, 4, 5), "#2a1a18", { box: c })
            : Ot(
                i,
                [
                  [73, p + 8],
                  [80, p + 12],
                  [87, p + 8],
                ],
                "#2a1a18",
                1.9,
              )),
        t === "cat" || t === "mouse" || t === "rabbit")
      ) {
        ((i.strokeStyle = "rgba(40,30,40,.45)"), (i.lineWidth = 1));
        for (let g of [-1, 1])
          for (let T of [-3, 3])
            (i.beginPath(),
              i.moveTo(80 + g * 14, p + 4),
              i.lineTo(80 + g * 34, p + 4 + T),
              i.stroke());
      }
      (t === "squirrel" || t === "rabbit") &&
        ((i.fillStyle = "#fff"), i.fillRect(80 - 3.5, p + 9, 7, 6));
    }
    (Mn(i, 55, 98, 9), Mn(i, 105, 98, 9));
  }
}

function Zi(i, e = 1) {
  let t = new pt(),
    n = i.thick ?? 0.045,
    s = i.bw ?? 1,
    r = i.bh ?? 1,
    a = i.hs ?? 1,
    o = se({
      w: 1.6,
      h: 2.4,
      res: i.res ?? 2.2,
      thick: n,
      edge: "#fff6e6",
      draw: (f) => {
        ($l(f, { ...i, part: "body" }), i.extra && i.extra(f, "body"));
      },
    }),
    l = se({
      w: 1.6,
      h: 2.4,
      res: i.res ?? 2.2,
      thick: n,
      edge: "#fff6e6",
      draw: (f) => {
        ($l(f, { ...i, part: "head" }), i.extra && i.extra(f, "head"));
      },
      foil: i.foil,
    });
  (o.scale.set(s, r, 1), o.position.set(0, -0.08 * r, 0), l.position.set(0, -0.08 - 1.2, n + 0.05));
  let c = new pt();
  return (
    c.position.set(0, 1.2 + (r - 1) * 1.12, 0),
    c.scale.set(a, a, 1),
    c.add(l),
    t.add(o, c),
    t.scale.setScalar(e),
    (t.userData.head = c),
    (t.userData.body = o),
    t
  );
}

function Gi(i, e, t = 9071176, n = 0.012, s = 20) {
  let r = new To(new yo(e.map((o) => new N(o[0], o[1], o[2] || 0))), s, n, 5, !1);
  r.setAttribute("guv", new Mt(new Float32Array(r.attributes.position.count * 2), 2));
  let a = new kt(r, ei({ color: t }));
  return ((a.castShadow = !0), i.add(a), a);
}

function cr({
  w: i = 10,
  h: e = 7,
  cx: t,
  cy: n,
  rx: s,
  ry: r,
  puff: a = 50,
  n: o = 16,
  seed: l = 1,
  face: c,
  thick: f = 0.05,
  res: h = 1.25,
  edge: u,
  out: d = 0.3,
}) {
  return se({
    w: i,
    h: e,
    anchor: "center",
    res: h,
    thick: f,
    face: c,
    edge: u ?? _n(c, 0.5),
    draw(m, y, p) {
      ((m.fillStyle = "#000"),
        m.fillRect(0, 0, y, p),
        (m.globalCompositeOperation = "destination-out"),
        Kn.ell(m, t, n, s, r),
        m.fill(),
        (m.globalCompositeOperation = "source-over"));
      let g = Nt(l);
      for (let T = 0; T < o; T++) {
        let M = ((T + g() * 0.4) / o) * 6.2832,
          x = a * (0.8 + g() * 0.5);
        (Kn.ell(m, t + Math.cos(M) * (s + x * d), n + Math.sin(M) * (r + x * d), x), m.fill());
      }
    },
  });
}

function Ei({
  w: i,
  h: e,
  color: t,
  kind: n = "cloud",
  seed: s = 1,
  thick: r = 0.03,
  res: a = 1.4,
  edge: o,
  n: l,
  skew: c = 0,
  print: f,
  foil: h,
}) {
  return se({
    w: i,
    h: e,
    res: a,
    thick: r,
    edge: o ?? _n(t, 0.6),
    ...(f ? {} : { face: t }),
    foil: h,
    draw(u, d, m) {
      u.fillStyle = f ? t : "#000";
      let y = Nt(s);
      if (n === "hill")
        (u.beginPath(),
          u.moveTo(4, m),
          u.bezierCurveTo(d * (0.12 + c), m * 0.1, d * (0.3 + c), 4, d * (0.5 + c), 6),
          u.bezierCurveTo(d * (0.74 + c), 8, d * 0.9, m * 0.3, d - 4, m),
          u.closePath(),
          u.fill());
      else if (n === "crown") {
        let p = l ?? 12;
        (u.beginPath(), u.ellipse(d / 2, m / 2, d * 0.36, m * 0.36, 0, 0, 7), u.fill());
        for (let g = 0; g < p; g++) {
          let T = (6.2832 * (g + y() * 0.3)) / p,
            M = Math.min(d, m) * (0.17 + y() * 0.07);
          (Kn.ell(
            u,
            d / 2 + Math.cos(T) * (d / 2 - M - 3),
            m / 2 + Math.sin(T) * (m / 2 - M - 3),
            M,
          ),
            u.fill());
        }
      } else {
        let p = l ?? Math.max(6, Math.round(i * 2.6)),
          g = n === "bush" ? 0.13 : 0.17;
        (u.beginPath(),
          u.ellipse(d / 2, m, d / 2 - d * g * 0.8, m - d * g * 0.8, 0, Math.PI, 0),
          u.fill());
        for (let T = 0; T <= p; T++) {
          let M = (Math.PI * T) / p,
            x = Math.min(m * 0.46, d * g * (0.7 + y() * 0.5));
          (Kn.ell(
            u,
            d / 2 - Math.cos(M) * (d / 2 - x - 3),
            m - Math.sin(M) * (m - x - 3) + (T === 0 || T === p ? -x * 0.1 : 0),
            x,
          ),
            u.fill());
        }
        u.fillRect(d * 0.08, m - 6, d * 0.84, 6);
      }
      f && (u.save(), (u.globalCompositeOperation = "source-atop"), f(u, d, m), u.restore());
    },
  });
}

function p0({
  w: i,
  h: e,
  text: t,
  px: n,
  font: s,
  sp: r = 4,
  max: a,
  x0: o,
  yOf: l,
  mat: c,
  face: f,
  thick: h = 0.05,
  res: u = 2.6,
  edge: d = "gilt",
  rot: m = !0,
}) {
  return se({
    w: i,
    h: e,
    res: u,
    thick: h,
    face: f ?? 0,
    mat: c,
    edge: d,
    tol: 0.25,
    draw(y) {
      ((y.fillStyle = "#000"),
        (y.textBaseline = "alphabetic"),
        (y.textAlign = "center"),
        ji(y, t, n, s, r, a ?? i * 100 - 20));
      let p = [...t],
        g = p.map((x) => y.measureText(x).width),
        T = g.reduce((x, D) => x + D, 0) + r * (p.length - 1),
        M = (o ?? i * 50) - T / 2;
      p.forEach((x, D) => {
        let R = M + g[D] / 2,
          C = l(R),
          v = m ? Math.atan((l(R + 4) - l(R - 4)) / 8) : 0;
        (y.save(),
          y.translate(R, C),
          y.rotate(v),
          y.fillText(x, 0, 0),
          y.restore(),
          (M += g[D] + r));
      });
    },
  });
}

function ji(i, e, t, n, s, r, a = "") {
  i.font = `${a}${t}px ${n}`;
  let o = [...e].reduce((l, c) => l + i.measureText(c).width, 0) + s * (e.length - 1);
  o > r && (i.font = `${a}${(t * r) / o}px ${n}`);
}

function au({
  w: i,
  h: e,
  lines: t,
  font: n,
  mat: s,
  thick: r = 0.07,
  res: a = 2.6,
  edge: o = "gilt",
}) {
  return se({
    w: i,
    h: e,
    res: a,
    thick: r,
    face: 0,
    mat: s,
    edge: o,
    tol: 0.25,
    draw(l) {
      ((l.fillStyle = "#000"), (l.textAlign = "center"), (l.textBaseline = "alphabetic"));
      for (let c of t)
        (ji(l, c.t, c.px, c.font || n, c.sp ?? 4, c.max ?? i * 100 - 20),
          Ht(l, c.t, c.x ?? i * 50, c.y, c.sp ?? 4));
    },
  });
}

function ec({
  text: i,
  w: e = 5.6,
  fill: t = "#fbf2dc",
  dark: n = "#d9c39a",
  ink: s = "#a51c2c",
  font: r = '600 15px "Josefin Sans", sans-serif',
  sp: a = 2.3,
  sag: o = 26,
}) {
  let l = e * 100,
    c = l / 2;
  return se({
    w: e,
    h: 0.78,
    res: 2.6,
    thick: 0.02,
    edge: "#fff9ea",
    draw(f) {
      let h = (g) => 10 + Math.pow((g - c) / c, 2) * o;
      ((f.fillStyle = n),
        Kn.poly(f, [
          [0, h(0) + 12],
          [44, h(44) + 8],
          [44, h(44) + 44],
          [0, h(0) + 50],
          [16, h(0) + 30],
        ]),
        f.fill(),
        Kn.poly(f, [
          [l, h(l) + 12],
          [l - 44, h(l - 44) + 8],
          [l - 44, h(l - 44) + 44],
          [l, h(l) + 50],
          [l - 16, h(l) + 30],
        ]),
        f.fill(),
        f.beginPath());
      for (let g = 30; g <= l - 30; g += 14) g === 30 ? f.moveTo(g, h(g)) : f.lineTo(g, h(g));
      for (let g = l - 30; g >= 30; g -= 14) f.lineTo(g, h(g) + 38);
      (f.closePath(),
        (f.fillStyle = t),
        f.fill(),
        (f.fillStyle = s),
        (f.font = r),
        (f.textBaseline = "middle"));
      let u = [...i],
        d = u.map((g) => f.measureText(g).width),
        m = d.reduce((g, T) => g + T, 0) + a * (u.length - 1),
        y = Math.min(1, (l - 110) / m),
        p = c - (m * y) / 2;
      u.forEach((g, T) => {
        let M = p + (d[T] * y) / 2,
          x = ((2 * (M - c)) / (c * c)) * o;
        (f.save(),
          f.translate(M, h(M) + 20.5),
          f.rotate(Math.atan(x)),
          f.scale(y, 1),
          (f.textAlign = "center"),
          f.fillText(g, 0, 0),
          f.restore(),
          (p += (d[T] + a) * y));
      });
    },
  });
}

function fr({
  w: i,
  h: e,
  color: t,
  seed: n = 1,
  dip: s = 0.4,
  kind: r = "cloud",
  thick: a = 0.045,
  res: o = 1.2,
  edge: l,
  foil: c,
  print: f,
}) {
  return se({
    w: i,
    h: e,
    res: o,
    thick: a,
    edge: l ?? _n(t, 0.6),
    ...(f ? {} : { face: t }),
    draw(h, u, d) {
      let m = Nt(n),
        y = (g) => {
          let T = Math.abs(g / u - 0.5) * 2;
          return d - d * (s + (1 - s) * Math.pow(T, 1.5)) + 30;
        };
      (h.beginPath(), h.moveTo(-20, d), h.lineTo(-20, y(0)));
      let p = -20;
      if (r === "cloud" || r === "bush")
        for (; p < u + 20; ) {
          let g = (r === "bush" ? 22 : 34) + m() * (r === "bush" ? 26 : 44),
            T = p + g;
          (h.arc(T, y(T) + g * 0.25, g, Math.PI, 0),
            (p += g * 2 * (0.72 + m() * 0.1)),
            h.lineTo(p, y(p) + 20));
        }
      else if (r === "hill") {
        let g = m() * 6,
          T = m() * 6;
        for (p = -20; p <= u + 20; p += 12)
          h.lineTo(
            p,
            y(p) + Math.sin(p * 0.011 + g) * d * 0.12 + Math.sin(p * 0.027 + T) * d * 0.05,
          );
      } else if (r === "peak")
        for (; p < u + 20; ) {
          let g = 70 + m() * 110,
            T = 30 + m() * 80;
          (h.lineTo(p + g * 0.5, y(p + g * 0.5) - T),
            h.lineTo(p + g * 0.62, y(p + g * 0.5) - T * 0.7),
            h.lineTo(p + g, y(p + g) + 10),
            (p += g));
        }
      else if (r === "pine")
        for (; p < u + 20; ) {
          let g = 34 + m() * 30,
            T = 50 + m() * 70,
            M = y(p + g / 2) + 30;
          h.lineTo(p, M);
          for (let x = 0; x < 3; x++)
            (h.lineTo(p + g * (0.5 - 0.5 * (1 - x / 3) + 0.12), M - (T * (x + 1)) / 3 + 8),
              h.lineTo(p + g * (0.5 - 0.32 * (1 - (x + 1) / 3)), M - (T * (x + 1)) / 3));
          h.lineTo(p + g / 2, M - T - 12);
          for (let x = 2; x >= 0; x--)
            (h.lineTo(p + g * (0.5 + 0.32 * (1 - (x + 1) / 3)), M - (T * (x + 1)) / 3),
              h.lineTo(p + g * (0.5 + 0.5 * (1 - x / 3) - 0.12), M - (T * (x + 1)) / 3 + 8));
          (h.lineTo(p + g, M), (p += g * 0.9));
        }
      (h.lineTo(u + 20, d),
        h.closePath(),
        (h.fillStyle = f ? t : "#000"),
        h.fill(),
        f && (h.save(), h.clip(), f(h, u, d), h.restore()));
    },
    foil: c,
  });
}

function VE(i, e, t, n, s, r = 15327436) {
  let a = new kt(new _s(0.007, 0.007, n - t, 5), ei({ color: r }));
  return (
    a.geometry.setAttribute(
      "guv",
      new Mt(new Float32Array(a.geometry.attributes.position.count * 2), 2),
    ),
    a.position.set(e, (t + n) / 2, s),
    (a.castShadow = !0),
    i.add(a),
    a
  );
}

function Ca(i, e, t, n) {
  (i.save(), i.scale(e, e), (i.fillStyle = n.paper || "#fcf6e8"), i.fillRect(0, 0, 2e3, 880));
  let s = (a, o, l, c) => {
    ((i.strokeStyle = "rgba(90,60,30,.14)"),
      (i.lineWidth = 2.2),
      i.beginPath(),
      i.moveTo(a, o),
      i.lineTo(l, c),
      i.stroke(),
      (i.strokeStyle = "rgba(255,255,255,.5)"),
      (i.lineWidth = 1.2),
      i.beginPath(),
      i.moveTo(a + 2, o + 2),
      i.lineTo(l + 2, c + 2),
      i.stroke());
  };
  (s(500, 0, 500, 880),
    s(1500, 0, 1500, 880),
    s(0, 440, 2e3, 440),
    (i.strokeStyle = n.line),
    (i.lineWidth = 3),
    Kn.rr(i, 20, 20, 1960, 840, 16),
    i.stroke(),
    (i.lineWidth = 1),
    Kn.rr(i, 29, 29, 1942, 822, 11),
    i.stroke(),
    (i.textAlign = "center"),
    (i.textBaseline = "middle"),
    (i.fillStyle = n.titleInk || n.line),
    (i.font = `${n.pre || ""}${n.px || 54}px ${n.font}`));
  let r = Ht(i, n.title, 1e3, 84, n.sp ?? 8);
  i.fillStyle = n.accent || n.line;
  for (let a of [-1, 1])
    for (let o = 0; o < 3; o++)
      (
        n.mark ||
        ((l, c, f, h) => {
          (Kn.star(l, c, f, h), l.fill());
        })
      )(i, 1e3 + a * (r / 2 + 44 + o * 36), 82, 13 - o * 3, a);
  ((i.fillStyle = n.ink || "#3a3050"),
    (i.font = 'italic 500 22px "Playfair Display", Georgia, serif'),
    i.fillText(n.sub, 1e3, 134),
    n.extra && n.extra(i),
    i.restore(),
    t &&
      (t.save(),
      t.scale(e / 2, e / 2),
      (t.fillStyle = "rgb(128,226,0)"),
      t.fillRect(0, 0, 2e3, 880),
      t.restore()));
}

function WE({
  w: i = 10,
  h: e = 7,
  hole: t,
  face: n,
  edge: s = 16183264,
  thick: r = 0.045,
  res: a = 1.25,
  print: o,
  foil: l,
  deboss: c,
  bump: f,
}) {
  return se({
    w: i,
    h: e,
    anchor: "center",
    res: a,
    thick: r,
    edge: s,
    bump: f,
    ...(o ? {} : { face: n }),
    draw(h, u, d) {
      (h.beginPath(),
        h.rect(0, 0, u, d),
        t(h),
        o
          ? (h.save(), h.clip("evenodd"), o(h, u, d), h.restore())
          : ((h.fillStyle = "#000"), h.fill("evenodd")));
    },
    foil: l,
    deboss: c,
  });
}

function ou(i, e, t) {
  let n = i / 2,
    s = i / 2 - 6,
    r = s + 6,
    a = e - 10,
    o = i * 0.13,
    l = [];
  for (let d = 0; d <= 12; d++) {
    let m = ((d / 12) * Math.PI) / 2;
    l.push([n + t * s * Math.sin(m), r - s * Math.cos(m)]);
  }
  let c = [n + t * s, r],
    f = [n + t * s, r + (a - r) * 0.45],
    h = [n + t * (o + (s - o) * 0.3), a - (a - r) * 0.3],
    u = [n + t * o, a];
  for (let d = 1; d <= 12; d++) {
    let m = d / 12,
      y = 1 - m;
    l.push([
      y * y * y * c[0] + 3 * y * y * m * f[0] + 3 * y * m * m * h[0] + m * m * m * u[0],
      y * y * y * c[1] + 3 * y * y * m * f[1] + 3 * y * m * m * h[1] + m * m * m * u[1],
    ]);
  }
  return l;
}

function ic(i, e, t, n) {
  let s = ou(e, t, lu(n)),
    r = ou(e, t, lu(n + 1)).reverse();
  (i.beginPath(),
    s.concat(r).forEach((a, o) => (o ? i.lineTo(a[0], a[1]) : i.moveTo(a[0], a[1]))),
    i.closePath());
}

function v0(i, e, t) {
  let n = ou(e, t, -1),
    s = ou(e, t, 1).reverse();
  (i.beginPath(),
    n.concat(s).forEach((r, a) => (a ? i.lineTo(r[0], r[1]) : i.moveTo(r[0], r[1]))),
    i.closePath());
}

function XE(i, e, t) {
  let n = e / 2 - 6;
  i.beginPath();
  for (let s = 0; s <= e; s += 6) i.lineTo(s, x0(e, s));
  for (let s = e; s >= 0; s -= 6) i.lineTo(s, x0(e, s) + t);
  i.closePath();
}

function b1(i, e, t, n) {
  for (let s = 0; s < fu; s++) {
    if (n && !n(s)) continue;
    let r = Math.abs((lu(s) + lu(s + 1)) / 2);
    (ic(i, e, t, s), (i.fillStyle = `rgba(20,10,60,${0.02 + r * r * 0.2})`), i.fill());
  }
}

function C1(i, e, t, n = {}) {
  let s = new pt(),
    r = n.thick ?? 0.05,
    a = n.res ?? 2,
    o = i * 100,
    l = e * 100,
    c = o / 2 - 6,
    f = se({
      w: i,
      h: e,
      res: a,
      thick: r,
      edge: "#ffffff",
      draw(d) {
        (v0(d, o, l), (d.fillStyle = t[0]), d.fill());
        for (let m of [2, 6]) (ic(d, o, l, m), (d.fillStyle = t[2]), d.fill());
        b1(d, o, l);
      },
    }),
    h = se({
      w: i,
      h: e,
      res: a,
      thick: r * 0.7,
      edge: "#ffffff",
      draw(d) {
        for (let m = 1; m < fu; m += 2) (ic(d, o, l, m), (d.fillStyle = t[1]), d.fill());
        b1(d, o, l, (m) => m % 2);
      },
    });
  h.position.z = r + 0.012;
  let u = se({
    w: i,
    h: e,
    res: a,
    thick: r * 0.7,
    edge: "gilt",
    draw(d) {
      (d.save(),
        v0(d, o, l),
        d.clip(),
        XE(d, o, c * 0.2),
        (d.fillStyle = Qe.navy),
        d.fill(),
        d.restore(),
        (d.fillStyle = Qe.navy),
        lt.rr(d, o / 2 - o * 0.15, l - 20, o * 0.3, 18, 5),
        d.fill(),
        (d.fillStyle = t[2]),
        lt.ell(d, o / 2, 9, o * 0.07, 7),
        d.fill());
    },
    foil(d) {
      for (let m = 0; m < 7; m++) {
        let y = o / 2 + c * Math.sin(((-66 + m * 22) * Math.PI) / 180);
        (lt.star(d, y, x0(o, y) + c * 0.1, c * 0.062), d.fill());
      }
      d.fillRect(o / 2 - o * 0.15, l - 14, o * 0.3, 3);
    },
  });
  return ((u.position.z = r * 1.7 + 0.03), s.add(f, h, u), (s.userData = { w: i, h: e }), s);
}

function R1(i, e, t = 3) {
  return se({
    w: i,
    h: e,
    res: t,
    thick: 0.05,
    edge: "#f3dcb8",
    draw(n, s, r) {
      (oe(
        n,
        Ye(
          [
            [s * 0.04, r * 0.14],
            [s * 0.96, r * 0.14],
            [s * 0.86, r * 0.96],
            [s * 0.14, r * 0.96],
          ],
          0.12,
        ),
        "#c4935a",
        { box: [0, 0, s, r] },
      ),
        n.save(),
        lt.blob(
          n,
          [
            [s * 0.04, r * 0.14],
            [s * 0.96, r * 0.14],
            [s * 0.86, r * 0.96],
            [s * 0.14, r * 0.96],
          ],
          !0,
          0.12,
        ),
        n.clip(),
        (n.strokeStyle = "rgba(96,58,22,.55)"),
        (n.lineWidth = r * 0.02));
      for (let a = 1; a < 7; a++)
        (n.beginPath(),
          n.moveTo(0, r * (0.14 + a * 0.12)),
          n.lineTo(s, r * (0.14 + a * 0.12)),
          n.stroke());
      ((n.strokeStyle = "rgba(255,236,200,.45)"), (n.lineWidth = s * 0.012));
      for (let a = 0; a < 12; a++)
        (n.beginPath(),
          n.moveTo((s * (a + 0.5)) / 12, r * 0.14),
          n.lineTo(s * (0.14 + ((a + 0.5) / 12) * 0.72), r),
          n.stroke());
      (n.restore(), (n.fillStyle = Qe.red), lt.rr(n, 0, r * 0.04, s, r * 0.16, r * 0.07), n.fill());
    },
    foil(n, s, r) {
      n.fillRect(s * 0.04, r * 0.17, s * 0.92, r * 0.02);
    },
  });
}

function cu(i, e, t, n) {
  let s = e,
    r = t * 0.76;
  (v0(i, s, r), (i.fillStyle = n[0]), i.fill());
  for (let a = 1; a < fu; a += 2) (ic(i, s, r, a), (i.fillStyle = n[1]), i.fill());
  for (let a of [2, 6]) (ic(i, s, r, a), (i.fillStyle = n[2]), i.fill());
  ((i.strokeStyle = "#8a6a48"), (i.lineWidth = Math.max(1.2, e * 0.014)));
  for (let a of [-1, 1])
    (i.beginPath(),
      i.moveTo(e / 2 + a * e * 0.12, r - 8),
      i.lineTo(e / 2 + a * e * 0.1, t * 0.88),
      i.stroke());
  ((i.fillStyle = "#b98a4e"),
    lt.rr(i, e / 2 - e * 0.12, t * 0.87, e * 0.24, t * 0.12, 3),
    i.fill(),
    (i.fillStyle = Qe.red),
    i.fillRect(e / 2 - e * 0.13, t * 0.86, e * 0.26, t * 0.025));
}

function D1(i, e) {
  let t = new pt(),
    n = i * 2.9,
    s = n * 100,
    r = s / 2,
    a = se({
      w: n,
      h: n,
      anchor: "center",
      res: 2,
      thick: 0.03,
      face: "#f5bd4a",
      edge: "#fff3c8",
      draw(c) {
        ((c.fillStyle = "#000"), lt.star(c, r, r, r - 3, i * 100 * 1.08, 14), c.fill());
      },
    }),
    o = se({
      w: n,
      h: n,
      anchor: "center",
      res: 2,
      thick: 0.03,
      face: "#ffd86b",
      edge: "#fff3c8",
      draw(c) {
        ((c.fillStyle = "#000"),
          lt.star(c, r, r, r * 0.84, i * 100 * 1.04, 14, Math.PI / 14 - Math.PI / 2),
          c.fill());
      },
    });
  o.position.z = 0.035;
  let l = se({
    w: n,
    h: n,
    anchor: "center",
    res: 2.4,
    thick: 0.04,
    edge: "#fff7d8",
    draw(c) {
      let f = i * 100;
      ((c.fillStyle = "#ffe58a"),
        lt.ell(c, r, r, f),
        c.fill(),
        Ot(
          c,
          [
            [r - f * 0.46, r - f * 0.1],
            [r - f * 0.3, r - f * 0.26],
            [r - f * 0.14, r - f * 0.1],
          ],
          "#b8791c",
          f * 0.07,
        ),
        Ot(
          c,
          [
            [r + f * 0.14, r - f * 0.1],
            [r + f * 0.3, r - f * 0.26],
            [r + f * 0.46, r - f * 0.1],
          ],
          "#b8791c",
          f * 0.07,
        ),
        Ot(
          c,
          [
            [r - f * 0.3, r + f * 0.22],
            [r, r + f * 0.46],
            [r + f * 0.3, r + f * 0.22],
          ],
          "#b8791c",
          f * 0.07,
        ),
        (c.fillStyle = "rgba(240,112,92,.45)"),
        lt.ell(c, r - f * 0.56, r + f * 0.2, f * 0.15),
        c.fill(),
        lt.ell(c, r + f * 0.56, r + f * 0.2, f * 0.15),
        c.fill());
    },
    foil(c) {
      ((c.lineWidth = 3), lt.ell(c, r, r, i * 100 - 3), c.stroke());
    },
  });
  return ((l.position.z = 0.07), t.add(a, o, l), (t.userData.rays = [a, o]), t);
}

function KE(i) {
  let e = i.outer,
    t = 500,
    n = 262,
    s = 330,
    r = 198,
    a = se({
      w: 10,
      h: 7,
      anchor: "center",
      res: 1,
      thick: 0.03,
      edge: 16183264,
      draw(S) {
        ((S.fillStyle = Qe.sky),
          S.fillRect(0, 0, 1e3, 700),
          (S.fillStyle = Qe.skyD),
          S.fillRect(0, 0, 1e3, 150),
          (S.fillStyle = "#7cc7ea"),
          S.fillRect(0, 150, 1e3, 80),
          (S.fillStyle = Qe.skyL),
          S.fillRect(0, 380, 1e3, 320));
      },
      foil(S) {
        S.lineWidth = 3;
        for (let [P, B, k] of [
          [330, 150, 1],
          [380, 185, 0.7],
          [640, 330, 0.8],
          [300, 300, 0.6],
        ])
          (S.beginPath(),
            S.moveTo(P - 14 * k, B),
            S.quadraticCurveTo(P - 6 * k, B - 10 * k, P, B),
            S.quadraticCurveTo(P + 6 * k, B - 10 * k, P + 14 * k, B),
            S.stroke());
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
    draw(S, P, B) {
      ((S.fillStyle = "#000"), S.fillRect(0, 0, P, B), S.clearRect(20, 20, P - 40, B - 40));
    },
  });
  ((o.position.z = 0.03), e.add(o));
  let l = D1(0.5);
  (l.position.set(2, 1.35, 0.05), (l.scale.z = 0.6), e.add(l));
  let c = se({
    w: 0.8,
    h: 1.15,
    res: 3.4,
    thick: 0.03,
    edge: "#ffffff",
    draw: (S) => cu(S, 80, 115, [Qe.teal, Qe.cream, Qe.mustard]),
  });
  (c.position.set(-2, 0.25, 0.07), e.add(c));
  let f = cr({
    cx: t,
    cy: n,
    rx: s - 4,
    ry: r - 4,
    puff: 78,
    n: 15,
    seed: 3,
    face: "#d3ecf8",
    out: 0.12,
  });
  ((f.position.z = 0.14), e.add(f));
  let h = cr({
    cx: t,
    cy: n,
    rx: s - 2,
    ry: r - 2,
    puff: 62,
    n: 17,
    seed: 8,
    face: "#eef8fd",
    out: 0.3,
  });
  ((h.position.z = 0.3), e.add(h));
  let u = new pt();
  (u.position.set(0, -1.12, 0.38), u.scale.set(1, 1, 1), e.add(u), (i.coverHero = u));
  let d = C1(2, 2.2, [Qe.coral, Qe.cream, Qe.mustard], { thick: 0.03, res: 2.6 });
  ((d.position.y = 0.92), u.add(d));
  let m = Zi(
    {
      sp: "goose",
      fur: "#ffffff",
      belly: "#f3efe6",
      arms: "wave",
      scarf: Qe.red,
      extra: y0,
      thick: 0.02,
      res: 3,
    },
    0.34,
  );
  (m.position.set(0, 0.2, 0.02), u.add(m));
  let y = R1(0.62, 0.46, 4);
  (y.position.set(0, 0, 0.07), (y.scale.z = 0.6), u.add(y));
  for (let S of [-1, 1])
    Gi(
      u,
      [
        [S * 0.25, 0.98, 0.04],
        [S * 0.27, 0.42, 0.08],
      ],
      9071176,
      0.008,
      4,
    );
  let p = cr({ cx: t, cy: n, rx: s, ry: r, puff: 44, n: 20, seed: 5, face: "#ffffff", out: 0.45 });
  ((p.position.z = 0.52), e.add(p));
  let g = (S) => (P) => {
      (P.moveTo(t + s + S, n), P.ellipse(t, n, s + S, r + S, 0, 0, 6.2832));
    },
    T = se({
      w: 10,
      h: 7,
      anchor: "center",
      res: 1.25,
      thick: 0.04,
      face: 0,
      mat: g0(),
      edge: g0(),
      draw(S, P, B) {
        ((S.fillStyle = "#000"), S.beginPath(), S.rect(0, 0, P, B), g(4)(S), S.fill("evenodd"));
      },
    });
  ((T.position.z = 0.66), e.add(T));
  let M = se({
    w: 10,
    h: 7,
    anchor: "center",
    res: 2.2,
    thick: 0.06,
    edge: 16775920,
    bump: 0.02,
    draw(S) {
      (S.beginPath(),
        S.rect(0, 0, 1e3, 700),
        g(14)(S),
        S.save(),
        S.clip("evenodd"),
        (S.fillStyle = Qe.cream),
        S.fillRect(0, 0, 1e3, 700),
        S.save(),
        S.beginPath(),
        S.rect(0, 0, 1e3, 700),
        S.rect(28, 28, 944, 644),
        S.clip("evenodd"));
      for (let P = -20; P < 60; P++)
        ((S.fillStyle = P % 2 ? Qe.red : Qe.blue),
          (P % 4 === 1 || P % 4 === 2) &&
            (S.beginPath(),
            S.moveTo(P * 30, 0),
            S.lineTo(P * 30 + 30, 0),
            S.lineTo(P * 30 - 670, 700),
            S.lineTo(P * 30 - 700, 700),
            S.fill()));
      (S.restore(), S.restore());
    },
    deboss(S) {
      S.lineWidth = 2.2;
      for (let P = 0; P < 5; P++) {
        S.beginPath();
        for (let B = 560; B <= 940; B += 8) {
          let k = 590 + P * 13 + Math.sin(B / 26) * 5;
          B === 560 ? S.moveTo(B, k) : S.lineTo(B, k);
        }
        S.stroke();
      }
      for (let P = 0; P < 5; P++) {
        S.beginPath();
        for (let B = 60; B <= 250; B += 8) {
          let k = 590 + P * 13 + Math.sin(B / 26) * 5;
          B === 60 ? S.moveTo(B, k) : S.lineTo(B, k);
        }
        S.stroke();
      }
    },
    foil(S) {
      ((S.lineWidth = 3),
        lt.rr(S, 36, 36, 928, 628, 10),
        S.stroke(),
        (S.lineWidth = 2.4),
        S.beginPath(),
        S.ellipse(t, n, s + 22, r + 22, 0, 0, 7),
        S.stroke());
      for (let P of [-1, 1]) (lt.star(S, 500 + P * 400, 634, 12), S.fill());
    },
  });
  ((M.position.z = 0.72), e.add(M));
  let x = se({
    w: 8,
    h: 1.1,
    res: 2.6,
    thick: 0.05,
    face: 0,
    mat: ei({ color: 2046559 }),
    edge: "gilt",
    tol: 0.25,
    draw(S) {
      ((S.fillStyle = "#000"),
        (S.textAlign = "center"),
        (S.textBaseline = "alphabetic"),
        ji(S, Li.title, 92, Qn.fat, 8, 640),
        Ht(S, Li.title, 400, 90, 8));
    },
  });
  (x.position.set(0.35, -3.12, 0.78), e.add(x));
  let D = se({
    w: 2.5,
    h: 0.52,
    res: 3.4,
    thick: 0.02,
    anchor: "center",
    edge: "#dfe9f6",
    draw(S) {
      ((S.fillStyle = Qe.blue),
        lt.rr(S, 2, 2, 246, 48, 6),
        S.fill(),
        (S.strokeStyle = "#fffaf0"),
        (S.lineWidth = 1.6),
        lt.rr(S, 8, 8, 234, 36, 3),
        S.stroke(),
        (S.fillStyle = "#fffaf0"),
        (S.textAlign = "center"),
        (S.textBaseline = "middle"),
        ji(S, Li.plaque, 17, Qn.sans, 3, 206, "600 "),
        Ht(S, Li.plaque, 125, 27, 3));
    },
  });
  (D.position.set(-3.35, 2.82, 0.8), (D.rotation.z = 0.05), e.add(D));
  let R = se({
    w: 1.1,
    h: 1.35,
    res: 3.4,
    thick: 0.03,
    anchor: "center",
    edge: "#ffffff",
    draw(S) {
      ((S.fillStyle = "#fffaf0"),
        S.fillRect(0, 0, 110, 135),
        (S.globalCompositeOperation = "destination-out"));
      for (let P = 0; P <= 11; P++)
        (lt.ell(S, P * 10, 0, 3.4), S.fill(), lt.ell(S, P * 10, 135, 3.4), S.fill());
      for (let P = 0; P <= 13; P++)
        (lt.ell(S, 0, P * 10.4, 3.4), S.fill(), lt.ell(S, 110, P * 10.4, 3.4), S.fill());
      ((S.globalCompositeOperation = "source-over"),
        (S.fillStyle = Qe.skyL),
        S.fillRect(11, 11, 88, 94),
        S.save(),
        S.translate(27, 17),
        cu(S, 56, 84, [Qe.coral, Qe.cream, Qe.mustard]),
        S.restore(),
        (S.fillStyle = Qe.navy),
        (S.font = `600 9px ${Qn.sans}`),
        (S.textAlign = "center"),
        (S.textBaseline = "middle"),
        Ht(S, Li.stamp, 55, 119, 1.2));
    },
  });
  (R.position.set(4, 2.5, 0.82), (R.rotation.z = -0.07), e.add(R));
  let C = se({
    w: 1.1,
    h: 1.1,
    res: 3,
    thick: 0.012,
    anchor: "center",
    face: 0,
    mat: g0(),
    edge: "gilt",
    draw(S) {
      ((S.strokeStyle = "#000"),
        (S.lineWidth = 4),
        lt.ell(S, 55, 55, 49),
        S.stroke(),
        (S.lineWidth = 2.5),
        lt.ell(S, 55, 55, 34),
        S.stroke());
      for (let P = 0; P < 3; P++)
        (S.beginPath(),
          S.moveTo(4, 43 + P * 11),
          S.bezierCurveTo(35, 34 + P * 11, 75, 52 + P * 11, 106, 43 + P * 11),
          S.stroke());
    },
  });
  (C.position.set(3.2, 2.72, 0.795), e.add(C));
  let v = new pt();
  (v.position.set(-3.6, -1.35, 0.8), (v.rotation.z = 0.3), v.scale.setScalar(0.88), e.add(v));
  let b = se({
    w: 2.6,
    h: 1.05,
    res: 3.2,
    thick: 0.035,
    anchor: "center",
    edge: "#fff9ea",
    draw(S) {
      ((S.fillStyle = "#ecc98a"),
        lt.poly(S, [
          [0, 30],
          [26, 4],
          [258, 4],
          [258, 101],
          [26, 101],
          [0, 75],
        ]),
        S.fill(),
        (S.globalCompositeOperation = "destination-out"),
        lt.ell(S, 24, 52, 7.5),
        S.fill(),
        (S.globalCompositeOperation = "source-over"),
        (S.strokeStyle = Qe.navy),
        (S.lineWidth = 1.4),
        lt.rr(S, 44, 14, 204, 78, 4),
        S.stroke(),
        (S.textAlign = "left"),
        (S.textBaseline = "middle"));
      for (let [P, B, k] of [
        [Li.tag1, 39, Qe.navy],
        [Li.tag2, 67, Qe.red],
      ]) {
        ((S.fillStyle = k), (S.font = `600 13px ${Qn.sans}`));
        let G = [...P].reduce((j, K) => j + S.measureText(K).width + 1.2, 0);
        (G > 180 && (S.font = `600 ${2340 / G}px ${Qn.sans}`), Ht(S, P, 54, B, 1.2));
      }
    },
    foil(S) {
      ((S.lineWidth = 2.6), lt.ell(S, 24, 52, 10.5), S.stroke());
    },
  });
  (v.add(b),
    Gi(
      v,
      [
        [-1.06, 0, -0.02],
        [-1.3, 0.1, 0.05],
        [-1.62, 0.36, 0.06],
        [-1.5, 0.66, 0.06],
        [-1.2, 0.5, 0.06],
        [-1.1, 0.14, 0.06],
        [-1.06, 0, -0.02],
      ],
      14172479,
      0.014,
      40,
    ));
}
