// מנוע צלילים פשוט מבוסס Web Audio API (ללא קבצי שמע חיצוניים)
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

  function playTone(freq, duration = 0.14, type = "sine", volume = 0.12, delay = 0) {
    if (!enabled) return;
    const audio = ensureContext();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled() {
      return enabled;
    },
    setEnabled(value) {
      enabled = Boolean(value);
    },
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    success() {
      playTone(523.25, 0.12, "triangle", 0.14, 0);
      playTone(659.25, 0.16, "triangle", 0.14, 0.09);
    },
    error() {
      playTone(220, 0.18, "sawtooth", 0.08, 0);
    },
    click() {
      playTone(420, 0.05, "sine", 0.06, 0);
    }
  };
})();
