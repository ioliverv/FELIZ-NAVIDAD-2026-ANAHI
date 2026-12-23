(() => {
  const canvas = document.getElementById("snow");
  const context = canvas && canvas.getContext("2d");
  if (!canvas || !context) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let frame = 0;
  let lastDraw = 0;
  let previousTime = performance.now();
  let particles = [];
  let bokeh = [];

  function isChristmasTheme() {
    return !window.__design || window.__design === "birthday";
  }

  function makeParticle() {
    const depth = Math.random();
    const roll = Math.random();
    let kind = "snow";
    if (roll > 0.78) kind = "crystal";
    else if (roll > 0.56) kind = "star";
    else if (roll > 0.44) kind = "golddot";

    return {
      kind,
      x: Math.random() * width,
      y: Math.random() * height,
      radius:
        kind === "crystal"
          ? 4.6 + depth * 6.2
          : kind === "star"
            ? 3.2 + depth * 4.8
            : kind === "golddot"
              ? 1.5 + depth * 2.4
              : 1.4 + depth * 3.1,
      speed: 14 + depth * 26,
      drift: (Math.random() - 0.5) * (12 + depth * 18),
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.9,
      opacity:
        kind === "crystal"
          ? 0.45 + depth * 0.4
          : kind === "star"
            ? 0.5 + depth * 0.42
            : kind === "golddot"
              ? 0.42 + depth * 0.45
              : 0.36 + depth * 0.48,
    };
  }

  function makeBokeh() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: 36 + Math.random() * 68,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.45,
      gold: Math.random() < 0.55,
      alpha: 0.05 + Math.random() * 0.08,
    };
  }

  function drawCrystal(x, y, r, angle, alpha) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.strokeStyle = `rgba(255, 250, 244, ${alpha})`;
    context.lineWidth = Math.max(0.95, r * 0.13);
    context.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      context.rotate(Math.PI / 3);
      context.beginPath();
      context.moveTo(0, 0);
      context.lineTo(0, -r);
      context.moveTo(-r * 0.26, -r * 0.58);
      context.lineTo(0, -r * 0.42);
      context.lineTo(r * 0.26, -r * 0.58);
      context.stroke();
    }
    context.restore();
  }

  function drawStar(x, y, r, angle, alpha) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    // Warm soft halo
    const grad = context.createRadialGradient(0, 0, 0, 0, 0, r * 1.9);
    grad.addColorStop(0, `rgba(255, 232, 158, ${alpha * 0.65})`);
    grad.addColorStop(1, "rgba(255, 210, 120, 0)");
    context.fillStyle = grad;
    context.beginPath();
    context.arc(0, 0, r * 1.9, 0, Math.PI * 2);
    context.fill();
    // Crisp 4-point star
    context.fillStyle = `rgba(255, 244, 200, ${alpha})`;
    context.beginPath();
    context.moveTo(0, -r);
    context.quadraticCurveTo(0, 0, r, 0);
    context.quadraticCurveTo(0, 0, 0, r);
    context.quadraticCurveTo(0, 0, -r, 0);
    context.quadraticCurveTo(0, 0, 0, -r);
    context.closePath();
    context.fill();
    context.restore();
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(110, Math.max(54, Math.round((width * height) / 12000)));
    particles = Array.from({ length: count }, makeParticle);
    bokeh = Array.from({ length: Math.min(10, Math.max(6, Math.round(width / 160))) }, makeBokeh);
    previousTime = performance.now();
    lastDraw = previousTime;
    draw(previousTime);
  }

  function draw(time = 0) {
    if (!isChristmasTheme()) {
      canvas.hidden = true;
      context.clearRect(0, 0, width, height);
      return;
    }
    canvas.hidden = false;
    context.clearRect(0, 0, width, height);

    const delta = Math.min(Math.max((time - previousTime) / 1000, 0), 0.05);
    previousTime = time;
    const seconds = time / 1000;

    // Soft ambient warm bokeh glows drifting subtly at edges
    for (const b of bokeh) {
      const ex = (b.x - width / 2) / Math.max(width * 0.38, 1);
      const ey = (b.y - height / 2) / Math.max(height * 0.36, 1);
      const edge = Math.max(0, Math.min(1, (Math.hypot(ex, ey) - 0.55) / 0.5));
      if (edge <= 0.02) continue;
      const pulse = 0.65 + 0.35 * Math.sin(seconds * b.speed + b.phase);
      const a = b.alpha * edge * pulse;
      const g = context.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      if (b.gold) {
        g.addColorStop(0, `rgba(255, 224, 146, ${a})`);
        g.addColorStop(1, "rgba(255, 210, 120, 0)");
      } else {
        g.addColorStop(0, `rgba(255, 248, 242, ${a})`);
        g.addColorStop(1, "rgba(255, 248, 242, 0)");
      }
      context.fillStyle = g;
      context.beginPath();
      context.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      context.fill();
    }

    for (const p of particles) {
      const x = p.x + Math.sin(seconds * 0.52 + p.phase) * p.drift;
      const ex = (x - width / 2) / Math.max(width * 0.36, 1);
      const ey = (p.y - height / 2) / Math.max(height * 0.34, 1);
      const edgeFade = Math.max(0.24, Math.min(1, (Math.hypot(ex, ey) - 0.48) / 0.55));
      const twinkle = 0.65 + 0.35 * Math.sin(seconds * 2.4 + p.phase);
      const alpha = p.opacity * edgeFade * twinkle;

      if (alpha > 0.03) {
        if (p.kind === "crystal") {
          drawCrystal(x, p.y, p.radius, seconds * p.spin + p.phase, alpha);
        } else if (p.kind === "star") {
          drawStar(x, p.y, p.radius, seconds * p.spin * 0.45, alpha);
        } else if (p.kind === "golddot") {
          context.beginPath();
          context.arc(x, p.y, p.radius, 0, Math.PI * 2);
          context.fillStyle = `rgba(255, 226, 150, ${alpha})`;
          context.fill();
        } else {
          context.beginPath();
          context.arc(x, p.y, p.radius, 0, Math.PI * 2);
          context.fillStyle = `rgba(255, 252, 248, ${alpha})`;
          context.fill();
        }
      }

      if (!reducedMotion.matches) {
        p.y += p.speed * delta;
        p.x += p.drift * delta * 0.22;
        if (p.y - p.radius > height + 10) {
          p.y = -p.radius - 8;
          p.x = Math.random() * width;
        }
        if (p.x < -p.radius - 12) p.x = width + p.radius + 8;
        if (p.x > width + p.radius + 12) p.x = -p.radius - 8;
      }
    }
  }

  function animate(time) {
    frame = 0;
    if (document.body.classList.contains("ready")) {
      if (time - lastDraw >= 1000 / 32) {
        lastDraw = time;
        draw(time);
      }
    } else {
      previousTime = time;
    }
    if (!reducedMotion.matches && !document.hidden && isChristmasTheme()) {
      frame = requestAnimationFrame(animate);
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function start() {
    if (!reducedMotion.matches && !document.hidden && !frame) {
      previousTime = performance.now();
      frame = requestAnimationFrame(animate);
    } else {
      draw(performance.now());
    }
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reducedMotion.addEventListener?.("change", start);
  resize();
  start();
})();
