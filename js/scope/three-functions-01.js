function Fn() {
  let i = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    n = (Math.random() * 4294967295) | 0;
  return (
    nn[i & 255] +
    nn[(i >> 8) & 255] +
    nn[(i >> 16) & 255] +
    nn[(i >> 24) & 255] +
    "-" +
    nn[e & 255] +
    nn[(e >> 8) & 255] +
    "-" +
    nn[((e >> 16) & 15) | 64] +
    nn[(e >> 24) & 255] +
    "-" +
    nn[(t & 63) | 128] +
    nn[(t >> 8) & 255] +
    "-" +
    nn[(t >> 16) & 255] +
    nn[(t >> 24) & 255] +
    nn[n & 255] +
    nn[(n >> 8) & 255] +
    nn[(n >> 16) & 255] +
    nn[(n >> 24) & 255]
  ).toLowerCase();
}

function Si(i, e, t) {
  return Math.max(e, Math.min(t, i));
}

function Yp(i, e) {
  return ((i % e) + e) % e;
}

function g2(i, e, t, n, s) {
  return n + ((i - e) * (s - n)) / (t - e);
}

function v2(i, e, t) {
  return i !== e ? (t - i) / (e - i) : 0;
}

function ll(i, e, t) {
  return (1 - t) * i + t * e;
}

function x2(i, e, t, n) {
  return ll(i, e, 1 - Math.exp(-t * n));
}

function y2(i, e = 1) {
  return e - Math.abs(Yp(i, e * 2) - e);
}

function S2(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : ((i = (i - e) / (t - e)), i * i * (3 - 2 * i));
}

function A2(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : ((i = (i - e) / (t - e)), i * i * i * (i * (i * 6 - 15) + 10));
}

function M2(i, e) {
  return i + Math.floor(Math.random() * (e - i + 1));
}

function T2(i, e) {
  return i + Math.random() * (e - i);
}

function w2(i) {
  return i * (0.5 - Math.random());
}

