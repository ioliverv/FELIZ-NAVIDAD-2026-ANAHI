function CT(i, e, t, n, s, r, a) {
  let o = e.has("WEBGL_multisampled_render_to_texture")
      ? e.get("WEBGL_multisampled_render_to_texture")
      : null,
    l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    c = new pe(),
    f = new WeakMap(),
    h,
    u = new WeakMap(),
    d = !1;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function m(U, _) {
    return d ? new OffscreenCanvas(U, _) : Sl("canvas");
  }
  function y(U, _, J) {
    let ce = 1,
      we = Se(U);
    if (((we.width > J || we.height > J) && (ce = J / Math.max(we.width, we.height)), ce < 1))
      if (
        (typeof HTMLImageElement < "u" && U instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && U instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && U instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && U instanceof VideoFrame)
      ) {
        let A = Math.floor(ce * we.width),
          W = Math.floor(ce * we.height);
        h === void 0 && (h = m(A, W));
        let q = _ ? m(A, W) : h;
        return (
          (q.width = A),
          (q.height = W),
          q.getContext("2d").drawImage(U, 0, 0, A, W),
          console.warn(
            "THREE.WebGLRenderer: Texture has been resized from (" +
              we.width +
              "x" +
              we.height +
              ") to (" +
              A +
              "x" +
              W +
              ").",
          ),
          q
        );
      } else
        return (
          "data" in U &&
            console.warn(
              "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                we.width +
                "x" +
                we.height +
                ").",
            ),
          U
        );
    return U;
  }
  function p(U) {
    return U.generateMipmaps;
  }
  function g(U) {
    i.generateMipmap(U);
  }
  function T(U) {
    return U.isWebGLCubeRenderTarget
      ? i.TEXTURE_CUBE_MAP
      : U.isWebGL3DRenderTarget
        ? i.TEXTURE_3D
        : U.isWebGLArrayRenderTarget || U.isCompressedArrayTexture
          ? i.TEXTURE_2D_ARRAY
          : i.TEXTURE_2D;
  }
  function M(U, _, J, ce, we = !1) {
    if (U !== null) {
      if (i[U] !== void 0) return i[U];
      console.warn(
        "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + U + "'",
      );
    }
    let A = _;
    if (
      (_ === i.RED &&
        (J === i.FLOAT && (A = i.R32F),
        J === i.HALF_FLOAT && (A = i.R16F),
        J === i.UNSIGNED_BYTE && (A = i.R8)),
      _ === i.RED_INTEGER &&
        (J === i.UNSIGNED_BYTE && (A = i.R8UI),
        J === i.UNSIGNED_SHORT && (A = i.R16UI),
        J === i.UNSIGNED_INT && (A = i.R32UI),
        J === i.BYTE && (A = i.R8I),
        J === i.SHORT && (A = i.R16I),
        J === i.INT && (A = i.R32I)),
      _ === i.RG &&
        (J === i.FLOAT && (A = i.RG32F),
        J === i.HALF_FLOAT && (A = i.RG16F),
        J === i.UNSIGNED_BYTE && (A = i.RG8)),
      _ === i.RG_INTEGER &&
        (J === i.UNSIGNED_BYTE && (A = i.RG8UI),
        J === i.UNSIGNED_SHORT && (A = i.RG16UI),
        J === i.UNSIGNED_INT && (A = i.RG32UI),
        J === i.BYTE && (A = i.RG8I),
        J === i.SHORT && (A = i.RG16I),
        J === i.INT && (A = i.RG32I)),
      _ === i.RGB_INTEGER &&
        (J === i.UNSIGNED_BYTE && (A = i.RGB8UI),
        J === i.UNSIGNED_SHORT && (A = i.RGB16UI),
        J === i.UNSIGNED_INT && (A = i.RGB32UI),
        J === i.BYTE && (A = i.RGB8I),
        J === i.SHORT && (A = i.RGB16I),
        J === i.INT && (A = i.RGB32I)),
      _ === i.RGBA_INTEGER &&
        (J === i.UNSIGNED_BYTE && (A = i.RGBA8UI),
        J === i.UNSIGNED_SHORT && (A = i.RGBA16UI),
        J === i.UNSIGNED_INT && (A = i.RGBA32UI),
        J === i.BYTE && (A = i.RGBA8I),
        J === i.SHORT && (A = i.RGBA16I),
        J === i.INT && (A = i.RGBA32I)),
      _ === i.RGB && J === i.UNSIGNED_INT_5_9_9_9_REV && (A = i.RGB9_E5),
      _ === i.RGBA)
    ) {
      let W = we ? Ql : Yt.getTransfer(ce);
      (J === i.FLOAT && (A = i.RGBA32F),
        J === i.HALF_FLOAT && (A = i.RGBA16F),
        J === i.UNSIGNED_BYTE && (A = W === ni ? i.SRGB8_ALPHA8 : i.RGBA8),
        J === i.UNSIGNED_SHORT_4_4_4_4 && (A = i.RGBA4),
        J === i.UNSIGNED_SHORT_5_5_5_1 && (A = i.RGB5_A1));
    }
    return (
      (A === i.R16F ||
        A === i.R32F ||
        A === i.RG16F ||
        A === i.RG32F ||
        A === i.RGBA16F ||
        A === i.RGBA32F) &&
        e.get("EXT_color_buffer_float"),
      A
    );
  }
  function x(U, _) {
    let J;
    return (
      U
        ? _ === null || _ === kn || _ === bs
          ? (J = i.DEPTH24_STENCIL8)
          : _ === on
            ? (J = i.DEPTH32F_STENCIL8)
            : _ === oo &&
              ((J = i.DEPTH24_STENCIL8),
              console.warn(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : _ === null || _ === kn || _ === bs
          ? (J = i.DEPTH_COMPONENT24)
          : _ === on
            ? (J = i.DEPTH_COMPONENT32F)
            : _ === oo && (J = i.DEPTH_COMPONENT16),
      J
    );
  }
  function D(U, _) {
    return p(U) === !0 || (U.isFramebufferTexture && U.minFilter !== Kt && U.minFilter !== Ut)
      ? Math.log2(Math.max(_.width, _.height)) + 1
      : U.mipmaps !== void 0 && U.mipmaps.length > 0
        ? U.mipmaps.length
        : U.isCompressedTexture && Array.isArray(U.image)
          ? _.mipmaps.length
          : 1;
  }
  function R(U) {
    let _ = U.target;
    (_.removeEventListener("dispose", R), v(_), _.isVideoTexture && f.delete(_));
  }
  function C(U) {
    let _ = U.target;
    (_.removeEventListener("dispose", C), S(_));
  }
  function v(U) {
    let _ = n.get(U);
    if (_.__webglInit === void 0) return;
    let J = U.source,
      ce = u.get(J);
    if (ce) {
      let we = ce[_.__cacheKey];
      (we.usedTimes--, we.usedTimes === 0 && b(U), Object.keys(ce).length === 0 && u.delete(J));
    }
    n.remove(U);
  }
  function b(U) {
    let _ = n.get(U);
    i.deleteTexture(_.__webglTexture);
    let J = U.source,
      ce = u.get(J);
    (delete ce[_.__cacheKey], a.memory.textures--);
  }
  function S(U) {
    let _ = n.get(U);
    if (
      (U.depthTexture && (U.depthTexture.dispose(), n.remove(U.depthTexture)),
      U.isWebGLCubeRenderTarget)
    )
      for (let ce = 0; ce < 6; ce++) {
        if (Array.isArray(_.__webglFramebuffer[ce]))
          for (let we = 0; we < _.__webglFramebuffer[ce].length; we++)
            i.deleteFramebuffer(_.__webglFramebuffer[ce][we]);
        else i.deleteFramebuffer(_.__webglFramebuffer[ce]);
        _.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer[ce]);
      }
    else {
      if (Array.isArray(_.__webglFramebuffer))
        for (let ce = 0; ce < _.__webglFramebuffer.length; ce++)
          i.deleteFramebuffer(_.__webglFramebuffer[ce]);
      else i.deleteFramebuffer(_.__webglFramebuffer);
      if (
        (_.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer),
        _.__webglMultisampledFramebuffer && i.deleteFramebuffer(_.__webglMultisampledFramebuffer),
        _.__webglColorRenderbuffer)
      )
        for (let ce = 0; ce < _.__webglColorRenderbuffer.length; ce++)
          _.__webglColorRenderbuffer[ce] && i.deleteRenderbuffer(_.__webglColorRenderbuffer[ce]);
      _.__webglDepthRenderbuffer && i.deleteRenderbuffer(_.__webglDepthRenderbuffer);
    }
    let J = U.textures;
    for (let ce = 0, we = J.length; ce < we; ce++) {
      let A = n.get(J[ce]);
      (A.__webglTexture && (i.deleteTexture(A.__webglTexture), a.memory.textures--),
        n.remove(J[ce]));
    }
    n.remove(U);
  }
  let P = 0;
  function B() {
    P = 0;
  }
  function k() {
    let U = P;
    return (
      U >= s.maxTextures &&
        console.warn(
          "THREE.WebGLTextures: Trying to use " +
            U +
            " texture units while this GPU supports only " +
            s.maxTextures,
        ),
      (P += 1),
      U
    );
  }
  function G(U) {
    let _ = [];
    return (
      _.push(U.wrapS),
      _.push(U.wrapT),
      _.push(U.wrapR || 0),
      _.push(U.magFilter),
      _.push(U.minFilter),
      _.push(U.anisotropy),
      _.push(U.internalFormat),
      _.push(U.format),
      _.push(U.type),
      _.push(U.generateMipmaps),
      _.push(U.premultiplyAlpha),
      _.push(U.flipY),
      _.push(U.unpackAlignment),
      _.push(U.colorSpace),
      _.join()
    );
  }
  function j(U, _) {
    let J = n.get(U);
    if (
      (U.isVideoTexture && le(U),
      U.isRenderTargetTexture === !1 && U.version > 0 && J.__version !== U.version)
    ) {
      let ce = U.image;
      if (ce === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (ce.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        he(J, U, _);
        return;
      }
    }
    t.bindTexture(i.TEXTURE_2D, J.__webglTexture, i.TEXTURE0 + _);
  }
  function K(U, _) {
    let J = n.get(U);
    if (U.version > 0 && J.__version !== U.version) {
      he(J, U, _);
      return;
    }
    t.bindTexture(i.TEXTURE_2D_ARRAY, J.__webglTexture, i.TEXTURE0 + _);
  }
  function re(U, _) {
    let J = n.get(U);
    if (U.version > 0 && J.__version !== U.version) {
      he(J, U, _);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, J.__webglTexture, i.TEXTURE0 + _);
  }
  function Z(U, _) {
    let J = n.get(U);
    if (U.version > 0 && J.__version !== U.version) {
      te(J, U, _);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, J.__webglTexture, i.TEXTURE0 + _);
  }
  let fe = { [Cn]: i.REPEAT, [Jn]: i.CLAMP_TO_EDGE, [ml]: i.MIRRORED_REPEAT },
    Le = {
      [Kt]: i.NEAREST,
      [Bp]: i.NEAREST_MIPMAP_NEAREST,
      [eo]: i.NEAREST_MIPMAP_LINEAR,
      [Ut]: i.LINEAR,
      [il]: i.LINEAR_MIPMAP_NEAREST,
      [an]: i.LINEAR_MIPMAP_LINEAR,
    },
    _e = {
      [dv]: i.NEVER,
      [yv]: i.ALWAYS,
      [pv]: i.LESS,
      [Xp]: i.LEQUAL,
      [mv]: i.EQUAL,
      [xv]: i.GEQUAL,
      [gv]: i.GREATER,
      [vv]: i.NOTEQUAL,
    };
  function Ze(U, _) {
    if (
      (_.type === on &&
        e.has("OES_texture_float_linear") === !1 &&
        (_.magFilter === Ut ||
          _.magFilter === il ||
          _.magFilter === eo ||
          _.magFilter === an ||
          _.minFilter === Ut ||
          _.minFilter === il ||
          _.minFilter === eo ||
          _.minFilter === an) &&
        console.warn(
          "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      i.texParameteri(U, i.TEXTURE_WRAP_S, fe[_.wrapS]),
      i.texParameteri(U, i.TEXTURE_WRAP_T, fe[_.wrapT]),
      (U === i.TEXTURE_3D || U === i.TEXTURE_2D_ARRAY) &&
        i.texParameteri(U, i.TEXTURE_WRAP_R, fe[_.wrapR]),
      i.texParameteri(U, i.TEXTURE_MAG_FILTER, Le[_.magFilter]),
      i.texParameteri(U, i.TEXTURE_MIN_FILTER, Le[_.minFilter]),
      _.compareFunction &&
        (i.texParameteri(U, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
        i.texParameteri(U, i.TEXTURE_COMPARE_FUNC, _e[_.compareFunction])),
      e.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        _.magFilter === Kt ||
        (_.minFilter !== eo && _.minFilter !== an) ||
        (_.type === on && e.has("OES_texture_float_linear") === !1)
      )
        return;
      if (_.anisotropy > 1 || n.get(_).__currentAnisotropy) {
        let J = e.get("EXT_texture_filter_anisotropic");
        (i.texParameterf(
          U,
          J.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(_.anisotropy, s.getMaxAnisotropy()),
        ),
          (n.get(_).__currentAnisotropy = _.anisotropy));
      }
    }
  }
  function et(U, _) {
    let J = !1;
    U.__webglInit === void 0 && ((U.__webglInit = !0), _.addEventListener("dispose", R));
    let ce = _.source,
      we = u.get(ce);
    we === void 0 && ((we = {}), u.set(ce, we));
    let A = G(_);
    if (A !== U.__cacheKey) {
      (we[A] === void 0 &&
        ((we[A] = { texture: i.createTexture(), usedTimes: 0 }), a.memory.textures++, (J = !0)),
        we[A].usedTimes++);
      let W = we[U.__cacheKey];
      (W !== void 0 && (we[U.__cacheKey].usedTimes--, W.usedTimes === 0 && b(_)),
        (U.__cacheKey = A),
        (U.__webglTexture = we[A].texture));
    }
    return J;
  }
  function he(U, _, J) {
    let ce = i.TEXTURE_2D;
    ((_.isDataArrayTexture || _.isCompressedArrayTexture) && (ce = i.TEXTURE_2D_ARRAY),
      _.isData3DTexture && (ce = i.TEXTURE_3D));
    let we = et(U, _),
      A = _.source;
    t.bindTexture(ce, U.__webglTexture, i.TEXTURE0 + J);
    let W = n.get(A);
    if (A.version !== W.__version || we === !0) {
      t.activeTexture(i.TEXTURE0 + J);
      let q = Yt.getPrimaries(Yt.workingColorSpace),
        Q = _.colorSpace === mn ? null : Yt.getPrimaries(_.colorSpace),
        Re = _.colorSpace === mn || q === Q ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Re));
      let ae = y(_.image, !1, s.maxTextureSize);
      ae = Ue(_, ae);
      let ve = r.convert(_.format, _.colorSpace),
        Ee = r.convert(_.type),
        Fe = M(_.internalFormat, ve, Ee, _.colorSpace, _.isVideoTexture);
      Ze(ce, _);
      let z,
        be = _.mipmaps,
        We = _.isVideoTexture !== !0,
        rt = W.__version === void 0 || we === !0,
        V = A.dataReady,
        Ne = D(_, ae);
      if (_.isDepthTexture)
        ((Fe = x(_.format === Es, _.type)),
          rt &&
            (We
              ? t.texStorage2D(i.TEXTURE_2D, 1, Fe, ae.width, ae.height)
              : t.texImage2D(i.TEXTURE_2D, 0, Fe, ae.width, ae.height, 0, ve, Ee, null)));
      else if (_.isDataTexture)
        if (be.length > 0) {
          We && rt && t.texStorage2D(i.TEXTURE_2D, Ne, Fe, be[0].width, be[0].height);
          for (let Me = 0, Ie = be.length; Me < Ie; Me++)
            ((z = be[Me]),
              We
                ? V && t.texSubImage2D(i.TEXTURE_2D, Me, 0, 0, z.width, z.height, ve, Ee, z.data)
                : t.texImage2D(i.TEXTURE_2D, Me, Fe, z.width, z.height, 0, ve, Ee, z.data));
          _.generateMipmaps = !1;
        } else
          We
            ? (rt && t.texStorage2D(i.TEXTURE_2D, Ne, Fe, ae.width, ae.height),
              V && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ae.width, ae.height, ve, Ee, ae.data))
            : t.texImage2D(i.TEXTURE_2D, 0, Fe, ae.width, ae.height, 0, ve, Ee, ae.data);
      else if (_.isCompressedTexture)
        if (_.isCompressedArrayTexture) {
          We &&
            rt &&
            t.texStorage3D(i.TEXTURE_2D_ARRAY, Ne, Fe, be[0].width, be[0].height, ae.depth);
          for (let Me = 0, Ie = be.length; Me < Ie; Me++)
            if (((z = be[Me]), _.format !== ui))
              if (ve !== null)
                if (We) {
                  if (V)
                    if (_.layerUpdates.size > 0) {
                      let Je = Id(z.width, z.height, _.format, _.type);
                      for (let je of _.layerUpdates) {
                        let vt = z.data.subarray(
                          (je * Je) / z.data.BYTES_PER_ELEMENT,
                          ((je + 1) * Je) / z.data.BYTES_PER_ELEMENT,
                        );
                        t.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          Me,
                          0,
                          0,
                          je,
                          z.width,
                          z.height,
                          1,
                          ve,
                          vt,
                        );
                      }
                      _.clearLayerUpdates();
                    } else
                      t.compressedTexSubImage3D(
                        i.TEXTURE_2D_ARRAY,
                        Me,
                        0,
                        0,
                        0,
                        z.width,
                        z.height,
                        ae.depth,
                        ve,
                        z.data,
                      );
                } else
                  t.compressedTexImage3D(
                    i.TEXTURE_2D_ARRAY,
                    Me,
                    Fe,
                    z.width,
                    z.height,
                    ae.depth,
                    0,
                    z.data,
                    0,
                    0,
                  );
              else
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              We
                ? V &&
                  t.texSubImage3D(
                    i.TEXTURE_2D_ARRAY,
                    Me,
                    0,
                    0,
                    0,
                    z.width,
                    z.height,
                    ae.depth,
                    ve,
                    Ee,
                    z.data,
                  )
                : t.texImage3D(
                    i.TEXTURE_2D_ARRAY,
                    Me,
                    Fe,
                    z.width,
                    z.height,
                    ae.depth,
                    0,
                    ve,
                    Ee,
                    z.data,
                  );
        } else {
          We && rt && t.texStorage2D(i.TEXTURE_2D, Ne, Fe, be[0].width, be[0].height);
          for (let Me = 0, Ie = be.length; Me < Ie; Me++)
            ((z = be[Me]),
              _.format !== ui
                ? ve !== null
                  ? We
                    ? V &&
                      t.compressedTexSubImage2D(
                        i.TEXTURE_2D,
                        Me,
                        0,
                        0,
                        z.width,
                        z.height,
                        ve,
                        z.data,
                      )
                    : t.compressedTexImage2D(i.TEXTURE_2D, Me, Fe, z.width, z.height, 0, z.data)
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : We
                  ? V && t.texSubImage2D(i.TEXTURE_2D, Me, 0, 0, z.width, z.height, ve, Ee, z.data)
                  : t.texImage2D(i.TEXTURE_2D, Me, Fe, z.width, z.height, 0, ve, Ee, z.data));
        }
      else if (_.isDataArrayTexture)
        if (We) {
          if ((rt && t.texStorage3D(i.TEXTURE_2D_ARRAY, Ne, Fe, ae.width, ae.height, ae.depth), V))
            if (_.layerUpdates.size > 0) {
              let Me = Id(ae.width, ae.height, _.format, _.type);
              for (let Ie of _.layerUpdates) {
                let Je = ae.data.subarray(
                  (Ie * Me) / ae.data.BYTES_PER_ELEMENT,
                  ((Ie + 1) * Me) / ae.data.BYTES_PER_ELEMENT,
                );
                t.texSubImage3D(
                  i.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  Ie,
                  ae.width,
                  ae.height,
                  1,
                  ve,
                  Ee,
                  Je,
                );
              }
              _.clearLayerUpdates();
            } else
              t.texSubImage3D(
                i.TEXTURE_2D_ARRAY,
                0,
                0,
                0,
                0,
                ae.width,
                ae.height,
                ae.depth,
                ve,
                Ee,
                ae.data,
              );
        } else
          t.texImage3D(
            i.TEXTURE_2D_ARRAY,
            0,
            Fe,
            ae.width,
            ae.height,
            ae.depth,
            0,
            ve,
            Ee,
            ae.data,
          );
      else if (_.isData3DTexture)
        We
          ? (rt && t.texStorage3D(i.TEXTURE_3D, Ne, Fe, ae.width, ae.height, ae.depth),
            V &&
              t.texSubImage3D(
                i.TEXTURE_3D,
                0,
                0,
                0,
                0,
                ae.width,
                ae.height,
                ae.depth,
                ve,
                Ee,
                ae.data,
              ))
          : t.texImage3D(i.TEXTURE_3D, 0, Fe, ae.width, ae.height, ae.depth, 0, ve, Ee, ae.data);
      else if (_.isFramebufferTexture) {
        if (rt)
          if (We) t.texStorage2D(i.TEXTURE_2D, Ne, Fe, ae.width, ae.height);
          else {
            let Me = ae.width,
              Ie = ae.height;
            for (let Je = 0; Je < Ne; Je++)
              (t.texImage2D(i.TEXTURE_2D, Je, Fe, Me, Ie, 0, ve, Ee, null), (Me >>= 1), (Ie >>= 1));
          }
      } else if (be.length > 0) {
        if (We && rt) {
          let Me = Se(be[0]);
          t.texStorage2D(i.TEXTURE_2D, Ne, Fe, Me.width, Me.height);
        }
        for (let Me = 0, Ie = be.length; Me < Ie; Me++)
          ((z = be[Me]),
            We
              ? V && t.texSubImage2D(i.TEXTURE_2D, Me, 0, 0, ve, Ee, z)
              : t.texImage2D(i.TEXTURE_2D, Me, Fe, ve, Ee, z));
        _.generateMipmaps = !1;
      } else if (We) {
        if (rt) {
          let Me = Se(ae);
          t.texStorage2D(i.TEXTURE_2D, Ne, Fe, Me.width, Me.height);
        }
        V && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ve, Ee, ae);
      } else t.texImage2D(i.TEXTURE_2D, 0, Fe, ve, Ee, ae);
      (p(_) && g(ce), (W.__version = A.version), _.onUpdate && _.onUpdate(_));
    }
    U.__version = _.version;
  }
  function te(U, _, J) {
    if (_.image.length !== 6) return;
    let ce = et(U, _),
      we = _.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, U.__webglTexture, i.TEXTURE0 + J);
    let A = n.get(we);
    if (we.version !== A.__version || ce === !0) {
      t.activeTexture(i.TEXTURE0 + J);
      let W = Yt.getPrimaries(Yt.workingColorSpace),
        q = _.colorSpace === mn ? null : Yt.getPrimaries(_.colorSpace),
        Q = _.colorSpace === mn || W === q ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Q));
      let Re = _.isCompressedTexture || _.image[0].isCompressedTexture,
        ae = _.image[0] && _.image[0].isDataTexture,
        ve = [];
      for (let Ie = 0; Ie < 6; Ie++)
        (!Re && !ae
          ? (ve[Ie] = y(_.image[Ie], !0, s.maxCubemapSize))
          : (ve[Ie] = ae ? _.image[Ie].image : _.image[Ie]),
          (ve[Ie] = Ue(_, ve[Ie])));
      let Ee = ve[0],
        Fe = r.convert(_.format, _.colorSpace),
        z = r.convert(_.type),
        be = M(_.internalFormat, Fe, z, _.colorSpace),
        We = _.isVideoTexture !== !0,
        rt = A.__version === void 0 || ce === !0,
        V = we.dataReady,
        Ne = D(_, Ee);
      Ze(i.TEXTURE_CUBE_MAP, _);
      let Me;
      if (Re) {
        We && rt && t.texStorage2D(i.TEXTURE_CUBE_MAP, Ne, be, Ee.width, Ee.height);
        for (let Ie = 0; Ie < 6; Ie++) {
          Me = ve[Ie].mipmaps;
          for (let Je = 0; Je < Me.length; Je++) {
            let je = Me[Je];
            _.format !== ui
              ? Fe !== null
                ? We
                  ? V &&
                    t.compressedTexSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                      Je,
                      0,
                      0,
                      je.width,
                      je.height,
                      Fe,
                      je.data,
                    )
                  : t.compressedTexImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                      Je,
                      be,
                      je.width,
                      je.height,
                      0,
                      je.data,
                    )
                : console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : We
                ? V &&
                  t.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                    Je,
                    0,
                    0,
                    je.width,
                    je.height,
                    Fe,
                    z,
                    je.data,
                  )
                : t.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                    Je,
                    be,
                    je.width,
                    je.height,
                    0,
                    Fe,
                    z,
                    je.data,
                  );
          }
        }
      } else {
        if (((Me = _.mipmaps), We && rt)) {
          Me.length > 0 && Ne++;
          let Ie = Se(ve[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, Ne, be, Ie.width, Ie.height);
        }
        for (let Ie = 0; Ie < 6; Ie++)
          if (ae) {
            We
              ? V &&
                t.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                  0,
                  0,
                  0,
                  ve[Ie].width,
                  ve[Ie].height,
                  Fe,
                  z,
                  ve[Ie].data,
                )
              : t.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                  0,
                  be,
                  ve[Ie].width,
                  ve[Ie].height,
                  0,
                  Fe,
                  z,
                  ve[Ie].data,
                );
            for (let Je = 0; Je < Me.length; Je++) {
              let vt = Me[Je].image[Ie].image;
              We
                ? V &&
                  t.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                    Je + 1,
                    0,
                    0,
                    vt.width,
                    vt.height,
                    Fe,
                    z,
                    vt.data,
                  )
                : t.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                    Je + 1,
                    be,
                    vt.width,
                    vt.height,
                    0,
                    Fe,
                    z,
                    vt.data,
                  );
            }
          } else {
            We
              ? V && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie, 0, 0, 0, Fe, z, ve[Ie])
              : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie, 0, be, Fe, z, ve[Ie]);
            for (let Je = 0; Je < Me.length; Je++) {
              let je = Me[Je];
              We
                ? V &&
                  t.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie,
                    Je + 1,
                    0,
                    0,
                    Fe,
                    z,
                    je.image[Ie],
                  )
                : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Ie, Je + 1, be, Fe, z, je.image[Ie]);
            }
          }
      }
      (p(_) && g(i.TEXTURE_CUBE_MAP), (A.__version = we.version), _.onUpdate && _.onUpdate(_));
    }
    U.__version = _.version;
  }
  function Ce(U, _, J, ce, we, A) {
    let W = r.convert(J.format, J.colorSpace),
      q = r.convert(J.type),
      Q = M(J.internalFormat, W, q, J.colorSpace),
      Re = n.get(_),
      ae = n.get(J);
    if (((ae.__renderTarget = _), !Re.__hasExternalTextures)) {
      let ve = Math.max(1, _.width >> A),
        Ee = Math.max(1, _.height >> A);
      we === i.TEXTURE_3D || we === i.TEXTURE_2D_ARRAY
        ? t.texImage3D(we, A, Q, ve, Ee, _.depth, 0, W, q, null)
        : t.texImage2D(we, A, Q, ve, Ee, 0, W, q, null);
    }
    (t.bindFramebuffer(i.FRAMEBUFFER, U),
      ee(_)
        ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, ce, we, ae.__webglTexture, 0, Y(_))
        : (we === i.TEXTURE_2D ||
            (we >= i.TEXTURE_CUBE_MAP_POSITIVE_X && we <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          i.framebufferTexture2D(i.FRAMEBUFFER, ce, we, ae.__webglTexture, A),
      t.bindFramebuffer(i.FRAMEBUFFER, null));
  }
  function Be(U, _, J) {
    if ((i.bindRenderbuffer(i.RENDERBUFFER, U), _.depthBuffer)) {
      let ce = _.depthTexture,
        we = ce && ce.isDepthTexture ? ce.type : null,
        A = x(_.stencilBuffer, we),
        W = _.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        q = Y(_);
      (ee(_)
        ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, q, A, _.width, _.height)
        : J
          ? i.renderbufferStorageMultisample(i.RENDERBUFFER, q, A, _.width, _.height)
          : i.renderbufferStorage(i.RENDERBUFFER, A, _.width, _.height),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, W, i.RENDERBUFFER, U));
    } else {
      let ce = _.textures;
      for (let we = 0; we < ce.length; we++) {
        let A = ce[we],
          W = r.convert(A.format, A.colorSpace),
          q = r.convert(A.type),
          Q = M(A.internalFormat, W, q, A.colorSpace),
          Re = Y(_);
        J && ee(_) === !1
          ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Re, Q, _.width, _.height)
          : ee(_)
            ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Re, Q, _.width, _.height)
            : i.renderbufferStorage(i.RENDERBUFFER, Q, _.width, _.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function O(U, _) {
    if (_ && _.isWebGLCubeRenderTarget)
      throw new Error("Depth Texture with cube render targets is not supported");
    if ((t.bindFramebuffer(i.FRAMEBUFFER, U), !(_.depthTexture && _.depthTexture.isDepthTexture)))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let ce = n.get(_.depthTexture);
    ((ce.__renderTarget = _),
      (!ce.__webglTexture ||
        _.depthTexture.image.width !== _.width ||
        _.depthTexture.image.height !== _.height) &&
        ((_.depthTexture.image.width = _.width),
        (_.depthTexture.image.height = _.height),
        (_.depthTexture.needsUpdate = !0)),
      j(_.depthTexture, 0));
    let we = ce.__webglTexture,
      A = Y(_);
    if (_.depthTexture.format === Tr)
      ee(_)
        ? o.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.TEXTURE_2D,
            we,
            0,
            A,
          )
        : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, we, 0);
    else if (_.depthTexture.format === Es)
      ee(_)
        ? o.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_STENCIL_ATTACHMENT,
            i.TEXTURE_2D,
            we,
            0,
            A,
          )
        : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, we, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function ye(U) {
    let _ = n.get(U),
      J = U.isWebGLCubeRenderTarget === !0;
    if (_.__boundDepthTexture !== U.depthTexture) {
      let ce = U.depthTexture;
      if ((_.__depthDisposeCallback && _.__depthDisposeCallback(), ce)) {
        let we = () => {
          (delete _.__boundDepthTexture,
            delete _.__depthDisposeCallback,
            ce.removeEventListener("dispose", we));
        };
        (ce.addEventListener("dispose", we), (_.__depthDisposeCallback = we));
      }
      _.__boundDepthTexture = ce;
    }
    if (U.depthTexture && !_.__autoAllocateDepthBuffer) {
      if (J) throw new Error("target.depthTexture not supported in Cube render targets");
      O(_.__webglFramebuffer, U);
    } else if (J) {
      _.__webglDepthbuffer = [];
      for (let ce = 0; ce < 6; ce++)
        if (
          (t.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer[ce]),
          _.__webglDepthbuffer[ce] === void 0)
        )
          ((_.__webglDepthbuffer[ce] = i.createRenderbuffer()),
            Be(_.__webglDepthbuffer[ce], U, !1));
        else {
          let we = U.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
            A = _.__webglDepthbuffer[ce];
          (i.bindRenderbuffer(i.RENDERBUFFER, A),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, we, i.RENDERBUFFER, A));
        }
    } else if (
      (t.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer), _.__webglDepthbuffer === void 0)
    )
      ((_.__webglDepthbuffer = i.createRenderbuffer()), Be(_.__webglDepthbuffer, U, !1));
    else {
      let ce = U.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        we = _.__webglDepthbuffer;
      (i.bindRenderbuffer(i.RENDERBUFFER, we),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, ce, i.RENDERBUFFER, we));
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function De(U, _, J) {
    let ce = n.get(U);
    (_ !== void 0 && Ce(ce.__webglFramebuffer, U, U.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0),
      J !== void 0 && ye(U));
  }
  function Pe(U) {
    let _ = U.texture,
      J = n.get(U),
      ce = n.get(_);
    U.addEventListener("dispose", C);
    let we = U.textures,
      A = U.isWebGLCubeRenderTarget === !0,
      W = we.length > 1;
    if (
      (W ||
        (ce.__webglTexture === void 0 && (ce.__webglTexture = i.createTexture()),
        (ce.__version = _.version),
        a.memory.textures++),
      A)
    ) {
      J.__webglFramebuffer = [];
      for (let q = 0; q < 6; q++)
        if (_.mipmaps && _.mipmaps.length > 0) {
          J.__webglFramebuffer[q] = [];
          for (let Q = 0; Q < _.mipmaps.length; Q++)
            J.__webglFramebuffer[q][Q] = i.createFramebuffer();
        } else J.__webglFramebuffer[q] = i.createFramebuffer();
    } else {
      if (_.mipmaps && _.mipmaps.length > 0) {
        J.__webglFramebuffer = [];
        for (let q = 0; q < _.mipmaps.length; q++) J.__webglFramebuffer[q] = i.createFramebuffer();
      } else J.__webglFramebuffer = i.createFramebuffer();
      if (W)
        for (let q = 0, Q = we.length; q < Q; q++) {
          let Re = n.get(we[q]);
          Re.__webglTexture === void 0 &&
            ((Re.__webglTexture = i.createTexture()), a.memory.textures++);
        }
      if (U.samples > 0 && ee(U) === !1) {
        ((J.__webglMultisampledFramebuffer = i.createFramebuffer()),
          (J.__webglColorRenderbuffer = []),
          t.bindFramebuffer(i.FRAMEBUFFER, J.__webglMultisampledFramebuffer));
        for (let q = 0; q < we.length; q++) {
          let Q = we[q];
          ((J.__webglColorRenderbuffer[q] = i.createRenderbuffer()),
            i.bindRenderbuffer(i.RENDERBUFFER, J.__webglColorRenderbuffer[q]));
          let Re = r.convert(Q.format, Q.colorSpace),
            ae = r.convert(Q.type),
            ve = M(Q.internalFormat, Re, ae, Q.colorSpace, U.isXRRenderTarget === !0),
            Ee = Y(U);
          (i.renderbufferStorageMultisample(i.RENDERBUFFER, Ee, ve, U.width, U.height),
            i.framebufferRenderbuffer(
              i.FRAMEBUFFER,
              i.COLOR_ATTACHMENT0 + q,
              i.RENDERBUFFER,
              J.__webglColorRenderbuffer[q],
            ));
        }
        (i.bindRenderbuffer(i.RENDERBUFFER, null),
          U.depthBuffer &&
            ((J.__webglDepthRenderbuffer = i.createRenderbuffer()),
            Be(J.__webglDepthRenderbuffer, U, !0)),
          t.bindFramebuffer(i.FRAMEBUFFER, null));
      }
    }
    if (A) {
      (t.bindTexture(i.TEXTURE_CUBE_MAP, ce.__webglTexture), Ze(i.TEXTURE_CUBE_MAP, _));
      for (let q = 0; q < 6; q++)
        if (_.mipmaps && _.mipmaps.length > 0)
          for (let Q = 0; Q < _.mipmaps.length; Q++)
            Ce(
              J.__webglFramebuffer[q][Q],
              U,
              _,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_CUBE_MAP_POSITIVE_X + q,
              Q,
            );
        else
          Ce(
            J.__webglFramebuffer[q],
            U,
            _,
            i.COLOR_ATTACHMENT0,
            i.TEXTURE_CUBE_MAP_POSITIVE_X + q,
            0,
          );
      (p(_) && g(i.TEXTURE_CUBE_MAP), t.unbindTexture());
    } else if (W) {
      for (let q = 0, Q = we.length; q < Q; q++) {
        let Re = we[q],
          ae = n.get(Re);
        (t.bindTexture(i.TEXTURE_2D, ae.__webglTexture),
          Ze(i.TEXTURE_2D, Re),
          Ce(J.__webglFramebuffer, U, Re, i.COLOR_ATTACHMENT0 + q, i.TEXTURE_2D, 0),
          p(Re) && g(i.TEXTURE_2D));
      }
      t.unbindTexture();
    } else {
      let q = i.TEXTURE_2D;
      if (
        ((U.isWebGL3DRenderTarget || U.isWebGLArrayRenderTarget) &&
          (q = U.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
        t.bindTexture(q, ce.__webglTexture),
        Ze(q, _),
        _.mipmaps && _.mipmaps.length > 0)
      )
        for (let Q = 0; Q < _.mipmaps.length; Q++)
          Ce(J.__webglFramebuffer[Q], U, _, i.COLOR_ATTACHMENT0, q, Q);
      else Ce(J.__webglFramebuffer, U, _, i.COLOR_ATTACHMENT0, q, 0);
      (p(_) && g(q), t.unbindTexture());
    }
    U.depthBuffer && ye(U);
  }
  function ne(U) {
    let _ = U.textures;
    for (let J = 0, ce = _.length; J < ce; J++) {
      let we = _[J];
      if (p(we)) {
        let A = T(U),
          W = n.get(we).__webglTexture;
        (t.bindTexture(A, W), g(A), t.unbindTexture());
      }
    }
  }
  let ge = [],
    w = [];
  function I(U) {
    if (U.samples > 0) {
      if (ee(U) === !1) {
        let _ = U.textures,
          J = U.width,
          ce = U.height,
          we = i.COLOR_BUFFER_BIT,
          A = U.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
          W = n.get(U),
          q = _.length > 1;
        if (q)
          for (let Q = 0; Q < _.length; Q++)
            (t.bindFramebuffer(i.FRAMEBUFFER, W.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Q,
                i.RENDERBUFFER,
                null,
              ),
              t.bindFramebuffer(i.FRAMEBUFFER, W.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Q,
                i.TEXTURE_2D,
                null,
                0,
              ));
        (t.bindFramebuffer(i.READ_FRAMEBUFFER, W.__webglMultisampledFramebuffer),
          t.bindFramebuffer(i.DRAW_FRAMEBUFFER, W.__webglFramebuffer));
        for (let Q = 0; Q < _.length; Q++) {
          if (
            (U.resolveDepthBuffer &&
              (U.depthBuffer && (we |= i.DEPTH_BUFFER_BIT),
              U.stencilBuffer && U.resolveStencilBuffer && (we |= i.STENCIL_BUFFER_BIT)),
            q)
          ) {
            i.framebufferRenderbuffer(
              i.READ_FRAMEBUFFER,
              i.COLOR_ATTACHMENT0,
              i.RENDERBUFFER,
              W.__webglColorRenderbuffer[Q],
            );
            let Re = n.get(_[Q]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Re, 0);
          }
          (i.blitFramebuffer(0, 0, J, ce, 0, 0, J, ce, we, i.NEAREST),
            l === !0 &&
              ((ge.length = 0),
              (w.length = 0),
              ge.push(i.COLOR_ATTACHMENT0 + Q),
              U.depthBuffer &&
                U.resolveDepthBuffer === !1 &&
                (ge.push(A), w.push(A), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, w)),
              i.invalidateFramebuffer(i.READ_FRAMEBUFFER, ge)));
        }
        if (
          (t.bindFramebuffer(i.READ_FRAMEBUFFER, null),
          t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
          q)
        )
          for (let Q = 0; Q < _.length; Q++) {
            (t.bindFramebuffer(i.FRAMEBUFFER, W.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Q,
                i.RENDERBUFFER,
                W.__webglColorRenderbuffer[Q],
              ));
            let Re = n.get(_[Q]).__webglTexture;
            (t.bindFramebuffer(i.FRAMEBUFFER, W.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Q,
                i.TEXTURE_2D,
                Re,
                0,
              ));
          }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, W.__webglMultisampledFramebuffer);
      } else if (U.depthBuffer && U.resolveDepthBuffer === !1 && l) {
        let _ = U.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [_]);
      }
    }
  }
  function Y(U) {
    return Math.min(s.maxSamples, U.samples);
  }
  function ee(U) {
    let _ = n.get(U);
    return (
      U.samples > 0 &&
      e.has("WEBGL_multisampled_render_to_texture") === !0 &&
      _.__useRenderToTexture !== !1
    );
  }
  function le(U) {
    let _ = a.render.frame;
    f.get(U) !== _ && (f.set(U, _), U.update());
  }
  function Ue(U, _) {
    let J = U.colorSpace,
      ce = U.format,
      we = U.type;
    return (
      U.isCompressedTexture === !0 ||
        U.isVideoTexture === !0 ||
        (J !== hs &&
          J !== mn &&
          (Yt.getTransfer(J) === ni
            ? (ce !== ui || we !== ri) &&
              console.warn(
                "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
              )
            : console.error("THREE.WebGLTextures: Unsupported texture color space:", J))),
      _
    );
  }
  function Se(U) {
    return (
      typeof HTMLImageElement < "u" && U instanceof HTMLImageElement
        ? ((c.width = U.naturalWidth || U.width), (c.height = U.naturalHeight || U.height))
        : typeof VideoFrame < "u" && U instanceof VideoFrame
          ? ((c.width = U.displayWidth), (c.height = U.displayHeight))
          : ((c.width = U.width), (c.height = U.height)),
      c
    );
  }
  ((this.allocateTextureUnit = k),
    (this.resetTextureUnits = B),
    (this.setTexture2D = j),
    (this.setTexture2DArray = K),
    (this.setTexture3D = re),
    (this.setTextureCube = Z),
    (this.rebindTextures = De),
    (this.setupRenderTarget = Pe),
    (this.updateRenderTargetMipmap = ne),
    (this.updateMultisampleRenderTarget = I),
    (this.setupDepthRenderbuffer = ye),
    (this.setupFrameBufferTexture = Ce),
    (this.useMultisampledRTT = ee));
}

