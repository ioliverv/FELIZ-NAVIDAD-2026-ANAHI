function QM(i, e) {
  let t = {},
    n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i.getActiveAttrib(e, s),
      a = r.name,
      o = 1;
    (r.type === i.FLOAT_MAT2 && (o = 2),
      r.type === i.FLOAT_MAT3 && (o = 3),
      r.type === i.FLOAT_MAT4 && (o = 4),
      (t[a] = { type: r.type, location: i.getAttribLocation(e, a), locationSize: o }));
  }
  return t;
}

function tl(i) {
  return i !== "";
}

function Bm(i, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i
    .replace(/NUM_DIR_LIGHTS/g, e.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, t)
    .replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, e.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}

function Lm(i, e) {
  return i
    .replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes)
    .replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}

function Dd(i) {
  return i.replace(qM, jM);
}

function jM(i, e) {
  let t = Dt[e];
  if (t === void 0) {
    let n = ZM.get(e);
    if (n !== void 0)
      ((t = Dt[n]),
        console.warn(
          'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
          e,
          n,
        ));
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return Dd(t);
}

function Fm(i) {
  return i.replace(JM, $M);
}

function $M(i, e, t, n) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}

function Nm(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return (
    i.precision === "highp"
      ? (e += `
#define HIGH_PRECISION`)
      : i.precision === "mediump"
        ? (e += `
#define MEDIUM_PRECISION`)
        : i.precision === "lowp" &&
          (e += `
#define LOW_PRECISION`),
    e
  );
}

function eT(i) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return (
    i.shadowMapType === Xl
      ? (e = "SHADOWMAP_TYPE_PCF")
      : i.shadowMapType === Ug
        ? (e = "SHADOWMAP_TYPE_PCF_SOFT")
        : i.shadowMapType === Ss && (e = "SHADOWMAP_TYPE_VSM"),
    e
  );
}

function tT(i) {
  let e = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case js:
      case wr:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case Eo:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}

function iT(i) {
  let e = "ENVMAP_MODE_REFLECTION";
  return (i.envMap && i.envMapMode === wr && (e = "ENVMAP_MODE_REFRACTION"), e);
}

function nT(i) {
  let e = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case Yl:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Jg:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case $g:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}

function sT(i) {
  let e = i.envMapCubeUVHeight;
  if (e === null) return null;
  let t = Math.log2(e) - 2,
    n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}