function b2(i) {
  i !== void 0 && (j0 = i);
  let e = (j0 += 1831565813);
  return (
    (e = Math.imul(e ^ (e >>> 15), e | 1)),
    (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
    ((e ^ (e >>> 14)) >>> 0) / 4294967296
  );
}

function E2(i) {
  return i * oa;
}

function C2(i) {
  return i * lo;
}

function R2(i) {
  return (i & (i - 1)) === 0 && i !== 0;
}

function D2(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}

function _2(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}

function P2(i, e, t, n, s) {
  let r = Math.cos,
    a = Math.sin,
    o = r(t / 2),
    l = a(t / 2),
    c = r((e + n) / 2),
    f = a((e + n) / 2),
    h = r((e - n) / 2),
    u = a((e - n) / 2),
    d = r((n - e) / 2),
    m = a((n - e) / 2);
  switch (s) {
    case "XYX":
      i.set(o * f, l * h, l * u, o * c);
      break;
    case "YZY":
      i.set(l * u, o * f, l * h, o * c);
      break;
    case "ZXZ":
      i.set(l * h, l * u, o * f, o * c);
      break;
    case "XZX":
      i.set(o * f, l * m, l * d, o * c);
      break;
    case "YXY":
      i.set(l * d, o * f, l * m, o * c);
      break;
    case "ZYZ":
      i.set(l * m, l * d, o * f, o * c);
      break;
    default:
      console.warn(
        "THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s,
      );
  }
}

function gn(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}

function It(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}

function Sv(i) {
  for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return !0;
  return !1;
}

function to(i, e) {
  return new U2[i](e);
}

function Sl(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}

function Av() {
  let i = Sl("canvas");
  return ((i.style.display = "block"), i);
}

function $o(i) {
  i in J0 || ((J0[i] = !0), console.warn(i));
}

function B2(i, e, t) {
  return new Promise(function (n, s) {
    function r() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}

function L2(i) {
  let e = i.elements;
  ((e[2] = 0.5 * e[2] + 0.5 * e[3]),
    (e[6] = 0.5 * e[6] + 0.5 * e[7]),
    (e[10] = 0.5 * e[10] + 0.5 * e[11]),
    (e[14] = 0.5 * e[14] + 0.5 * e[15]));
}

function F2(i) {
  let e = i.elements;
  e[11] === -1
    ? ((e[10] = -e[10] - 1), (e[14] = -e[14]))
    : ((e[10] = -e[10]), (e[14] = -e[14] + 1));
}

function Zs(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}

function so(i) {
  return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}

function Eu(i) {
  return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
    ? Vf.getDataURL(i)
    : i.data
      ? {
          data: Array.from(i.data),
          width: i.width,
          height: i.height,
          type: i.data.constructor.name,
        }
      : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}

function Ru(i, e, t, n, s) {
  for (let r = 0, a = i.length - 3; r <= a; r += 3) {
    Vr.fromArray(i, r);
    let o = s.x * Math.abs(Vr.x) + s.y * Math.abs(Vr.y) + s.z * Math.abs(Vr.z),
      l = e.dot(Vr),
      c = t.dot(Vr),
      f = n.dot(Vr);
    if (Math.max(-Math.max(l, c, f), Math.min(l, c, f)) > o) return !1;
  }
  return !0;
}

function Hu(i, e, t) {
  return (
    t < 0 && (t += 1),
    t > 1 && (t -= 1),
    t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i
  );
}

function K2() {
  let i = new ArrayBuffer(4),
    e = new Float32Array(i),
    t = new Uint32Array(i),
    n = new Uint32Array(512),
    s = new Uint32Array(512);
  for (let l = 0; l < 256; ++l) {
    let c = l - 127;
    c < -27
      ? ((n[l] = 0), (n[l | 256] = 32768), (s[l] = 24), (s[l | 256] = 24))
      : c < -14
        ? ((n[l] = 1024 >> (-c - 14)),
          (n[l | 256] = (1024 >> (-c - 14)) | 32768),
          (s[l] = -c - 1),
          (s[l | 256] = -c - 1))
        : c <= 15
          ? ((n[l] = (c + 15) << 10),
            (n[l | 256] = ((c + 15) << 10) | 32768),
            (s[l] = 13),
            (s[l | 256] = 13))
          : c < 128
            ? ((n[l] = 31744), (n[l | 256] = 64512), (s[l] = 24), (s[l | 256] = 24))
            : ((n[l] = 31744), (n[l | 256] = 64512), (s[l] = 13), (s[l | 256] = 13));
  }
  let r = new Uint32Array(2048),
    a = new Uint32Array(64),
    o = new Uint32Array(64);
  for (let l = 1; l < 1024; ++l) {
    let c = l << 13,
      f = 0;
    for (; (c & 8388608) === 0; ) ((c <<= 1), (f -= 8388608));
    ((c &= -8388609), (f += 947912704), (r[l] = c | f));
  }
  for (let l = 1024; l < 2048; ++l) r[l] = 939524096 + ((l - 1024) << 13);
  for (let l = 1; l < 31; ++l) a[l] = l << 23;
  ((a[31] = 1199570944), (a[32] = 2147483648));
  for (let l = 33; l < 63; ++l) a[l] = 2147483648 + ((l - 32) << 23);
  a[63] = 3347054592;
  for (let l = 1; l < 64; ++l) l !== 32 && (o[l] = 1024);
  return {
    floatView: e,
    uint32View: t,
    baseTable: n,
    shiftTable: s,
    mantissaTable: r,
    exponentTable: a,
    offsetTable: o,
  };
}

function En(i) {
  (Math.abs(i) > 65504 && console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),
    (i = Si(i, -65504, 65504)),
    (Ys.floatView[0] = i));
  let e = Ys.uint32View[0],
    t = (e >> 23) & 511;
  return Ys.baseTable[t] + ((e & 8388607) >> Ys.shiftTable[t]);
}

function el(i) {
  let e = i >> 10;
  return (
    (Ys.uint32View[0] = Ys.mantissaTable[Ys.offsetTable[e] + (i & 1023)] + Ys.exponentTable[e]),
    Ys.floatView[0]
  );
}

function Z2(i, e, t, n, s, r, a, o) {
  let l;
  if (
    (e.side === Di
      ? (l = n.intersectTriangle(a, r, s, !0, o))
      : (l = n.intersectTriangle(s, r, a, e.side === Nn, o)),
    l === null)
  )
    return null;
  (Dc.copy(o), Dc.applyMatrix4(i.matrixWorld));
  let c = t.ray.origin.distanceTo(Dc);
  return c < t.near || c > t.far ? null : { distance: c, point: Dc.clone(), object: i };
}

function _c(i, e, t, n, s, r, a, o, l, c) {
  (i.getVertexPosition(o, bc), i.getVertexPosition(l, Ec), i.getVertexPosition(c, Cc));
  let f = Z2(i, e, t, n, bc, Ec, Cc, mm);
  if (f) {
    let h = new N();
    (Ms.getBarycoord(mm, bc, Ec, Cc, h),
      s && (f.uv = Ms.getInterpolatedAttribute(s, o, l, c, h, new pe())),
      r && (f.uv1 = Ms.getInterpolatedAttribute(r, o, l, c, h, new pe())),
      a &&
        ((f.normal = Ms.getInterpolatedAttribute(a, o, l, c, h, new N())),
        f.normal.dot(n.direction) > 0 && f.normal.multiplyScalar(-1)));
    let u = { a: o, b: l, c, normal: new N(), materialIndex: 0 };
    (Ms.getNormal(bc, Ec, Cc, u.normal), (f.face = u), (f.barycoord = h));
  }
  return f;
}

function ho(i) {
  let e = {};
  for (let t in i) {
    e[t] = {};
    for (let n in i[t]) {
      let s = i[t][n];
      s &&
      (s.isColor ||
        s.isMatrix3 ||
        s.isMatrix4 ||
        s.isVector2 ||
        s.isVector3 ||
        s.isVector4 ||
        s.isTexture ||
        s.isQuaternion)
        ? s.isRenderTargetTexture
          ? (console.warn(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
            ),
            (e[t][n] = null))
          : (e[t][n] = s.clone())
        : Array.isArray(s)
          ? (e[t][n] = s.slice())
          : (e[t][n] = s);
    }
  }
  return e;
}

function pn(i) {
  let e = {};
  for (let t = 0; t < i.length; t++) {
    let n = ho(i[t]);
    for (let s in n) e[s] = n[s];
  }
  return e;
}

function j2(i) {
  let e = [];
  for (let t = 0; t < i.length; t++) e.push(i[t].clone());
  return e;
}

function Tv(i) {
  let e = i.getRenderTarget();
  return e === null
    ? i.outputColorSpace
    : e.isXRRenderTarget === !0
      ? e.texture.colorSpace
      : Yt.workingColorSpace;
}

function bv() {
  let i = null,
    e = !1,
    t = null,
    n = null;
  function s(r, a) {
    (t(r, a), (n = i.requestAnimationFrame(s)));
  }
  return {
    start: function () {
      e !== !0 && t !== null && ((n = i.requestAnimationFrame(s)), (e = !0));
    },
    stop: function () {
      (i.cancelAnimationFrame(n), (e = !1));
    },
    setAnimationLoop: function (r) {
      t = r;
    },
    setContext: function (r) {
      i = r;
    },
  };
}

function iy(i) {
  let e = new WeakMap();
  function t(o, l) {
    let c = o.array,
      f = o.usage,
      h = c.byteLength,
      u = i.createBuffer();
    (i.bindBuffer(l, u), i.bufferData(l, c, f), o.onUploadCallback());
    let d;
    if (c instanceof Float32Array) d = i.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? (d = i.HALF_FLOAT) : (d = i.UNSIGNED_SHORT);
    else if (c instanceof Int16Array) d = i.SHORT;
    else if (c instanceof Uint32Array) d = i.UNSIGNED_INT;
    else if (c instanceof Int32Array) d = i.INT;
    else if (c instanceof Int8Array) d = i.BYTE;
    else if (c instanceof Uint8Array) d = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) d = i.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: u,
      type: d,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: o.version,
      size: h,
    };
  }
  function n(o, l, c) {
    let f = l.array,
      h = l.updateRanges;
    if ((i.bindBuffer(c, o), h.length === 0)) i.bufferSubData(c, 0, f);
    else {
      h.sort((d, m) => d.start - m.start);
      let u = 0;
      for (let d = 1; d < h.length; d++) {
        let m = h[u],
          y = h[d];
        y.start <= m.start + m.count + 1
          ? (m.count = Math.max(m.count, y.start + y.count - m.start))
          : (++u, (h[u] = y));
      }
      h.length = u + 1;
      for (let d = 0, m = h.length; d < m; d++) {
        let y = h[d];
        i.bufferSubData(c, y.start * f.BYTES_PER_ELEMENT, f, y.start, y.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return (o.isInterleavedBufferAttribute && (o = o.data), e.get(o));
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let l = e.get(o);
    l && (i.deleteBuffer(l.buffer), e.delete(o));
  }
  function a(o, l) {
    if ((o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute)) {
      let f = e.get(o);
      (!f || f.version < o.version) &&
        e.set(o, {
          buffer: o.buffer,
          type: o.type,
          bytesPerElement: o.elementSize,
          version: o.version,
        });
      return;
    }
    let c = e.get(o);
    if (c === void 0) e.set(o, t(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (n(c.buffer, o, l), (c.version = o.version));
    }
  }
  return { get: s, remove: r, update: a };
}

function NA(i, e, t, n, s, r, a) {
  let o = new Oe(0),
    l = r === !0 ? 0 : 1,
    c,
    f,
    h = null,
    u = 0,
    d = null;
  function m(T) {
    let M = T.isScene === !0 ? T.background : null;
    return (M && M.isTexture && (M = (T.backgroundBlurriness > 0 ? t : e).get(M)), M);
  }
  function y(T) {
    let M = !1,
      x = m(T);
    x === null ? g(o, l) : x && x.isColor && (g(x, 1), (M = !0));
    let D = i.xr.getEnvironmentBlendMode();
    (D === "additive"
      ? n.buffers.color.setClear(0, 0, 0, 1, a)
      : D === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a),
      (i.autoClear || M) &&
        (n.buffers.depth.setTest(!0),
        n.buffers.depth.setMask(!0),
        n.buffers.color.setMask(!0),
        i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
  }
  function p(T, M) {
    let x = m(M);
    x && (x.isCubeTexture || x.mapping === Eo)
      ? (f === void 0 &&
          ((f = new kt(
            new Cs(1, 1, 1),
            new At({
              name: "BackgroundCubeMaterial",
              uniforms: ho(rs.backgroundCube.uniforms),
              vertexShader: rs.backgroundCube.vertexShader,
              fragmentShader: rs.backgroundCube.fragmentShader,
              side: Di,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            }),
          )),
          f.geometry.deleteAttribute("normal"),
          f.geometry.deleteAttribute("uv"),
          (f.onBeforeRender = function (D, R, C) {
            this.matrixWorld.copyPosition(C.matrixWorld);
          }),
          Object.defineProperty(f.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          s.update(f)),
        Yr.copy(M.backgroundRotation),
        (Yr.x *= -1),
        (Yr.y *= -1),
        (Yr.z *= -1),
        x.isCubeTexture && x.isRenderTargetTexture === !1 && ((Yr.y *= -1), (Yr.z *= -1)),
        (f.material.uniforms.envMap.value = x),
        (f.material.uniforms.flipEnvMap.value =
          x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1),
        (f.material.uniforms.backgroundBlurriness.value = M.backgroundBlurriness),
        (f.material.uniforms.backgroundIntensity.value = M.backgroundIntensity),
        f.material.uniforms.backgroundRotation.value.setFromMatrix4(FA.makeRotationFromEuler(Yr)),
        (f.material.toneMapped = Yt.getTransfer(x.colorSpace) !== ni),
        (h !== x || u !== x.version || d !== i.toneMapping) &&
          ((f.material.needsUpdate = !0), (h = x), (u = x.version), (d = i.toneMapping)),
        f.layers.enableAll(),
        T.unshift(f, f.geometry, f.material, 0, 0, null))
      : x &&
        x.isTexture &&
        (c === void 0 &&
          ((c = new kt(
            new os(2, 2),
            new At({
              name: "BackgroundMaterial",
              uniforms: ho(rs.background.uniforms),
              vertexShader: rs.background.vertexShader,
              fragmentShader: rs.background.fragmentShader,
              side: Nn,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            }),
          )),
          c.geometry.deleteAttribute("normal"),
          Object.defineProperty(c.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          s.update(c)),
        (c.material.uniforms.t2D.value = x),
        (c.material.uniforms.backgroundIntensity.value = M.backgroundIntensity),
        (c.material.toneMapped = Yt.getTransfer(x.colorSpace) !== ni),
        x.matrixAutoUpdate === !0 && x.updateMatrix(),
        c.material.uniforms.uvTransform.value.copy(x.matrix),
        (h !== x || u !== x.version || d !== i.toneMapping) &&
          ((c.material.needsUpdate = !0), (h = x), (u = x.version), (d = i.toneMapping)),
        c.layers.enableAll(),
        T.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function g(T, M) {
    (T.getRGB(Ic, Tv(i)), n.buffers.color.setClear(Ic.r, Ic.g, Ic.b, M, a));
  }
  return {
    getClearColor: function () {
      return o;
    },
    setClearColor: function (T, M = 1) {
      (o.set(T), (l = M), g(o, l));
    },
    getClearAlpha: function () {
      return l;
    },
    setClearAlpha: function (T) {
      ((l = T), g(o, l));
    },
    render: y,
    addToRenderList: p,
  };
}

function kA(i, e) {
  let t = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    n = {},
    s = u(null),
    r = s,
    a = !1;
  function o(S, P, B, k, G) {
    let j = !1,
      K = h(k, B, P);
    (r !== K && ((r = K), c(r.object)),
      (j = d(S, k, B, G)),
      j && m(S, k, B, G),
      G !== null && e.update(G, i.ELEMENT_ARRAY_BUFFER),
      (j || a) &&
        ((a = !1),
        x(S, P, B, k),
        G !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(G).buffer)));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(S) {
    return i.bindVertexArray(S);
  }
  function f(S) {
    return i.deleteVertexArray(S);
  }
  function h(S, P, B) {
    let k = B.wireframe === !0,
      G = n[S.id];
    G === void 0 && ((G = {}), (n[S.id] = G));
    let j = G[P.id];
    j === void 0 && ((j = {}), (G[P.id] = j));
    let K = j[k];
    return (K === void 0 && ((K = u(l())), (j[k] = K)), K);
  }
  function u(S) {
    let P = [],
      B = [],
      k = [];
    for (let G = 0; G < t; G++) ((P[G] = 0), (B[G] = 0), (k[G] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: P,
      enabledAttributes: B,
      attributeDivisors: k,
      object: S,
      attributes: {},
      index: null,
    };
  }
  function d(S, P, B, k) {
    let G = r.attributes,
      j = P.attributes,
      K = 0,
      re = B.getAttributes();
    for (let Z in re)
      if (re[Z].location >= 0) {
        let Le = G[Z],
          _e = j[Z];
        if (
          (_e === void 0 &&
            (Z === "instanceMatrix" && S.instanceMatrix && (_e = S.instanceMatrix),
            Z === "instanceColor" && S.instanceColor && (_e = S.instanceColor)),
          Le === void 0 || Le.attribute !== _e || (_e && Le.data !== _e.data))
        )
          return !0;
        K++;
      }
    return r.attributesNum !== K || r.index !== k;
  }
  function m(S, P, B, k) {
    let G = {},
      j = P.attributes,
      K = 0,
      re = B.getAttributes();
    for (let Z in re)
      if (re[Z].location >= 0) {
        let Le = j[Z];
        Le === void 0 &&
          (Z === "instanceMatrix" && S.instanceMatrix && (Le = S.instanceMatrix),
          Z === "instanceColor" && S.instanceColor && (Le = S.instanceColor));
        let _e = {};
        ((_e.attribute = Le), Le && Le.data && (_e.data = Le.data), (G[Z] = _e), K++);
      }
    ((r.attributes = G), (r.attributesNum = K), (r.index = k));
  }
  function y() {
    let S = r.newAttributes;
    for (let P = 0, B = S.length; P < B; P++) S[P] = 0;
  }
  function p(S) {
    g(S, 0);
  }
  function g(S, P) {
    let B = r.newAttributes,
      k = r.enabledAttributes,
      G = r.attributeDivisors;
    ((B[S] = 1),
      k[S] === 0 && (i.enableVertexAttribArray(S), (k[S] = 1)),
      G[S] !== P && (i.vertexAttribDivisor(S, P), (G[S] = P)));
  }
  function T() {
    let S = r.newAttributes,
      P = r.enabledAttributes;
    for (let B = 0, k = P.length; B < k; B++)
      P[B] !== S[B] && (i.disableVertexAttribArray(B), (P[B] = 0));
  }
  function M(S, P, B, k, G, j, K) {
    K === !0 ? i.vertexAttribIPointer(S, P, B, G, j) : i.vertexAttribPointer(S, P, B, k, G, j);
  }
  function x(S, P, B, k) {
    y();
    let G = k.attributes,
      j = B.getAttributes(),
      K = P.defaultAttributeValues;
    for (let re in j) {
      let Z = j[re];
      if (Z.location >= 0) {
        let fe = G[re];
        if (
          (fe === void 0 &&
            (re === "instanceMatrix" && S.instanceMatrix && (fe = S.instanceMatrix),
            re === "instanceColor" && S.instanceColor && (fe = S.instanceColor)),
          fe !== void 0)
        ) {
          let Le = fe.normalized,
            _e = fe.itemSize,
            Ze = e.get(fe);
          if (Ze === void 0) continue;
          let et = Ze.buffer,
            he = Ze.type,
            te = Ze.bytesPerElement,
            Ce = he === i.INT || he === i.UNSIGNED_INT || fe.gpuType === Vh;
          if (fe.isInterleavedBufferAttribute) {
            let Be = fe.data,
              O = Be.stride,
              ye = fe.offset;
            if (Be.isInstancedInterleavedBuffer) {
              for (let De = 0; De < Z.locationSize; De++) g(Z.location + De, Be.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                k._maxInstanceCount === void 0 &&
                (k._maxInstanceCount = Be.meshPerAttribute * Be.count);
            } else for (let De = 0; De < Z.locationSize; De++) p(Z.location + De);
            i.bindBuffer(i.ARRAY_BUFFER, et);
            for (let De = 0; De < Z.locationSize; De++)
              M(
                Z.location + De,
                _e / Z.locationSize,
                he,
                Le,
                O * te,
                (ye + (_e / Z.locationSize) * De) * te,
                Ce,
              );
          } else {
            if (fe.isInstancedBufferAttribute) {
              for (let Be = 0; Be < Z.locationSize; Be++) g(Z.location + Be, fe.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                k._maxInstanceCount === void 0 &&
                (k._maxInstanceCount = fe.meshPerAttribute * fe.count);
            } else for (let Be = 0; Be < Z.locationSize; Be++) p(Z.location + Be);
            i.bindBuffer(i.ARRAY_BUFFER, et);
            for (let Be = 0; Be < Z.locationSize; Be++)
              M(
                Z.location + Be,
                _e / Z.locationSize,
                he,
                Le,
                _e * te,
                (_e / Z.locationSize) * Be * te,
                Ce,
              );
          }
        } else if (K !== void 0) {
          let Le = K[re];
          if (Le !== void 0)
            switch (Le.length) {
              case 2:
                i.vertexAttrib2fv(Z.location, Le);
                break;
              case 3:
                i.vertexAttrib3fv(Z.location, Le);
                break;
              case 4:
                i.vertexAttrib4fv(Z.location, Le);
                break;
              default:
                i.vertexAttrib1fv(Z.location, Le);
            }
        }
      }
    }
    T();
  }
  function D() {
    v();
    for (let S in n) {
      let P = n[S];
      for (let B in P) {
        let k = P[B];
        for (let G in k) (f(k[G].object), delete k[G]);
        delete P[B];
      }
      delete n[S];
    }
  }
  function R(S) {
    if (n[S.id] === void 0) return;
    let P = n[S.id];
    for (let B in P) {
      let k = P[B];
      for (let G in k) (f(k[G].object), delete k[G]);
      delete P[B];
    }
    delete n[S.id];
  }
  function C(S) {
    for (let P in n) {
      let B = n[P];
      if (B[S.id] === void 0) continue;
      let k = B[S.id];
      for (let G in k) (f(k[G].object), delete k[G]);
      delete B[S.id];
    }
  }
  function v() {
    (b(), (a = !0), r !== s && ((r = s), c(r.object)));
  }
  function b() {
    ((s.geometry = null), (s.program = null), (s.wireframe = !1));
  }
  return {
    setup: o,
    reset: v,
    resetDefaultState: b,
    dispose: D,
    releaseStatesOfGeometry: R,
    releaseStatesOfProgram: C,
    initAttributes: y,
    enableAttribute: p,
    disableUnusedAttributes: T,
  };
}

function OA(i, e, t) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, f) {
    (i.drawArrays(n, c, f), t.update(f, n, 1));
  }
  function a(c, f, h) {
    h !== 0 && (i.drawArraysInstanced(n, c, f, h), t.update(f, n, h));
  }
  function o(c, f, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, f, 0, h);
    let d = 0;
    for (let m = 0; m < h; m++) d += f[m];
    t.update(d, n, 1);
  }
  function l(c, f, h, u) {
    if (h === 0) return;
    let d = e.get("WEBGL_multi_draw");
    if (d === null) for (let m = 0; m < c.length; m++) a(c[m], f[m], u[m]);
    else {
      d.multiDrawArraysInstancedWEBGL(n, c, 0, f, 0, u, 0, h);
      let m = 0;
      for (let y = 0; y < h; y++) m += f[y] * u[y];
      t.update(m, n, 1);
    }
  }
  ((this.setMode = s),
    (this.render = r),
    (this.renderInstances = a),
    (this.renderMultiDraw = o),
    (this.renderMultiDrawInstances = l));
}

function zA(i, e, t, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      let C = e.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(C) {
    return !(C !== ui && n.convert(C) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(C) {
    let v = C === Vn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(
      C !== ri &&
      n.convert(C) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) &&
      C !== on &&
      !v
    );
  }
  function l(C) {
    if (C === "highp") {
      if (
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0
      )
        return "highp";
      C = "mediump";
    }
    return C === "mediump" &&
      i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 &&
      i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0
      ? "mediump"
      : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp",
    f = l(c);
  f !== c &&
    (console.warn("THREE.WebGLRenderer:", c, "not supported, using", f, "instead."), (c = f));
  let h = t.logarithmicDepthBuffer === !0,
    u = t.reverseDepthBuffer === !0 && e.has("EXT_clip_control"),
    d = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
    m = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    y = i.getParameter(i.MAX_TEXTURE_SIZE),
    p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
    g = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    T = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
    M = i.getParameter(i.MAX_VARYING_VECTORS),
    x = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
    D = m > 0,
    R = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: h,
    reverseDepthBuffer: u,
    maxTextures: d,
    maxVertexTextures: m,
    maxTextureSize: y,
    maxCubemapSize: p,
    maxAttributes: g,
    maxVertexUniforms: T,
    maxVaryings: M,
    maxFragmentUniforms: x,
    vertexTextures: D,
    maxSamples: R,
  };
}

function HA(i) {
  let e = this,
    t = null,
    n = 0,
    s = !1,
    r = !1,
    a = new As(),
    o = new Pt(),
    l = { value: null, needsUpdate: !1 };
  ((this.uniform = l),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (h, u) {
      let d = h.length !== 0 || u || n !== 0 || s;
      return ((s = u), (n = h.length), d);
    }),
    (this.beginShadows = function () {
      ((r = !0), f(null));
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (h, u) {
      t = f(h, u, 0);
    }),
    (this.setState = function (h, u, d) {
      let m = h.clippingPlanes,
        y = h.clipIntersection,
        p = h.clipShadows,
        g = i.get(h);
      if (!s || m === null || m.length === 0 || (r && !p)) r ? f(null) : c();
      else {
        let T = r ? 0 : n,
          M = T * 4,
          x = g.clippingState || null;
        ((l.value = x), (x = f(m, u, M, d)));
        for (let D = 0; D !== M; ++D) x[D] = t[D];
        ((g.clippingState = x),
          (this.numIntersection = y ? this.numPlanes : 0),
          (this.numPlanes += T));
      }
    }));
  function c() {
    (l.value !== t && ((l.value = t), (l.needsUpdate = n > 0)),
      (e.numPlanes = n),
      (e.numIntersection = 0));
  }
  function f(h, u, d, m) {
    let y = h !== null ? h.length : 0,
      p = null;
    if (y !== 0) {
      if (((p = l.value), m !== !0 || p === null)) {
        let g = d + y * 4,
          T = u.matrixWorldInverse;
        (o.getNormalMatrix(T), (p === null || p.length < g) && (p = new Float32Array(g)));
        for (let M = 0, x = d; M !== y; ++M, x += 4)
          (a.copy(h[M]).applyMatrix4(T, o), a.normal.toArray(p, x), (p[x + 3] = a.constant));
      }
      ((l.value = p), (l.needsUpdate = !0));
    }
    return ((e.numPlanes = y), (e.numIntersection = 0), p);
  }
}

function GA(i) {
  let e = new WeakMap();
  function t(a, o) {
    return (o === dl ? (a.mapping = js) : o === pl && (a.mapping = wr), a);
  }
  function n(a) {
    if (a && a.isTexture) {
      let o = a.mapping;
      if (o === dl || o === pl)
        if (e.has(a)) {
          let l = e.get(a).texture;
          return t(l, a.mapping);
        } else {
          let l = a.image;
          if (l && l.height > 0) {
            let c = new Yf(l.height);
            return (
              c.fromEquirectangularTexture(i, a),
              e.set(a, c),
              a.addEventListener("dispose", s),
              t(c.texture, a.mapping)
            );
          } else return null;
        }
    }
    return a;
  }
  function s(a) {
    let o = a.target;
    o.removeEventListener("dispose", s);
    let l = e.get(o);
    l !== void 0 && (e.delete(o), l.dispose());
  }
  function r() {
    e = new WeakMap();
  }
  return { get: n, dispose: r };
}

function VA(i) {
  let e = [],
    t = [],
    n = [],
    s = i,
    r = i - io + 1 + xm.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, s);
    t.push(o);
    let l = 1 / o;
    (a > i - io ? (l = xm[a - i + io - 1]) : a === 0 && (l = 0), n.push(l));
    let c = 1 / (o - 2),
      f = -c,
      h = 1 + c,
      u = [f, f, h, f, h, h, f, f, h, h, f, h],
      d = 6,
      m = 6,
      y = 3,
      p = 2,
      g = 1,
      T = new Float32Array(y * m * d),
      M = new Float32Array(p * m * d),
      x = new Float32Array(g * m * d);
    for (let R = 0; R < d; R++) {
      let C = ((R % 3) * 2) / 3 - 1,
        v = R > 2 ? 0 : -1,
        b = [
          C,
          v,
          0,
          C + 2 / 3,
          v,
          0,
          C + 2 / 3,
          v + 1,
          0,
          C,
          v,
          0,
          C + 2 / 3,
          v + 1,
          0,
          C,
          v + 1,
          0,
        ];
      (T.set(b, y * m * R), M.set(u, p * m * R));
      let S = [R, R, R, R, R, R];
      x.set(S, g * m * R);
    }
    let D = new Et();
    (D.setAttribute("position", new Mt(T, y)),
      D.setAttribute("uv", new Mt(M, p)),
      D.setAttribute("faceIndex", new Mt(x, g)),
      e.push(D),
      s > io && s--);
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}

function Am(i, e, t) {
  let n = new Ct(i, e, t);
  return ((n.texture.mapping = Eo), (n.texture.name = "PMREM.cubeUv"), (n.scissorTest = !0), n);
}

function Uc(i, e, t, n, s) {
  (i.viewport.set(e, t, n, s), i.scissor.set(e, t, n, s));
}

function WA(i, e, t) {
  let n = new Float32Array(na),
    s = new N(0, 1, 0);
  return new At({
    name: "SphericalGaussianBlur",
    defines: {
      n: na,
      CUBEUV_TEXEL_WIDTH: 1 / e,
      CUBEUV_TEXEL_HEIGHT: 1 / t,
      CUBEUV_MAX_MIP: `${i}.0`,
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s },
    },
    vertexShader: Kp(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: $t,
    depthTest: !1,
    depthWrite: !1,
  });
}

function Mm() {
  return new At({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: Kp(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: $t,
    depthTest: !1,
    depthWrite: !1,
  });
}

function Tm() {
  return new At({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: Kp(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: $t,
    depthTest: !1,
    depthWrite: !1,
  });
}

function Kp() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}

function XA(i) {
  let e = new WeakMap(),
    t = null;
  function n(o) {
    if (o && o.isTexture) {
      let l = o.mapping,
        c = l === dl || l === pl,
        f = l === js || l === wr;
      if (c || f) {
        let h = e.get(o),
          u = h !== void 0 ? h.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== u)
          return (
            t === null && (t = new ha(i)),
            (h = c ? t.fromEquirectangular(o, h) : t.fromCubemap(o, h)),
            (h.texture.pmremVersion = o.pmremVersion),
            e.set(o, h),
            h.texture
          );
        if (h !== void 0) return h.texture;
        {
          let d = o.image;
          return (c && d && d.height > 0) || (f && d && s(d))
            ? (t === null && (t = new ha(i)),
              (h = c ? t.fromEquirectangular(o) : t.fromCubemap(o)),
              (h.texture.pmremVersion = o.pmremVersion),
              e.set(o, h),
              o.addEventListener("dispose", r),
              h.texture)
            : null;
        }
      }
    }
    return o;
  }
  function s(o) {
    let l = 0,
      c = 6;
    for (let f = 0; f < c; f++) o[f] !== void 0 && l++;
    return l === c;
  }
  function r(o) {
    let l = o.target;
    l.removeEventListener("dispose", r);
    let c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function a() {
    ((e = new WeakMap()), t !== null && (t.dispose(), (t = null)));
  }
  return { get: n, dispose: a };
}

function YA(i) {
  let e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s =
          i.getExtension("WEBGL_depth_texture") ||
          i.getExtension("MOZ_WEBGL_depth_texture") ||
          i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s =
          i.getExtension("EXT_texture_filter_anisotropic") ||
          i.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s =
          i.getExtension("WEBGL_compressed_texture_s3tc") ||
          i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s =
          i.getExtension("WEBGL_compressed_texture_pvrtc") ||
          i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return ((e[n] = s), s);
  }
  return {
    has: function (n) {
      return t(n) !== null;
    },
    init: function () {
      (t("EXT_color_buffer_float"),
        t("WEBGL_clip_cull_distance"),
        t("OES_texture_float_linear"),
        t("EXT_color_buffer_half_float"),
        t("WEBGL_multisampled_render_to_texture"),
        t("WEBGL_render_shared_exponent"));
    },
    get: function (n) {
      let s = t(n);
      return (s === null && $o("THREE.WebGLRenderer: " + n + " extension not supported."), s);
    },
  };
}

function KA(i, e, t, n) {
  let s = {},
    r = new WeakMap();
  function a(h) {
    let u = h.target;
    u.index !== null && e.remove(u.index);
    for (let m in u.attributes) e.remove(u.attributes[m]);
    for (let m in u.morphAttributes) {
      let y = u.morphAttributes[m];
      for (let p = 0, g = y.length; p < g; p++) e.remove(y[p]);
    }
    (u.removeEventListener("dispose", a), delete s[u.id]);
    let d = r.get(u);
    (d && (e.remove(d), r.delete(u)),
      n.releaseStatesOfGeometry(u),
      u.isInstancedBufferGeometry === !0 && delete u._maxInstanceCount,
      t.memory.geometries--);
  }
  function o(h, u) {
    return (
      s[u.id] === !0 || (u.addEventListener("dispose", a), (s[u.id] = !0), t.memory.geometries++),
      u
    );
  }
  function l(h) {
    let u = h.attributes;
    for (let m in u) e.update(u[m], i.ARRAY_BUFFER);
    let d = h.morphAttributes;
    for (let m in d) {
      let y = d[m];
      for (let p = 0, g = y.length; p < g; p++) e.update(y[p], i.ARRAY_BUFFER);
    }
  }
  function c(h) {
    let u = [],
      d = h.index,
      m = h.attributes.position,
      y = 0;
    if (d !== null) {
      let T = d.array;
      y = d.version;
      for (let M = 0, x = T.length; M < x; M += 3) {
        let D = T[M + 0],
          R = T[M + 1],
          C = T[M + 2];
        u.push(D, R, R, C, C, D);
      }
    } else if (m !== void 0) {
      let T = m.array;
      y = m.version;
      for (let M = 0, x = T.length / 3 - 1; M < x; M += 3) {
        let D = M + 0,
          R = M + 1,
          C = M + 2;
        u.push(D, R, R, C, C, D);
      }
    } else return;
    let p = new (Sv(u) ? Tl : Ml)(u, 1);
    p.version = y;
    let g = r.get(h);
    (g && e.remove(g), r.set(h, p));
  }
  function f(h) {
    let u = r.get(h);
    if (u) {
      let d = h.index;
      d !== null && u.version < d.version && c(h);
    } else c(h);
    return r.get(h);
  }
  return { get: o, update: l, getWireframeAttribute: f };
}

function QA(i, e, t) {
  let n;
  function s(u) {
    n = u;
  }
  let r, a;
  function o(u) {
    ((r = u.type), (a = u.bytesPerElement));
  }
  function l(u, d) {
    (i.drawElements(n, d, r, u * a), t.update(d, n, 1));
  }
  function c(u, d, m) {
    m !== 0 && (i.drawElementsInstanced(n, d, r, u * a, m), t.update(d, n, m));
  }
  function f(u, d, m) {
    if (m === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, d, 0, r, u, 0, m);
    let p = 0;
    for (let g = 0; g < m; g++) p += d[g];
    t.update(p, n, 1);
  }
  function h(u, d, m, y) {
    if (m === 0) return;
    let p = e.get("WEBGL_multi_draw");
    if (p === null) for (let g = 0; g < u.length; g++) c(u[g] / a, d[g], y[g]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, d, 0, r, u, 0, y, 0, m);
      let g = 0;
      for (let T = 0; T < m; T++) g += d[T] * y[T];
      t.update(g, n, 1);
    }
  }
  ((this.setMode = s),
    (this.setIndex = o),
    (this.render = l),
    (this.renderInstances = c),
    (this.renderMultiDraw = f),
    (this.renderMultiDrawInstances = h));
}

function qA(i) {
  let e = { geometries: 0, textures: 0 },
    t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch ((t.calls++, a)) {
      case i.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case i.LINES:
        t.lines += o * (r / 2);
        break;
      case i.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case i.LINE_LOOP:
        t.lines += o * r;
        break;
      case i.POINTS:
        t.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    ((t.calls = 0), (t.triangles = 0), (t.points = 0), (t.lines = 0));
  }
  return { memory: e, render: t, programs: null, autoReset: !0, reset: s, update: n };
}

function ZA(i, e, t) {
  let n = new WeakMap(),
    s = new Vt();
  function r(a, o, l) {
    let c = a.morphTargetInfluences,
      f = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color,
      h = f !== void 0 ? f.length : 0,
      u = n.get(o);
    if (u === void 0 || u.count !== h) {
      let b = function () {
        (C.dispose(), n.delete(o), o.removeEventListener("dispose", b));
      };
      u !== void 0 && u.texture.dispose();
      let d = o.morphAttributes.position !== void 0,
        m = o.morphAttributes.normal !== void 0,
        y = o.morphAttributes.color !== void 0,
        p = o.morphAttributes.position || [],
        g = o.morphAttributes.normal || [],
        T = o.morphAttributes.color || [],
        M = 0;
      (d === !0 && (M = 1), m === !0 && (M = 2), y === !0 && (M = 3));
      let x = o.attributes.position.count * M,
        D = 1;
      x > e.maxTextureSize && ((D = Math.ceil(x / e.maxTextureSize)), (x = e.maxTextureSize));
      let R = new Float32Array(x * D * 4 * h),
        C = new co(R, x, D, h);
      ((C.type = on), (C.needsUpdate = !0));
      let v = M * 4;
      for (let S = 0; S < h; S++) {
        let P = p[S],
          B = g[S],
          k = T[S],
          G = x * D * 4 * S;
        for (let j = 0; j < P.count; j++) {
          let K = j * v;
          (d === !0 &&
            (s.fromBufferAttribute(P, j),
            (R[G + K + 0] = s.x),
            (R[G + K + 1] = s.y),
            (R[G + K + 2] = s.z),
            (R[G + K + 3] = 0)),
            m === !0 &&
              (s.fromBufferAttribute(B, j),
              (R[G + K + 4] = s.x),
              (R[G + K + 5] = s.y),
              (R[G + K + 6] = s.z),
              (R[G + K + 7] = 0)),
            y === !0 &&
              (s.fromBufferAttribute(k, j),
              (R[G + K + 8] = s.x),
              (R[G + K + 9] = s.y),
              (R[G + K + 10] = s.z),
              (R[G + K + 11] = k.itemSize === 4 ? s.w : 1)));
        }
      }
      ((u = { count: h, texture: C, size: new pe(x, D) }),
        n.set(o, u),
        o.addEventListener("dispose", b));
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", a.morphTexture, t);
    else {
      let d = 0;
      for (let y = 0; y < c.length; y++) d += c[y];
      let m = o.morphTargetsRelative ? 1 : 1 - d;
      (l.getUniforms().setValue(i, "morphTargetBaseInfluence", m),
        l.getUniforms().setValue(i, "morphTargetInfluences", c));
    }
    (l.getUniforms().setValue(i, "morphTargetsTexture", u.texture, t),
      l.getUniforms().setValue(i, "morphTargetsTextureSize", u.size));
  }
  return { update: r };
}

function jA(i, e, t, n) {
  let s = new WeakMap();
  function r(l) {
    let c = n.render.frame,
      f = l.geometry,
      h = e.get(l, f);
    if (
      (s.get(h) !== c && (e.update(h), s.set(h, c)),
      l.isInstancedMesh &&
        (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o),
        s.get(l) !== c &&
          (t.update(l.instanceMatrix, i.ARRAY_BUFFER),
          l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER),
          s.set(l, c))),
      l.isSkinnedMesh)
    ) {
      let u = l.skeleton;
      s.get(u) !== c && (u.update(), s.set(u, c));
    }
    return h;
  }
  function a() {
    s = new WeakMap();
  }
  function o(l) {
    let c = l.target;
    (c.removeEventListener("dispose", o),
      t.remove(c.instanceMatrix),
      c.instanceColor !== null && t.remove(c.instanceColor));
  }
  return { update: r, dispose: a };
}

function Ro(i, e, t) {
  let n = i[0];
  if (n <= 0 || n > 0) return i;
  let s = e * t,
    r = bm[s];
  if ((r === void 0 && ((r = new Float32Array(s)), (bm[s] = r)), e !== 0)) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) ((o += t), i[a].toArray(r, o));
  }
  return r;
}

function Ii(i, e) {
  if (i.length !== e.length) return !1;
  for (let t = 0, n = i.length; t < n; t++) if (i[t] !== e[t]) return !1;
  return !0;
}

function Ui(i, e) {
  for (let t = 0, n = e.length; t < n; t++) i[t] = e[t];
}

function qh(i, e) {
  let t = Em[e];
  t === void 0 && ((t = new Int32Array(e)), (Em[e] = t));
  for (let n = 0; n !== e; ++n) t[n] = i.allocateTextureUnit();
  return t;
}

function JA(i, e) {
  let t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), (t[0] = e));
}

function $A(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) &&
      (i.uniform2f(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (Ii(t, e)) return;
    (i.uniform2fv(this.addr, e), Ui(t, e));
  }
}

function eM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (i.uniform3f(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else if (e.r !== void 0)
    (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) &&
      (i.uniform3f(this.addr, e.r, e.g, e.b), (t[0] = e.r), (t[1] = e.g), (t[2] = e.b));
  else {
    if (Ii(t, e)) return;
    (i.uniform3fv(this.addr, e), Ui(t, e));
  }
}

function tM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (i.uniform4f(this.addr, e.x, e.y, e.z, e.w),
      (t[0] = e.x),
      (t[1] = e.y),
      (t[2] = e.z),
      (t[3] = e.w));
  else {
    if (Ii(t, e)) return;
    (i.uniform4fv(this.addr, e), Ui(t, e));
  }
}

function iM(i, e) {
  let t = this.cache,
    n = e.elements;
  if (n === void 0) {
    if (Ii(t, e)) return;
    (i.uniformMatrix2fv(this.addr, !1, e), Ui(t, e));
  } else {
    if (Ii(t, n)) return;
    (Dm.set(n), i.uniformMatrix2fv(this.addr, !1, Dm), Ui(t, n));
  }
}

function nM(i, e) {
  let t = this.cache,
    n = e.elements;
  if (n === void 0) {
    if (Ii(t, e)) return;
    (i.uniformMatrix3fv(this.addr, !1, e), Ui(t, e));
  } else {
    if (Ii(t, n)) return;
    (Rm.set(n), i.uniformMatrix3fv(this.addr, !1, Rm), Ui(t, n));
  }
}

function sM(i, e) {
  let t = this.cache,
    n = e.elements;
  if (n === void 0) {
    if (Ii(t, e)) return;
    (i.uniformMatrix4fv(this.addr, !1, e), Ui(t, e));
  } else {
    if (Ii(t, n)) return;
    (Cm.set(n), i.uniformMatrix4fv(this.addr, !1, Cm), Ui(t, n));
  }
}

function rM(i, e) {
  let t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), (t[0] = e));
}

function aM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) &&
      (i.uniform2i(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (Ii(t, e)) return;
    (i.uniform2iv(this.addr, e), Ui(t, e));
  }
}

