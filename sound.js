// אפקטים קוליים למשחק ההרפתקאות (Web Audio API ללא קבצי שמע חיצוניים)
window.SoundFX = (() => {
  let enabled = true;
  let ctx = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.14, type = "sine", volume = 0.12, delay = 0, slideTo = null) {
    if (!enabled) return;
    const audio = ensureContext();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() { return enabled; },
    setEnabled(val) { enabled = Boolean(val); },
    toggle() {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    click() {
      tone(480, 0.06, "triangle", 0.07, 0, 560);
    },
    hop() {
      tone(340, 0.12, "sine", 0.1, 0, 620);
    },
    success(streak = 1) {
      const boost = Math.min(streak - 1, 5) * 45;
      tone(523.25 + boost, 0.11, "triangle", 0.14, 0);
      tone(659.25 + boost, 0.15, "triangle", 0.14, 0.08);
    },
    error() {
      tone(230, 0.16, "sawtooth", 0.08, 0, 160);
    },
    coin() {
      tone(880, 0.08, "sine", 0.12, 0);
      tone(1174.66, 0.14, "sine", 0.12, 0.07);
    },
    buy() {
      tone(523.25, 0.09, "triangle", 0.13, 0);
      tone(659.25, 0.09, "triangle", 0.13, 0.08);
      tone(783.99, 0.09, "triangle", 0.13, 0.16);
      tone(1046.5, 0.22, "triangle", 0.15, 0.24);
    },
    win() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => tone(n, 0.18, "triangle", 0.14, idx * 0.1));
    },
    whoosh() {
      tone(240, 0.35, "sine", 0.09, 0, 640);
      tone(640, 0.35, "sine", 0.07, 0.32, 320);
    }
  };
})();
