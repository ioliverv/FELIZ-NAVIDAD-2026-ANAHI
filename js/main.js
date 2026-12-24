var b3 = Ix(() => {
  d1();
  z1();
  G1();
  b0();
  xx();
  var PREWRITTEN_OLIVER_NOTES = [
    {
      i: "oliver-1",
      k: "t",
      x: 264,
      y: 440,
      s: 0.54,
      r: 0,
      z: 1,
      g: 0,
      f: 0,
      c: 1,
      w: 775,
      t: "Hola, amor. ❤️✨\n\nHoy quiero contarte algo que no sé si recuerdes, pero justo hace un año, por estas fechas, te envié una carta digital. Y quizá para ti fue simplemente un pequeño detalle, pero para mí significó mucho, porque fue la primera carta digital que hice y la hice pensando en ti. ✨\n\nHace un año apenas nos estábamos conociendo. En esa carta te decía que disfrutaba muchísimo los pocos momentos que habíamos compartido y que me encantaba poder hablar contigo de cualquier cosa con tanta tranquilidad. Pero si te soy sincero, hoy es mucho mejor que hace un año. Porque ya no es una ilusión para mí ni tengo que imaginar cómo sería estar a tu lado: ya lo viví, ya comprobé lo que realmente se siente estar contigo. Confirmé que contigo puedo ser yo mismo sin pena, hablar desde mis miedos hasta lo que me hace feliz, y sentir una paz que no cambio por nada. 🤍",
    },
    {
      i: "oliver-2",
      k: "t",
      x: 1000,
      y: 502,
      s: 0.5,
      r: 0,
      z: 2,
      g: 0,
      f: 0,
      c: 1,
      w: 1780,
      t: "Lo que nunca te conté es que, aquella vez, tomé una decisión en silencio: quería esforzarme por ti, encontrar maneras de hacerte feliz y demostrarte lo especial que eras para mí. Por eso hice esa primera carta, sin imaginar que, con el paso del tiempo, esos pequeños detalles se convertirían en algo tan nuestro. 💌\n\nY cada uno fue mejorando porque también fui aprendiendo más de ti. Conocí tus gustos, descubrí nuevas cosas que te hacen feliz, y lo más bonito de todo es que cada día me fui convenciendo más de que elegirte una y otra vez fue la mejor decisión. 💫\n\nHoy, un año después, quiero desearte exactamente lo mismo que te deseé aquella Navidad: que nunca te falten motivos para sonreír, que todos tus sueños se hagan realidad y que la vida te regale cosas tan bonitas como las que mereces. 🌟\n\nTambién quiero desearles lo mejor a tu familia. Aunque todavía no he tenido la oportunidad de convivir con ellos, sé que algún día llegará ese momento y me hace mucha ilusión poder conocerlos. Porque entiendo que las personas que son importantes para ti también lo serán para mí, y quiero aprender a querer y valorar todo aquello que forma parte de tu vida. ❤️\n\nY eso es justo lo que hace que esta Navidad sea incomparable con la pasada: hace un año te escribí que, aunque no pudiéramos pasar esa Navidad juntos, eso no quitaba que todo lo que siguiera lo pudiéramos compartir de ahora en adelante… y ¿qué crees? Sí pasó. Salimos mucho más, vivimos muchísimas más cosas y estoy muy feliz de haber compartido tanto este año contigo. Hoy ya no te escribo solamente como alguien que te estaba conociendo o intentando hacerte feliz, sino como tu novio, como alguien que te quiere muchísimo, que ya sabe lo bonito que es caminar contigo y que ya te considera parte de su familia. 🥰❤️",
    },
    {
      i: "oliver-3",
      k: "t",
      x: 1736,
      y: 398,
      s: 0.54,
      r: 0,
      z: 3,
      g: 0,
      f: 0,
      c: 1,
      w: 775,
      t: "De ahora en adelante me ilusionan muchísimo todas las Navidades que nos esperan. Siento que ya viví cosas muy bonitas contigo este año, pero al mismo tiempo sé que me falta muchísimo por vivir a tu lado: salir a buscar nuestro arbolito, regresar juntos a adornar nuestro hogar, preparar nuestras propias tradiciones o incluso decidir viajar a algún rincón del mundo, solamente tú y yo, descubriendo un lugar nuevo y creando recuerdos que sean nuestros. 🎄✨\n\nHace un año te deseaba una feliz Navidad apenas empezando a conocerte; hoy la celebro siendo tu novio, sabiendo exactamente lo feliz que me hace estar contigo y convencido de que lo mejor apenas está empezando. 💖\n\nSabes te extraño hoy, y aunque esta Navidad no estemos juntos, espero que la siguiente podamos pasarla juntos. 🤍\n\nFeliz Navidad, mi amor. 🎄❤️ Te quiero muchísimo y disfrútala mucho. 🥰✨\n\nNota: Tu regalo está siendo guardado un poco más por Santa, así que te llegará con un poco de retraso, perdonalo es que esta distraido jaja. 🎅🎁",
    },
    {
      i: "oliver-4",
      k: "t",
      x: 1736,
      y: 765,
      s: 1.18,
      r: -0.02,
      z: 4,
      g: 0,
      f: 13,
      c: 6,
      w: 360,
      t: "Oliver. ♥",
    },
  ];
  var ms = hr.birthday,
    Lt = (i) => document.getElementById(i),
    Ua = new URLSearchParams(location.search),
    yx = {
      viewer: "Puedes probar a firmar, pero solo tú verás tu mensaje en este navegador.",
      unsure:
        "Las firmas compartidas funcionan para colaboradores autorizados. También puedes probar localmente.",
      signedout: "Puedes probar a firmar; solo tú verás tu mensaje en este navegador.",
      outside: "Puedes probar a firmar; solo tú verás tu mensaje en este navegador.",
      standalone: "Tu mensaje se guardará localmente en este navegador.",
      local: "Solo tú puedes ver tu firma en este navegador.",
    },
    Sx = 0;
  function oc(i) {
    let e = Lt("toast");
    ((e.textContent = i),
      (e.hidden = !1),
      clearTimeout(Sx),
      (Sx = setTimeout(() => {
        e.hidden = !0;
      }, 3600)));
  }
  function M3() {
    let i = document.createElement("canvas");
    ((i.width = 2e3), (i.height = 880), ms.printSheet(i.getContext("2d"), 1, null));
    let e = { p: 1, target: 1, sign: 0, signTarget: 0, t: 0, reduced: !0 },
      t = [];
    return {
      flat: !0,
      st: e,
      sheet: { base: i, commit() {} },
      setSignView() {},
      setInsets() {},
      on(n, s) {
        n === "state" && t.push(s);
      },
      open() {},
      close() {},
      celebrate() {},
      enterSign() {
        ((e.sign = e.signTarget = 1), t.forEach((n) => n(e)));
      },
      exitSign() {
        ((e.sign = e.signTarget = 0), t.forEach((n) => n(e)));
      },
      flipDoors(n) {
        n();
      },
      resize() {},
    };
  }
  async function Ax(i, e) {
    try {
      return (await i.db.doc("card/config").set({ design: e, at: Date.now() }), !0);
    } catch {
      return !1;
    }
  }
  function T3(i) {
    return new Promise((e) => {
      let t = Lt("picker"),
        n = Lt("picker-list");
      n.innerHTML = "";
      for (let s of w0) {
        let r = document.createElement("button"),
          a = document.createElement("img");
        ((a.alt = ""), (a.src = H1[s] || ""));
        let o = document.createElement("div"),
          l = document.createElement("b");
        l.textContent = hr[s].label;
        let c = document.createElement("span");
        ((c.textContent = hr[s].blurb),
          o.append(l, c),
          r.append(a, o),
          (r.onclick = async () => {
            ((r.disabled = !0), await Ax(i, s), (t.hidden = !0), e(s));
          }),
          n.append(r));
      }
      t.hidden = !1;
    });
  }
  async function w3() {
    if (Ua.has("cast")) {
      let { critter: B } = await Promise.resolve().then(() => (tc(), w1)),
        k = document.createElement("canvas");
      ((k.width = 1600),
        (k.height = 760),
        (k.style.cssText = "position:fixed;inset:0;z-index:99;background:#cfe6f2"),
        document.body.append(k));
      let G = k.getContext("2d"),
        j = [
          ["bear", "#8b5a3a", "#ecd6b4"],
          ["rabbit", "#fbf5e6", "#ffffff"],
          ["mouse", "#c3bdd2", "#f3ebdf"],
          ["cat", "#e9a04a", "#fbe9c8"],
          ["fox", "#e2772c", "#fbf0dc"],
          ["dog", "#c99a5a", "#f3e0bc"],
          ["goat", "#f3ece0", "#ffffff"],
          ["penguin", "#2a2f45", "#ffffff"],
          ["goose", "#ffffff", "#f3efe6"],
          ["hedgehog", "#b98a5a", "#f1dcc0"],
          ["owl", "#6a4a6e", "#c9a98f"],
          ["yeti", "#f4f7fb", "#dfe9f3"],
          ["squirrel", "#b9622c", "#f6dfc0"],
          ["chick", "#ffd95a", "#fff0a8"],
          ["stork", "#ffffff", "#f3efe6"],
        ],
        K = ["down", "wave", "up", "hold", "hip"];
      (j.forEach((re, Z) => {
        (G.save(),
          G.translate(20 + (Z % 8) * 196, 30 + Math.floor(Z / 8) * 360),
          G.scale(1.2, 1.2),
          B(G, {
            sp: re[0],
            fur: re[1],
            belly: re[2],
            arms: K[Z % 5],
            face: ["smile", "happy", "wow"][Z % 3],
            vest: Z % 4 === 0 ? "#1f7a74" : null,
            scarf: Z % 4 === 1 ? "#b3202f" : null,
          }),
          (G.fillStyle = "#123"),
          (G.font = "14px sans-serif"),
          G.fillText(re[0], 60, 250),
          G.restore());
      }),
        document.getElementById("loading").remove(),
        document.body.classList.add("ready"));
      return;
    }
    let i = await Promise.race([
        V1(),
        new Promise((B) =>
          setTimeout(
            () =>
              B({
                role: "signedout",
                uid: null,
                db: null,
                user: null,
                owner: !1,
                editor: !1,
                real: !!window.claude,
              }),
            11e3,
          ),
        ),
      ]),
      e = Promise.resolve(i),
      t = Ua.get("design");
    if (!t && i.db)
      try {
        let B = await Promise.race([
          i.db.doc("card/config").get(),
          new Promise((k) => setTimeout(() => k(null), 5e3)),
        ]);
        B && B.exists && (t = B.data().design);
      } catch {}
    (hr[t] || ((t = null), i.db && (i.owner || i.editor) && (t = await T3(i))),
      (ms = hr[t] || hr.birthday),
      (window.__design = ms.id),
      (document.querySelector("#loading h1").textContent = ms.title || "Feliz Navidad, Anahí"));
    {
      let B = ms.ui || {},
        k = document.documentElement.style;
      for (let [G, j] of Object.entries(B.vars || {})) k.setProperty("--" + G, j);
      if (B.encore) {
        let encoreSpan = Lt("b-encore").querySelector("span");
        encoreSpan ? (encoreSpan.textContent = B.encore) : (Lt("b-encore").textContent = B.encore);
      }
      let hero = Lt("hero-greeting");
      if (hero) hero.hidden = ms.id !== "birthday";
    }
    try {
      await Promise.race([
        Promise.all((ms.fonts || []).map((B) => document.fonts.load(B))),
        new Promise((B) => setTimeout(B, 5e3)),
      ]);
    } catch {}
    // Yield two paint frames so the black #boot-screen renders cleanly before heavy WebGL build
    await new Promise((B) => requestAnimationFrame(() => requestAnimationFrame(B)));
    let n;
    try {
      if (Ua.has("flat")) throw new Error("flat");
      n = u1(Lt("gl"), ms, {
        shots: Ua.has("shots"),
        lite: Ua.has("lite"),
        phone: Ua.has("phone") ? !0 : void 0,
      });
    } catch (B) {
      (console.warn("3D unavailable, using the flat card", B),
        (n = M3()),
        document.body.classList.add("flat"));
    }
    window.__card = n;
    let s = i,
      r = { role: s.role, owner: s.owner, editor: s.editor },
      a = null,
      o = !1,
      l = W1(s, {
        onRemote: (B) => {
          (c.setOthers(B), x());
        },
        onOwn: (B, k) => c.setMine(B, k),
        onStatus: (B) => {
          let k = Lt("status"),
            G = {
              saving: "Guardando\u2026",
              saved: "Guardado",
              unsaved: "Guardando\u2026",
              retry: "No se pudo guardar. Reintentando\u2026",
              slow: "Cargando mensajes\u2026",
              error: "No se pudieron cargar los mensajes.",
              revoked: "Tu acceso a esta tarjeta cambió.",
              full: "Esta tarjeta está llena.",
              toobig: "Ese mensaje es demasiado grande para guardarlo.",
              live: "",
              offline: "",
              local: "Guardado solo en tu navegador",
            };
          if (B === "refused") {
            ((o = !0),
              (window.__lt = 1),
              u(),
              oc(yx.local),
              (k.textContent = G.local),
              (k.dataset.s = "local"));
            return;
          }
          (B === "local" && !window.__lt && ((window.__lt = 1), oc(yx.local)),
            B in G && ((k.textContent = G[B]), (k.dataset.s = B)));
        },
      }),
      c = vx({
        eng: n,
        conn: s,
        store: l,
        flat: !!n.flat,
        toast: oc,
        sample: ms.ui && ms.ui.sample,
        dom: {
          ink: Lt("ink"),
          ui: Lt("ui"),
          ta: Lt("ta"),
          bar: Lt("bar"),
          hint: Lt("hint"),
          tip: Lt("tip"),
        },
        onExit: () => x(),
      });
    ((window.__editor = c), (window.__store = l));
    let f = () => a || (o ? "local" : s.real ? r.role : "standalone"),
      giftMode = () => ms.id === "birthday" && !a && !Ua.has("edit"),
      h = () => (a ? a === "signer" : !giftMode());
    function u() {
      ((s.editor = a ? !1 : r.editor),
        l.setMem(!!a && a !== "signer"),
        c.setGiftMode && c.setGiftMode(giftMode()),
        c.setRole(giftMode() || (a && a !== "signer") ? "viewer" : "signer"),
        x(),
        b());
    }
    let d = Lt("dock"),
      m = Lt("b-open"),
      y = Lt("b-sign"),
      p = Lt("b-encore"),
      g = Lt("b-close"),
      T = Lt("notice"),
      M = !1;
    function x() {
      let B = n.st,
        k = B.signTarget > 0 || B.sign > 0,
        G = B.target >= 1,
        j = B.p !== B.target;
      ((d.hidden = k),
        Lt("top").classList.toggle("signing", k),
        (m.hidden = G),
        (y.hidden = p.hidden = g.hidden = !G),
        (m.disabled = j && !G),
        (y.disabled = B.p < 1));
      {
        let heroOpen = G || k;
        Lt("hero-greeting")?.classList.toggle("away", heroOpen);
        if (n.setInsets && window.__lastInsetOpen !== heroOpen) {
          window.__lastInsetOpen = heroOpen;
          applyCardInsets(heroOpen);
        }
      }
      {
        let signLabel = giftMode()
            ? "Leer carta"
            : h()
              ? c.mineCount
                ? "Editar tu respuesta"
                : ms.id === "birthday"
                  ? "Leer carta"
                  : "Firmar tarjeta"
              : "Leer mensajes",
          signSpan = y.querySelector("span");
        signSpan ? (signSpan.textContent = signLabel) : (y.textContent = signLabel);
      }
      p.hidden = !G || !!n.flat;
      let K = c.count,
        re = Lt("count");
      ((re.hidden = giftMode() || !G || !K),
        (re.textContent =
          ms.id === "birthday" && l.docs.has("oliver")
            ? c.mineCount
              ? "Carta de Oliver + tu respuesta ♥"
              : "♥ De Oliver ♥"
            : K === 1
              ? "1 persona ha firmado"
              : `${K} personas han firmado`));
      let Z = c.pagesUsed(),
        fe = Lt("cpager");
      ((fe.hidden = !G || Z < 2 || B.p < 1),
        (Lt("cp-label").textContent = `Página ${c.page + 1} de ${Z}`),
        (Lt("cp-prev").disabled = c.page <= 0),
        (Lt("cp-next").disabled = c.page >= Z - 1));
      let Le = f(),
        _e = ms.id === "birthday" && !a && !s.real ? null : yx[Le];
      ((T.hidden = !_e || M || k || !G || B.p < 1),
        _e && (Lt("notice-text").textContent = _e),
        (Lt("preview").hidden = !a),
        a &&
          (Lt("preview-text").textContent =
            "Vista previa como: " +
            {
              signer: "Colaborador",
              viewer: "Solo lectura",
              outside: "Externo",
              signedout: "Sin sesión",
            }[a]));
    }
    ((m.onclick = () => {
      (n.open(), x());
    }),
      (g.onclick = () => {
        (n.close(), x());
      }),
      (p.onclick = () => n.celebrate()),
      (y.onclick = () => {
        (c.enter(), x());
      }),
      (Lt("cp-prev").onclick = () => D(-1)),
      (Lt("cp-next").onclick = () => D(1)));
    function D(B) {
      let k = c.page + B;
      k < 0 ||
        k >= c.pagesUsed() ||
        n.flipDoors(() => {
          (c.setPage(k), c.paint3D(), x());
        });
    }
    ((Lt("notice-x").onclick = () => {
      ((M = !0), x());
    }),
      (Lt("notice-how").onclick = () => P()),
      (Lt("preview-x").onclick = () => {
        ((a = null), (M = !1), u());
      }));
    let R = "";
    (n.on("state", (B) => {
      (B.sign === 1 && c.active && c.arrived(), x());
    }),
      n.on("frame", (B, k) => {
        let G = `${k.p === k.target}|${k.target}|${k.sign === k.signTarget}`;
        G !== R && ((R = G), x());
      }));
    function applyCardInsets(open) {
      if (!n.setInsets) return;
      let shortLandscape = innerHeight < 500 && innerWidth > innerHeight;
      let portraitPhone = innerWidth < 560 && innerHeight > innerWidth;
      n.setInsets({
        b: shortLandscape ? 0.11 : portraitPhone ? 0.13 : 0.12,
        t: open ? 0.03 : shortLandscape ? 0.13 : portraitPhone ? 0.16 : 0.17,
      });
    }
    addEventListener("resize", () => applyCardInsets(!!window.__lastInsetOpen), { passive: true });
    applyCardInsets(!1);
    let C = Lt("how"),
      v = Lt("panel");
    let panelReturnFocus = C;
    function b() {
      ((Lt("how-owner").hidden = !(r.owner || r.editor)),
        document
          .querySelectorAll("#how-as button")
          .forEach((B) => B.classList.toggle("on", (B.dataset.as || null) === (a || "me"))));
    }
    let S = Lt("how-occ");
    S.innerHTML = "";
    for (let B of w0) {
      let k = document.createElement("button");
      ((k.textContent = hr[B].label),
        k.classList.toggle("on", B === ms.id),
        (k.onclick = async () => {
          if (B === ms.id) return;
          if (!(await Ax(s, B))) {
            oc("No se pudo cambiar la ocasión.");
            return;
          }
          (oc("Cambiando al diseño de " + hr[B].label.toLowerCase() + "\u2026"),
            setTimeout(() => {
              try {
                location.reload();
              } catch {}
              setTimeout(() => oc("Vuelve a abrir la tarjeta para ver el nuevo diseño."), 1500);
            }, 500));
        }),
        S.append(k));
    }
    function P() {
      panelReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : C;
      ((v.hidden = !1), b(), Lt("panel-x").focus());
    }
    function closePanel() {
      if (v.hidden) return;
      v.hidden = !0;
      if (panelReturnFocus && panelReturnFocus.isConnected) panelReturnFocus.focus();
    }
    ((C && (C.onclick = () => (v.hidden ? P() : closePanel()))),
      (Lt("panel-x").onclick = closePanel),
      v.addEventListener("click", (B) => {
        B.target === v && closePanel();
      }),
      addEventListener(
        "keydown",
        (B) => {
          B.key === "Escape" &&
            !v.hidden &&
            (B.preventDefault(), closePanel(), B.stopPropagation());
        },
        !0,
      ),
      Lt("how-as").addEventListener("click", (B) => {
        let k = B.target.closest("button");
        k &&
          ((a = k.dataset.as === "me" ? null : k.dataset.as),
          (M = !1),
          c.active && c.exit(),
          u(),
          (v.hidden = !0),
          a && n.st.target < 1 && n.open());
      }),
      s.db && l.start(),
      (($q9) => ($q9.length || (s.db && s.uid)) && c.setMine($q9, !1))(await l.loadOwn()),
      ms.id === "birthday" &&
        !l.docs.has("oliver") &&
        (X1.set("oliver", "Oliver"),
        l.docs.set("oliver", PREWRITTEN_OLIVER_NOTES),
        c.setOthers(["oliver"])),
      u(),
      c.paint3D(),
      (async () => {
        try {
          await Promise.all([
            document.fonts.load('400 20px "Caveat"'),
            document.fonts.load('400 20px "Sacramento"'),
          ]);
        } catch {}
        c.paint3D();
      })(),
      document.body.classList.add("ready"),
      n.flat && (Lt("flatcard").hidden = !1),
      (() => {
        let boot = Lt("boot-screen"),
          ld = Lt("loading"),
          enter = Lt("load-enter"),
          dismiss = () => {
            if (!ld || ld.classList.contains("gone")) return;
            document.body.classList.add("stage-in");
            ld.classList.add("gone");
            setTimeout(() => ld.remove(), 1000);
          },
          revealIntro = () => {
            document.body.classList.add("intro-ready");
            if (boot) {
              boot.classList.add("gone");
              setTimeout(() => boot.remove(), 950);
            }
          };
        if (Ua.has("open") || Ua.has("shots")) {
          if (boot) boot.remove();
          document.body.classList.add("intro-ready", "stage-in");
          dismiss();
          return;
        }
        if (enter) {
          enter.onclick = dismiss;
        }
        // Wait 2 rAFs + short settle so WebGL shaders/textures finish compiling before starting animations
        requestAnimationFrame(() =>
          requestAnimationFrame(() => setTimeout(revealIntro, 180)),
        );
      })(),
      setTimeout(
        () => In.forEach((B) => document.fonts.load(`20px "${B.n}"`).catch(() => {})),
        2500,
      ),
      Ua.has("open") && n.jump && n.jump(1));
  }
  w3().catch((i) => {
    (console.error(i), (window.__err = String((i && i.stack) || i)));
    let bootMsg = document.getElementById("boot-msg");
    if (bootMsg) {
      bootMsg.textContent = "No se pudo cargar la tarjeta. Intenta recargar la página.";
      return;
    }
    let e = document.getElementById("loading"),
      lbl = e && (e.querySelector(".lp-label") || e.querySelector("p"));
    lbl && (lbl.textContent = "No se pudo cargar la tarjeta. Intenta recargar la página.");
  });
});
b3();