function oM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (i.uniform3i(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else {
    if (Ii(t, e)) return;
    (i.uniform3iv(this.addr, e), Ui(t, e));
  }
}

function lM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (i.uniform4i(this.addr, e.x, e.y, e.z, e.w),
      (t[0] = e.x),
      (t[1] = e.y),
      (t[2] = e.z),
      (t[3] = e.w));
  else {
    if (Ii(t, e)) return;
    (i.uniform4iv(this.addr, e), Ui(t, e));
  }
}

function cM(i, e) {
  let t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), (t[0] = e));
}

function fM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y) &&
      (i.uniform2ui(this.addr, e.x, e.y), (t[0] = e.x), (t[1] = e.y));
  else {
    if (Ii(t, e)) return;
    (i.uniform2uiv(this.addr, e), Ui(t, e));
  }
}

function hM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) &&
      (i.uniform3ui(this.addr, e.x, e.y, e.z), (t[0] = e.x), (t[1] = e.y), (t[2] = e.z));
  else {
    if (Ii(t, e)) return;
    (i.uniform3uiv(this.addr, e), Ui(t, e));
  }
}

function uM(i, e) {
  let t = this.cache;
  if (e.x !== void 0)
    (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) &&
      (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w),
      (t[0] = e.x),
      (t[1] = e.y),
      (t[2] = e.z),
      (t[3] = e.w));
  else {
    if (Ii(t, e)) return;
    (i.uniform4uiv(this.addr, e), Ui(t, e));
  }
}

