function AT(i, e) {
  function t() {
    let V = !1,
      Ne = new Vt(),
      Me = null,
      Ie = new Vt(0, 0, 0, 0);
    return {
      setMask: function (Je) {
        Me !== Je && !V && (i.colorMask(Je, Je, Je, Je), (Me = Je));
      },
      setLocked: function (Je) {
        V = Je;
      },
      setClear: function (Je, je, vt, ct, vi) {
        (vi === !0 && ((Je *= ct), (je *= ct), (vt *= ct)),
          Ne.set(Je, je, vt, ct),
          Ie.equals(Ne) === !1 && (i.clearColor(Je, je, vt, ct), Ie.copy(Ne)));
      },
      reset: function () {
        ((V = !1), (Me = null), Ie.set(-1, 0, 0, 0));
      },
    };
  }
  function n() {
    let V = !1,
      Ne = !1,
      Me = null,
      Ie = null,
      Je = null;
    return {
      setReversed: function (je) {
        if (Ne !== je) {
          let vt = e.get("EXT_clip_control");
          Ne
            ? vt.clipControlEXT(vt.LOWER_LEFT_EXT, vt.ZERO_TO_ONE_EXT)
            : vt.clipControlEXT(vt.LOWER_LEFT_EXT, vt.NEGATIVE_ONE_TO_ONE_EXT);
          let ct = Je;
          ((Je = null), this.setClear(ct));
        }
        Ne = je;
      },
      getReversed: function () {
        return Ne;
      },
      setTest: function (je) {
        je ? Be(i.DEPTH_TEST) : O(i.DEPTH_TEST);
      },
      setMask: function (je) {
        Me !== je && !V && (i.depthMask(je), (Me = je));
      },
      setFunc: function (je) {
        if ((Ne && (je = ST[je]), Ie !== je)) {
          switch (je) {
            case ff:
              i.depthFunc(i.NEVER);
              break;
            case ao:
              i.depthFunc(i.ALWAYS);
              break;
            case hf:
              i.depthFunc(i.LESS);
              break;
            case la:
              i.depthFunc(i.LEQUAL);
              break;
            case uf:
              i.depthFunc(i.EQUAL);
              break;
            case df:
              i.depthFunc(i.GEQUAL);
              break;
            case pf:
              i.depthFunc(i.GREATER);
              break;
            case mf:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          Ie = je;
        }
      },
      setLocked: function (je) {
        V = je;
      },
      setClear: function (je) {
        Je !== je && (Ne && (je = 1 - je), i.clearDepth(je), (Je = je));
      },
      reset: function () {
        ((V = !1), (Me = null), (Ie = null), (Je = null), (Ne = !1));
      },
    };
  }
  function s() {
    let V = !1,
      Ne = null,
      Me = null,
      Ie = null,
      Je = null,
      je = null,
      vt = null,
      ct = null,
      vi = null;
    return {
      setTest: function (zt) {
        V || (zt ? Be(i.STENCIL_TEST) : O(i.STENCIL_TEST));
      },
      setMask: function (zt) {
        Ne !== zt && !V && (i.stencilMask(zt), (Ne = zt));
      },
      setFunc: function (zt, Ti, ai) {
        (Me !== zt || Ie !== Ti || Je !== ai) &&
          (i.stencilFunc(zt, Ti, ai), (Me = zt), (Ie = Ti), (Je = ai));
      },
      setOp: function (zt, Ti, ai) {
        (je !== zt || vt !== Ti || ct !== ai) &&
          (i.stencilOp(zt, Ti, ai), (je = zt), (vt = Ti), (ct = ai));
      },
      setLocked: function (zt) {
        V = zt;
      },
      setClear: function (zt) {
        vi !== zt && (i.clearStencil(zt), (vi = zt));
      },
      reset: function () {
        ((V = !1),
          (Ne = null),
          (Me = null),
          (Ie = null),
          (Je = null),
          (je = null),
          (vt = null),
          (ct = null),
          (vi = null));
      },
    };
  }
  let r = new t(),
    a = new n(),
    o = new s(),
    l = new WeakMap(),
    c = new WeakMap(),
    f = {},
    h = {},
    u = new WeakMap(),
    d = [],
    m = null,
    y = !1,
    p = null,
    g = null,
    T = null,
    M = null,
    x = null,
    D = null,
    R = null,
    C = new Oe(0, 0, 0),
    v = 0,
    b = !1,
    S = null,
    P = null,
    B = null,
    k = null,
    G = null,
    j = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
    K = !1,
    re = 0,
    Z = i.getParameter(i.VERSION);
  Z.indexOf("WebGL") !== -1
    ? ((re = parseFloat(/^WebGL (\d)/.exec(Z)[1])), (K = re >= 1))
    : Z.indexOf("OpenGL ES") !== -1 &&
      ((re = parseFloat(/^OpenGL ES (\d)/.exec(Z)[1])), (K = re >= 2));
  let fe = null,
    Le = {},
    _e = i.getParameter(i.SCISSOR_BOX),
    Ze = i.getParameter(i.VIEWPORT),
    et = new Vt().fromArray(_e),
    he = new Vt().fromArray(Ze);
  function te(V, Ne, Me, Ie) {
    let Je = new Uint8Array(4),
      je = i.createTexture();
    (i.bindTexture(V, je),
      i.texParameteri(V, i.TEXTURE_MIN_FILTER, i.NEAREST),
      i.texParameteri(V, i.TEXTURE_MAG_FILTER, i.NEAREST));
    for (let vt = 0; vt < Me; vt++)
      V === i.TEXTURE_3D || V === i.TEXTURE_2D_ARRAY
        ? i.texImage3D(Ne, 0, i.RGBA, 1, 1, Ie, 0, i.RGBA, i.UNSIGNED_BYTE, Je)
        : i.texImage2D(Ne + vt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, Je);
    return je;
  }
  let Ce = {};
  ((Ce[i.TEXTURE_2D] = te(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
    (Ce[i.TEXTURE_CUBE_MAP] = te(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (Ce[i.TEXTURE_2D_ARRAY] = te(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1)),
    (Ce[i.TEXTURE_3D] = te(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    a.setClear(1),
    o.setClear(0),
    Be(i.DEPTH_TEST),
    a.setFunc(la),
    Y(!1),
    ee(ud),
    Be(i.CULL_FACE),
    w($t));
  function Be(V) {
    f[V] !== !0 && (i.enable(V), (f[V] = !0));
  }
  function O(V) {
    f[V] !== !1 && (i.disable(V), (f[V] = !1));
  }
  function ye(V, Ne) {
    return h[V] !== Ne
      ? (i.bindFramebuffer(V, Ne),
        (h[V] = Ne),
        V === i.DRAW_FRAMEBUFFER && (h[i.FRAMEBUFFER] = Ne),
        V === i.FRAMEBUFFER && (h[i.DRAW_FRAMEBUFFER] = Ne),
        !0)
      : !1;
  }
  function De(V, Ne) {
    let Me = d,
      Ie = !1;
    if (V) {
      ((Me = u.get(Ne)), Me === void 0 && ((Me = []), u.set(Ne, Me)));
      let Je = V.textures;
      if (Me.length !== Je.length || Me[0] !== i.COLOR_ATTACHMENT0) {
        for (let je = 0, vt = Je.length; je < vt; je++) Me[je] = i.COLOR_ATTACHMENT0 + je;
        ((Me.length = Je.length), (Ie = !0));
      }
    } else Me[0] !== i.BACK && ((Me[0] = i.BACK), (Ie = !0));
    Ie && i.drawBuffers(Me);
  }
  function Pe(V) {
    return m !== V ? (i.useProgram(V), (m = V), !0) : !1;
  }
  let ne = { [Mr]: i.FUNC_ADD, [Lg]: i.FUNC_SUBTRACT, [Fg]: i.FUNC_REVERSE_SUBTRACT };
  ((ne[Ng] = i.MIN), (ne[kg] = i.MAX));
  let ge = {
    [Og]: i.ZERO,
    [zg]: i.ONE,
    [Hg]: i.SRC_COLOR,
    [lf]: i.SRC_ALPHA,
    [Kg]: i.SRC_ALPHA_SATURATE,
    [Xg]: i.DST_COLOR,
    [Vg]: i.DST_ALPHA,
    [Gg]: i.ONE_MINUS_SRC_COLOR,
    [cf]: i.ONE_MINUS_SRC_ALPHA,
    [Yg]: i.ONE_MINUS_DST_COLOR,
    [Wg]: i.ONE_MINUS_DST_ALPHA,
    [Qg]: i.CONSTANT_COLOR,
    [qg]: i.ONE_MINUS_CONSTANT_COLOR,
    [Zg]: i.CONSTANT_ALPHA,
    [jg]: i.ONE_MINUS_CONSTANT_ALPHA,
  };
  function w(V, Ne, Me, Ie, Je, je, vt, ct, vi, zt) {
    if (V === $t) {
      y === !0 && (O(i.BLEND), (y = !1));
      return;
    }
    if ((y === !1 && (Be(i.BLEND), (y = !0)), V !== Bg)) {
      if (V !== p || zt !== b) {
        if (((g !== Mr || x !== Mr) && (i.blendEquation(i.FUNC_ADD), (g = Mr), (x = Mr)), zt))
          switch (V) {
            case qs:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ul:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case dd:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case pd:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", V);
              break;
          }
        else
          switch (V) {
            case qs:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case ul:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case dd:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case pd:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", V);
              break;
          }
        ((T = null),
          (M = null),
          (D = null),
          (R = null),
          C.set(0, 0, 0),
          (v = 0),
          (p = V),
          (b = zt));
      }
      return;
    }
    ((Je = Je || Ne),
      (je = je || Me),
      (vt = vt || Ie),
      (Ne !== g || Je !== x) && (i.blendEquationSeparate(ne[Ne], ne[Je]), (g = Ne), (x = Je)),
      (Me !== T || Ie !== M || je !== D || vt !== R) &&
        (i.blendFuncSeparate(ge[Me], ge[Ie], ge[je], ge[vt]),
        (T = Me),
        (M = Ie),
        (D = je),
        (R = vt)),
      (ct.equals(C) === !1 || vi !== v) &&
        (i.blendColor(ct.r, ct.g, ct.b, vi), C.copy(ct), (v = vi)),
      (p = V),
      (b = !1));
  }
  function I(V, Ne) {
    V.side === oi ? O(i.CULL_FACE) : Be(i.CULL_FACE);
    let Me = V.side === Di;
    (Ne && (Me = !Me),
      Y(Me),
      V.blending === qs && V.transparent === !1
        ? w($t)
        : w(
            V.blending,
            V.blendEquation,
            V.blendSrc,
            V.blendDst,
            V.blendEquationAlpha,
            V.blendSrcAlpha,
            V.blendDstAlpha,
            V.blendColor,
            V.blendAlpha,
            V.premultipliedAlpha,
          ),
      a.setFunc(V.depthFunc),
      a.setTest(V.depthTest),
      a.setMask(V.depthWrite),
      r.setMask(V.colorWrite));
    let Ie = V.stencilWrite;
    (o.setTest(Ie),
      Ie &&
        (o.setMask(V.stencilWriteMask),
        o.setFunc(V.stencilFunc, V.stencilRef, V.stencilFuncMask),
        o.setOp(V.stencilFail, V.stencilZFail, V.stencilZPass)),
      Ue(V.polygonOffset, V.polygonOffsetFactor, V.polygonOffsetUnits),
      V.alphaToCoverage === !0 ? Be(i.SAMPLE_ALPHA_TO_COVERAGE) : O(i.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function Y(V) {
    S !== V && (V ? i.frontFace(i.CW) : i.frontFace(i.CCW), (S = V));
  }
  function ee(V) {
    (V !== Pg
      ? (Be(i.CULL_FACE),
        V !== P &&
          (V === ud
            ? i.cullFace(i.BACK)
            : V === Ig
              ? i.cullFace(i.FRONT)
              : i.cullFace(i.FRONT_AND_BACK)))
      : O(i.CULL_FACE),
      (P = V));
  }
  function le(V) {
    V !== B && (K && i.lineWidth(V), (B = V));
  }
  function Ue(V, Ne, Me) {
    V
      ? (Be(i.POLYGON_OFFSET_FILL),
        (k !== Ne || G !== Me) && (i.polygonOffset(Ne, Me), (k = Ne), (G = Me)))
      : O(i.POLYGON_OFFSET_FILL);
  }
  function Se(V) {
    V ? Be(i.SCISSOR_TEST) : O(i.SCISSOR_TEST);
  }
  function U(V) {
    (V === void 0 && (V = i.TEXTURE0 + j - 1), fe !== V && (i.activeTexture(V), (fe = V)));
  }
  function _(V, Ne, Me) {
    Me === void 0 && (fe === null ? (Me = i.TEXTURE0 + j - 1) : (Me = fe));
    let Ie = Le[Me];
    (Ie === void 0 && ((Ie = { type: void 0, texture: void 0 }), (Le[Me] = Ie)),
      (Ie.type !== V || Ie.texture !== Ne) &&
        (fe !== Me && (i.activeTexture(Me), (fe = Me)),
        i.bindTexture(V, Ne || Ce[V]),
        (Ie.type = V),
        (Ie.texture = Ne)));
  }
  function J() {
    let V = Le[fe];
    V !== void 0 &&
      V.type !== void 0 &&
      (i.bindTexture(V.type, null), (V.type = void 0), (V.texture = void 0));
  }
  function ce() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function we() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function A() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function W() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function q() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function Q() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function Re() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function ae() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function ve() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function Ee() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (V) {
      console.error("THREE.WebGLState:", V);
    }
  }
  function Fe(V) {
    et.equals(V) === !1 && (i.scissor(V.x, V.y, V.z, V.w), et.copy(V));
  }
  function z(V) {
    he.equals(V) === !1 && (i.viewport(V.x, V.y, V.z, V.w), he.copy(V));
  }
  function be(V, Ne) {
    let Me = c.get(Ne);
    Me === void 0 && ((Me = new WeakMap()), c.set(Ne, Me));
    let Ie = Me.get(V);
    Ie === void 0 && ((Ie = i.getUniformBlockIndex(Ne, V.name)), Me.set(V, Ie));
  }
  function We(V, Ne) {
    let Ie = c.get(Ne).get(V);
    l.get(Ne) !== Ie && (i.uniformBlockBinding(Ne, Ie, V.__bindingPointIndex), l.set(Ne, Ie));
  }
  function rt() {
    (i.disable(i.BLEND),
      i.disable(i.CULL_FACE),
      i.disable(i.DEPTH_TEST),
      i.disable(i.POLYGON_OFFSET_FILL),
      i.disable(i.SCISSOR_TEST),
      i.disable(i.STENCIL_TEST),
      i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
      i.blendEquation(i.FUNC_ADD),
      i.blendFunc(i.ONE, i.ZERO),
      i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
      i.blendColor(0, 0, 0, 0),
      i.colorMask(!0, !0, !0, !0),
      i.clearColor(0, 0, 0, 0),
      i.depthMask(!0),
      i.depthFunc(i.LESS),
      a.setReversed(!1),
      i.clearDepth(1),
      i.stencilMask(4294967295),
      i.stencilFunc(i.ALWAYS, 0, 4294967295),
      i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
      i.clearStencil(0),
      i.cullFace(i.BACK),
      i.frontFace(i.CCW),
      i.polygonOffset(0, 0),
      i.activeTexture(i.TEXTURE0),
      i.bindFramebuffer(i.FRAMEBUFFER, null),
      i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
      i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
      i.useProgram(null),
      i.lineWidth(1),
      i.scissor(0, 0, i.canvas.width, i.canvas.height),
      i.viewport(0, 0, i.canvas.width, i.canvas.height),
      (f = {}),
      (fe = null),
      (Le = {}),
      (h = {}),
      (u = new WeakMap()),
      (d = []),
      (m = null),
      (y = !1),
      (p = null),
      (g = null),
      (T = null),
      (M = null),
      (x = null),
      (D = null),
      (R = null),
      (C = new Oe(0, 0, 0)),
      (v = 0),
      (b = !1),
      (S = null),
      (P = null),
      (B = null),
      (k = null),
      (G = null),
      et.set(0, 0, i.canvas.width, i.canvas.height),
      he.set(0, 0, i.canvas.width, i.canvas.height),
      r.reset(),
      a.reset(),
      o.reset());
  }
  return {
    buffers: { color: r, depth: a, stencil: o },
    enable: Be,
    disable: O,
    bindFramebuffer: ye,
    drawBuffers: De,
    useProgram: Pe,
    setBlending: w,
    setMaterial: I,
    setFlipSided: Y,
    setCullFace: ee,
    setLineWidth: le,
    setPolygonOffset: Ue,
    setScissorTest: Se,
    activeTexture: U,
    bindTexture: _,
    unbindTexture: J,
    compressedTexImage2D: ce,
    compressedTexImage3D: we,
    texImage2D: ve,
    texImage3D: Ee,
    updateUBOMapping: be,
    uniformBlockBinding: We,
    texStorage2D: Re,
    texStorage3D: ae,
    texSubImage2D: A,
    texSubImage3D: W,
    compressedTexSubImage2D: q,
    compressedTexSubImage3D: Q,
    scissor: Fe,
    viewport: z,
    reset: rt,
  };
}

function MT(i, e) {
  let t = i.image && i.image.width ? i.image.width / i.image.height : 1;
  return (
    t > e
      ? ((i.repeat.x = 1),
        (i.repeat.y = t / e),
        (i.offset.x = 0),
        (i.offset.y = (1 - i.repeat.y) / 2))
      : ((i.repeat.x = e / t),
        (i.repeat.y = 1),
        (i.offset.x = (1 - i.repeat.x) / 2),
        (i.offset.y = 0)),
    i
  );
}

function TT(i, e) {
  let t = i.image && i.image.width ? i.image.width / i.image.height : 1;
  return (
    t > e
      ? ((i.repeat.x = e / t),
        (i.repeat.y = 1),
        (i.offset.x = (1 - i.repeat.x) / 2),
        (i.offset.y = 0))
      : ((i.repeat.x = 1),
        (i.repeat.y = t / e),
        (i.offset.x = 0),
        (i.offset.y = (1 - i.repeat.y) / 2)),
    i
  );
}

function wT(i) {
  return ((i.repeat.x = 1), (i.repeat.y = 1), (i.offset.x = 0), (i.offset.y = 0), i);
}

function Id(i, e, t, n) {
  let s = bT(n);
  switch (t) {
    case kp:
      return i * e;
    case zp:
      return i * e;
    case Hp:
      return i * e * 2;
    case Co:
      return ((i * e) / s.components) * s.byteLength;
    case Kl:
      return ((i * e) / s.components) * s.byteLength;
    case Gp:
      return ((i * e * 2) / s.components) * s.byteLength;
    case Yh:
      return ((i * e * 2) / s.components) * s.byteLength;
    case Op:
      return ((i * e * 3) / s.components) * s.byteLength;
    case ui:
      return ((i * e * 4) / s.components) * s.byteLength;
    case Kh:
      return ((i * e * 4) / s.components) * s.byteLength;
    case nl:
    case sl:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case rl:
    case al:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case vf:
    case yf:
      return (Math.max(i, 16) * Math.max(e, 8)) / 4;
    case gf:
    case xf:
      return (Math.max(i, 8) * Math.max(e, 8)) / 2;
    case Sf:
    case Af:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Mf:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Tf:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case wf:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case bf:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Ef:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Cf:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Rf:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Df:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case _f:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Pf:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case If:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Uf:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Bf:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Lf:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Ff:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case ol:
    case Nf:
    case kf:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    case Vp:
    case Of:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case zf:
    case Hf:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}

function bT(i) {
  switch (i) {
    case ri:
    case Lp:
      return { byteLength: 1, components: 1 };
    case oo:
    case Fp:
    case Vn:
      return { byteLength: 2, components: 1 };
    case Wh:
    case Xh:
      return { byteLength: 2, components: 4 };
    case kn:
    case Vh:
    case on:
      return { byteLength: 4, components: 1 };
    case Np:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