function rT(i, e, t, n) {
  let s = i.getContext(),
    r = t.defines,
    a = t.vertexShader,
    o = t.fragmentShader,
    l = eT(t),
    c = tT(t),
    f = iT(t),
    h = nT(t),
    u = sT(t),
    d = YM(t),
    m = KM(r),
    y = s.createProgram(),
    p,
    g,
    T = t.glslVersion
      ? "#version " +
        t.glslVersion +
        `
`
      : "";
  (t.isRawShaderMaterial
    ? ((p = [
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        m,
      ].filter(tl).join(`
`)),
      p.length > 0 &&
        (p += `
`),
      (g = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, m].filter(
        tl,
      ).join(`
`)),
      g.length > 0 &&
        (g += `
`))
    : ((p = [
        Nm(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        m,
        t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        t.batching ? "#define USE_BATCHING" : "",
        t.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        t.instancing ? "#define USE_INSTANCING" : "",
        t.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.map ? "#define USE_MAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + f : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.mapUv ? "#define MAP_UV " + t.mapUv : "",
        t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
        t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "",
        t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "",
        t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
        t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "",
        t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "",
        t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
        t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "",
        t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
        t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "",
        t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
        t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "",
        t.clearcoatRoughnessMapUv
          ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv
          : "",
        t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "",
        t.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv
          : "",
        t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "",
        t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
        t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "",
        t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
        t.specularIntensityMapUv
          ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv
          : "",
        t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
        t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexColors ? "#define USE_COLOR" : "",
        t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.skinning ? "#define USE_SKINNING" : "",
        t.morphTargets ? "#define USE_MORPHTARGETS" : "",
        t.morphNormals && t.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
        t.morphColors ? "#define USE_MORPHCOLORS" : "",
        t.morphTargetsCount > 0
          ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride
          : "",
        t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + l : "",
        t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(tl).join(`
`)),
      (g = [
        Nm(t),
        "#define SHADER_TYPE " + t.shaderType,
        "#define SHADER_NAME " + t.shaderName,
        m,
        t.useFog && t.fog ? "#define USE_FOG" : "",
        t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "",
        t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        t.map ? "#define USE_MAP" : "",
        t.matcap ? "#define USE_MATCAP" : "",
        t.envMap ? "#define USE_ENVMAP" : "",
        t.envMap ? "#define " + c : "",
        t.envMap ? "#define " + f : "",
        t.envMap ? "#define " + h : "",
        u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "",
        u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "",
        u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "",
        t.lightMap ? "#define USE_LIGHTMAP" : "",
        t.aoMap ? "#define USE_AOMAP" : "",
        t.bumpMap ? "#define USE_BUMPMAP" : "",
        t.normalMap ? "#define USE_NORMALMAP" : "",
        t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        t.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        t.anisotropy ? "#define USE_ANISOTROPY" : "",
        t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        t.clearcoat ? "#define USE_CLEARCOAT" : "",
        t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        t.dispersion ? "#define USE_DISPERSION" : "",
        t.iridescence ? "#define USE_IRIDESCENCE" : "",
        t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        t.specularMap ? "#define USE_SPECULARMAP" : "",
        t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        t.metalnessMap ? "#define USE_METALNESSMAP" : "",
        t.alphaMap ? "#define USE_ALPHAMAP" : "",
        t.alphaTest ? "#define USE_ALPHATEST" : "",
        t.alphaHash ? "#define USE_ALPHAHASH" : "",
        t.sheen ? "#define USE_SHEEN" : "",
        t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        t.transmission ? "#define USE_TRANSMISSION" : "",
        t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        t.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        t.vertexTangents && t.flatShading === !1 ? "#define USE_TANGENT" : "",
        t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "",
        t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        t.vertexUv1s ? "#define USE_UV1" : "",
        t.vertexUv2s ? "#define USE_UV2" : "",
        t.vertexUv3s ? "#define USE_UV3" : "",
        t.pointsUvs ? "#define USE_POINTS_UV" : "",
        t.gradientMap ? "#define USE_GRADIENTMAP" : "",
        t.flatShading ? "#define FLAT_SHADED" : "",
        t.doubleSided ? "#define DOUBLE_SIDED" : "",
        t.flipSided ? "#define FLIP_SIDED" : "",
        t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        t.shadowMapEnabled ? "#define " + l : "",
        t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
        t.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        t.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        t.toneMapping !== as ? "#define TONE_MAPPING" : "",
        t.toneMapping !== as ? Dt.tonemapping_pars_fragment : "",
        t.toneMapping !== as ? WM("toneMapping", t.toneMapping) : "",
        t.dithering ? "#define DITHERING" : "",
        t.opaque ? "#define OPAQUE" : "",
        Dt.colorspace_pars_fragment,
        VM("linearToOutputTexel", t.outputColorSpace),
        XM(),
        t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "",
        `
`,
      ].filter(tl).join(`
`))),
    (a = Dd(a)),
    (a = Bm(a, t)),
    (a = Lm(a, t)),
    (o = Dd(o)),
    (o = Bm(o, t)),
    (o = Lm(o, t)),
    (a = Fm(a)),
    (o = Fm(o)),
    t.isRawShaderMaterial !== !0 &&
      ((T = `#version 300 es
`),
      (p =
        [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
        `
` +
        p),
      (g =
        [
          "#define varying in",
          t.glslVersion === vd ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
          t.glslVersion === vd ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        g)));
  let M = T + p + a,
    x = T + g + o,
    D = Pm(s, s.VERTEX_SHADER, M),
    R = Pm(s, s.FRAGMENT_SHADER, x);
  (s.attachShader(y, D),
    s.attachShader(y, R),
    t.index0AttributeName !== void 0
      ? s.bindAttribLocation(y, 0, t.index0AttributeName)
      : t.morphTargets === !0 && s.bindAttribLocation(y, 0, "position"),
    s.linkProgram(y));
  function C(P) {
    if (i.debug.checkShaderErrors) {
      let B = s.getProgramInfoLog(y).trim(),
        k = s.getShaderInfoLog(D).trim(),
        G = s.getShaderInfoLog(R).trim(),
        j = !0,
        K = !0;
      if (s.getProgramParameter(y, s.LINK_STATUS) === !1)
        if (((j = !1), typeof i.debug.onShaderError == "function"))
          i.debug.onShaderError(s, y, D, R);
        else {
          let re = Um(s, D, "vertex"),
            Z = Um(s, R, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " +
              s.getError() +
              " - VALIDATE_STATUS " +
              s.getProgramParameter(y, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              P.name +
              `
Material Type: ` +
              P.type +
              `

Program Info Log: ` +
              B +
              `
` +
              re +
              `
` +
              Z,
          );
        }
      else
        B !== ""
          ? console.warn("THREE.WebGLProgram: Program Info Log:", B)
          : (k === "" || G === "") && (K = !1);
      K &&
        (P.diagnostics = {
          runnable: j,
          programLog: B,
          vertexShader: { log: k, prefix: p },
          fragmentShader: { log: G, prefix: g },
        });
    }
    (s.deleteShader(D), s.deleteShader(R), (v = new ro(s, y)), (b = QM(s, y)));
  }
  let v;
  this.getUniforms = function () {
    return (v === void 0 && C(this), v);
  };
  let b;
  this.getAttributes = function () {
    return (b === void 0 && C(this), b);
  };
  let S = t.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (S === !1 && (S = s.getProgramParameter(y, OM)), S);
    }),
    (this.destroy = function () {
      (n.releaseStatesOfProgram(this), s.deleteProgram(y), (this.program = void 0));
    }),
    (this.type = t.shaderType),
    (this.name = t.shaderName),
    (this.id = zM++),
    (this.cacheKey = e),
    (this.usedTimes = 1),
    (this.program = y),
    (this.vertexShader = D),
    (this.fragmentShader = R),
    this
  );
}

function oT(i, e, t, n, s, r, a) {
  let o = new fo(),
    l = new _d(),
    c = new Set(),
    f = [],
    h = s.logarithmicDepthBuffer,
    u = s.vertexTextures,
    d = s.precision,
    m = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distanceRGBA",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite",
    };
  function y(b) {
    return (c.add(b), b === 0 ? "uv" : `uv${b}`);
  }
  function p(b, S, P, B, k) {
    let G = B.fog,
      j = k.geometry,
      K = b.isMeshStandardMaterial ? B.environment : null,
      re = (b.isMeshStandardMaterial ? t : e).get(b.envMap || K),
      Z = re && re.mapping === Eo ? re.image.height : null,
      fe = m[b.type];
    b.precision !== null &&
      ((d = s.getMaxPrecision(b.precision)),
      d !== b.precision &&
        console.warn(
          "THREE.WebGLProgram.getParameters:",
          b.precision,
          "not supported, using",
          d,
          "instead.",
        ));
    let Le = j.morphAttributes.position || j.morphAttributes.normal || j.morphAttributes.color,
      _e = Le !== void 0 ? Le.length : 0,
      Ze = 0;
    (j.morphAttributes.position !== void 0 && (Ze = 1),
      j.morphAttributes.normal !== void 0 && (Ze = 2),
      j.morphAttributes.color !== void 0 && (Ze = 3));
    let et, he, te, Ce;
    if (fe) {
      let zt = rs[fe];
      ((et = zt.vertexShader), (he = zt.fragmentShader));
    } else
      ((et = b.vertexShader),
        (he = b.fragmentShader),
        l.update(b),
        (te = l.getVertexShaderID(b)),
        (Ce = l.getFragmentShaderID(b)));
    let Be = i.getRenderTarget(),
      O = i.state.buffers.depth.getReversed(),
      ye = k.isInstancedMesh === !0,
      De = k.isBatchedMesh === !0,
      Pe = !!b.map,
      ne = !!b.matcap,
      ge = !!re,
      w = !!b.aoMap,
      I = !!b.lightMap,
      Y = !!b.bumpMap,
      ee = !!b.normalMap,
      le = !!b.displacementMap,
      Ue = !!b.emissiveMap,
      Se = !!b.metalnessMap,
      U = !!b.roughnessMap,
      _ = b.anisotropy > 0,
      J = b.clearcoat > 0,
      ce = b.dispersion > 0,
      we = b.iridescence > 0,
      A = b.sheen > 0,
      W = b.transmission > 0,
      q = _ && !!b.anisotropyMap,
      Q = J && !!b.clearcoatMap,
      Re = J && !!b.clearcoatNormalMap,
      ae = J && !!b.clearcoatRoughnessMap,
      ve = we && !!b.iridescenceMap,
      Ee = we && !!b.iridescenceThicknessMap,
      Fe = A && !!b.sheenColorMap,
      z = A && !!b.sheenRoughnessMap,
      be = !!b.specularMap,
      We = !!b.specularColorMap,
      rt = !!b.specularIntensityMap,
      V = W && !!b.transmissionMap,
      Ne = W && !!b.thicknessMap,
      Me = !!b.gradientMap,
      Ie = !!b.alphaMap,
      Je = b.alphaTest > 0,
      je = !!b.alphaHash,
      vt = !!b.extensions,
      ct = as;
    b.toneMapped && (Be === null || Be.isXRRenderTarget === !0) && (ct = i.toneMapping);
    let vi = {
      shaderID: fe,
      shaderType: b.type,
      shaderName: b.name,
      vertexShader: et,
      fragmentShader: he,
      defines: b.defines,
      customVertexShaderID: te,
      customFragmentShaderID: Ce,
      isRawShaderMaterial: b.isRawShaderMaterial === !0,
      glslVersion: b.glslVersion,
      precision: d,
      batching: De,
      batchingColor: De && k._colorsTexture !== null,
      instancing: ye,
      instancingColor: ye && k.instanceColor !== null,
      instancingMorph: ye && k.morphTexture !== null,
      supportsVertexTextures: u,
      outputColorSpace:
        Be === null ? i.outputColorSpace : Be.isXRRenderTarget === !0 ? Be.texture.colorSpace : hs,
      alphaToCoverage: !!b.alphaToCoverage,
      map: Pe,
      matcap: ne,
      envMap: ge,
      envMapMode: ge && re.mapping,
      envMapCubeUVHeight: Z,
      aoMap: w,
      lightMap: I,
      bumpMap: Y,
      normalMap: ee,
      displacementMap: u && le,
      emissiveMap: Ue,
      normalMapObjectSpace: ee && b.normalMapType === uv,
      normalMapTangentSpace: ee && b.normalMapType === Rr,
      metalnessMap: Se,
      roughnessMap: U,
      anisotropy: _,
      anisotropyMap: q,
      clearcoat: J,
      clearcoatMap: Q,
      clearcoatNormalMap: Re,
      clearcoatRoughnessMap: ae,
      dispersion: ce,
      iridescence: we,
      iridescenceMap: ve,
      iridescenceThicknessMap: Ee,
      sheen: A,
      sheenColorMap: Fe,
      sheenRoughnessMap: z,
      specularMap: be,
      specularColorMap: We,
      specularIntensityMap: rt,
      transmission: W,
      transmissionMap: V,
      thicknessMap: Ne,
      gradientMap: Me,
      opaque: b.transparent === !1 && b.blending === qs && b.alphaToCoverage === !1,
      alphaMap: Ie,
      alphaTest: Je,
      alphaHash: je,
      combine: b.combine,
      mapUv: Pe && y(b.map.channel),
      aoMapUv: w && y(b.aoMap.channel),
      lightMapUv: I && y(b.lightMap.channel),
      bumpMapUv: Y && y(b.bumpMap.channel),
      normalMapUv: ee && y(b.normalMap.channel),
      displacementMapUv: le && y(b.displacementMap.channel),
      emissiveMapUv: Ue && y(b.emissiveMap.channel),
      metalnessMapUv: Se && y(b.metalnessMap.channel),
      roughnessMapUv: U && y(b.roughnessMap.channel),
      anisotropyMapUv: q && y(b.anisotropyMap.channel),
      clearcoatMapUv: Q && y(b.clearcoatMap.channel),
      clearcoatNormalMapUv: Re && y(b.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: ae && y(b.clearcoatRoughnessMap.channel),
      iridescenceMapUv: ve && y(b.iridescenceMap.channel),
      iridescenceThicknessMapUv: Ee && y(b.iridescenceThicknessMap.channel),
      sheenColorMapUv: Fe && y(b.sheenColorMap.channel),
      sheenRoughnessMapUv: z && y(b.sheenRoughnessMap.channel),
      specularMapUv: be && y(b.specularMap.channel),
      specularColorMapUv: We && y(b.specularColorMap.channel),
      specularIntensityMapUv: rt && y(b.specularIntensityMap.channel),
      transmissionMapUv: V && y(b.transmissionMap.channel),
      thicknessMapUv: Ne && y(b.thicknessMap.channel),
      alphaMapUv: Ie && y(b.alphaMap.channel),
      vertexTangents: !!j.attributes.tangent && (ee || _),
      vertexColors: b.vertexColors,
      vertexAlphas:
        b.vertexColors === !0 && !!j.attributes.color && j.attributes.color.itemSize === 4,
      pointsUvs: k.isPoints === !0 && !!j.attributes.uv && (Pe || Ie),
      fog: !!G,
      useFog: b.fog === !0,
      fogExp2: !!G && G.isFogExp2,
      flatShading: b.flatShading === !0,
      sizeAttenuation: b.sizeAttenuation === !0,
      logarithmicDepthBuffer: h,
      reverseDepthBuffer: O,
      skinning: k.isSkinnedMesh === !0,
      morphTargets: j.morphAttributes.position !== void 0,
      morphNormals: j.morphAttributes.normal !== void 0,
      morphColors: j.morphAttributes.color !== void 0,
      morphTargetsCount: _e,
      morphTextureStride: Ze,
      numDirLights: S.directional.length,
      numPointLights: S.point.length,
      numSpotLights: S.spot.length,
      numSpotLightMaps: S.spotLightMap.length,
      numRectAreaLights: S.rectArea.length,
      numHemiLights: S.hemi.length,
      numDirLightShadows: S.directionalShadowMap.length,
      numPointLightShadows: S.pointShadowMap.length,
      numSpotLightShadows: S.spotShadowMap.length,
      numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
      numLightProbes: S.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: b.dithering,
      shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: ct,
      decodeVideoTexture:
        Pe && b.map.isVideoTexture === !0 && Yt.getTransfer(b.map.colorSpace) === ni,
      decodeVideoTextureEmissive:
        Ue &&
        b.emissiveMap.isVideoTexture === !0 &&
        Yt.getTransfer(b.emissiveMap.colorSpace) === ni,
      premultipliedAlpha: b.premultipliedAlpha,
      doubleSided: b.side === oi,
      flipSided: b.side === Di,
      useDepthPacking: b.depthPacking >= 0,
      depthPacking: b.depthPacking || 0,
      index0AttributeName: b.index0AttributeName,
      extensionClipCullDistance:
        vt && b.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw:
        ((vt && b.extensions.multiDraw === !0) || De) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: b.customProgramCacheKey(),
    };
    return (
      (vi.vertexUv1s = c.has(1)),
      (vi.vertexUv2s = c.has(2)),
      (vi.vertexUv3s = c.has(3)),
      c.clear(),
      vi
    );
  }
  function g(b) {
    let S = [];
    if (
      (b.shaderID
        ? S.push(b.shaderID)
        : (S.push(b.customVertexShaderID), S.push(b.customFragmentShaderID)),
      b.defines !== void 0)
    )
      for (let P in b.defines) (S.push(P), S.push(b.defines[P]));
    return (
      b.isRawShaderMaterial === !1 && (T(S, b), M(S, b), S.push(i.outputColorSpace)),
      S.push(b.customProgramCacheKey),
      S.join()
    );
  }
  function T(b, S) {
    (b.push(S.precision),
      b.push(S.outputColorSpace),
      b.push(S.envMapMode),
      b.push(S.envMapCubeUVHeight),
      b.push(S.mapUv),
      b.push(S.alphaMapUv),
      b.push(S.lightMapUv),
      b.push(S.aoMapUv),
      b.push(S.bumpMapUv),
      b.push(S.normalMapUv),
      b.push(S.displacementMapUv),
      b.push(S.emissiveMapUv),
      b.push(S.metalnessMapUv),
      b.push(S.roughnessMapUv),
      b.push(S.anisotropyMapUv),
      b.push(S.clearcoatMapUv),
      b.push(S.clearcoatNormalMapUv),
      b.push(S.clearcoatRoughnessMapUv),
      b.push(S.iridescenceMapUv),
      b.push(S.iridescenceThicknessMapUv),
      b.push(S.sheenColorMapUv),
      b.push(S.sheenRoughnessMapUv),
      b.push(S.specularMapUv),
      b.push(S.specularColorMapUv),
      b.push(S.specularIntensityMapUv),
      b.push(S.transmissionMapUv),
      b.push(S.thicknessMapUv),
      b.push(S.combine),
      b.push(S.fogExp2),
      b.push(S.sizeAttenuation),
      b.push(S.morphTargetsCount),
      b.push(S.morphAttributeCount),
      b.push(S.numDirLights),
      b.push(S.numPointLights),
      b.push(S.numSpotLights),
      b.push(S.numSpotLightMaps),
      b.push(S.numHemiLights),
      b.push(S.numRectAreaLights),
      b.push(S.numDirLightShadows),
      b.push(S.numPointLightShadows),
      b.push(S.numSpotLightShadows),
      b.push(S.numSpotLightShadowsWithMaps),
      b.push(S.numLightProbes),
      b.push(S.shadowMapType),
      b.push(S.toneMapping),
      b.push(S.numClippingPlanes),
      b.push(S.numClipIntersection),
      b.push(S.depthPacking));
  }
  function M(b, S) {
    (o.disableAll(),
      S.supportsVertexTextures && o.enable(0),
      S.instancing && o.enable(1),
      S.instancingColor && o.enable(2),
      S.instancingMorph && o.enable(3),
      S.matcap && o.enable(4),
      S.envMap && o.enable(5),
      S.normalMapObjectSpace && o.enable(6),
      S.normalMapTangentSpace && o.enable(7),
      S.clearcoat && o.enable(8),
      S.iridescence && o.enable(9),
      S.alphaTest && o.enable(10),
      S.vertexColors && o.enable(11),
      S.vertexAlphas && o.enable(12),
      S.vertexUv1s && o.enable(13),
      S.vertexUv2s && o.enable(14),
      S.vertexUv3s && o.enable(15),
      S.vertexTangents && o.enable(16),
      S.anisotropy && o.enable(17),
      S.alphaHash && o.enable(18),
      S.batching && o.enable(19),
      S.dispersion && o.enable(20),
      S.batchingColor && o.enable(21),
      b.push(o.mask),
      o.disableAll(),
      S.fog && o.enable(0),
      S.useFog && o.enable(1),
      S.flatShading && o.enable(2),
      S.logarithmicDepthBuffer && o.enable(3),
      S.reverseDepthBuffer && o.enable(4),
      S.skinning && o.enable(5),
      S.morphTargets && o.enable(6),
      S.morphNormals && o.enable(7),
      S.morphColors && o.enable(8),
      S.premultipliedAlpha && o.enable(9),
      S.shadowMapEnabled && o.enable(10),
      S.doubleSided && o.enable(11),
      S.flipSided && o.enable(12),
      S.useDepthPacking && o.enable(13),
      S.dithering && o.enable(14),
      S.transmission && o.enable(15),
      S.sheen && o.enable(16),
      S.opaque && o.enable(17),
      S.pointsUvs && o.enable(18),
      S.decodeVideoTexture && o.enable(19),
      S.decodeVideoTextureEmissive && o.enable(20),
      S.alphaToCoverage && o.enable(21),
      b.push(o.mask));
  }
  function x(b) {
    let S = m[b.type],
      P;
    if (S) {
      let B = rs[S];
      P = wv.clone(B.uniforms);
    } else P = b.uniforms;
    return P;
  }
  function D(b, S) {
    let P;
    for (let B = 0, k = f.length; B < k; B++) {
      let G = f[B];
      if (G.cacheKey === S) {
        ((P = G), ++P.usedTimes);
        break;
      }
    }
    return (P === void 0 && ((P = new rT(i, S, b, r)), f.push(P)), P);
  }
  function R(b) {
    if (--b.usedTimes === 0) {
      let S = f.indexOf(b);
      ((f[S] = f[f.length - 1]), f.pop(), b.destroy());
    }
  }
  function C(b) {
    l.remove(b);
  }
  function v() {
    l.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: g,
    getUniforms: x,
    acquireProgram: D,
    releaseProgram: R,
    releaseShaderCache: C,
    programs: f,
    dispose: v,
  };
}

function lT() {
  let i = new WeakMap();
  function e(a) {
    return i.has(a);
  }
  function t(a) {
    let o = i.get(a);
    return (o === void 0 && ((o = {}), i.set(a, o)), o);
  }
  function n(a) {
    i.delete(a);
  }
  function s(a, o, l) {
    i.get(a)[o] = l;
  }
  function r() {
    i = new WeakMap();
  }
  return { has: e, get: t, remove: n, update: s, dispose: r };
}

function cT(i, e) {
  return i.groupOrder !== e.groupOrder
    ? i.groupOrder - e.groupOrder
    : i.renderOrder !== e.renderOrder
      ? i.renderOrder - e.renderOrder
      : i.material.id !== e.material.id
        ? i.material.id - e.material.id
        : i.z !== e.z
          ? i.z - e.z
          : i.id - e.id;
}

function km(i, e) {
  return i.groupOrder !== e.groupOrder
    ? i.groupOrder - e.groupOrder
    : i.renderOrder !== e.renderOrder
      ? i.renderOrder - e.renderOrder
      : i.z !== e.z
        ? e.z - i.z
        : i.id - e.id;
}

function Om() {
  let i = [],
    e = 0,
    t = [],
    n = [],
    s = [];
  function r() {
    ((e = 0), (t.length = 0), (n.length = 0), (s.length = 0));
  }
  function a(h, u, d, m, y, p) {
    let g = i[e];
    return (
      g === void 0
        ? ((g = {
            id: h.id,
            object: h,
            geometry: u,
            material: d,
            groupOrder: m,
            renderOrder: h.renderOrder,
            z: y,
            group: p,
          }),
          (i[e] = g))
        : ((g.id = h.id),
          (g.object = h),
          (g.geometry = u),
          (g.material = d),
          (g.groupOrder = m),
          (g.renderOrder = h.renderOrder),
          (g.z = y),
          (g.group = p)),
      e++,
      g
    );
  }
  function o(h, u, d, m, y, p) {
    let g = a(h, u, d, m, y, p);
    d.transmission > 0 ? n.push(g) : d.transparent === !0 ? s.push(g) : t.push(g);
  }
  function l(h, u, d, m, y, p) {
    let g = a(h, u, d, m, y, p);
    d.transmission > 0 ? n.unshift(g) : d.transparent === !0 ? s.unshift(g) : t.unshift(g);
  }
  function c(h, u) {
    (t.length > 1 && t.sort(h || cT),
      n.length > 1 && n.sort(u || km),
      s.length > 1 && s.sort(u || km));
  }
  function f() {
    for (let h = e, u = i.length; h < u; h++) {
      let d = i[h];
      if (d.id === null) break;
      ((d.id = null),
        (d.object = null),
        (d.geometry = null),
        (d.material = null),
        (d.group = null));
    }
  }
  return {
    opaque: t,
    transmissive: n,
    transparent: s,
    init: r,
    push: o,
    unshift: l,
    finish: f,
    sort: c,
  };
}

function fT() {
  let i = new WeakMap();
  function e(n, s) {
    let r = i.get(n),
      a;
    return (
      r === void 0
        ? ((a = new Om()), i.set(n, [a]))
        : s >= r.length
          ? ((a = new Om()), r.push(a))
          : (a = r[s]),
      a
    );
  }
  function t() {
    i = new WeakMap();
  }
  return { get: e, dispose: t };
}

function hT() {
  let i = {};
  return {
    get: function (e) {
      if (i[e.id] !== void 0) return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = { direction: new N(), color: new Oe() };
          break;
        case "SpotLight":
          t = {
            position: new N(),
            direction: new N(),
            color: new Oe(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          t = { position: new N(), color: new Oe(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          t = { direction: new N(), skyColor: new Oe(), groundColor: new Oe() };
          break;
        case "RectAreaLight":
          t = { color: new Oe(), position: new N(), halfWidth: new N(), halfHeight: new N() };
          break;
      }
      return ((i[e.id] = t), t);
    },
  };
}

function uT() {
  let i = {};
  return {
    get: function (e) {
      if (i[e.id] !== void 0) return i[e.id];
      let t;
      switch (e.type) {
        case "DirectionalLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new pe(),
          };
          break;
        case "SpotLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new pe(),
          };
          break;
        case "PointLight":
          t = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new pe(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((i[e.id] = t), t);
    },
  };
}

function pT(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}

function mT(i) {
  let e = new hT(),
    t = uT(),
    n = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let c = 0; c < 9; c++) n.probe.push(new N());
  let s = new N(),
    r = new ot(),
    a = new ot();
  function o(c) {
    let f = 0,
      h = 0,
      u = 0;
    for (let b = 0; b < 9; b++) n.probe[b].set(0, 0, 0);
    let d = 0,
      m = 0,
      y = 0,
      p = 0,
      g = 0,
      T = 0,
      M = 0,
      x = 0,
      D = 0,
      R = 0,
      C = 0;
    c.sort(pT);
    for (let b = 0, S = c.length; b < S; b++) {
      let P = c[b],
        B = P.color,
        k = P.intensity,
        G = P.distance,
        j = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight) ((f += B.r * k), (h += B.g * k), (u += B.b * k));
      else if (P.isLightProbe) {
        for (let K = 0; K < 9; K++) n.probe[K].addScaledVector(P.sh.coefficients[K], k);
        C++;
      } else if (P.isDirectionalLight) {
        let K = e.get(P);
        if ((K.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow)) {
          let re = P.shadow,
            Z = t.get(P);
          ((Z.shadowIntensity = re.intensity),
            (Z.shadowBias = re.bias),
            (Z.shadowNormalBias = re.normalBias),
            (Z.shadowRadius = re.radius),
            (Z.shadowMapSize = re.mapSize),
            (n.directionalShadow[d] = Z),
            (n.directionalShadowMap[d] = j),
            (n.directionalShadowMatrix[d] = P.shadow.matrix),
            T++);
        }
        ((n.directional[d] = K), d++);
      } else if (P.isSpotLight) {
        let K = e.get(P);
        (K.position.setFromMatrixPosition(P.matrixWorld),
          K.color.copy(B).multiplyScalar(k),
          (K.distance = G),
          (K.coneCos = Math.cos(P.angle)),
          (K.penumbraCos = Math.cos(P.angle * (1 - P.penumbra))),
          (K.decay = P.decay),
          (n.spot[y] = K));
        let re = P.shadow;
        if (
          (P.map && ((n.spotLightMap[D] = P.map), D++, re.updateMatrices(P), P.castShadow && R++),
          (n.spotLightMatrix[y] = re.matrix),
          P.castShadow)
        ) {
          let Z = t.get(P);
          ((Z.shadowIntensity = re.intensity),
            (Z.shadowBias = re.bias),
            (Z.shadowNormalBias = re.normalBias),
            (Z.shadowRadius = re.radius),
            (Z.shadowMapSize = re.mapSize),
            (n.spotShadow[y] = Z),
            (n.spotShadowMap[y] = j),
            x++);
        }
        y++;
      } else if (P.isRectAreaLight) {
        let K = e.get(P);
        (K.color.copy(B).multiplyScalar(k),
          K.halfWidth.set(P.width * 0.5, 0, 0),
          K.halfHeight.set(0, P.height * 0.5, 0),
          (n.rectArea[p] = K),
          p++);
      } else if (P.isPointLight) {
        let K = e.get(P);
        if (
          (K.color.copy(P.color).multiplyScalar(P.intensity),
          (K.distance = P.distance),
          (K.decay = P.decay),
          P.castShadow)
        ) {
          let re = P.shadow,
            Z = t.get(P);
          ((Z.shadowIntensity = re.intensity),
            (Z.shadowBias = re.bias),
            (Z.shadowNormalBias = re.normalBias),
            (Z.shadowRadius = re.radius),
            (Z.shadowMapSize = re.mapSize),
            (Z.shadowCameraNear = re.camera.near),
            (Z.shadowCameraFar = re.camera.far),
            (n.pointShadow[m] = Z),
            (n.pointShadowMap[m] = j),
            (n.pointShadowMatrix[m] = P.shadow.matrix),
            M++);
        }
        ((n.point[m] = K), m++);
      } else if (P.isHemisphereLight) {
        let K = e.get(P);
        (K.skyColor.copy(P.color).multiplyScalar(k),
          K.groundColor.copy(P.groundColor).multiplyScalar(k),
          (n.hemi[g] = K),
          g++);
      }
    }
    (p > 0 &&
      (i.has("OES_texture_float_linear") === !0
        ? ((n.rectAreaLTC1 = $e.LTC_FLOAT_1), (n.rectAreaLTC2 = $e.LTC_FLOAT_2))
        : ((n.rectAreaLTC1 = $e.LTC_HALF_1), (n.rectAreaLTC2 = $e.LTC_HALF_2))),
      (n.ambient[0] = f),
      (n.ambient[1] = h),
      (n.ambient[2] = u));
    let v = n.hash;
    (v.directionalLength !== d ||
      v.pointLength !== m ||
      v.spotLength !== y ||
      v.rectAreaLength !== p ||
      v.hemiLength !== g ||
      v.numDirectionalShadows !== T ||
      v.numPointShadows !== M ||
      v.numSpotShadows !== x ||
      v.numSpotMaps !== D ||
      v.numLightProbes !== C) &&
      ((n.directional.length = d),
      (n.spot.length = y),
      (n.rectArea.length = p),
      (n.point.length = m),
      (n.hemi.length = g),
      (n.directionalShadow.length = T),
      (n.directionalShadowMap.length = T),
      (n.pointShadow.length = M),
      (n.pointShadowMap.length = M),
      (n.spotShadow.length = x),
      (n.spotShadowMap.length = x),
      (n.directionalShadowMatrix.length = T),
      (n.pointShadowMatrix.length = M),
      (n.spotLightMatrix.length = x + D - R),
      (n.spotLightMap.length = D),
      (n.numSpotLightShadowsWithMaps = R),
      (n.numLightProbes = C),
      (v.directionalLength = d),
      (v.pointLength = m),
      (v.spotLength = y),
      (v.rectAreaLength = p),
      (v.hemiLength = g),
      (v.numDirectionalShadows = T),
      (v.numPointShadows = M),
      (v.numSpotShadows = x),
      (v.numSpotMaps = D),
      (v.numLightProbes = C),
      (n.version = dT++));
  }
  function l(c, f) {
    let h = 0,
      u = 0,
      d = 0,
      m = 0,
      y = 0,
      p = f.matrixWorldInverse;
    for (let g = 0, T = c.length; g < T; g++) {
      let M = c[g];
      if (M.isDirectionalLight) {
        let x = n.directional[h];
        (x.direction.setFromMatrixPosition(M.matrixWorld),
          s.setFromMatrixPosition(M.target.matrixWorld),
          x.direction.sub(s),
          x.direction.transformDirection(p),
          h++);
      } else if (M.isSpotLight) {
        let x = n.spot[d];
        (x.position.setFromMatrixPosition(M.matrixWorld),
          x.position.applyMatrix4(p),
          x.direction.setFromMatrixPosition(M.matrixWorld),
          s.setFromMatrixPosition(M.target.matrixWorld),
          x.direction.sub(s),
          x.direction.transformDirection(p),
          d++);
      } else if (M.isRectAreaLight) {
        let x = n.rectArea[m];
        (x.position.setFromMatrixPosition(M.matrixWorld),
          x.position.applyMatrix4(p),
          a.identity(),
          r.copy(M.matrixWorld),
          r.premultiply(p),
          a.extractRotation(r),
          x.halfWidth.set(M.width * 0.5, 0, 0),
          x.halfHeight.set(0, M.height * 0.5, 0),
          x.halfWidth.applyMatrix4(a),
          x.halfHeight.applyMatrix4(a),
          m++);
      } else if (M.isPointLight) {
        let x = n.point[u];
        (x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(p), u++);
      } else if (M.isHemisphereLight) {
        let x = n.hemi[y];
        (x.direction.setFromMatrixPosition(M.matrixWorld), x.direction.transformDirection(p), y++);
      }
    }
  }
  return { setup: o, setupView: l, state: n };
}

function zm(i) {
  let e = new mT(i),
    t = [],
    n = [];
  function s(f) {
    ((c.camera = f), (t.length = 0), (n.length = 0));
  }
  function r(f) {
    t.push(f);
  }
  function a(f) {
    n.push(f);
  }
  function o() {
    e.setup(t);
  }
  function l(f) {
    e.setupView(t, f);
  }
  let c = {
    lightsArray: t,
    shadowsArray: n,
    camera: null,
    lights: e,
    transmissionRenderTarget: {},
  };
  return { init: s, state: c, setupLights: o, setupLightsView: l, pushLight: r, pushShadow: a };
}

function gT(i) {
  let e = new WeakMap();
  function t(s, r = 0) {
    let a = e.get(s),
      o;
    return (
      a === void 0
        ? ((o = new zm(i)), e.set(s, [o]))
        : r >= a.length
          ? ((o = new zm(i)), a.push(o))
          : (o = a[r]),
      o
    );
  }
  function n() {
    e = new WeakMap();
  }
  return { get: t, dispose: n };
}

function yT(i, e, t) {
  let n = new fa(),
    s = new pe(),
    r = new pe(),
    a = new Vt(),
    o = new wl({ depthPacking: hv }),
    l = new bl(),
    c = {},
    f = t.maxTextureSize,
    h = { [Nn]: Di, [Di]: Nn, [oi]: oi },
    u = new At({
      defines: { VSM_SAMPLES: 8 },
      uniforms: {
        shadow_pass: { value: null },
        resolution: { value: new pe() },
        radius: { value: 4 },
      },
      vertexShader: vT,
      fragmentShader: xT,
    }),
    d = u.clone();
  d.defines.HORIZONTAL_PASS = 1;
  let m = new Et();
  m.setAttribute("position", new Mt(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let y = new kt(m, u),
    p = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = Xl));
  let g = this.type;
  this.render = function (R, C, v) {
    if (p.enabled === !1 || (p.autoUpdate === !1 && p.needsUpdate === !1) || R.length === 0) return;
    let b = i.getRenderTarget(),
      S = i.getActiveCubeFace(),
      P = i.getActiveMipmapLevel(),
      B = i.state;
    (B.setBlending($t),
      B.buffers.color.setClear(1, 1, 1, 1),
      B.buffers.depth.setTest(!0),
      B.setScissorTest(!1));
    let k = g !== Ss && this.type === Ss,
      G = g === Ss && this.type !== Ss;
    for (let j = 0, K = R.length; j < K; j++) {
      let re = R[j],
        Z = re.shadow;
      if (Z === void 0) {
        console.warn("THREE.WebGLShadowMap:", re, "has no shadow.");
        continue;
      }
      if (Z.autoUpdate === !1 && Z.needsUpdate === !1) continue;
      s.copy(Z.mapSize);
      let fe = Z.getFrameExtents();
      if (
        (s.multiply(fe),
        r.copy(Z.mapSize),
        (s.x > f || s.y > f) &&
          (s.x > f && ((r.x = Math.floor(f / fe.x)), (s.x = r.x * fe.x), (Z.mapSize.x = r.x)),
          s.y > f && ((r.y = Math.floor(f / fe.y)), (s.y = r.y * fe.y), (Z.mapSize.y = r.y))),
        Z.map === null || k === !0 || G === !0)
      ) {
        let _e = this.type !== Ss ? { minFilter: Kt, magFilter: Kt } : {};
        (Z.map !== null && Z.map.dispose(),
          (Z.map = new Ct(s.x, s.y, _e)),
          (Z.map.texture.name = re.name + ".shadowMap"),
          Z.camera.updateProjectionMatrix());
      }
      (i.setRenderTarget(Z.map), i.clear());
      let Le = Z.getViewportCount();
      for (let _e = 0; _e < Le; _e++) {
        let Ze = Z.getViewport(_e);
        (a.set(r.x * Ze.x, r.y * Ze.y, r.x * Ze.z, r.y * Ze.w),
          B.viewport(a),
          Z.updateMatrices(re, _e),
          (n = Z.getFrustum()),
          x(C, v, Z.camera, re, this.type));
      }
      (Z.isPointLightShadow !== !0 && this.type === Ss && T(Z, v), (Z.needsUpdate = !1));
    }
    ((g = this.type), (p.needsUpdate = !1), i.setRenderTarget(b, S, P));
  };
  function T(R, C) {
    let v = e.update(y);
    (u.defines.VSM_SAMPLES !== R.blurSamples &&
      ((u.defines.VSM_SAMPLES = R.blurSamples),
      (d.defines.VSM_SAMPLES = R.blurSamples),
      (u.needsUpdate = !0),
      (d.needsUpdate = !0)),
      R.mapPass === null && (R.mapPass = new Ct(s.x, s.y)),
      (u.uniforms.shadow_pass.value = R.map.texture),
      (u.uniforms.resolution.value = R.mapSize),
      (u.uniforms.radius.value = R.radius),
      i.setRenderTarget(R.mapPass),
      i.clear(),
      i.renderBufferDirect(C, null, v, u, y, null),
      (d.uniforms.shadow_pass.value = R.mapPass.texture),
      (d.uniforms.resolution.value = R.mapSize),
      (d.uniforms.radius.value = R.radius),
      i.setRenderTarget(R.map),
      i.clear(),
      i.renderBufferDirect(C, null, v, d, y, null));
  }
  function M(R, C, v, b) {
    let S = null,
      P = v.isPointLight === !0 ? R.customDistanceMaterial : R.customDepthMaterial;
    if (P !== void 0) S = P;
    else if (
      ((S = v.isPointLight === !0 ? l : o),
      (i.localClippingEnabled &&
        C.clipShadows === !0 &&
        Array.isArray(C.clippingPlanes) &&
        C.clippingPlanes.length !== 0) ||
        (C.displacementMap && C.displacementScale !== 0) ||
        (C.alphaMap && C.alphaTest > 0) ||
        (C.map && C.alphaTest > 0))
    ) {
      let B = S.uuid,
        k = C.uuid,
        G = c[B];
      G === void 0 && ((G = {}), (c[B] = G));
      let j = G[k];
      (j === void 0 && ((j = S.clone()), (G[k] = j), C.addEventListener("dispose", D)), (S = j));
    }
    if (
      ((S.visible = C.visible),
      (S.wireframe = C.wireframe),
      b === Ss
        ? (S.side = C.shadowSide !== null ? C.shadowSide : C.side)
        : (S.side = C.shadowSide !== null ? C.shadowSide : h[C.side]),
      (S.alphaMap = C.alphaMap),
      (S.alphaTest = C.alphaTest),
      (S.map = C.map),
      (S.clipShadows = C.clipShadows),
      (S.clippingPlanes = C.clippingPlanes),
      (S.clipIntersection = C.clipIntersection),
      (S.displacementMap = C.displacementMap),
      (S.displacementScale = C.displacementScale),
      (S.displacementBias = C.displacementBias),
      (S.wireframeLinewidth = C.wireframeLinewidth),
      (S.linewidth = C.linewidth),
      v.isPointLight === !0 && S.isMeshDistanceMaterial === !0)
    ) {
      let B = i.properties.get(S);
      B.light = v;
    }
    return S;
  }
  function x(R, C, v, b, S) {
    if (R.visible === !1) return;
    if (
      R.layers.test(C.layers) &&
      (R.isMesh || R.isLine || R.isPoints) &&
      (R.castShadow || (R.receiveShadow && S === Ss)) &&
      (!R.frustumCulled || n.intersectsObject(R))
    ) {
      R.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse, R.matrixWorld);
      let k = e.update(R),
        G = R.material;
      if (Array.isArray(G)) {
        let j = k.groups;
        for (let K = 0, re = j.length; K < re; K++) {
          let Z = j[K],
            fe = G[Z.materialIndex];
          if (fe && fe.visible) {
            let Le = M(R, fe, b, S);
            (R.onBeforeShadow(i, R, C, v, k, Le, Z),
              i.renderBufferDirect(v, null, k, Le, R, Z),
              R.onAfterShadow(i, R, C, v, k, Le, Z));
          }
        }
      } else if (G.visible) {
        let j = M(R, G, b, S);
        (R.onBeforeShadow(i, R, C, v, k, j, null),
          i.renderBufferDirect(v, null, k, j, R, null),
          R.onAfterShadow(i, R, C, v, k, j, null));
      }
    }
    let B = R.children;
    for (let k = 0, G = B.length; k < G; k++) x(B[k], C, v, b, S);
  }
  function D(R) {
    R.target.removeEventListener("dispose", D);
    for (let v in c) {
      let b = c[v],
        S = R.target.uuid;
      S in b && (b[S].dispose(), delete b[S]);
    }
  }
}