function _v(i, e) {
  function t(n, s = mn) {
    let r,
      a = Yt.getTransfer(s);
    if (n === ri) return i.UNSIGNED_BYTE;
    if (n === Wh) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === Xh) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === Np) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Lp) return i.BYTE;
    if (n === Fp) return i.SHORT;
    if (n === oo) return i.UNSIGNED_SHORT;
    if (n === Vh) return i.INT;
    if (n === kn) return i.UNSIGNED_INT;
    if (n === on) return i.FLOAT;
    if (n === Vn) return i.HALF_FLOAT;
    if (n === kp) return i.ALPHA;
    if (n === Op) return i.RGB;
    if (n === ui) return i.RGBA;
    if (n === zp) return i.LUMINANCE;
    if (n === Hp) return i.LUMINANCE_ALPHA;
    if (n === Tr) return i.DEPTH_COMPONENT;
    if (n === Es) return i.DEPTH_STENCIL;
    if (n === Co) return i.RED;
    if (n === Kl) return i.RED_INTEGER;
    if (n === Gp) return i.RG;
    if (n === Yh) return i.RG_INTEGER;
    if (n === Kh) return i.RGBA_INTEGER;
    if (n === nl || n === sl || n === rl || n === al)
      if (a === ni)
        if (((r = e.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
          if (n === nl) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === sl) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === rl) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === al) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = e.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
        if (n === nl) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === sl) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === rl) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === al) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (n === gf || n === vf || n === xf || n === yf)
      if (((r = e.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
        if (n === gf) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === vf) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === xf) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === yf) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (n === Sf || n === Af || n === Mf)
      if (((r = e.get("WEBGL_compressed_texture_etc")), r !== null)) {
        if (n === Sf || n === Af)
          return a === ni ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === Mf)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      n === Tf ||
      n === wf ||
      n === bf ||
      n === Ef ||
      n === Cf ||
      n === Rf ||
      n === Df ||
      n === _f ||
      n === Pf ||
      n === If ||
      n === Uf ||
      n === Bf ||
      n === Lf ||
      n === Ff
    )
      if (((r = e.get("WEBGL_compressed_texture_astc")), r !== null)) {
        if (n === Tf)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === wf)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === bf)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Ef)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === Cf)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === Rf)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Df)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === _f)
          return a === ni ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === Pf)
          return a === ni
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
            : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === If)
          return a === ni
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
            : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === Uf)
          return a === ni
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
            : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Bf)
          return a === ni
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
            : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Lf)
          return a === ni
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
            : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Ff)
          return a === ni
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
            : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (n === ol || n === Nf || n === kf)
      if (((r = e.get("EXT_texture_compression_bptc")), r !== null)) {
        if (n === ol)
          return a === ni
            ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
            : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Nf) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === kf) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (n === Vp || n === Of || n === zf || n === Hf)
      if (((r = e.get("EXT_texture_compression_rgtc")), r !== null)) {
        if (n === ol) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === Of) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === zf) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Hf) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return n === bs ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}