function dM(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  (this.type === i.SAMPLER_2D_SHADOW ? ((wm.compareFunction = Xp), (r = wm)) : (r = Ev),
    t.setTexture2D(e || r, s));
}

function pM(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), t.setTexture3D(e || Rv, s));
}

function mM(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), t.setTextureCube(e || Dv, s));
}

function gM(i, e, t) {
  let n = this.cache,
    s = t.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), t.setTexture2DArray(e || Cv, s));
}

function vM(i) {
  switch (i) {
    case 5126:
      return JA;
    case 35664:
      return $A;
    case 35665:
      return eM;
    case 35666:
      return tM;
    case 35674:
      return iM;
    case 35675:
      return nM;
    case 35676:
      return sM;
    case 5124:
    case 35670:
      return rM;
    case 35667:
    case 35671:
      return aM;
    case 35668:
    case 35672:
      return oM;
    case 35669:
    case 35673:
      return lM;
    case 5125:
      return cM;
    case 36294:
      return fM;
    case 36295:
      return hM;
    case 36296:
      return uM;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return dM;
    case 35679:
    case 36299:
    case 36307:
      return pM;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return mM;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return gM;
  }
}

function xM(i, e) {
  i.uniform1fv(this.addr, e);
}

function yM(i, e) {
  let t = Ro(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}

function SM(i, e) {
  let t = Ro(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}

function AM(i, e) {
  let t = Ro(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}

function MM(i, e) {
  let t = Ro(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, t);
}

function TM(i, e) {
  let t = Ro(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, t);
}

function wM(i, e) {
  let t = Ro(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, t);
}

function bM(i, e) {
  i.uniform1iv(this.addr, e);
}

function EM(i, e) {
  i.uniform2iv(this.addr, e);
}

function CM(i, e) {
  i.uniform3iv(this.addr, e);
}

function RM(i, e) {
  i.uniform4iv(this.addr, e);
}

function DM(i, e) {
  i.uniform1uiv(this.addr, e);
}

function _M(i, e) {
  i.uniform2uiv(this.addr, e);
}

function PM(i, e) {
  i.uniform3uiv(this.addr, e);
}

function IM(i, e) {
  i.uniform4uiv(this.addr, e);
}

function UM(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = qh(t, s);
  Ii(n, r) || (i.uniform1iv(this.addr, r), Ui(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2D(e[a] || Ev, r[a]);
}

function BM(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = qh(t, s);
  Ii(n, r) || (i.uniform1iv(this.addr, r), Ui(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || Rv, r[a]);
}

function LM(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = qh(t, s);
  Ii(n, r) || (i.uniform1iv(this.addr, r), Ui(n, r));
  for (let a = 0; a !== s; ++a) t.setTextureCube(e[a] || Dv, r[a]);
}

function FM(i, e, t) {
  let n = this.cache,
    s = e.length,
    r = qh(t, s);
  Ii(n, r) || (i.uniform1iv(this.addr, r), Ui(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || Cv, r[a]);
}

function NM(i) {
  switch (i) {
    case 5126:
      return xM;
    case 35664:
      return yM;
    case 35665:
      return SM;
    case 35666:
      return AM;
    case 35674:
      return MM;
    case 35675:
      return TM;
    case 35676:
      return wM;
    case 5124:
    case 35670:
      return bM;
    case 35667:
    case 35671:
      return EM;
    case 35668:
    case 35672:
      return CM;
    case 35669:
    case 35673:
      return RM;
    case 5125:
      return DM;
    case 36294:
      return _M;
    case 36295:
      return PM;
    case 36296:
      return IM;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return UM;
    case 35679:
    case 36299:
    case 36307:
      return BM;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return LM;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return FM;
  }
}

function _m(i, e) {
  (i.seq.push(e), (i.map[e.id] = e));
}

function kM(i, e, t) {
  let n = i.name,
    s = n.length;
  for (Zu.lastIndex = 0; ; ) {
    let r = Zu.exec(n),
      a = Zu.lastIndex,
      o = r[1],
      l = r[2] === "]",
      c = r[3];
    if ((l && (o = o | 0), c === void 0 || (c === "[" && a + 2 === s))) {
      _m(t, c === void 0 ? new Ed(o, i, e) : new Cd(o, i, e));
      break;
    } else {
      let h = t.map[o];
      (h === void 0 && ((h = new Rd(o)), _m(t, h)), (t = h));
    }
  }
}

function Pm(i, e, t) {
  let n = i.createShader(e);
  return (i.shaderSource(n, t), i.compileShader(n), n);
}

function HM(i, e) {
  let t = i.split(`
`),
    n = [],
    s = Math.max(e - 6, 0),
    r = Math.min(e + 6, t.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}

function GM(i) {
  Yt._getMatrix(Im, Yt.workingColorSpace, i);
  let e = `mat3( ${Im.elements.map((t) => t.toFixed(4))} )`;
  switch (Yt.getTransfer(i)) {
    case Ql:
      return [e, "LinearTransferOETF"];
    case ni:
      return [e, "sRGBTransferOETF"];
    default:
      return (
        console.warn("THREE.WebGLProgram: Unsupported color space: ", i),
        [e, "LinearTransferOETF"]
      );
  }
}

function Um(i, e, t) {
  let n = i.getShaderParameter(e, i.COMPILE_STATUS),
    s = i.getShaderInfoLog(e).trim();
  if (n && s === "") return "";
  let r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    let a = parseInt(r[1]);
    return (
      t.toUpperCase() +
      `

` +
      s +
      `

` +
      HM(i.getShaderSource(e), a)
    );
  } else return s;
}

function VM(i, e) {
  let t = GM(e);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,
    "}",
  ].join(`
`);
}

function WM(i, e) {
  let t;
  switch (e) {
    case ev:
      t = "Linear";
      break;
    case tv:
      t = "Reinhard";
      break;
    case iv:
      t = "Cineon";
      break;
    case nv:
      t = "ACESFilmic";
      break;
    case rv:
      t = "AgX";
      break;
    case av:
      t = "Neutral";
      break;
    case sv:
      t = "Custom";
      break;
    default:
      (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), (t = "Linear"));
  }
  return "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}

function XM() {
  Yt.getLuminanceCoefficients(Bc);
  let i = Bc.x.toFixed(4),
    e = Bc.y.toFixed(4),
    t = Bc.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}

function YM(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(tl).join(`
`);
}

function KM(i) {
  let e = [];
  for (let t in i) {
    let n = i[t];
    n !== !1 && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
