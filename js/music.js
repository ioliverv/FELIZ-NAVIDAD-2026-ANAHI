(() => {
  const audio = document.getElementById("bg-music");
  const btn = document.getElementById("music-toggle");
  if (!audio) return;

  const TARGET_VOLUME = 0.5;
  const FADE_IN_MS = 1600;
  const FADE_OUT_MS = 320;

  let userPaused = false;
  let fadeFrame = 0;

  const setVolumeSafe = (value) => {
    try {
      audio.volume = Math.max(0, Math.min(1, value));
    } catch {
      /* iOS Safari treats HTMLAudioElement.volume as read-only */
    }
  };

  const cancelFade = () => {
    if (fadeFrame) {
      cancelAnimationFrame(fadeFrame);
      fadeFrame = 0;
    }
  };

  const fadeTo = (target, duration, onDone) => {
    cancelFade();
    if (document.hidden) {
      setVolumeSafe(target);
      if (onDone) onDone();
      return;
    }
    const start = performance.now();
    const from = Number.isFinite(audio.volume) ? audio.volume : target;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVolumeSafe(from + (target - from) * eased);
      if (t < 1) {
        fadeFrame = requestAnimationFrame(step);
      } else {
        fadeFrame = 0;
        if (onDone) onDone();
      }
    };
    fadeFrame = requestAnimationFrame(step);
  };

  const syncButton = () => {
    if (!btn) return;
    const playing = !audio.paused && !audio.ended;
    btn.classList.toggle("playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
    btn.setAttribute("title", playing ? "Pausar música" : "Reproducir música");
    const label = btn.querySelector(".music-lbl");
    if (label) label.textContent = playing ? "Música" : "Pausada";
  };

  const removeGestureListeners = () => {
    document.removeEventListener("pointerdown", onFirstGesture, true);
    document.removeEventListener("keydown", onFirstGesture, true);
    document.removeEventListener("touchend", onFirstGesture, true);
  };

  const startPlayback = (fromGesture = false) => {
    if (userPaused) return;
    if (!audio.paused) {
      removeGestureListeners();
      syncButton();
      return;
    }
    if (fromGesture && audio.currentTime === 0) {
      setVolumeSafe(0.02);
    } else if (audio.currentTime === 0) {
      setVolumeSafe(0.02);
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          removeGestureListeners();
          syncButton();
          fadeTo(TARGET_VOLUME, FADE_IN_MS);
        })
        .catch(() => {
          syncButton();
        });
    } else {
      syncButton();
      fadeTo(TARGET_VOLUME, FADE_IN_MS);
    }
  };

  function onFirstGesture(event) {
    if (btn && btn.contains(event.target)) return;
    startPlayback(true);
  }

  audio.addEventListener("play", syncButton);
  audio.addEventListener("pause", syncButton);
  audio.addEventListener("ended", syncButton);

  if (btn) {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      if (!audio.paused) {
        userPaused = true;
        fadeTo(0, FADE_OUT_MS, () => {
          audio.pause();
          syncButton();
        });
      } else {
        userPaused = false;
        setVolumeSafe(0.05);
        startPlayback(true);
      }
    });
  }

  const enterBtn = document.getElementById("load-enter");
  if (enterBtn) {
    enterBtn.addEventListener(
      "click",
      () => {
        if (!userPaused) startPlayback(true);
      },
      { capture: true },
    );
  }

  document.addEventListener("pointerdown", onFirstGesture, { capture: true, passive: true });
  document.addEventListener("keydown", onFirstGesture, { capture: true, passive: true });
  document.addEventListener("touchend", onFirstGesture, { capture: true, passive: true });

  syncButton();
  startPlayback(false);
})();
