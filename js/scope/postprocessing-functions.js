function Vv(i, e, t) {
  for (let n of e) {
    let s = "$1" + i + n.charAt(0).toUpperCase() + n.slice(1),
      r = new RegExp("([^\\.])(\\b" + n + "\\b)", "g");
    for (let a of t.entries()) a[1] !== null && t.set(a[0], a[1].replace(r, s));
  }
}

function aE(i, e, t) {
  let n = e.getFragmentShader(),
    s = e.getVertexShader(),
    r = n !== void 0 && /mainImage/.test(n),
    a = n !== void 0 && /mainUv/.test(n);
  if (((t.attributes |= e.getAttributes()), n === void 0))
    throw new Error(`Missing fragment shader (${e.name})`);
  if (a && (t.attributes & Us.CONVOLUTION) !== 0)
    throw new Error(
      `Effects that transform UVs are incompatible with convolution effects (${e.name})`,
    );
  if (!r && !a) throw new Error(`Could not find mainImage or mainUv function (${e.name})`);
  {
    let o = /\w+\s+(\w+)\([\w\s,]*\)\s*{/g,
      l = t.shaderParts,
      c = l.get(Zt.FRAGMENT_HEAD) || "",
      f = l.get(Zt.FRAGMENT_MAIN_UV) || "",
      h = l.get(Zt.FRAGMENT_MAIN_IMAGE) || "",
      u = l.get(Zt.VERTEX_HEAD) || "",
      d = l.get(Zt.VERTEX_MAIN_SUPPORT) || "",
      m = new Set(),
      y = new Set();
    if (
      (a &&
        ((f += `	${i}MainUv(UV);
`),
        (t.uvTransformation = !0)),
      s !== null && /mainSupport/.test(s))
    ) {
      let T = /mainSupport *\([\w\s]*?uv\s*?\)/.test(s);
      ((d += `	${i}MainSupport(`),
        (d += T
          ? `vUv);
`
          : `);
`));
      for (let M of s.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))
        for (let x of M[1].split(/\s*,\s*/)) (t.varyings.add(x), m.add(x), y.add(x));
      for (let M of s.matchAll(o)) y.add(M[1]);
    }
    for (let T of n.matchAll(o)) y.add(T[1]);
    for (let T of e.defines.keys()) y.add(T.replace(/\([\w\s,]*\)/g, ""));
    for (let T of e.uniforms.keys()) y.add(T);
    (y.delete("while"),
      y.delete("for"),
      y.delete("if"),
      e.uniforms.forEach((T, M) => t.uniforms.set(i + M.charAt(0).toUpperCase() + M.slice(1), T)),
      e.defines.forEach((T, M) => t.defines.set(i + M.charAt(0).toUpperCase() + M.slice(1), T)));
    let p = new Map([
      ["fragment", n],
      ["vertex", s],
    ]);
    (Vv(i, y, t.defines), Vv(i, y, p), (n = p.get("fragment")), (s = p.get("vertex")));
    let g = e.blendMode;
    if ((t.blendModes.set(g.blendFunction, g), r)) {
      (e.inputColorSpace !== null &&
        e.inputColorSpace !== t.colorSpace &&
        (h +=
          e.inputColorSpace === wt
            ? `color0 = sRGBTransferOETF(color0);
	`
            : `color0 = sRGBToLinear(color0);
	`),
        e.outputColorSpace !== mn
          ? (t.colorSpace = e.outputColorSpace)
          : e.inputColorSpace !== null && (t.colorSpace = e.inputColorSpace));
      let T = /MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;
      ((h += `${i}MainImage(color0, UV, `),
        (t.attributes & Us.DEPTH) !== 0 && T.test(n) && ((h += "depth, "), (t.readDepth = !0)),
        (h += `color1);
	`));
      let M = i + "BlendOpacity";
      (t.uniforms.set(M, g.opacity),
        (h += `color0 = blend${g.blendFunction}(color0, color1, ${M});

	`),
        (c += `uniform float ${M};

`));
    }
    if (
      ((c +=
        n +
        `
`),
      s !== null &&
        (u +=
          s +
          `
`),
      l.set(Zt.FRAGMENT_HEAD, c),
      l.set(Zt.FRAGMENT_MAIN_UV, f),
      l.set(Zt.FRAGMENT_MAIN_IMAGE, h),
      l.set(Zt.VERTEX_HEAD, u),
      l.set(Zt.VERTEX_MAIN_SUPPORT, d),
      e.extensions !== null)
    )
      for (let T of e.extensions) t.extensions.add(T);
  }
}

function e0(i, e, t) {
  return i + (e - i) * t;
}

function fn(i, e, t, n) {
  let s = e0(i, e, 0.75),
    r = e0(t, n, 1 - 0.25);
  return e0(s, r, 1 - 0.125);
}

function r1(i, e, t) {
  if (e.getQueryParameter(i, e.QUERY_RESULT_AVAILABLE)) {
    let r = e.getQueryParameter(i, e.QUERY_RESULT) / 1e6;
    t.lastTime =
      t.lastTime === 0 ? r : t.timeRollingAverage * t.lastTime + (1 - t.timeRollingAverage) * r;
  } else
    setTimeout(() => {
      r1(i, e, t);
    }, 1);
}
