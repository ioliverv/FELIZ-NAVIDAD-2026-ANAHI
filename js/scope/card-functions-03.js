function drawSnowflake(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, r * 0.14);
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(-r * 0.28, -r * 0.56);
    ctx.lineTo(0, -r * 0.42);
    ctx.lineTo(r * 0.28, -r * 0.56);
    ctx.moveTo(-r * 0.2, -r * 0.8);
    ctx.lineTo(0, -r * 0.68);
    ctx.lineTo(r * 0.2, -r * 0.8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHolly(ctx, x, y, scale = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  for (let ang of [-0.55, 0.55]) {
    ctx.save();
    ctx.rotate(ang);
    ctx.fillStyle = "#1d5d40";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(14, -14, 28, -6);
    ctx.quadraticCurveTo(22, 0, 32, 0);
    ctx.quadraticCurveTo(22, 6, 28, 10);
    ctx.quadraticCurveTo(14, 14, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#3f8c64";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(26, 0);
    ctx.stroke();
    ctx.restore();
  }
  for (let [bx, by] of [
    [-3, 0],
    [4, -5],
    [4, 5],
  ]) {
    ctx.fillStyle = "#b82032";
    at.ell(ctx, bx, by, 5.2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,235,230,.55)";
    at.ell(ctx, bx - 1.6, by - 1.6, 1.8);
    ctx.fill();
  }
  ctx.restore();
}

function drawGiftBox(ctx, x, y, w, h, boxColor, ribbonColor) {
  oe(ctx, (c) => at.rr(c, x, y + h * 0.16, w, h * 0.84, 5), boxColor, { box: [x, y, w, h] });
  ctx.fillStyle = ribbonColor;
  ctx.fillRect(x + w / 2 - w * 0.11, y + h * 0.16, w * 0.22, h * 0.84);
  ctx.fillRect(x, y + h * 0.5, w, h * 0.16);
  // Lid
  oe(ctx, (c) => at.rr(c, x - 3, y + h * 0.08, w + 6, h * 0.18, 4), l1(_n(boxColor, 0.12)), {
    box: [x - 3, y, w + 6, h * 0.24],
    hi: 0.35,
  });
  ctx.fillStyle = ribbonColor;
  ctx.fillRect(x + w / 2 - w * 0.11, y + h * 0.08, w * 0.22, h * 0.18);
  // Bow
  ctx.fillStyle = ribbonColor;
  at.ell(ctx, x + w / 2 - w * 0.18, y + h * 0.05, w * 0.18, h * 0.09, -0.35);
  ctx.fill();
  at.ell(ctx, x + w / 2 + w * 0.18, y + h * 0.05, w * 0.18, h * 0.09, 0.35);
  ctx.fill();
  at.ell(ctx, x + w / 2, y + h * 0.08, w * 0.08, h * 0.07);
  ctx.fill();
}

function drawCandyCane(ctx, x, y, s = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  ctx.lineCap = "round";
  ctx.lineWidth = 14;
  ctx.strokeStyle = "#fbf5e8";
  ctx.beginPath();
  ctx.moveTo(0, 72);
  ctx.lineTo(0, 18);
  ctx.arc(16, 18, 16, Math.PI, 0, false);
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = "#b82032";
  ctx.lineWidth = 14;
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.moveTo(0, 72);
  ctx.lineTo(0, 18);
  ctx.arc(16, 18, 16, Math.PI, 0, false);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawBauble(ctx, x, y, r, color) {
  ctx.fillStyle = "#e6c26e";
  ctx.fillRect(x - r * 0.25, y - r - 6, r * 0.5, 7);
  ctx.strokeStyle = "#e6c26e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - r - 9, 4, 0, Math.PI * 2);
  ctx.stroke();
  const g = ctx.createRadialGradient(x - r * 0.32, y - r * 0.32, r * 0.1, x, y, r);
  g.addColorStop(0, "#fff8ea");
  g.addColorStop(0.28, color);
  g.addColorStop(1, "rgba(15,8,12,.72)");
  ctx.fillStyle = color;
  at.ell(ctx, x, y, r);
  ctx.fill();
  ctx.fillStyle = g;
  ctx.globalAlpha = 0.72;
  at.ell(ctx, x, y, r);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawSantaClaus(ctx, w, h) {
  // Jolly Santa Claus waving in the left balcony box
  const cx = w / 2;
  // Red velvet shoulders & coat
  oe(
    ctx,
    Ye([
      [cx - 56, h],
      [cx - 50, 96],
      [cx, 84],
      [cx + 50, 96],
      [cx + 56, h],
    ], 0.4),
    "#a8162c",
    { box: [cx - 58, 80, 116, h - 80] },
  );
  // White fluffy coat trim & belt accent
  oe(ctx, An(cx - 10, 96, 20, 56, 8), "#fffaf2", { box: [cx - 12, 94, 24, 58], lo: 0.08 });
  oe(ctx, An(cx - 46, 86, 92, 16, 8), "#fffaf2", { box: [cx - 48, 84, 96, 20], lo: 0.08 });
  // Waving mittened arm
  Ot(
    ctx,
    [
      [cx - 42, 116],
      [cx - 60, 86],
      [cx - 56, 62],
    ],
    "#a8162c",
    20,
  );
  ctx.fillStyle = "#fffaf2";
  at.ell(ctx, cx - 56, 68, 12, 7);
  ctx.fill();
  oe(ctx, it(cx - 55, 56, 10, 11), "#fffaf2", { box: [cx - 66, 44, 22, 24], lo: 0.08 });
  // Rosy face
  oe(ctx, it(cx, 66, 30, 26), "#f6cdb2", { box: [cx - 32, 38, 64, 56], lo: 0.1 });
  // Fluffy white beard
  oe(
    ctx,
    Ye([
      [cx - 32, 68],
      [cx - 36, 96],
      [cx - 18, 118],
      [cx, 124],
      [cx + 18, 118],
      [cx + 36, 96],
      [cx + 32, 68],
      [cx + 18, 84],
      [cx, 80],
      [cx - 18, 84],
    ], 0.5),
    "#fffaf4",
    { box: [cx - 38, 66, 76, 60], lo: 0.12 },
  );
  // Rosy cheeks & button nose
  Mn(ctx, cx - 17, 68, 9);
  Mn(ctx, cx + 17, 68, 9);
  oe(ctx, it(cx, 66, 6.5, 5.2), "#df7e78", { box: [cx - 8, 60, 16, 12], hi: 0.35 });
  // Mustache
  oe(
    ctx,
    Ye([
      [cx, 72],
      [cx - 14, 70],
      [cx - 24, 78],
      [cx - 10, 82],
    ], 0.4),
    "#fffaf4",
    { box: [cx - 26, 68, 28, 16], lo: 0.08 },
  );
  oe(
    ctx,
    Ye([
      [cx, 72],
      [cx + 14, 70],
      [cx + 24, 78],
      [cx + 10, 82],
    ], 0.4),
    "#fffaf4",
    { box: [cx - 2, 68, 28, 16], lo: 0.08 },
  );
  // Warm twinkling eyes & round gold spectacles
  Yn(ctx, cx - 11, 56, 3.8);
  Yn(ctx, cx + 11, 56, 3.8);
  ctx.strokeStyle = "#d9a941";
  ctx.lineWidth = 1.8;
  at.ell(ctx, cx - 11, 56, 7.5);
  ctx.stroke();
  at.ell(ctx, cx + 11, 56, 7.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 3.5, 56);
  ctx.lineTo(cx + 3.5, 56);
  ctx.stroke();
  // Fluffy eyebrows
  Ot(ctx, [[cx - 18, 46], [cx - 11, 43], [cx - 5, 46]], "#fffaf4", 3.6);
  Ot(ctx, [[cx + 5, 46], [cx + 11, 43], [cx + 18, 46]], "#fffaf4", 3.6);
  // Big red Santa hat with white cuff & pom-pom
  oe(
    ctx,
    Ye([
      [cx - 32, 46],
      [cx - 10, 12],
      [cx + 26, 8],
      [cx + 52, 34],
      [cx + 32, 46],
    ], 0.45),
    "#a8162c",
    { box: [cx - 36, 4, 94, 46] },
  );
  oe(ctx, An(cx - 35, 36, 70, 15, 7.5), "#fffaf4", { box: [cx - 36, 34, 72, 18], lo: 0.08 });
  oe(ctx, it(cx + 52, 38, 10.5), "#fffaf4", { box: [cx + 40, 26, 24, 24], lo: 0.08 });
}

function drawChristmasElves(ctx) {
  // Two cheerful Christmas elves with red-and-white striped hats holding a "25" medallion
  const drawElf = (x, coatCol, tilt) => {
    ctx.save();
    ctx.translate(x, 0);
    ctx.rotate(tilt);
    // Pointy ears
    oe(ctx, Ye([[-22, 66], [-36, 56], [-22, 54]], 0.2), "#f5c8ab", { box: [-38, 52, 18, 16] });
    oe(ctx, Ye([[22, 66], [36, 56], [22, 54]], 0.2), "#f5c8ab", { box: [20, 52, 18, 16] });
    // Tunic shoulders
    oe(ctx, Ye([[-34, 150], [-30, 92], [0, 82], [30, 92], [34, 150]], 0.35), coatCol, { box: [-36, 80, 72, 70] });
    // White scalloped elf collar
    ctx.fillStyle = "#fffaf4";
    mt.poly(ctx, [[-26, 86], [-12, 102], [0, 88], [12, 102], [26, 86], [20, 82], [-20, 82]]);
    ctx.fill();
    // Face
    oe(ctx, it(0, 62, 23, 21), "#f5c8ab", { box: [-25, 40, 50, 44], lo: 0.08 });
    Yn(ctx, -8, 60, 3.2);
    Yn(ctx, 8, 60, 3.2);
    Mn(ctx, -13, 68, 6);
    Mn(ctx, 13, 68, 6);
    Ot(ctx, [[-6, 71], [0, 75], [6, 71]], "#8a4236", 1.8);
    // Red & white striped pointed elf hat
    ctx.save();
    mt.blob(ctx, [[-24, 48], [-4, 10], [22, 14], [24, 48]], !0, 0.3);
    ctx.fillStyle = "#b81d36";
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = "#fffaf4";
    ctx.fillRect(-30, 26, 62, 8);
    ctx.fillRect(-30, 12, 62, 6);
    ctx.restore();
    // White fluffy cuff & tiny gold bell
    oe(ctx, An(-26, 42, 52, 10, 5), "#fffaf4", { box: [-28, 40, 56, 14], lo: 0.08 });
    ctx.fillStyle = "#f2cb68";
    mt.ell(ctx, 16, 12, 5.5);
    ctx.fill();
    ctx.restore();
  };
  drawElf(56, "#a8162c", -0.06);
  drawElf(136, "#1f6144", 0.06);
  // Crisp white & gold "25" Christmas card held between them
  ctx.save();
  ctx.translate(96, 118);
  ctx.rotate(-0.04);
  oe(ctx, An(-28, -22, 56, 44, 6), "#fffaf4", { box: [-28, -22, 56, 44], lo: 0.1 });
  ctx.strokeStyle = "#d4a442";
  ctx.lineWidth = 2;
  mt.rr(ctx, -24, -18, 48, 36, 4);
  ctx.stroke();
  ctx.fillStyle = "#a3182e";
  ctx.font = `700 26px ${Pi.serif}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("25", 0, 1);
  ctx.restore();
}

function drawSnowman(ctx) {
  // Cheerful smiling snowman with red scarf & classic top hat (fits 90x130)
  const cx = 45;
  // Snow body
  oe(ctx, it(cx, 104, 28, 24), "#fbfdfe", { box: [15, 78, 60, 52], lo: 0.18 });
  oe(ctx, it(cx, 72, 22, 19), "#fbfdfe", { box: [22, 52, 46, 40], lo: 0.15 });
  // Coal buttons
  ctx.fillStyle = "#26222c";
  for (let by of [96, 108, 120]) (mt.ell(ctx, cx, by, 2.8), ctx.fill());
  // Twig arms
  ctx.strokeStyle = "#6e472b";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 20, 74);
  ctx.lineTo(cx - 38, 60);
  ctx.moveTo(cx + 20, 74);
  ctx.lineTo(cx + 38, 60);
  ctx.stroke();
  // Head
  oe(ctx, it(cx, 44, 17, 16), "#fbfdfe", { box: [27, 26, 36, 34], lo: 0.12 });
  Yn(ctx, cx - 6, 41, 2.5);
  Yn(ctx, cx + 6, 41, 2.5);
  Mn(ctx, cx - 10, 47, 4.5);
  Mn(ctx, cx + 10, 47, 4.5);
  // Carrot nose
  ctx.fillStyle = "#ef7d3c";
  mt.poly(ctx, [[cx, 44], [cx + 15, 48], [cx, 50]]);
  ctx.fill();
  // Smile
  ctx.fillStyle = "#26222c";
  for (let [sx, sy] of [[cx - 6, 52], [cx - 2, 54], [cx + 2, 54], [cx + 6, 52]])
    (mt.ell(ctx, sx, sy, 1.4), ctx.fill());
  // Red knitted scarf
  oe(ctx, Ye([[cx - 18, 56], [cx, 62], [cx + 18, 56], [cx + 18, 64], [cx, 69], [cx - 18, 64]], 0.3), "#b81d36", { box: [24, 54, 42, 18] });
  oe(ctx, An(cx + 6, 62, 10, 22, 3), "#b81d36", { box: [cx + 5, 60, 12, 24] });
  // Cozy black top hat with crimson ribbon & tiny holly
  ctx.fillStyle = "#23202a";
  mt.rr(ctx, cx - 13, 8, 26, 22, 3);
  ctx.fill();
  ctx.fillStyle = "#b81d36";
  ctx.fillRect(cx - 13, 24, 26, 5);
  ctx.fillStyle = "#23202a";
  mt.rr(ctx, cx - 20, 28, 40, 5, 2.5);
  ctx.fill();
  drawHolly(ctx, cx + 12, 26, 0.25, -0.3);
}

function drawStandingElf(ctx, part) {
  // Cute foreground elf holding the "CON AMOR" sign (replaces grey mouse!)
  const cx = 58;
  if (part === "body") {
    // Boots
    oe(ctx, it(cx - 12, 144, 11, 6), "#3a2520", { box: [cx - 24, 136, 24, 16] });
    oe(ctx, it(cx + 12, 144, 11, 6), "#3a2520", { box: [cx, 136, 24, 16] });
    // Striped legs
    ctx.fillStyle = "#fffaf4";
    ctx.fillRect(cx - 16, 124, 10, 20);
    ctx.fillRect(cx + 6, 124, 10, 20);
    ctx.fillStyle = "#b81d36";
    for (let ly of [128, 136]) {
      ctx.fillRect(cx - 16, ly, 10, 4);
      ctx.fillRect(cx + 6, ly, 10, 4);
    }
    // Red velvet elf tunic
    oe(ctx, Ye([[cx, 82], [cx + 24, 96], [cx + 28, 126], [cx - 28, 126], [cx - 24, 96]], 0.35), "#a8162c", { box: [cx - 30, 80, 60, 48] });
    // White scalloped collar
    ctx.fillStyle = "#fffaf4";
    mt.poly(ctx, [[cx - 22, 88], [cx - 10, 100], [cx, 88], [cx + 10, 100], [cx + 22, 88]]);
    ctx.fill();
    // Tiny black belt & gold buckle
    ctx.fillStyle = "#23202a";
    ctx.fillRect(cx - 25, 112, 50, 7);
    ctx.fillStyle = "#f2cb68";
    ctx.fillRect(cx - 7, 110, 14, 11);
    // Arms
    Ot(ctx, [[cx - 20, 96], [cx - 32, 106], [cx - 36, 92]], "#a8162c", 10);
    oe(ctx, it(cx - 36, 90, 5.5), "#fffaf4", { box: [cx - 42, 84, 12, 12] });
    Ot(ctx, [[cx + 20, 96], [cx + 36, 92], [cx + 40, 78]], "#a8162c", 10);
    oe(ctx, it(cx + 40, 76, 5.5), "#fffaf4", { box: [cx + 34, 70, 12, 12] });
  }
  if (part === "head") {
    // Pointy ears
    oe(ctx, Ye([[cx - 22, 62], [cx - 36, 52], [cx - 20, 50]], 0.2), "#f5c8ab", { box: [cx - 38, 48, 18, 16] });
    oe(ctx, Ye([[cx + 22, 62], [cx + 36, 52], [cx + 20, 50]], 0.2), "#f5c8ab", { box: [cx + 20, 48, 18, 16] });
    // Face
    oe(ctx, it(cx, 60, 22, 20), "#f5c8ab", { box: [cx - 24, 38, 48, 42], lo: 0.08 });
    Yn(ctx, cx - 8, 58, 3.2);
    Yn(ctx, cx + 8, 58, 3.2);
    Mn(ctx, cx - 13, 66, 6);
    Mn(ctx, cx + 13, 66, 6);
    Ot(ctx, [[cx - 6, 69], [cx, 73], [cx + 6, 69]], "#8a4236", 1.8);
    // Candy-striped elf hat with white trim & gold bell
    ctx.save();
    mt.blob(ctx, [[cx - 24, 46], [cx - 2, 6], [cx + 26, 12], [cx + 24, 46]], !0, 0.3);
    ctx.fillStyle = "#b81d36";
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = "#fffaf4";
    ctx.fillRect(cx - 28, 28, 58, 7);
    ctx.fillRect(cx - 28, 14, 58, 6);
    ctx.restore();
    oe(ctx, An(cx - 26, 42, 52, 10, 5), "#fffaf4", { box: [cx - 28, 40, 56, 14], lo: 0.08 });
    ctx.fillStyle = "#f2cb68";
    mt.ell(ctx, cx + 22, 12, 5.5);
    ctx.fill();
  }
}

function drawChristmasBear(ctx, part) {
  let fur = "#8b5a3a",
    muzzle = "#dcb892",
    dark = "#5a3621",
    coat = "#9b1c2e",
    coatDark = "#68101c",
    box = [40, 0, 200, 345];
  if (part === "tails") {
    oe(
      ctx,
      Ye(
        [
          [96, 236],
          [164, 236],
          [184, 298],
          [150, 310],
          [130, 286],
          [110, 310],
          [76, 298],
        ],
        0.35,
      ),
      coatDark,
      { box },
    );
  }
  if (part === "body") {
    for (let lx of [100, 160]) {
      oe(ctx, An(lx - 19, 262, 38, 50, 14), "#1f3c33", { box, lo: 0.2 });
      oe(
        ctx,
        Ye(
          [
            [lx - 20, 300],
            [lx + 20, 300],
            [lx + 22, 330],
            [lx + (lx < 130 ? -34 : 34) * 0.9, 334],
            [lx + (lx < 130 ? -36 : 36), 340],
            [lx - (lx < 130 ? -20 : 20), 340],
          ],
          0.3,
        ),
        "#1b1a24",
        { box, hi: 0.35 },
      );
      ctx.fillStyle = "#fbf5ea";
      ctx.fillRect(lx - 22, 296, 44, 8);
    }
    // Red velvet Santa coat
    oe(
      ctx,
      Ye(
        [
          [130, 142],
          [178, 150],
          [198, 194],
          [196, 250],
          [174, 278],
          [130, 284],
          [86, 278],
          [64, 250],
          [62, 194],
          [82, 150],
        ],
        0.5,
      ),
      coat,
      { box },
    );
    // White fluffy coat trim down center & bottom
    oe(ctx, An(118, 146, 24, 134, 10), "#fbf6ee", { box, lo: 0.1 });
    oe(ctx, An(72, 264, 116, 20, 10), "#fbf6ee", { box, lo: 0.12 });
    // Belt & golden buckle
    ctx.fillStyle = "#1d1820";
    ctx.fillRect(66, 224, 128, 16);
    ctx.fillStyle = "#f2cb68";
    mt.rr(ctx, 112, 218, 36, 28, 5);
    ctx.fill();
    ctx.fillStyle = "#1d1820";
    ctx.fillRect(120, 225, 20, 14);
    // Left arm
    Ot(
      ctx,
      [
        [78, 166],
        [50, 204],
        [74, 240],
      ],
      coat,
      30,
    );
    ctx.fillStyle = "#fbf6ee";
    at.ell(ctx, 71, 234, 16, 10);
    ctx.fill();
    oe(ctx, it(78, 244, 14, 13), fur, { box });
    // Golden buttons
    ctx.fillStyle = "#f3d27c";
    for (let by of [174, 196]) (mt.ell(ctx, 130, by, 4), ctx.fill());
    // Pine green scarf wrap
    oe(
      ctx,
      Ye(
        [
          [94, 146],
          [130, 158],
          [166, 146],
          [164, 164],
          [130, 174],
          [96, 164],
        ],
        0.4,
      ),
      "#1b5e43",
      { box },
    );
  }
  if (part === "bodyFoil") {
    ctx.fillRect(112, 218, 36, 28);
    for (let by of [174, 196]) (mt.ell(ctx, 130, by, 4), ctx.fill());
  }
  if (part === "head") {
    oe(ctx, it(86, 66, 19), fur, { box });
    oe(ctx, it(174, 66, 19), fur, { box });
    oe(ctx, it(86, 67, 10.5), muzzle, { box, lo: 0.15 });
    oe(ctx, it(174, 67, 10.5), muzzle, { box, lo: 0.15 });
    oe(
      ctx,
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
      fur,
      { box },
    );
    oe(ctx, it(130, 122, 31, 23), muzzle, { box, lo: 0.14 });
    oe(ctx, it(130, 109, 12.5, 9), "#2a1a18", { box, hi: 0.4 });
    ctx.strokeStyle = "#2a1a18";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(130, 118);
    ctx.lineTo(130, 126);
    ctx.stroke();
    Ot(
      ctx,
      [
        [114, 127],
        [122, 135],
        [130, 127],
        [138, 135],
        [146, 127],
      ],
      "#2a1a18",
      2.2,
    );
    Yn(ctx, 110, 96, 6.2);
    Yn(ctx, 150, 96, 6.2);
    Ot(
      ctx,
      [
        [100, 83],
        [110, 79],
        [119, 83],
      ],
      dark,
      3,
    );
    Ot(
      ctx,
      [
        [141, 83],
        [150, 79],
        [160, 83],
      ],
      dark,
      3,
    );
    Mn(ctx, 96, 114, 13);
    Mn(ctx, 164, 114, 13);
  }
  if (part === "hat") {
    // Cozy Santa hat with drooping tail and fluffy white pom-pom
    ctx.save();
    ctx.translate(130, 62);
    ctx.rotate(-0.12);
    ctx.translate(-130, -62);
    oe(
      ctx,
      Ye(
        [
          [82, 58],
          [116, 12],
          [156, 8],
          [190, 36],
          [176, 58],
        ],
        0.45,
      ),
      coat,
      { box: [76, 0, 120, 70] },
    );
    oe(ctx, An(76, 48, 108, 20, 10), "#fbf6ee", { box: [72, 42, 116, 30], lo: 0.1 });
    oe(ctx, it(192, 40, 14), "#fbf6ee", { box: [176, 24, 32, 32], lo: 0.1 });
    drawHolly(ctx, 98, 56, 0.45, -0.3);
    ctx.restore();
  }
  if (part === "hatFoil") {
    ctx.save();
    ctx.translate(130, 62);
    ctx.rotate(-0.12);
    ctx.translate(-130, -62);
    at.star(ctx, 134, 30, 7);
    ctx.fill();
    ctx.restore();
  }
}

function drawChristmasFox(ctx, part) {
  let fur = "#e2772c",
    cream = "#fbf0dc",
    scarf = "#9b1c2e",
    pine = "#1d5d40",
    box = [30, 20, 200, 300];
  if (part === "tail") {
    oe(
      ctx,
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
      fur,
      { box },
    );
    oe(
      ctx,
      Ye(
        [
          [240, 104],
          [236, 146],
          [218, 150],
          [214, 120],
        ],
        0.5,
      ),
      cream,
      { box, lo: 0.1 },
    );
  }
  if (part === "body") {
    ctx.strokeStyle = "#1c1b26";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(130, 268);
    ctx.lineTo(130, 206);
    ctx.stroke();
    oe(ctx, An(104, 196, 52, 13, 6), "#1c1b26", { box: [100, 190, 60, 24], hi: 0.4 });
    Ot(
      ctx,
      [
        [118, 196],
        [100, 228],
        [112, 262],
      ],
      fur,
      17,
    );
    Ot(
      ctx,
      [
        [142, 196],
        [162, 222],
        [150, 252],
      ],
      fur,
      17,
    );
    oe(ctx, it(110, 266, 15, 8), "#3a2a26", { box });
    oe(ctx, it(152, 256, 15, 8), "#3a2a26", { box });
    oe(
      ctx,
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
      fur,
      { box },
    );
    oe(
      ctx,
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
      cream,
      { box, lo: 0.12 },
    );
    // Pine green festive vest
    oe(
      ctx,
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
      pine,
      { box },
    );
    oe(
      ctx,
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
      pine,
      { box },
    );
    ctx.fillStyle = "#f3d27c";
    for (let o of [164, 180]) (mt.ell(ctx, 119, o, 2.8), ctx.fill());
    Ot(
      ctx,
      [
        [102, 140],
        [72, 136],
        [56, 104],
      ],
      fur,
      16,
    );
    Ot(
      ctx,
      [
        [158, 140],
        [188, 136],
        [204, 104],
      ],
      fur,
      16,
    );
    oe(ctx, it(55, 100, 10.5), "#3a2a26", { box });
    oe(ctx, it(205, 100, 10.5), "#3a2a26", { box });
    // Cozy red knitted scarf
    oe(
      ctx,
      Ye(
        [
          [92, 122],
          [130, 136],
          [168, 122],
          [168, 138],
          [130, 150],
          [92, 138],
        ],
        0.35,
      ),
      scarf,
      { box },
    );
    oe(ctx, An(140, 132, 16, 38, 5), scarf, { box });
    ctx.fillStyle = "#f3d27c";
    ctx.fillRect(140, 152, 16, 4);
    ctx.fillRect(140, 160, 16, 4);
  }
  if (part === "head") {
    oe(
      ctx,
      Ye(
        [
          [92, 78],
          [84, 28],
          [118, 54],
        ],
        0.2,
      ),
      fur,
      { box },
    );
    oe(
      ctx,
      Ye(
        [
          [168, 78],
          [176, 28],
          [142, 54],
        ],
        0.2,
      ),
      fur,
      { box },
    );
    oe(
      ctx,
      Ye(
        [
          [94, 62],
          [89, 38],
          [106, 54],
        ],
        0.2,
      ),
      "#3a2a26",
      { box, speck: 0 },
    );
    oe(
      ctx,
      Ye(
        [
          [166, 62],
          [171, 38],
          [154, 54],
        ],
        0.2,
      ),
      "#3a2a26",
      { box, speck: 0 },
    );
    oe(
      ctx,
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
      fur,
      { box },
    );
    oe(
      ctx,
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
      cream,
      { box, lo: 0.1 },
    );
    oe(
      ctx,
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
      cream,
      { box, lo: 0.1 },
    );
    oe(ctx, it(130, 121, 7.5, 6), "#221a1c", { box, hi: 0.5 });
    Ot(
      ctx,
      [
        [104, 84],
        [112, 77],
        [120, 84],
      ],
      "#221a1c",
      3.2,
    );
    Ot(
      ctx,
      [
        [140, 84],
        [148, 77],
        [156, 84],
      ],
      "#221a1c",
      3.2,
    );
    Mn(ctx, 98, 98, 10);
    Mn(ctx, 162, 98, 10);
    // Striped festive Santa beanie
    oe(
      ctx,
      Ye(
        [
          [108, 56],
          [134, 4],
          [154, 52],
        ],
        0.15,
      ),
      scarf,
      { box: [104, 0, 56, 60] },
    );
    ctx.fillStyle = "#fbf6ee";
    mt.rr(ctx, 104, 48, 54, 12, 6);
    ctx.fill();
    mt.ell(ctx, 134, 5, 7);
    ctx.fill();
  }
  if (part === "headFoil") {
    mt.star(ctx, 134, 28, 7);
    ctx.fill();
  }
}

function drawGrandChristmasTree(ctx, w, h, foilMode) {
  let cx = w / 2;
  let tiers = [
    [cx, 44, cx - 54, cx + 54, 146],
    [cx, 92, cx - 82, cx + 82, 212],
    [cx, 152, cx - 108, cx + 108, 282],
    [cx, 212, cx - 134, cx + 134, 344],
    [cx, 268, cx - 156, cx + 156, 398],
  ];
  if (foilMode) {
    ctx.strokeStyle = "#f5d77f";
    ctx.lineWidth = 4;
    for (let [tx, ty, lx, rx, by] of tiers) {
      ctx.beginPath();
      ctx.moveTo(lx + 16, by - 28);
      ctx.quadraticCurveTo(cx, by + 18, rx - 16, by - 28);
      ctx.stroke();
    }
    at.star(ctx, cx, 36, 26, 11, 5);
    ctx.fill();
    return;
  }
  // Trunk & snowy base mound
  ctx.fillStyle = "#5f3c24";
  ctx.fillRect(cx - 22, 384, 44, 56);
  ctx.fillStyle = "#edf4f6";
  at.ell(ctx, cx, 434, 152, 20);
  ctx.fill();
  // Lush layered evergreen tiers with subtle frosted snow highlights
  for (let i = 0; i < tiers.length; i++) {
    let [tx, ty, lx, rx, by] = tiers[i];
    let grad = ctx.createLinearGradient(lx, ty, rx, by);
    grad.addColorStop(0, i % 2 ? "#2d7e55" : "#358d60");
    grad.addColorStop(0.55, "#195e42");
    grad.addColorStop(1, "#0d3d2c");
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(lx, by - 14);
    ctx.quadraticCurveTo(lx + 24, by + 8, lx + 52, by - 6);
    ctx.quadraticCurveTo(cx, by + 16, rx - 52, by - 6);
    ctx.quadraticCurveTo(rx - 24, by + 8, rx, by - 14);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    // Frosted snow edge
    ctx.strokeStyle = "rgba(242,249,250,.72)";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(tx, ty + 8);
    ctx.lineTo(lx + 6, by - 15);
    ctx.moveTo(tx, ty + 8);
    ctx.lineTo(rx - 6, by - 15);
    ctx.stroke();
    // Golden garland curve
    ctx.strokeStyle = "#f2cd6d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lx + 18, by - 26);
    ctx.quadraticCurveTo(cx, by + 16, rx - 18, by - 26);
    ctx.stroke();
  }
  // Sparkling baubles
  let ornaments = [
    [cx - 24, 120, 9, "#cf3442"],
    [cx + 28, 126, 8, "#f3cf6d"],
    [cx - 48, 178, 10, "#f5ead4"],
    [cx + 4, 188, 11, "#b82032"],
    [cx + 52, 184, 9, "#e6c26e"],
    [cx - 68, 246, 11, "#f3cf6d"],
    [cx - 18, 252, 10, "#cf3442"],
    [cx + 38, 250, 12, "#f5ead4"],
    [cx + 76, 254, 9, "#b82032"],
    [cx - 94, 314, 12, "#cf3442"],
    [cx - 42, 322, 10, "#f3cf6d"],
    [cx + 12, 316, 12, "#e6c26e"],
    [cx + 68, 324, 11, "#cf3442"],
    [cx + 102, 316, 9, "#f5ead4"],
    [cx - 114, 372, 11, "#f3cf6d"],
    [cx - 58, 380, 13, "#b82032"],
    [cx - 2, 374, 11, "#f5ead4"],
    [cx + 54, 380, 12, "#f3cf6d"],
    [cx + 114, 372, 11, "#cf3442"],
  ];
  for (let [ox, oy, orad, oc] of ornaments) drawBauble(ctx, ox, oy, orad, oc);
  // Subtle candy canes tucked into the tree
  drawCandyCane(ctx, cx - 56, 200, 0.35, -0.45);
  drawCandyCane(ctx, cx + 62, 290, 0.38, 0.5);
  // Wrapped gifts stacked at the foot of the tree
  drawGiftBox(ctx, cx - 148, 376, 86, 62, "#9b1c2e", "#f2cb68");
  drawGiftBox(ctx, cx - 76, 392, 68, 48, "#fbf4e4", "#9b1c2e");
  drawGiftBox(ctx, cx + 18, 386, 74, 54, "#1e5b42", "#f2cb68");
  drawGiftBox(ctx, cx + 82, 370, 72, 68, "#d88a96", "#fbf4e4");
}

function A1(i, e) {
  let t = { flames: [], bulbs: [], stars: [], cups: [] },
    n = di(14266970, 0.35),
    s = (A, W, q, Q, Re, ae = 0.05) => {
      let ve = Dn(ae * 1.5, n);
      ((ve.scale.z = ae * 0.55), ve.position.set(W, q, Q), (ve.castShadow = !0), A.add(ve));
      let Ee = Dn(ae, Pr[Re % 3]);
      return (Ee.position.set(W, q, Q + ae * 0.7), A.add(Ee), t.bulbs.push(Ee), Ee);
    },
    r = (A, W, q, Q, Re) => {
      let ae = new kt(new _s(0.007, 0.007, Q - q, 5), ei({ color: 15327436 }));
      return (
        ae.geometry.setAttribute(
          "guv",
          new Mt(new Float32Array(ae.geometry.attributes.position.count * 2), 2),
        ),
        ae.position.set(W, (q + Q) / 2, Re),
        (ae.castShadow = !0),
        A.add(ae),
        ae
      );
    },
    // Starry winter night backdrop with aurora ribbons & distant snowy pines
    a = se({
      w: 10,
      h: 7,
      res: 1.15,
      thick: 0.012,
      edge: qi.stockEdge,
      draw(A) {
        ((A.fillStyle = at.lg(A, 0, 0, 0, 700, ["#0b1a2a", "#143043", "#244756", "#583447"])),
          A.fillRect(0, 0, 1e3, 700));
        // Soft aurora glow
        let aurora = A.createLinearGradient(120, 80, 880, 260);
        aurora.addColorStop(0, "rgba(120,220,190,0)");
        aurora.addColorStop(0.35, "rgba(120,218,186,.16)");
        aurora.addColorStop(0.65, "rgba(230,194,110,.14)");
        aurora.addColorStop(1, "rgba(120,220,190,0)");
        A.fillStyle = aurora;
        A.beginPath();
        A.moveTo(0, 210);
        A.bezierCurveTo(260, 70, 560, 260, 1e3, 120);
        A.lineTo(1e3, 300);
        A.bezierCurveTo(580, 410, 260, 220, 0, 340);
        A.closePath();
        A.fill();
        // Warm horizon glow behind the Christmas tree
        ((A.fillStyle = at.rg(A, 500, 440, 20, 520, [
          "rgba(255,212,140,.34)",
          "rgba(255,160,120,0)",
        ])),
          A.fillRect(0, 0, 1e3, 700));
        // Distant snow-dusted mountains
        at.poly(A, [
          [0, 560],
          [160, 420],
          [310, 520],
          [500, 405],
          [710, 525],
          [860, 418],
          [1e3, 550],
          [1e3, 700],
          [0, 700],
        ]);
        A.fillStyle = "rgba(38,68,84,.72)";
        A.fill();
        at.speckle(A, 0, 0, 1e3, 460, 220, "rgba(248,252,255,.55)", 0.7, 2, 19);
        (A.fillStyle = "#fae6b0"),
          (A.font = `600 26px ${Pi.serif}`),
          (A.textAlign = "center"),
          (A.textBaseline = "middle"),
          Ht(A, "♥  TE QUIERO  ♥", 500, 74, 5.5);
        drawSnowflake(A, 220, 210, 18, "rgba(255,244,214,.42)");
        drawSnowflake(A, 780, 220, 16, "rgba(255,244,214,.4)");
        drawSnowflake(A, 340, 340, 12, "rgba(255,255,255,.35)");
        drawSnowflake(A, 690, 350, 14, "rgba(255,255,255,.35)");
      },
      foil(A) {
        (or(A, 40, 30, 920, 420, 75, 23),
          (A.lineWidth = 3),
          at.rr(A, 20, 20, 960, 660, 14),
          A.stroke(),
          (A.lineWidth = 1.2),
          at.rr(A, 29, 29, 942, 642, 9),
          A.stroke(),
          (A.font = `600 26px ${Pi.serif}`),
          (A.textAlign = "center"),
          (A.textBaseline = "middle"),
          Ht(A, "♥  TE QUIERO  ♥", 500, 74, 5.5));
      },
    });
  ((a.position.z = 0), i.inner.add(a));
  // Festive evergreen pine garland replacing birthday pennants
  let o = se({
    w: 9.6,
    h: 0.76,
    res: 2,
    thick: 0.025,
    edge: "#dceee2",
    draw(A) {
      let q = (Q) => 16 + Math.sin((Q / 960) * Math.PI) * 20 + Math.sin((Q / 960) * Math.PI * 3) * 6;
      A.strokeStyle = "#164633";
      A.lineWidth = 22;
      A.lineCap = "round";
      A.beginPath();
      for (let Q = 0; Q <= 960; Q += 12) Q ? A.lineTo(Q, q(Q)) : A.moveTo(Q, q(Q));
      A.stroke();
      A.strokeStyle = "#2b7c54";
      A.lineWidth = 10;
      A.beginPath();
      for (let Q = 0; Q <= 960; Q += 12) Q ? A.lineTo(Q, q(Q) - 3) : A.moveTo(Q, q(Q) - 3);
      A.stroke();
      for (let Q = 28; Q < 940; Q += 56) {
        drawHolly(A, Q, q(Q) + 6, 0.42, (Q % 112 === 28 ? 1 : -1) * 0.25);
        A.fillStyle = Q % 112 === 28 ? "#f5d77f" : "#d9434f";
        at.ell(A, Q + 28, q(Q + 28) + 2, 5.5);
        A.fill();
      }
    },
    foil(A) {
      let q = (Q) => 16 + Math.sin((Q / 960) * Math.PI) * 20 + Math.sin((Q / 960) * Math.PI * 3) * 6;
      for (let Q = 56; Q < 940; Q += 112) (at.star(A, Q, q(Q) + 2, 8), A.fill());
    },
  });
  (o.position.set(0, 6.24, 0.03), i.inner.add(o));
  // Snowy cozy timber stage floor
  let l = se({
    w: 10,
    h: 2.6,
    res: 1,
    thick: 0.012,
    anchor: "center",
    edge: qi.stockEdge,
    draw(A) {
      ((A.fillStyle = at.lg(A, 0, 0, 0, 260, ["#dce8ec", "#f4f8f9", "#dce6ea"])),
        A.fillRect(0, 0, 1e3, 260));
      let W = Nt(8);
      A.fillStyle = "rgba(180,202,212,.35)";
      for (let q = 0; q < 26; q++)
        (at.ell(A, W() * 1e3, W() * 260, 40 + W() * 80, 10 + W() * 18), A.fill());
      // Subtle festive golden spotlight pool under tree
      ((A.fillStyle = at.rg(A, 500, 130, 15, 360, [
        "rgba(255,228,158,.48)",
        "rgba(255,228,158,0)",
      ])),
        A.save(),
        A.scale(1, 0.52),
        A.fillRect(0, 0, 1e3, 520),
        A.restore());
    },
  });
  ((l.position.z = 0.001), i.floor.add(l));
  // Top crimson & gold sunburst medallion with Bethlehem star
  let c = new pt();
  i.slot.add(c);
  let f = se({
    w: 6.6,
    h: 3.26,
    res: 1.4,
    thick: 0.028,
    edge: "gilt",
    bump: 0.03,
    draw(A) {
      A.translate(0, 16);
      let W = 330,
        q = 300,
        Q = 17;
      for (let Re = 0; Re < Q; Re++) {
        let ae = Math.PI + (Re * Math.PI) / Q,
          ve = ae + Math.PI / Q,
          Ee = 268 + (Re % 2 ? 0 : 26);
        (A.beginPath(),
          A.moveTo(W, q),
          A.arc(W, q, Ee, ae, ve),
          A.closePath(),
          (A.fillStyle = Re % 2 ? "#7a1829" : "#f6ead0"),
          A.fill());
        let Fe = (ae + ve) / 2;
        (at.ell(A, W + Math.cos(Fe) * (Ee + 2), q + Math.sin(Fe) * (Ee + 2), 17.5), A.fill());
      }
      ((A.fillStyle = at.rg(A, W, q, 40, 300, ["rgba(30,0,15,.35)", "rgba(0,0,0,0)"])),
        A.fillRect(0, -16, 660, 326),
        (A.fillStyle = "#152e27"),
        A.beginPath(),
        A.arc(W, q, 128, Math.PI, 0),
        A.fill());
    },
    foil(A) {
      A.translate(0, 16);
      let W = 330,
        q = 300,
        Q = 17;
      A.lineWidth = 2.4;
      for (let Re = 0; Re <= Q; Re++) {
        let ae = Math.PI + (Re * Math.PI) / Q;
        (A.beginPath(),
          A.moveTo(W + Math.cos(ae) * 128, q + Math.sin(ae) * 128),
          A.lineTo(W + Math.cos(ae) * 268, q + Math.sin(ae) * 268),
          A.stroke());
      }
      ((A.lineWidth = 5),
        A.beginPath(),
        A.arc(W, q, 128, Math.PI, 0),
        A.stroke(),
        (A.lineWidth = 2),
        A.beginPath(),
        A.arc(W, q, 138, Math.PI, 0),
        A.stroke());
      for (let Re = 0; Re < Q; Re++) {
        let ae = Math.PI + ((Re + 0.5) * Math.PI) / Q,
          ve = 268 + (Re % 2 ? 0 : 26);
        (at.ell(A, W + Math.cos(ae) * (ve + 2), q + Math.sin(ae) * (ve + 2), Re % 2 ? 6 : 9),
          A.fill());
      }
      or(A, 230, 190, 200, 100, 14, 3);
    },
  });
  (f.position.set(0, 0, -0.03), c.add(f));
  let h = se({
    w: 1.9,
    h: 1.9,
    res: 2,
    thick: 0.014,
    anchor: "center",
    face: 0,
    mat: Io(16309394),
    edge: "gilt",
    draw(A) {
      ((A.fillStyle = "#000"), at.star(A, 95, 95, 90, 34, 8), A.fill());
    },
  });
  (h.position.set(0, 1.5, 0), c.add(h));
  let u = se({
    w: 1,
    h: 1,
    res: 3,
    thick: 0.008,
    anchor: "center",
    draw(A) {
      ((A.fillStyle = "#fff"), at.star(A, 50, 50, 44, 18, 8), A.fill());
    },
    holo(A) {
      (at.star(A, 50, 50, 44, 18, 8), A.fill());
    },
  });
  (u.position.set(0, 1.5, 0.014), c.add(u));
  // Side boxes with winter owl & "25" doves + hanging lanterns
  let d = [];
  for (let A of [-1, 1]) {
    let W = new pt();
    i.slot.add(W);
    let q = se({
      w: 2.7,
      h: 2.9,
      res: 1.6,
      thick: 0.028,
      edge: "#e8c98f",
      draw(z) {
        (z.save(),
          A > 0 && (z.translate(270, 0), z.scale(-1, 1)),
          at.rr(z, 20, 40, 230, 190, 10),
          (z.fillStyle = at.lg(z, 0, 40, 0, 230, ["#0e2420", "#1a3c35"])),
          z.fill(),
          z.save(),
          z.beginPath(),
          z.moveTo(4, 8),
          z.lineTo(266, 8),
          z.lineTo(266, 60));
        for (let be = 3; be > 0; be--) {
          let We = 4 + be * 87.3,
            rt = We - 87.3;
          z.bezierCurveTo(We - 14, 104, rt + 14, 104, rt, 60);
        }
        (z.closePath(),
          z.clip(),
          f0(z, 0, 270, 0, 110, 10, "#8d1a2c", "#590e1a", "#be2d3d", 31 + A),
          (z.fillStyle = "rgba(0,0,0,.18)"),
          z.fillRect(0, 60, 270, 60),
          z.restore());
        for (let be of [8, 240])
          (at.rr(z, be, 56, 22, 190, 4),
            (z.fillStyle = at.lg(z, be, 0, be + 22, 0, ["#d9c39a", "#fbf0d9", "#cbb082"])),
            z.fill());
        ((z.fillStyle = "#cbb082"),
          z.beginPath(),
          z.moveTo(20, 244),
          z.lineTo(250, 244),
          z.bezierCurveTo(230, 270, 180, 290, 135, 290),
          z.bezierCurveTo(90, 290, 40, 270, 20, 244),
          z.fill(),
          drawHolly(z, 135, 266, 0.55, 0),
          z.restore());
      },
      foil(z) {
        (z.save(), A > 0 && (z.translate(270, 0), z.scale(-1, 1)));
        for (let be = 0; be < 3; be++)
          jl(z, 4 + be * 87.3, 60, 4 + (be + 1) * 87.3, 60, 44, 12, 10);
        z.fillRect(4, 6, 262, 5);
        for (let be of [8, 240]) (z.fillRect(be, 56, 22, 5), z.fillRect(be, 240, 22, 5));
        (at.star(z, 135, 268, 10), z.fill(), z.restore());
      },
    });
    (q.position.set(0, 0, -0.055), W.add(q));
    let Q =
      A < 0
        ? se({ w: 1.7, h: 1.5, res: 2.6, thick: 0.015, draw: (z, w, h) => drawSantaClaus(z, w, h), edge: "#fffaf4" })
        : se({ w: 1.9, h: 1.5, res: 2.6, thick: 0.015, draw: drawChristmasElves, edge: "#fffaf4" });
    (Q.position.set(A < 0 ? -0.18 : 0.12, 1.0, -0.026), W.add(Q));
    let Re = se({
      w: 2.7,
      h: 1.3,
      res: 1.8,
      thick: 0.02,
      edge: "#fff6e6",
      bump: 0.03,
      draw(z) {
        (z.beginPath(),
          z.moveTo(14, 14),
          z.lineTo(256, 14),
          z.lineTo(256, 44),
          z.bezierCurveTo(250, 96, 200, 124, 135, 124),
          z.bezierCurveTo(70, 124, 20, 96, 14, 44),
          z.closePath(),
          (z.fillStyle = at.lg(z, 0, 0, 270, 0, [
            "#d9c39a",
            "#fbf2dc",
            "#fffaf0",
            "#f3e4c4",
            "#cbb082",
          ])),
          z.fill(),
          z.save(),
          z.clip(),
          (z.fillStyle = at.lg(z, 0, 20, 0, 124, ["rgba(255,255,255,0)", "rgba(120,80,30,.28)"])),
          z.fillRect(0, 0, 270, 130),
          z.restore(),
          at.rr(z, 6, 2, 258, 22, 9),
          (z.fillStyle = at.lg(z, 0, 2, 0, 24, ["#be2d3d", "#7a1829"])),
          z.fill(),
          drawHolly(z, 135, 58, 0.55, 0),
          (z.fillStyle = "#8a1829"),
          (z.font = `700 ${A < 0 ? 15.5 : 14}px ${Pi.serif}`),
          (z.textAlign = "center"),
          (z.textBaseline = "middle"),
          z.fillText(A < 0 ? "TE ADORO ♥" : "MI PRECIOSA ♥", 135, 88));
      },
      foil(z) {
        z.lineWidth = 2.6;
        for (let be = 0; be < 3; be++) {
          let We = 36 + be * 66,
            rt = We + 66;
          (z.beginPath(),
            z.moveTo(We, 40),
            z.bezierCurveTo(We + 12, 76, rt - 12, 76, rt, 40),
            z.stroke(),
            at.ell(z, We, 40, 4.5),
            z.fill());
        }
        (at.ell(z, 234, 40, 4.5),
          z.fill(),
          at.star(z, 135, 109, 6.5),
          z.fill(),
          z.fillRect(8, 22, 254, 2.2));
      },
      emboss(z) {
        z.lineWidth = 5;
        for (let be = 0; be < 3; be++) {
          let We = 36 + be * 66,
            rt = We + 66;
          (z.beginPath(),
            z.moveTo(We, 40),
            z.bezierCurveTo(We + 12, 76, rt - 12, 76, rt, 40),
            z.stroke());
        }
      },
    });
    (Re.position.set(0, -0.12, -0.012), W.add(Re));
    let ae = se({
      w: 2.3,
      h: 3.25,
      res: 1.5,
      thick: 0.012,
      edge: 16183264,
      draw(z) {
        ((z.fillStyle = "#7a1829"),
          z.fillRect(30, 0, 170, 60),
          (z.fillStyle = "#f3e4c4"),
          z.fillRect(18, 0, 24, 60),
          z.fillRect(188, 0, 24, 60),
          z.translate(0, 45),
          (z.fillStyle = "#7a1829"),
          at.rr(z, 30, 20, 170, 260, 8),
          z.fill(),
          (z.fillStyle = "#a32436"));
        for (let be = 0; be < 4; be++) z.fillRect(44 + be * 40, 20, 18, 260);
        ((z.fillStyle = "#0e2420"),
          z.beginPath(),
          z.moveTo(62, 280),
          z.lineTo(62, 150),
          z.quadraticCurveTo(115, 84, 168, 150),
          z.lineTo(168, 280),
          z.fill(),
          (z.fillStyle = "#f2d488"),
          (z.font = `600 ${A < 0 ? 18 : 14.5}px ${Pi.serif}`),
          (z.textAlign = "center"),
          (z.textBaseline = "middle"),
          z.fillText(A < 0 ? "A ♥ O" : "MI AMOR", 115, 206));
        for (let be of [18, 188])
          ((z.fillStyle = "#f3e4c4"),
            at.rr(z, be, 0, 24, 280, 4),
            z.fill(),
            (z.fillStyle = "#d9c39a"),
            z.fillRect(be + 15, 0, 5, 280));
        ((z.fillStyle = "#f3e4c4"), at.rr(z, 8, 262, 214, 18, 4), z.fill());
      },
      foil(z) {
        (z.translate(0, 45),
          (z.lineWidth = 4),
          z.beginPath(),
          z.moveTo(62, 280),
          z.lineTo(62, 150),
          z.quadraticCurveTo(115, 84, 168, 150),
          z.lineTo(168, 280),
          z.stroke(),
          at.star(z, 115, 70, 12),
          z.fill(),
          z.fillRect(8, 262, 214, 4));
      },
    });
    (ae.position.set(A * 0.12, -2.5, -0.07),
      W.add(ae),
      (W.userData = {
        wing: ae,
        y: 2.55,
        x0: A * 3.4,
        x1: A * 6,
        a: A < 0 ? 0.4 : 0.44,
        b: A < 0 ? 0.7 : 0.74,
      }),
      (W.position.y = 2.55),
      d.push(W));
    let ve = new pt();
    i.slot.add(ve);
    let Ee = se({
      w: 2,
      h: 1.3,
      res: 2,
      thick: 0.028,
      edge: "#8f89a8",
      draw(z) {
        (z.save(),
          A > 0 && (z.translate(200, 0), z.scale(-1, 1)),
          (z.strokeStyle = "#2a2836"),
          (z.lineWidth = 15),
          (z.lineJoin = "round"),
          z.beginPath(),
          z.moveTo(200, 32),
          z.lineTo(86, 32),
          z.lineTo(86, 52),
          z.stroke(),
          z.save(),
          z.translate(80, 74),
          z.rotate(0.42),
          oe(z, (be) => at.rr(be, -44, -30, 78, 60, 12), "#1f322e", {
            box: [-44, -30, 78, 60],
            hi: 0.5,
          }),
          oe(
            z,
            (be) =>
              at.poly(be, [
                [34, -30],
                [58, -42],
                [58, 42],
                [34, 30],
              ]),
            "#152421",
            { box: [34, -42, 24, 84], hi: 0.4 },
          ),
          (z.fillStyle = "#e6c26e"),
          z.fillRect(-30, -30, 5, 60),
          z.fillRect(-12, -30, 5, 60),
          at.rr(z, -54, -12, 12, 24, 4),
          (z.fillStyle = "#152421"),
          z.fill(),
          z.restore(),
          (z.fillStyle = "#e6c26e"),
          at.ell(z, 86, 54, 7),
          z.fill(),
          z.restore());
      },
      foil(z) {
        (z.save(),
          A > 0 && (z.translate(200, 0), z.scale(-1, 1)),
          at.ell(z, 86, 54, 7),
          z.fill(),
          z.save(),
          z.translate(80, 74),
          z.rotate(0.42),
          z.fillRect(-30, -30, 5, 60),
          z.fillRect(-12, -30, 5, 60),
          z.restore(),
          z.restore());
      },
    });
    (Ee.position.set(0, 0, -0.045), ve.add(Ee));
    let Fe = se({
      w: 0.3,
      h: 0.86,
      res: 3,
      thick: 0.01,
      anchor: "center",
      face: 0,
      mat: Pr[A < 0 ? 0 : 2],
      edge: Pr[1],
      cast: !1,
      draw(z) {
        ((z.fillStyle = "#000"), at.ell(z, 15, 43, 9, 39), z.fill());
      },
    });
    (Fe.position.set(-A * 0.33, 0.32, -0.012),
      (Fe.rotation.z = A * 0.42),
      ve.add(Fe),
      (ve.userData = {
        y: 5.3,
        x0: A * 3.9,
        x1: A * 5.85,
        a: A < 0 ? 0.5 : 0.54,
        b: A < 0 ? 0.78 : 0.82,
      }),
      (ve.position.y = 5.3),
      d.push(ve));
  }
  // Crimson velvet stage curtains & pine/holly valance
  let m = i.layer(0.5, {
      struts: [
        { x: -4.55, y: 5.7, w: 0.3 },
        { x: 4.55, y: 5.7, w: 0.3 },
        { x: -4.6, y: 2.6, w: 0.3 },
        { x: 4.6, y: 2.6, w: 0.3 },
      ],
    }),
    y = (A) => {
      (A.moveTo(210, 640),
        A.bezierCurveTo(204, 560, 120, 470, 124, 420),
        A.bezierCurveTo(140, 360, 214, 280, 206, 196),
        A.lineTo(794, 196),
        A.bezierCurveTo(786, 280, 860, 360, 876, 420),
        A.bezierCurveTo(880, 470, 796, 560, 790, 640),
        A.closePath());
    },
    p = (A) => {
      (A.beginPath(), A.rect(0, 0, 1e3, 640), y(A));
    },
    g = se({
      w: 10,
      h: 6.4,
      res: 1.3,
      thick: 0.05,
      face: "#7a1829",
      edge: 16183264,
      draw(A) {
        (p(A), (A.fillStyle = "#000"), A.fill("evenodd"));
      },
    });
  m.add(g);
  let T = (A, W, q, Q, Re) => {
    let ae = se({
      w: 10,
      h: 6.4,
      res: 1.3,
      thick: Re,
      face: q,
      edge: _n(q, 0.55),
      tol: 0.5,
      draw(ve) {
        (ve.save(),
          p(ve),
          ve.clip("evenodd"),
          (ve.fillStyle = "#000"),
          nu(ve, 0, 1e3, 150, 640, 52, A, 12, W),
          ve.restore());
      },
    });
    ((ae.position.z = Q), m.add(ae));
  };
  (T(0.56, 0, "#9e2032", 0.05, 0.025), T(0.2, 0.17, "#c13244", 0.075, 0.02));
  let M = se({
    w: 10,
    h: 2.7,
    res: 1.5,
    thick: 0.035,
    edge: 16183264,
    draw(A) {
      (A.beginPath(), A.moveTo(0, 0), A.lineTo(1e3, 0), A.lineTo(1e3, 196), A.lineTo(794, 196));
      for (let W = 5; W > 0; W--) {
        let q = 206 + W * 117.6,
          Q = q - 117.6;
        A.bezierCurveTo(q - 22, 252, Q + 22, 252, Q, 196);
      }
      (A.lineTo(0, 196),
        A.closePath(),
        (A.fillStyle = "#a92435"),
        A.fill(),
        A.save(),
        A.clip(),
        (A.fillStyle = "#8a1626"));
      for (let W = 0; W < 5; W++)
        (A.beginPath(), A.ellipse(264.8 + W * 117.6, 168, 38, 62, 0, 0, 7), A.fill());
      ((A.fillStyle = "#fffaf4"), A.fillRect(0, 0, 1e3, 30));
      for (let W = 0; W < 9; W++)
        (A.beginPath(), A.ellipse(55 + W * 111, 28, 55, 42, 0, 0, Math.PI), A.fill());
      A.restore();
      for (let W = 0; W < 9; W += 2)
        drawHolly(A, 55 + W * 111, 52, 0.36, 0);
    },
    foil(A) {
      for (let W = 0; W < 5; W++)
        jl(A, 206 + W * 117.6, 196, 206 + (W + 1) * 117.6, 196, 56, 16, 15);
      (A.fillRect(0, 28, 1e3, 5), (A.lineWidth = 3));
      for (let W = 0; W < 9; W++)
        (A.beginPath(),
          A.ellipse(55 + W * 111, 28, 55, 42, 0, 0, Math.PI),
          A.stroke(),
          at.star(A, 55 + W * 111, 46, 7),
          A.fill());
      for (let W of [44, 112, 888, 956])
        for (let q = 112; q < 188; q += 38) drawSnowflake(A, W, q, 9, "#f5d77f");
    },
  });
  (M.position.set(0, 6.4 - 2.7, 0.1), m.add(M));
  for (let A of [-1, 1]) {
    let W = se({
      w: 1.5,
      h: 0.9,
      res: 2.4,
      thick: 0.035,
      anchor: "center",
      face: 0,
      mat: di(16769952, 0.26),
      edge: "gilt",
      draw(q) {
        (q.save(),
          A > 0 && (q.translate(150, 0), q.scale(-1, 1)),
          (q.strokeStyle = "#000"),
          (q.lineWidth = 11),
          (q.lineCap = "round"),
          q.beginPath(),
          q.moveTo(8, 16),
          q.quadraticCurveTo(80, 62, 134, 34),
          q.stroke(),
          (q.fillStyle = "#000"),
          at.ell(q, 126, 62, 10, 25, 0.15),
          q.fill(),
          q.restore());
      },
    });
    (W.position.set(A * 4.32, 2.25, 0.1), m.add(W));
  }
  // Marquee header plaque: "FELIZ NAVIDAD / ANAHÍ"
  let x = new pt();
  (x.position.set(0, 4.36, 0.16), m.add(x));
  let D = (A) => {
      (A.beginPath(),
        A.moveTo(14, 196),
        A.lineTo(14, 52),
        A.quadraticCurveTo(14, 38, 28, 38),
        A.lineTo(190, 38),
        A.bezierCurveTo(230, 38, 270, 4, 340, 4),
        A.bezierCurveTo(410, 4, 450, 38, 490, 38),
        A.lineTo(652, 38),
        A.quadraticCurveTo(666, 38, 666, 52),
        A.lineTo(666, 196),
        A.closePath());
    },
    R = se({
      w: 6.8,
      h: 2,
      res: 1.8,
      thick: 0.05,
      edge: "gilt",
      bump: 0.03,
      draw(A) {
        (D(A),
          (A.fillStyle = at.lg(A, 0, 0, 0, 200, ["#8d172c", "#540b18"])),
          A.fill(),
          A.save(),
          A.clip(),
          (A.fillStyle = at.rg(A, 340, 110, 20, 380, ["rgba(230,194,110,.22)", "rgba(0,0,0,0)"])),
          A.fillRect(0, 0, 680, 200),
          A.restore());
      },
      foil(A) {
        (A.save(),
          A.translate(340, 100),
          A.scale(0.955, 0.9),
          A.translate(-340, -100),
          A.translate(0, 4),
          D(A),
          (A.lineWidth = 3),
          A.stroke(),
          A.restore());
      },
      deboss(A) {
        (A.save(),
          A.translate(340, 100),
          A.scale(0.93, 0.84),
          A.translate(-340, -100),
          A.translate(0, 5),
          D(A),
          (A.lineWidth = 5),
          A.stroke(),
          A.restore());
      },
    });
  x.add(R);
  let C = (A, W, q, Q, Re, ae) => {
      A.font = `${q}px ${Q}`;
      let ve = [...W].reduce((Ee, Fe) => Ee + A.measureText(Fe).width, 0) + Re * (W.length - 1);
      ve > ae && (A.font = `${(q * ae) / ve}px ${Q}`);
    },
    v = se({
      w: 6.8,
      h: 2,
      res: 2.6,
      thick: 0.075,
      face: 0,
      mat: di(16773316, 0.25),
      edge: "gilt",
      tol: 0.25,
      draw(A) {
        ((A.fillStyle = "#000"),
          (A.textAlign = "center"),
          (A.textBaseline = "alphabetic"),
          C(A, e.headline1, 34, Pi.serif, 5, 310),
          Ht(A, e.headline1, 340, 88, 5),
          C(A, e.headline2, 86, Pi.fat, 8, 480),
          Ht(A, e.headline2, 340, 168, 8));
      },
    });
  ((v.position.z = 0.1), x.add(v));
  {
    let A = [],
      W = (Fe, z, be, We) => {
        for (let rt = 1; rt <= 20; rt++) {
          let V = rt / 20,
            Ne = 1 - V;
          A.push([
            Ne * Ne * Ne * Fe[0] +
              3 * Ne * Ne * V * z[0] +
              3 * Ne * V * V * be[0] +
              V * V * V * We[0],
            Ne * Ne * Ne * Fe[1] +
              3 * Ne * Ne * V * z[1] +
              3 * Ne * V * V * be[1] +
              V * V * V * We[1],
          ]);
        }
      };
    (A.push([27, 186], [27, 51], [192, 51]),
      W([192, 51], [236, 51], [272, 17], [340, 17]),
      W([340, 17], [408, 17], [444, 51], [488, 51]),
      A.push([653, 51], [653, 186], [27, 186]));
    let q = 0;
    for (let Fe = 1; Fe < A.length; Fe++)
      q += Math.hypot(A[Fe][0] - A[Fe - 1][0], A[Fe][1] - A[Fe - 1][1]);
    let Q = 54,
      Re = q / Q,
      ae = 0,
      ve = 0,
      Ee = 0;
    for (let Fe = 1; Fe < A.length && Ee < Q; Fe++) {
      let z = Math.hypot(A[Fe][0] - A[Fe - 1][0], A[Fe][1] - A[Fe - 1][1]);
      for (; ae + z >= ve && Ee < Q; ) {
        let be = (ve - ae) / z;
        (s(
          x,
          (A[Fe - 1][0] + (A[Fe][0] - A[Fe - 1][0]) * be) / 100 - 3.4,
          2 - (A[Fe - 1][1] + (A[Fe][1] - A[Fe - 1][1]) * be) / 100,
          0.052,
          Ee,
          0.045,
        ),
          (ve += Re),
          Ee++);
      }
      ae += z;
    }
  }
  // Curved Christmas ribbon banner
  let b = se({
    w: 6.4,
    h: 0.78,
    res: 2.6,
    thick: 0.02,
    edge: "#fff9ea",
    draw(A) {
      let W = (Ee) => 10 + Math.pow((Ee - 320) / 320, 2) * 26;
      ((A.fillStyle = "#d9c39a"),
        at.poly(A, [
          [0, W(0) + 12],
          [44, W(44) + 8],
          [44, W(44) + 44],
          [0, W(0) + 50],
          [16, W(0) + 30],
        ]),
        A.fill(),
        at.poly(A, [
          [640, W(640) + 12],
          [596, W(596) + 8],
          [596, W(596) + 44],
          [640, W(640) + 50],
          [624, W(640) + 30],
        ]),
        A.fill(),
        A.beginPath());
      for (let Ee = 30; Ee <= 610; Ee += 14) Ee === 30 ? A.moveTo(Ee, W(Ee)) : A.lineTo(Ee, W(Ee));
      for (let Ee = 610; Ee >= 30; Ee -= 14) A.lineTo(Ee, W(Ee) + 38);
      (A.closePath(),
        (A.fillStyle = at.lg(A, 0, 0, 640, 0, [
          "#e6d3a8",
          "#fbf2dc",
          "#fffaf0",
          "#fbf2dc",
          "#e6d3a8",
        ])),
        A.fill(),
        (A.fillStyle = "#8a1829"),
        (A.font = `600 13.5px ${Pi.sans}`),
        (A.textBaseline = "middle"));
      let q = [...e.banner],
        Q = 1.6,
        Re = q.map((Ee) => A.measureText(Ee).width),
        total = Re.reduce((Ee, Fe) => Ee + Fe, 0) + Q * (q.length - 1),
        scaleX = Math.min(1, 520 / total),
        ve = 320 - (total * scaleX) / 2;
      q.forEach((Ee, Fe) => {
        let z = ve + (Re[Fe] * scaleX) / 2,
          be = ((2 * (z - 320)) / (320 * 320)) * 26;
        (A.save(),
          A.translate(z, W(z) + 20.5),
          A.rotate(Math.atan(be)),
          A.scale(scaleX, 1),
          (A.textAlign = "center"),
          A.fillText(Ee, 0, 0),
          A.restore(),
          (ve += (Re[Fe] + Q) * scaleX));
      });
    },
  });
  (b.scale.setScalar(0.92), b.position.set(0, 3.88, 0.3), m.add(b));
  // Hanging crescent moon with winter bunny
  let S = new pt();
  (S.position.set(-3.75, 6.36, 0.42), m.add(S), r(S, -0.45, -2.14, 0, 0), r(S, 0.02, -1.92, 0, 0));
  let P = se({
    w: 1.6,
    h: 1.7,
    res: 2.4,
    thick: 0.035,
    edge: "gilt",
    draw: g1,
    foil(A) {
      ((A.lineWidth = 3),
        A.beginPath(),
        A.arc(82, 85, 73, 0.75, 5.55),
        A.stroke(),
        or(A, 6, 30, 60, 120, 10, 2));
    },
    deboss(A) {
      for (let [W, q, Q] of [
        [30, 60, 9],
        [24, 100, 6],
        [44, 130, 8],
        [50, 34, 5],
      ])
        (at.ell(A, W, q, Q), A.fill());
    },
  });
  (P.position.set(0, -3.56, 0), S.add(P));
  let B = se({ w: 0.9, h: 1.3, res: 3, thick: 0.025, draw: drawSnowman, edge: "#ffffff" });
  (B.position.set(0.05, -3.3, 0.045), B.scale.setScalar(0.74), S.add(B));
  // Hanging golden stars & sparkling ornaments on the right
  for (let [A, W, q, Q, Re] of [
    [3.55, 3.75, 0.3, 0.34, Io(16773316)],
    [4, 3.1, 0.22, 0.46, di(16773316, 0.22)],
    [4.42, 3.95, 0.17, 0.28, di(16762064, 0.25)],
  ]) {
    let ae = new pt();
    (ae.position.set(A, 6.36, Q), m.add(ae), r(ae, 0, W - 6.36 + q * 0.8, 0, 0));
    let ve = se({
      w: q * 2.1,
      h: q * 2.1,
      res: 3,
      thick: 0.03,
      anchor: "center",
      face: 0,
      mat: Re,
      edge: "gilt",
      side: oi,
      draw(Ee, Fe, z) {
        ((Ee.fillStyle = "#000"), at.star(Ee, Fe / 2, z / 2, q * 100, q * 46), Ee.fill());
      },
    });
    (ve.position.set(0, W - 6.36, -0.015), ae.add(ve), t.stars.push(ae));
  }
  // Layered snowy hills & pine silhouettes (mid-background)
  let k = i.layer(1, {
      struts: [
        { x: -4.2, y: 2.3, w: 0.3 },
        { x: 4.2, y: 2.3, w: 0.3 },
      ],
    }),
    G = (A, W, q, Q, Re, ae) =>
      se({
        w: A,
        h: W,
        res: 1.2,
        thick: 0.045,
        edge: _n(q[0], 0.6),
        draw(ve, Ee, Fe) {
          let z = Nt(Q);
          (ve.beginPath(), ve.moveTo(0, Fe));
          let be = -20,
            We = (rt) => {
              let V = Math.abs(rt / Ee - 0.5) * 2;
              return Fe - Fe * (Re + (1 - Re) * Math.pow(V, 1.5)) + 34;
            };
          for (ve.lineTo(-20, We(0)); be < Ee + 20; ) {
            let rt = 34 + z() * 44,
              V = be + rt;
            (ve.arc(V, We(V) + rt * 0.25, rt, Math.PI, 0),
              (be += rt * 2 * (0.72 + z() * 0.1)),
              ve.lineTo(be, We(be) + 20));
          }
          (ve.lineTo(Ee + 20, Fe), ve.closePath(), (ve.fillStyle = q[0]), ve.fill());
        },
        foil: ae
          ? (ve, Ee, Fe) => {
              let z = Nt(Q + 1);
              for (let be = 0; be < 9; be++) {
                let We = be % 2 ? 1 : -1,
                  rt = Ee / 2 + We * (Ee * 0.2 + z() * Ee * 0.26),
                  V = Fe * (0.42 + z() * 0.4);
                drawSnowflake(ve, rt, V, 11 + z() * 8, "#f6e5b4");
              }
            }
          : null,
      }),
    j = G(9.7, 3.05, ["#1f4455", "#143040"], 3, 0.42);
  k.add(j);
  let K = G(9.5, 2.75, ["#dbe8ee", "#c2d6e0"], 9, 0.36, !0);
  ((K.position.z = 0.16), k.add(K));
  // Centerpiece: GRAND 3D CHRISTMAS TREE WITH GIFTS & TWINKLING LIGHTS (replaces birthday cake!)
  let re = i.layer(1.48, {
      struts: [
        { x: -0.9, y: 1.15, w: 0.3 },
        { x: 0.9, y: 1.15, w: 0.3 },
      ],
    }),
    Z = new pt();
  re.add(Z);
  let fe = G(9.3, 1.75, ["#eef5f7", "#d4e3e9"], 15, 0.3, !0);
  ((fe.position.z = -0.1), re.add(fe));
  let Le = se({
    w: 4.1,
    h: 0.45,
    res: 1.6,
    thick: 0.04,
    face: 0,
    mat: di(16773316, 0.24),
    edge: "gilt",
    draw(A) {
      ((A.fillStyle = "#000"),
        at.rr(A, 0, 10, 410, 16, 8),
        A.fill(),
        A.beginPath(),
        A.moveTo(156, 20),
        A.bezierCurveTo(176, 32, 174, 38, 128, 45),
        A.lineTo(282, 45),
        A.bezierCurveTo(236, 38, 234, 32, 254, 20),
        A.fill());
    },
  });
  Z.add(Le);
  let treeGroup = new pt();
  treeGroup.position.set(0, 0.04, 0);
  treeGroup.scale.setScalar(0.8);
  Z.add(treeGroup);
  let treeMesh = se({
    w: 3.6,
    h: 4.4,
    res: 2.1,
    thick: 0.09,
    edge: "#f0f5f2",
    draw(A, W, q) {
      drawGrandChristmasTree(A, W, q, !1);
    },
    foil(A, W, q) {
      drawGrandChristmasTree(A, W, q, !0);
    },
  });
  (treeMesh.position.set(0, 0.22, 0.06), treeGroup.add(treeMesh));
  // Glowing golden 3D star topper on the tree (now sits cleanly below the curved ribbon banner!)
  let treeStar = se({
    w: 0.68,
    h: 0.68,
    res: 3,
    thick: 0.04,
    anchor: "center",
    face: 0,
    mat: ci(16768648, 3.6),
    edge: di(16773316, 0.18),
    cast: !1,
    draw(A, W, q) {
      ((A.fillStyle = "#000"), at.star(A, W / 2, q / 2, 31, 13, 5), A.fill());
    },
  });
  (treeStar.position.set(0, 4.24, 0.16), treeGroup.add(treeStar), t.flames.push(treeStar));
  // Warm twinkling fairy lights scattered across the Christmas tree
  for (let [lx, ly, idx] of [
    [-0.18, 3.45, 0],
    [0.24, 3.25, 1],
    [-0.44, 2.75, 2],
    [0.05, 2.68, 0],
    [0.48, 2.6, 1],
    [-0.72, 2.1, 1],
    [-0.22, 2.16, 2],
    [0.32, 2.08, 0],
    [0.74, 2.0, 2],
    [-0.95, 1.48, 0],
    [-0.46, 1.56, 1],
    [0.06, 1.44, 2],
    [0.54, 1.52, 0],
    [0.98, 1.42, 1],
  ]) {
    let bulb = Dn(0.065, Pr[idx % 3]);
    (bulb.position.set(lx, ly, 0.185), treeGroup.add(bulb), t.bulbs.push(bulb));
  }
  // Foreground actors: Christmas Bear (left) & Christmas Fox (right)
  let et = i.layer(1.98, {
      struts: [
        { x: -2.75, y: 1.5, w: 0.3 },
        { x: 2.75, y: 1.5, w: 0.3 },
      ],
    }),
    he = new pt();
  (he.position.set(-2.8, 0, 0), he.scale.setScalar(0.9), et.add(he));
  let te = (A, W, q = {}) => {
    let Q = se({
      w: 2.6,
      h: 3.45,
      res: 2,
      thick: 0.05,
      edge: "#fff6e6",
      draw: (Re) => drawChristmasBear(Re, A),
      ...q,
    });
    return ((Q.position.z = W), he.add(Q), Q);
  };
  (te("tails", 0), te("body", 0.06, { foil: (A) => drawChristmasBear(A, "bodyFoil") }));
  let Ce = te("head", 0.17),
    Be = te("hat", 0.24, { foil: (A) => drawChristmasBear(A, "hatFoil") }),
    O = new pt();
  (O.position.set(0.52, 1.85, 0.115), he.add(O));
  let ye = se({
    w: 1.5,
    h: 1.9,
    res: 2,
    thick: 0.045,
    edge: "#fff6e6",
    draw(A) {
      // Cozy red-coated arm holding a glowing brass lantern
      (Ot(
        A,
        [
          [26, 164],
          [50, 132],
          [84, 92],
        ],
        "#9b1c2e",
        30,
      ),
        (A.fillStyle = "#fbf6ee"),
        at.ell(A, 78, 92, 16, 10),
        A.fill(),
        oe(A, it(90, 84, 15, 13.5), "#8b5a3a", { box: [70, 66, 40, 36] }),
        (A.strokeStyle = "#1c1b26"),
        (A.lineWidth = 4),
        A.beginPath(),
        A.moveTo(92, 74),
        A.lineTo(116, 36),
        A.stroke(),
        // Hanging brass lantern
        oe(A, An(100, 38, 32, 42, 6), "#202e2a", { box: [96, 34, 40, 50] }),
        (A.fillStyle = "#ffe69e"),
        mt.rr(A, 105, 45, 22, 26, 4),
        A.fill(),
        (A.fillStyle = "#e6c26e"),
        A.fillRect(102, 36, 28, 5),
        A.fillRect(102, 76, 28, 5));
    },
    foil(A) {
      (A.fillRect(102, 36, 28, 5), A.fillRect(102, 76, 28, 5));
    },
  });
  (ye.position.set(0.49, -0.26, 0), O.add(ye));
  let De = new pt();
  (De.position.set(2.8, 0, 0), De.scale.setScalar(0.9), et.add(De));
  let Pe = new pt();
  ((Pe.position.y = 0.68), De.add(Pe));
  let ne = (A, W, q = {}) => {
    let Q = se({
      w: 2.6,
      h: 3.3,
      res: 2,
      thick: 0.05,
      edge: "#fff6e6",
      draw: (Re) => drawChristmasFox(Re, A),
      ...q,
    });
    return (Q.position.set(0, -0.68, W), Pe.add(Q), Q);
  };
  (ne("tail", 0), ne("body", 0.1), ne("head", 0.2, { foil: (A) => drawChristmasFox(A, "headFoil") }));
  let ge = se({
    w: 1.1,
    h: 1.1,
    res: 2.6,
    thick: 0.035,
    anchor: "center",
    draw: p1,
    edge: "#55506a",
    tol: 0.25,
  });
  (ge.position.set(0, 0.68, 0.055), De.add(ge));
  // Spinning Christmas baubles / candy ornaments juggled by the fox (replaces cupcakes!)
  let baubleColors = ["#c42b3c", "#e6c26e", "#1d6b4c"];
  for (let A = 0; A < 3; A++) {
    let W = se({
      w: 0.48,
      h: 0.56,
      res: 4,
      thick: 0.03,
      anchor: "center",
      draw: (q) => drawBauble(q, 24, 34, 17, baubleColors[A]),
      edge: "#fff6e6",
    });
    ((W.position.z = 0.22), De.add(W), t.cups.push(W));
  }
  // Foreground gifts + mouse holding "CON AMOR" sign + "NAVIDAD" gold medallion
  let w = i.layer(2.32, {}),
    I = se({
      w: 1.38,
      h: 1.32,
      res: 2.4,
      thick: 0.04,
      edge: "#fff6e6",
      draw(A) {
        drawGiftBox(A, 6, 56, 124, 72, "#1c5b42", "#f2cb68");
        drawGiftBox(A, 28, 10, 76, 54, "#a31e30", "#fbf4e4");
      },
      foil(A) {
        (A.fillRect(56, 56, 22, 72), A.fillRect(6, 86, 124, 10));
      },
    });
  (I.position.set(-4.3, 0, 0), w.add(I));
  let Y = new pt();
  (Y.position.set(-4.42, 1.24, 0.05), w.add(Y));
  let ee = se({
    w: 1.16,
    h: 1.52,
    res: 3,
    thick: 0.03,
    edge: "#fffaf4",
    draw: (A) => drawStandingElf(A, "body"),
  });
  Y.add(ee);
  let le = se({
    w: 1.16,
    h: 1.52,
    res: 3,
    thick: 0.03,
    edge: "#fffaf4",
    draw: (A) => drawStandingElf(A, "head"),
  });
  ((le.position.z = 0.035), Y.add(le), Y.scale.setScalar(0.84));
  let Ue = se({
    w: 1.62,
    h: 1.12,
    res: 3.2,
    thick: 0.035,
    edge: "#fff6e6",
    draw(A) {
      ((A.fillStyle = "#8a5a3a"),
        A.fillRect(77, 40, 8, 72),
        at.rr(A, 2, 2, 158, 46, 8),
        (A.fillStyle = "#fbf5e6"),
        A.fill(),
        (A.strokeStyle = "#8a1829"),
        (A.lineWidth = 2.2),
        at.rr(A, 7, 7, 148, 36, 5),
        A.stroke(),
        (A.fillStyle = "#8a1829"),
        (A.font = `700 17px ${Pi.serif}`),
        (A.textAlign = "center"),
        (A.textBaseline = "middle"),
        Ht(A, e.sign, 81, 26, 1.4));
    },
  });
  (Ue.position.set(0.445, 0.78, 0.07), Y.add(Ue));
  // Festive Christmas badge (replaces "ENCORE" drum!)
  let Se = se({
    w: 1.32,
    h: 1.32,
    res: 2.6,
    thick: 0.045,
    edge: "#fff6e6",
    bump: 0.03,
    draw(A) {
      (oe(A, (W) => at.ell(W, 66, 68, 58), "#7a1829", { box: [8, 10, 116, 116] }),
        oe(A, (W) => at.ell(W, 66, 68, 47), "#fbf5e6", { box: [19, 21, 94, 94], lo: 0.14 }),
        (A.fillStyle = "#16332c"),
        (A.font = `700 14.5px ${Pi.serif}`),
        (A.textAlign = "center"),
        (A.textBaseline = "middle"),
        A.fillText("NAVIDAD", 66, 61),
        at.star(A, 66, 86, 10, 4.5, 5),
        (A.fillStyle = "#c99c3e"),
        A.fill(),
        (A.fillStyle = "#16332c"),
        A.fillRect(34, 121, 10, 8),
        A.fillRect(88, 121, 10, 8));
    },
    foil(A) {
      ((A.lineWidth = 4), at.ell(A, 66, 68, 56), A.stroke(), at.ell(A, 66, 68, 48.5), A.stroke());
      for (let W = 0; W < 12; W++) {
        let q = (W * Math.PI) / 6;
        (at.ell(A, 66 + Math.cos(q) * 52.2, 68 + Math.sin(q) * 52.2, 2.6), A.fill());
      }
    },
  });
  (Se.position.set(4.3, 0, 0), w.add(Se));
  // Front scalloped snowbank & holly trim with 5 warm footlights
  let U = i.layer(2.5, {}),
    _ = se({
      w: 9.7,
      h: 0.4,
      res: 1.6,
      thick: 0.04,
      edge: "#dceee2",
      draw(A) {
        (A.save(),
          at.rr(A, 0, 4, 970, 36, 6),
          A.clip(),
          f0(A, 0, 970, 0, 40, 40, "#153d2e", "#0e281f", "#1e5641", 5),
          A.restore());
        for (let W = 40; W < 950; W += 96) drawHolly(A, W, 20, 0.46, 0);
      },
      foil(A) {
        (A.fillRect(0, 4, 970, 4), A.fillRect(0, 35, 970, 5));
        for (let W = 88; W < 950; W += 96) drawSnowflake(A, W, 20, 7, "#f5d77f");
      },
    });
  U.add(_);
  for (let A = 0; A < 5; A++) {
    let W = -1.5 + A * 0.75,
      q = se({
        w: 0.62,
        h: 0.42,
        res: 3.4,
        thick: 0.03,
        face: 0,
        mat: di(16773316, 0.28),
        edge: "gilt",
        bump: 0.04,
        draw(Re) {
          ((Re.fillStyle = "#000"), Re.beginPath(), Re.moveTo(4, 42));
          for (let ae = 0; ae < 5; ae++) {
            let ve = Math.PI + (ae * Math.PI) / 5,
              Ee = ve + Math.PI / 5,
              Fe = (ve + Ee) / 2;
            (Re.lineTo(31 + Math.cos(ve) * 27, 42 + Math.sin(ve) * 34),
              Re.quadraticCurveTo(
                31 + Math.cos(Fe) * 33,
                42 + Math.sin(Fe) * 41,
                31 + Math.cos(Ee) * 27,
                42 + Math.sin(Ee) * 34,
              ));
          }
          (Re.closePath(), Re.fill());
        },
      });
    (q.scale.setScalar(0.8), q.position.set(W, 0.2, 0.045), U.add(q));
    let Q = Dn(0.07, Pr[A % 3]);
    (Q.position.set(W, 0.3, -0.07), U.add(Q), t.bulbs.push(Q));
  }
  let J = -9,
    ce = -9,
    we = -9;
  (i.addClick(
    Z,
    (A) => {
      ((J = A.t), i.celebrate());
    },
    (A) => A.p > 0.9,
  ),
    i.addClick(
      Be,
      (A) => {
        ce = A.t;
      },
      (A) => A.p > 0.9,
    ),
    i.addClick(
      Se,
      (A) => {
        ((we = A.t), i.celebrate());
      },
      (A) => A.p > 0.9,
    ),
    i.addClick(
      x,
      () => i.celebrate(),
      (A) => A.p > 0.9,
    ),
    (i.tickInside = (A, W) => {
      let q = W.p,
        Q = W.reduced ? 0 : 1;
      (c.position.set(0, d0(3.86, 6.18, i.pops(q, 0.34, 0.64, 1.2)), 0),
        (h.rotation.z =
          Math.sin(A * 0.5) * 0.08 * Q +
          (i.celebrateT !== void 0 ? Math.max(0, 1 - (W.t - i.celebrateT) / 2.2) * 6 : 0)));
      for (let z of d) {
        let be = z.userData,
          We = i.pops(q, be.a, be.b, 1.1);
        ((z.position.x = d0(be.x0, be.x1, We)),
          be.wing && (be.wing.position.y = d0(-2.45, -2.87, ru(0.6, 1, We))));
      }
      ((S.rotation.z = Math.sin(A * 0.9) * 0.03 * Q + (1 - ru(0.3, 0.7, q)) * 0.25),
        t.stars.forEach((z, be) => {
          ((z.rotation.z = Math.sin(A * (1.1 + be * 0.23) + be) * 0.04 * Q),
            (z.children[1].rotation.y = Math.sin(A * (0.6 + be * 0.17) + be * 2) * 0.12 * Q));
        }));
      // Gently pulse the golden tree topper star
      t.flames.forEach((z) => {
        let pulse = 1 + Math.sin(A * 3.4) * 0.08 * Q;
        z.scale.setScalar(pulse);
        z.rotation.z = Math.sin(A * 1.2) * 0.08 * Q;
      });
      ((O.rotation.z = Math.sin(A * 1.5) * 0.09 * Q + (1 - i.pops(q, 0.5, 0.8)) * -1.2));
      let ae = HE(W.t - ce, 0, 1.4) / 1.4,
        ve = ce > 0 && ae < 1 ? Math.sin(ae * Math.PI) : 0;
      ((Be.position.y = ve * 0.5 + (1 - i.pops(q, 0.55, 0.8)) * -0.3),
        (Be.rotation.z = ve * -0.45),
        (Ce.rotation.z = Math.sin(A * 0.8) * 0.025 * Q),
        (Pe.rotation.z = Math.sin(A * 1.3) * 0.055 * Q),
        (ge.rotation.z = Math.sin(A * 1.3) * -0.7 * Q),
        (De.position.x = 2.8 + Math.sin(A * 1.3) * 0.06 * Q),
        t.cups.forEach((z, be) => {
          let We = (((A * 0.42 * (Q || 0) + be / 3) % 1) + 1) % 1,
            rt = Math.PI * We,
            V = i.pops(q, 0.6 + be * 0.05, 0.85 + be * 0.05);
          ((z.position.x = Math.cos(rt) * -0.78 * Math.cos(Pe.rotation.z)),
            (z.position.y = 2.5 + Math.sin(rt) * 1.05),
            (z.rotation.z = We * 6.283),
            z.scale.setScalar(V));
        }),
        (Y.rotation.z = Math.sin(A * 2.1) * 0.03 * Q),
        (Ue.rotation.z = Math.sin(A * 2.1 + 1) * 0.06 * Q));
      let Ee = W.t - we;
      Se.rotation.z = Ee < 0.6 && Ee > 0 ? Math.sin(Ee * 50) * 0.05 * (1 - Ee / 0.6) : 0;
      let Fe = ru(0.45, 0.8, q);
      for (let z of t.bulbs) z.scale.setScalar(z.userData.r || (z.userData.r = z.scale.x));
      i.insideOn = Fe;
    }));
}

function GE(i) {
  let e = i.outer,
    t = 10,
    n = 7,
    s = (v, b = 0, S = 525) => {
      let P = 320 - b,
        B = 50 + b,
        k = 235;
      (v.beginPath(),
        v.moveTo(500 - P, S),
        v.lineTo(500 - P, k),
        v.bezierCurveTo(500 - P, B + 20, 500 - P * 0.55, B, 500, B),
        v.bezierCurveTo(500 + P * 0.55, B, 500 + P, B + 20, 500 + P, k),
        v.lineTo(500 + P, S),
        v.closePath());
    },
    r = (v) => se({ w: t, h: n, anchor: "center", res: 1.25, thick: 0.045, ...v }),
    a = se({
      w: t,
      h: n,
      anchor: "center",
      res: 1,
      thick: 0.03,
      edge: 15854040,
      draw(v) {
        ((v.fillStyle = qt.lg(v, 0, 0, 0, 700, ["#0e1a2e", "#1a334e", "#3a576b", "#718894"])),
          v.fillRect(0, 0, 1e3, 700),
          (v.fillStyle = qt.rg(v, 610, 190, 12, 220, [
            "rgba(255,228,176,.26)",
            "rgba(255,225,172,0)",
          ])),
          v.fillRect(0, 0, 1e3, 700),
          (v.fillStyle = "#f8f0d8"),
          qt.ell(v, 610, 190, 43),
          v.fill(),
          (v.fillStyle = "#1a334e"),
          qt.ell(v, 632, 176, 39),
          v.fill(),
          qt.speckle(v, 100, 26, 800, 390, 200, "rgba(246,250,255,.78)", 0.7, 2.2, 21),
          drawSnowflake(v, 360, 160, 16, "rgba(255,244,214,.62)"),
          drawSnowflake(v, 470, 220, 11, "rgba(255,255,255,.5)"),
          drawSnowflake(v, 690, 290, 13, "rgba(255,244,214,.55)"));

        (qt.poly(v, [
          [0, 487],
          [112, 399],
          [204, 466],
          [314, 387],
          [448, 502],
          [584, 417],
          [711, 500],
          [827, 390],
          [1000, 495],
          [1000, 700],
          [0, 700],
        ]),
          (v.fillStyle = "#4b6678"),
          v.fill(),
          qt.poly(v, [
            [52, 443],
            [112, 399],
            [158, 433],
            [121, 421],
            [106, 434],
            [92, 420],
          ]),
          (v.fillStyle = "#eaf0f2"),
          v.fill(),
          qt.poly(v, [
            [254, 431],
            [314, 387],
            [370, 436],
            [325, 418],
            [309, 431],
            [293, 416],
          ]),
          v.fill(),
          qt.poly(v, [
            [769, 445],
            [827, 390],
            [900, 440],
            [844, 420],
            [827, 434],
            [813, 420],
          ]),
          v.fill());

        const pine = (x, y, width, height, color) => {
          (v.fillStyle = color);
          for (let b = 0; b < 3; b++) {
            let top = y - height + b * height * 0.22,
              half = width * (0.22 + b * 0.14),
              bottom = top + height * 0.43;
            (v.beginPath(),
              v.moveTo(x, top),
              v.lineTo(x - half, bottom),
              v.lineTo(x - half * 0.62, bottom - height * 0.05),
              v.lineTo(x - half * 0.82, bottom + height * 0.08),
              v.lineTo(x + half * 0.82, bottom + height * 0.08),
              v.lineTo(x + half * 0.62, bottom - height * 0.05),
              v.closePath(),
              v.fill(),
              (v.strokeStyle = "rgba(239,246,247,.72)"),
              (v.lineWidth = Math.max(2, width * 0.035)),
              v.beginPath(),
              v.moveTo(x, top + height * 0.08),
              v.lineTo(x - half * 0.62, bottom - height * 0.05),
              v.moveTo(x, top + height * 0.08),
              v.lineTo(x + half * 0.62, bottom - height * 0.05),
              v.stroke());
          }
        };
        (pine(82, 590, 86, 190, "#244756"),
          pine(180, 552, 68, 148, "#2e5466"),
          pine(286, 576, 54, 118, "#385c6c"),
          pine(738, 566, 58, 128, "#37596a"),
          pine(850, 592, 84, 184, "#254958"),
          pine(950, 560, 62, 138, "#315364"));

        ((v.fillStyle = qt.lg(v, 0, 510, 0, 700, [
          "rgba(244,249,250,.96)",
          "rgba(196,214,220,.98)",
        ])),
          v.beginPath(),
          v.moveTo(0, 572),
          v.bezierCurveTo(170, 530, 260, 598, 430, 560),
          v.bezierCurveTo(610, 520, 760, 600, 1e3, 548),
          v.lineTo(1e3, 700),
          v.lineTo(0, 700),
          v.closePath(),
          v.fill());
      },
      foil(v) {
        or(v, 200, 60, 600, 380, 38, 11);
      },
    });
  ((a.position.z = 0), e.add(a));
  let o = se({
    w: t - 0.16,
    h: n - 0.16,
    anchor: "center",
    thick: 0.7,
    face: 15722454,
    edge: 16183264,
    draw(v, b, S) {
      ((v.fillStyle = "#000"), v.fillRect(0, 0, b, S), v.clearRect(20, 20, b - 40, S - 40));
    },
  });
  ((o.position.z = 0.03), e.add(o));
  let l = (v, b, S, P, B, k, G) => {
    let j = 180 + b,
      K = 820 - b,
      re = 60 + S,
      Z = 560,
      fe = 4,
      Le = k ? j + 60 : j + 6,
      _e = (K - j - (k ? 120 : 12)) / fe,
      Ze = (Ce) => {
        (Ce.moveTo(j, Z),
          k
            ? (Ce.bezierCurveTo(j - b * 0.1, Z - 80, j - b * 0.9, k + 70, j - b * 0.85, k),
              Ce.bezierCurveTo(j - b * 0.6, k - 80, j + 30, re + 60, j + 60, re))
            : Ce.bezierCurveTo(j + 14, Z - 150, j - 10, re + 150, j + 6, re));
        for (let Be = 0; Be < fe; Be++) {
          let O = Le + Be * _e,
            ye = O + _e;
          Ce.bezierCurveTo(O + _e * 0.2, re + 46, ye - _e * 0.2, re + 46, ye, re);
        }
        (k
          ? (Ce.bezierCurveTo(K - 30, re + 60, K + b * 0.6, k - 80, K + b * 0.85, k),
            Ce.bezierCurveTo(K + b * 0.9, k + 70, K + b * 0.1, Z - 80, K, Z))
          : Ce.bezierCurveTo(K + 10, re + 150, K - 14, Z - 150, K, Z),
          Ce.closePath());
      },
      et = (Ce) => {
        (Ce.beginPath(), Ce.rect(0, 0, 1e3, 700), Ze(Ce));
      },
      he = r({
        face: P[0],
        edge: 16183264,
        thick: 0.045,
        draw(Ce) {
          (et(Ce), (Ce.fillStyle = "#000"), Ce.fill("evenodd"));
        },
      });
    ((he.position.z = v), e.add(he));
    let te = (Ce, Be, O, ye, De) => {
      let Pe = r({
        face: O,
        edge: _n(O, 0.55),
        thick: De,
        tol: 0.5,
        draw(ne) {
          (ne.save(),
            et(ne),
            ne.clip("evenodd"),
            (ne.fillStyle = "#000"),
            nu(ne, 40, 960, 0, 600, G, Ce, B, Be),
            ne.restore());
        },
      });
      ((Pe.position.z = v + ye), e.add(Pe));
    };
    return (
      te(0.56, 0, P[1], 0.045, 0.022),
      te(0.2, 0.17, P[2], 0.067, 0.018),
      { l: j, r: K, t: re, n: fe, x0: Le, sw: _e }
    );
  };
  (l(0.13, 165, 30, ["#4a0c18", "#6b1322", "#8a1a2c"], 3, 0, 44),
    l(0.34, 105, 14, ["#6d1120", "#96192a", "#b92a3a"], 5, 0, 50));
  let c = l(0.52, 55, 0, ["#8e1626", "#b72232", "#d8424c"], 8, 330, 56),
    f = r({
      thick: 0.03,
      edge: 16183264,
      res: 1.6,
      draw(v) {
        (v.beginPath(), v.moveTo(120, 8), v.lineTo(880, 8), v.lineTo(850, 96));
        for (let b = 5; b > 0; b--) {
          let S = 150 + b * 140,
            P = S - 140;
          v.bezierCurveTo(S - 26, 150, P + 26, 150, P, 96);
        }
        (v.closePath(),
          (v.fillStyle = "#c42c3a"),
          v.fill(),
          v.save(),
          v.clip(),
          (v.fillStyle = "#9b1c2e"));
        for (let b = 0; b < 5; b++)
          (v.beginPath(), v.ellipse(220 + b * 140, 70, 44, 60, 0, 0, 7), v.fill());
        v.restore();
      },
      foil(v) {
        for (let b = 0; b < 5; b++) jl(v, 150 + b * 140, 96, 290 + b * 140, 96, 54, 16, 12);
      },
    });
  ((f.position.z = 0.625), e.add(f));
  for (let v of [-1, 1]) {
    let b = se({
      w: 1.1,
      h: 0.7,
      res: 3,
      thick: 0.03,
      anchor: "center",
      face: 0,
      mat: di(16769952, 0.26),
      edge: "gilt",
      draw(S) {
        (S.save(),
          v > 0 && (S.translate(110, 0), S.scale(-1, 1)),
          (S.strokeStyle = "#000"),
          (S.lineWidth = 9),
          (S.lineCap = "round"),
          S.beginPath(),
          S.moveTo(8, 14),
          S.quadraticCurveTo(60, 50, 96, 22),
          S.stroke(),
          (S.fillStyle = "#000"),
          qt.ell(S, 88, 44, 9, 20, 0.2),
          S.fill(),
          S.restore());
      },
    });
    (b.position.set(v * 3.02, 0.12, 0.625), e.add(b));
  }
  let h = se({
    w: 2.3,
    h: 2.9,
    res: 2.4,
    thick: 0.035,
    edge: "#fff6e6",
    draw(v) {
      ds.christmasTree(v);
    },
    foil(v) {
      ds.christmasTreeFoil(v);
    },
    gloss(v) {
      ds.christmasTreeGloss(v);
    },
  });
  (h.scale.setScalar(1.08), h.position.set(-0.25, -1.66, 0.24), e.add(h));
  let d = se({
    w: 6.6,
    h: 0.62,
    res: 1.6,
    thick: 0.04,
    edge: "#e8c98f",
    draw(v) {
      (qt.rr(v, 0, 8, 660, 80, 6),
        (v.fillStyle = qt.lg(v, 0, 0, 0, 62, ["#c98a4b", "#8a5326"])),
        v.fill(),
        v.save(),
        v.clip());
      for (let b = 0; b < 16; b++)
        ((v.fillStyle = "rgba(60,25,5,.25)"),
          v.fillRect(b * 44 - 2, 0, 2.5, 90),
          (v.fillStyle = "rgba(255,220,160,.12)"),
          v.fillRect(b * 44 + 2, 0, 12, 90));
      (v.restore(), (v.fillStyle = "#5e0f1c"), v.fillRect(0, 8, 660, 13));
    },
    foil(v) {
      v.fillRect(0, 9, 660, 4);
      for (let b = 0; b < 22; b++) (qt.ell(v, 15 + b * 30, 27, 4.5), v.fill());
    },
  });
  (d.position.set(0, -2.2, 0.44), e.add(d));
  let m = se({
    w: 1.15,
    h: 1.5,
    res: 3,
    thick: 0.03,
    edge: "#fff6e6",
    draw(v) {
      Jl(v, "match");
    },
  });
  (m.scale.setScalar(1.15), m.position.set(1.42, -1.62, 0.25), e.add(m));
  let y = se({
    w: 0.16,
    h: 0.22,
    res: 5,
    thick: 0.015,
    mat: ci(16761950, 4.5),
    edge: ci(16752688, 4),
    face: 0,
    cast: !1,
    draw(v) {
      ds.flame(v, 8, 21, 14);
    },
  });
  (y.position.set(1.42 - 0.455 * 1.15, -1.62 + 1.3 * 1.15, 0.285), e.add(y), (i.matchGlow = y));
  let p = r({
    thick: 0.04,
    face: 15781754,
    mat: di(15913346, 0.24),
    edge: "gilt",
    draw(v) {
      ((v.fillStyle = "#000"),
        v.fillRect(0, 0, 1e3, 700),
        (v.globalCompositeOperation = "destination-out"),
        s(v, 14, 548),
        v.fill());
    },
  });
  ((p.position.z = 0.68), e.add(p));
  // Luxury matte obsidian-black front cover with gold foil filigree, snow-white accents & subtle holly
  let g = r({
    thick: 0.06,
    edge: 0x262023,
    res: 2.2,
    bump: 0.02,
    blur: 3,
    draw(v) {
      ((v.fillStyle = "#141013"),
        v.fillRect(0, 0, 1e3, 700),
        (v.fillStyle = qt.rg(v, 500, 300, 80, 650, [
          "rgba(60,48,54,.44)",
          "rgba(6,4,6,.68)",
        ])),
        v.fillRect(0, 0, 1e3, 700),
        // Subtle holly sprigs (poco verde!) + crisp white & gold ornaments
        drawHolly(v, 108, 128, 1.05, -0.4),
        drawHolly(v, 892, 128, 1.05, 0.4),
        drawBauble(v, 84, 290, 22, "#fbf6ee"),
        drawBauble(v, 916, 290, 22, "#fbf6ee"),
        drawBauble(v, 66, 378, 16, "#e6c26e"),
        drawBauble(v, 934, 378, 16, "#e6c26e"),
        drawCandyCane(v, 60, 446, 0.65, -0.25),
        drawSnowflake(v, 118, 560, 18, "rgba(255,250,245,.88)"),
        drawSnowflake(v, 882, 560, 18, "rgba(255,250,245,.88)"),
        (v.globalCompositeOperation = "destination-out"),
        (v.fillStyle = "#000"),
        s(v, 0, 540),
        v.fill(),
        (v.globalCompositeOperation = "source-over"));
    },
    foil(v) {
      ((v.lineWidth = 4),
        qt.rr(v, 26, 26, 948, 648, 16),
        v.stroke(),
        (v.lineWidth = 2),
        qt.rr(v, 36, 36, 928, 628, 10),
        v.stroke());
      for (let b of [-1, 1]) {
        (v.save(), v.translate(500 + b * 446, 60), v.scale(b, 1), (v.lineWidth = 2.2));
        for (let S = 0; S < 9; S++) {
          let P = Math.PI * 0.5 + (S * Math.PI) / 16;
          (v.beginPath(),
            v.moveTo(0, 0),
            v.lineTo(Math.cos(P) * 118, Math.sin(P) * 118),
            v.stroke());
        }
        for (let S of [40, 80, 118])
          (v.beginPath(), v.arc(0, 0, S, Math.PI * 0.5, Math.PI), v.stroke());
        v.restore();
      }
      // Delicate golden snowflakes along sides
      for (let b of [-1, 1]) {
        drawSnowflake(v, 500 + b * 416, 215, 16, "#f5d77f");
        drawSnowflake(v, 500 + b * 416, 425, 13, "#f5d77f");
        qt.star(v, 500 + b * 416, 330, 13);
        v.fill();
      }
      // Gold title: "FELIZ NAVIDAD" + "ANAHÍ"
      ((v.textAlign = "center"),
        (v.textBaseline = "alphabetic"),
        (v.font = `600 32px ${Pi.serif}`),
        Ht(v, Pn.cover1, 500, 588, 10),
        (v.font = `74px ${Pi.fat}`),
        Ht(v, Pn.cover2, 500, 656, 12));
      for (let b of [-1, 1])
        ((v.lineWidth = 2.5),
          v.beginPath(),
          v.moveTo(500 + b * 225, 578),
          v.lineTo(500 + b * 342, 578),
          v.stroke(),
          qt.star(v, 500 + b * 360, 578, 9),
          v.fill());
    },
    deboss(v) {
      ((v.lineWidth = 8), qt.rr(v, 14, 14, 972, 672, 22), v.stroke());
    },
  });
  ((g.position.z = 0.74), e.add(g));
  let T = [],
    M = [];
  {
    let B = [],
      k = (fe, Le, _e, Ze, et) => {
        let he = 1 - et;
        return [
          he * he * he * fe[0] +
            3 * he * he * et * Le[0] +
            3 * he * et * et * _e[0] +
            et * et * et * Ze[0],
          he * he * he * fe[1] +
            3 * he * he * et * Le[1] +
            3 * he * et * et * _e[1] +
            et * et * et * Ze[1],
        ];
      };
    for (let fe = 0; fe <= 16; fe++) B.push([152, 520 - (285 * fe) / 16]);
    for (let fe = 1; fe <= 30; fe++)
      B.push(k([152, 235], [152, 42], [500 - 348 * 0.55, 22], [500, 22], fe / 30));
    for (let fe = 1; fe <= 30; fe++)
      B.push(k([500, 22], [500 + 348 * 0.55, 22], [848, 42], [848, 235], fe / 30));
    for (let fe = 1; fe <= 16; fe++) B.push([848, 235 + (285 * fe) / 16]);
    let G = 0;
    for (let fe = 1; fe < B.length; fe++)
      G += Math.hypot(B[fe][0] - B[fe - 1][0], B[fe][1] - B[fe - 1][1]);
    let j = 40,
      K = G / j,
      re = 0,
      Z = 0;
    for (let fe = 1; fe < B.length; fe++) {
      let Le = Math.hypot(B[fe][0] - B[fe - 1][0], B[fe][1] - B[fe - 1][1]);
      for (; re + Le >= Z && M.length <= j; ) {
        let _e = (Z - re) / Le;
        (M.push([
          B[fe - 1][0] + (B[fe][0] - B[fe - 1][0]) * _e,
          B[fe - 1][1] + (B[fe][1] - B[fe - 1][1]) * _e,
        ]),
          (Z += K));
      }
      re += Le;
    }
  }
  let x = di(14266970, 0.35);
  M.forEach((v, b) => {
    if (Math.abs(v[0] - 500) < 135 && v[1] < 60) return;
    let S = Dn(0.078, x);
    ((S.scale.z = 0.028),
      S.position.set(v[0] / 100 - 5, 3.5 - v[1] / 100, 0.802),
      (S.castShadow = !0),
      e.add(S));
    let P = Dn(0.05, Pr[b % 3]);
    (P.position.set(v[0] / 100 - 5, 3.5 - v[1] / 100, 0.835), e.add(P), T.push(P));
  });
  // Ribbon crest badge: "PARA ANAHÍ"
  let D = se({
    w: 2.6,
    h: 0.46,
    res: 3,
    thick: 0.035,
    anchor: "center",
    edge: "#fff6e6",
    draw(v) {
      ((v.fillStyle = qi.cream),
        qt.poly(v, [
          [0, 23],
          [16, 2],
          [244, 2],
          [260, 23],
          [244, 44],
          [16, 44],
        ]),
        v.fill(),
        (v.fillStyle = "#8a1829"),
        (v.font = `700 18px ${Pi.serif}`),
        (v.textAlign = "center"),
        (v.textBaseline = "middle"),
        Ht(v, Pn.coverTop, 130, 24, 3.6));
    },
    foil(v) {
      ((v.lineWidth = 1.6),
        qt.poly(v, [
          [7, 23],
          [19, 6.5],
          [241, 6.5],
          [253, 23],
          [241, 39.5],
          [19, 39.5],
        ]),
        v.stroke());
    },
  });
  (D.position.set(0, 3.5 - 0.3, 0.84), e.add(D));
  // Gift ticket tag: "NOCHEBUENA / CON AMOR / PAZ · AMOR · MAGIA"
  let R = se({
    w: 2.5,
    h: 1.15,
    res: 3,
    thick: 0.035,
    anchor: "center",
    edge: "#fff9ea",
    bump: 0.02,
    draw(v) {
      ((v.fillStyle = "#f6ead0"),
        v.beginPath(),
        v.moveTo(8, 0),
        v.lineTo(242, 0),
        v.arc(250, 0, 8, Math.PI, Math.PI / 2, !0),
        v.lineTo(250, 107),
        v.arc(250, 115, 8, -Math.PI / 2, Math.PI, !0),
        v.lineTo(8, 115),
        v.arc(0, 115, 8, 0, -Math.PI / 2, !0),
        v.lineTo(0, 8),
        v.arc(0, 0, 8, Math.PI / 2, 0, !0),
        v.fill(),
        (v.globalCompositeOperation = "destination-out"));
      for (let b = 0; b < 9; b++) (qt.ell(v, 62, 8 + b * 12.4, 2.6), v.fill());
      ((v.globalCompositeOperation = "source-over"),
        (v.fillStyle = "#8a1829"),
        (v.textAlign = "center"),
        (v.textBaseline = "middle"),
        (v.font = `700 20px ${Pi.serif}`),
        Ht(v, Pn.ticket1, 157, 34, 2),
        (v.fillStyle = "#16332c"),
        (v.font = `600 13px ${Pi.sans}`),
        Ht(v, Pn.ticket2, 157, 62, 2.6),
        (v.font = `500 8.5px ${Pi.sans}`),
        Ht(v, Pn.ticket3, 157, 87, 1.4),
        v.save(),
        v.translate(31, 58),
        v.rotate(-Math.PI / 2),
        (v.font = `600 9px ${Pi.sans}`),
        (v.fillStyle = "#8a1829"),
        Ht(v, "25 DIC", 0, 0, 2.4),
        v.restore(),
        (v.strokeStyle = "#8a1829"),
        (v.lineWidth = 1.4),
        qt.rr(v, 72, 9, 170, 97, 5),
        v.stroke());
    },
    foil(v) {
      (v.fillRect(100, 48.5, 114, 1.4),
        v.fillRect(100, 73.5, 114, 1.4),
        qt.star(v, 157, 101, 5),
        v.fill());
    },
  });
  (R.position.set(3.72, -1.2, 0.84), (R.rotation.z = 0.28), e.add(R));
  let C = Dn(0.07, ei({ color: 13120058, rough: 0.25, clearcoat: 1, sheen: 0 }));
  (C.position.set(3.05, -0.95, 0.9), (C.castShadow = !0), e.add(C));
  for (let [v, b, S, P] of [
    [-4.2, 1.1, 0.28, 0.2],
    [4.25, 1.3, 0.22, -0.3],
    [-4.22, -1.6, 0.2, -0.15],
  ]) {
    let B = se({
      w: S * 2.1,
      h: S * 2.1,
      res: 3,
      thick: 0.03,
      anchor: "center",
      mat: di(16773316, 0.22),
      edge: "gilt",
      face: 0,
      draw(k, G, j) {
        ((k.fillStyle = "#000"), qt.star(k, G / 2, j / 2, S * 100, S * 46), k.fill());
      },
    });
    (B.position.set(v, b, 0.82), (B.rotation.z = P), e.add(B));
  }
  i.coverBulbs = T;
}