function IT(i, e) {
  function t(p, g) {
    (p.matrixAutoUpdate === !0 && p.updateMatrix(), g.value.copy(p.matrix));
  }
  function n(p, g) {
    (g.color.getRGB(p.fogColor.value, Tv(i)),
      g.isFog
        ? ((p.fogNear.value = g.near), (p.fogFar.value = g.far))
        : g.isFogExp2 && (p.fogDensity.value = g.density));
  }
  function s(p, g, T, M, x) {
    g.isMeshBasicMaterial || g.isMeshLambertMaterial
      ? r(p, g)
      : g.isMeshToonMaterial
        ? (r(p, g), h(p, g))
        : g.isMeshPhongMaterial
          ? (r(p, g), f(p, g))
          : g.isMeshStandardMaterial
            ? (r(p, g), u(p, g), g.isMeshPhysicalMaterial && d(p, g, x))
            : g.isMeshMatcapMaterial
              ? (r(p, g), m(p, g))
              : g.isMeshDepthMaterial
                ? r(p, g)
                : g.isMeshDistanceMaterial
                  ? (r(p, g), y(p, g))
                  : g.isMeshNormalMaterial
                    ? r(p, g)
                    : g.isLineBasicMaterial
                      ? (a(p, g), g.isLineDashedMaterial && o(p, g))
                      : g.isPointsMaterial
                        ? l(p, g, T, M)
                        : g.isSpriteMaterial
                          ? c(p, g)
                          : g.isShadowMaterial
                            ? (p.color.value.copy(g.color), (p.opacity.value = g.opacity))
                            : g.isShaderMaterial && (g.uniformsNeedUpdate = !1);
  }
  function r(p, g) {
    ((p.opacity.value = g.opacity),
      g.color && p.diffuse.value.copy(g.color),
      g.emissive && p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),
      g.map && ((p.map.value = g.map), t(g.map, p.mapTransform)),
      g.alphaMap && ((p.alphaMap.value = g.alphaMap), t(g.alphaMap, p.alphaMapTransform)),
      g.bumpMap &&
        ((p.bumpMap.value = g.bumpMap),
        t(g.bumpMap, p.bumpMapTransform),
        (p.bumpScale.value = g.bumpScale),
        g.side === Di && (p.bumpScale.value *= -1)),
      g.normalMap &&
        ((p.normalMap.value = g.normalMap),
        t(g.normalMap, p.normalMapTransform),
        p.normalScale.value.copy(g.normalScale),
        g.side === Di && p.normalScale.value.negate()),
      g.displacementMap &&
        ((p.displacementMap.value = g.displacementMap),
        t(g.displacementMap, p.displacementMapTransform),
        (p.displacementScale.value = g.displacementScale),
        (p.displacementBias.value = g.displacementBias)),
      g.emissiveMap &&
        ((p.emissiveMap.value = g.emissiveMap), t(g.emissiveMap, p.emissiveMapTransform)),
      g.specularMap &&
        ((p.specularMap.value = g.specularMap), t(g.specularMap, p.specularMapTransform)),
      g.alphaTest > 0 && (p.alphaTest.value = g.alphaTest));
    let T = e.get(g),
      M = T.envMap,
      x = T.envMapRotation;
    (M &&
      ((p.envMap.value = M),
      Kr.copy(x),
      (Kr.x *= -1),
      (Kr.y *= -1),
      (Kr.z *= -1),
      M.isCubeTexture && M.isRenderTargetTexture === !1 && ((Kr.y *= -1), (Kr.z *= -1)),
      p.envMapRotation.value.setFromMatrix4(PT.makeRotationFromEuler(Kr)),
      (p.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1),
      (p.reflectivity.value = g.reflectivity),
      (p.ior.value = g.ior),
      (p.refractionRatio.value = g.refractionRatio)),
      g.lightMap &&
        ((p.lightMap.value = g.lightMap),
        (p.lightMapIntensity.value = g.lightMapIntensity),
        t(g.lightMap, p.lightMapTransform)),
      g.aoMap &&
        ((p.aoMap.value = g.aoMap),
        (p.aoMapIntensity.value = g.aoMapIntensity),
        t(g.aoMap, p.aoMapTransform)));
  }
  function a(p, g) {
    (p.diffuse.value.copy(g.color),
      (p.opacity.value = g.opacity),
      g.map && ((p.map.value = g.map), t(g.map, p.mapTransform)));
  }
  function o(p, g) {
    ((p.dashSize.value = g.dashSize),
      (p.totalSize.value = g.dashSize + g.gapSize),
      (p.scale.value = g.scale));
  }
  function l(p, g, T, M) {
    (p.diffuse.value.copy(g.color),
      (p.opacity.value = g.opacity),
      (p.size.value = g.size * T),
      (p.scale.value = M * 0.5),
      g.map && ((p.map.value = g.map), t(g.map, p.uvTransform)),
      g.alphaMap && ((p.alphaMap.value = g.alphaMap), t(g.alphaMap, p.alphaMapTransform)),
      g.alphaTest > 0 && (p.alphaTest.value = g.alphaTest));
  }
  function c(p, g) {
    (p.diffuse.value.copy(g.color),
      (p.opacity.value = g.opacity),
      (p.rotation.value = g.rotation),
      g.map && ((p.map.value = g.map), t(g.map, p.mapTransform)),
      g.alphaMap && ((p.alphaMap.value = g.alphaMap), t(g.alphaMap, p.alphaMapTransform)),
      g.alphaTest > 0 && (p.alphaTest.value = g.alphaTest));
  }
  function f(p, g) {
    (p.specular.value.copy(g.specular), (p.shininess.value = Math.max(g.shininess, 1e-4)));
  }
  function h(p, g) {
    g.gradientMap && (p.gradientMap.value = g.gradientMap);
  }
  function u(p, g) {
    ((p.metalness.value = g.metalness),
      g.metalnessMap &&
        ((p.metalnessMap.value = g.metalnessMap), t(g.metalnessMap, p.metalnessMapTransform)),
      (p.roughness.value = g.roughness),
      g.roughnessMap &&
        ((p.roughnessMap.value = g.roughnessMap), t(g.roughnessMap, p.roughnessMapTransform)),
      g.envMap && (p.envMapIntensity.value = g.envMapIntensity));
  }
  function d(p, g, T) {
    ((p.ior.value = g.ior),
      g.sheen > 0 &&
        (p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),
        (p.sheenRoughness.value = g.sheenRoughness),
        g.sheenColorMap &&
          ((p.sheenColorMap.value = g.sheenColorMap), t(g.sheenColorMap, p.sheenColorMapTransform)),
        g.sheenRoughnessMap &&
          ((p.sheenRoughnessMap.value = g.sheenRoughnessMap),
          t(g.sheenRoughnessMap, p.sheenRoughnessMapTransform))),
      g.clearcoat > 0 &&
        ((p.clearcoat.value = g.clearcoat),
        (p.clearcoatRoughness.value = g.clearcoatRoughness),
        g.clearcoatMap &&
          ((p.clearcoatMap.value = g.clearcoatMap), t(g.clearcoatMap, p.clearcoatMapTransform)),
        g.clearcoatRoughnessMap &&
          ((p.clearcoatRoughnessMap.value = g.clearcoatRoughnessMap),
          t(g.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)),
        g.clearcoatNormalMap &&
          ((p.clearcoatNormalMap.value = g.clearcoatNormalMap),
          t(g.clearcoatNormalMap, p.clearcoatNormalMapTransform),
          p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),
          g.side === Di && p.clearcoatNormalScale.value.negate())),
      g.dispersion > 0 && (p.dispersion.value = g.dispersion),
      g.iridescence > 0 &&
        ((p.iridescence.value = g.iridescence),
        (p.iridescenceIOR.value = g.iridescenceIOR),
        (p.iridescenceThicknessMinimum.value = g.iridescenceThicknessRange[0]),
        (p.iridescenceThicknessMaximum.value = g.iridescenceThicknessRange[1]),
        g.iridescenceMap &&
          ((p.iridescenceMap.value = g.iridescenceMap),
          t(g.iridescenceMap, p.iridescenceMapTransform)),
        g.iridescenceThicknessMap &&
          ((p.iridescenceThicknessMap.value = g.iridescenceThicknessMap),
          t(g.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))),
      g.transmission > 0 &&
        ((p.transmission.value = g.transmission),
        (p.transmissionSamplerMap.value = T.texture),
        p.transmissionSamplerSize.value.set(T.width, T.height),
        g.transmissionMap &&
          ((p.transmissionMap.value = g.transmissionMap),
          t(g.transmissionMap, p.transmissionMapTransform)),
        (p.thickness.value = g.thickness),
        g.thicknessMap &&
          ((p.thicknessMap.value = g.thicknessMap), t(g.thicknessMap, p.thicknessMapTransform)),
        (p.attenuationDistance.value = g.attenuationDistance),
        p.attenuationColor.value.copy(g.attenuationColor)),
      g.anisotropy > 0 &&
        (p.anisotropyVector.value.set(
          g.anisotropy * Math.cos(g.anisotropyRotation),
          g.anisotropy * Math.sin(g.anisotropyRotation),
        ),
        g.anisotropyMap &&
          ((p.anisotropyMap.value = g.anisotropyMap),
          t(g.anisotropyMap, p.anisotropyMapTransform))),
      (p.specularIntensity.value = g.specularIntensity),
      p.specularColor.value.copy(g.specularColor),
      g.specularColorMap &&
        ((p.specularColorMap.value = g.specularColorMap),
        t(g.specularColorMap, p.specularColorMapTransform)),
      g.specularIntensityMap &&
        ((p.specularIntensityMap.value = g.specularIntensityMap),
        t(g.specularIntensityMap, p.specularIntensityMapTransform)));
  }
  function m(p, g) {
    g.matcap && (p.matcap.value = g.matcap);
  }
  function y(p, g) {
    let T = e.get(g).light;
    (p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),
      (p.nearDistance.value = T.shadow.camera.near),
      (p.farDistance.value = T.shadow.camera.far));
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
