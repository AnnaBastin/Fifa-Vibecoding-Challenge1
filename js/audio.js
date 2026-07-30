/**
 * ============================================================================
 * AUDIO — synthesized sound effects via the Web Audio API
 * ============================================================================
 * No external audio files are used (avoids broken <audio src> links and
 * keeps the project dependency-free). Every sound is generated in-browser
 * from oscillators and noise buffers. All effects respect a mute flag that
 * persists to localStorage, and the AudioContext is only created after a
 * user gesture (required by browser autoplay policy).
 * ============================================================================
 */

const WCAudio = (() => {
  let ctx = null;
  let muted = false;

  try {
    muted = localStorage.getItem("wc26_muted") === "1";
  } catch {
    muted = false;
  }

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone({ freq = 440, duration = 0.15, type = "sine", startGain = 0.2, delay = 0 }) {
    const c = ensureContext();
    if (!c || muted) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(0, c.currentTime + delay);
    gain.gain.linearRampToValueAtTime(startGain, c.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration);
    osc.connect(gain).connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration + 0.02);
  }

  function sweep({ from = 300, to = 900, duration = 0.3, type = "triangle", startGain = 0.18, delay = 0 }) {
    const c = ensureContext();
    if (!c || muted) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, c.currentTime + delay);
    osc.frequency.exponentialRampToValueAtTime(to, c.currentTime + delay + duration);
    gain.gain.setValueAtTime(0, c.currentTime + delay);
    gain.gain.linearRampToValueAtTime(startGain, c.currentTime + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration + 0.05);
    osc.connect(gain).connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration + 0.08);
  }

  function noiseBurst({ duration = 0.25, startGain = 0.12, delay = 0, filterFreq = 2000 }) {
    const c = ensureContext();
    if (!c || muted) return;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    const gain = c.createGain();
    gain.gain.setValueAtTime(0, c.currentTime + delay);
    gain.gain.linearRampToValueAtTime(startGain, c.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + delay + duration);
    src.connect(filter).connect(gain).connect(c.destination);
    src.start(c.currentTime + delay);
  }

  return {
    /** Call once on the first user gesture (e.g. "Start Challenge" click). */
    unlock() {
      ensureContext();
    },
    isMuted() {
      return muted;
    },
    setMuted(value) {
      muted = !!value;
      try {
        localStorage.setItem("wc26_muted", muted ? "1" : "0");
      } catch {}
    },
    toggleMuted() {
      this.setMuted(!muted);
      return muted;
    },
    /** Soft UI tap — card focus/select. */
    click() {
      tone({ freq: 720, duration: 0.06, type: "square", startGain: 0.08 });
    },
    /** Correct prediction — bright rising chime + a little "goal" flourish on streaks. */
    correct(streak = 0) {
      sweep({ from: 520, to: 1040, duration: 0.22, type: "triangle", startGain: 0.16 });
      tone({ freq: 1240, duration: 0.18, type: "sine", startGain: 0.12, delay: 0.14 });
      if (streak >= 2) {
        tone({ freq: 1560, duration: 0.16, type: "sine", startGain: 0.1, delay: 0.26 });
      }
    },
    /** Wrong prediction — a short referee-whistle-like descending buzz + thud. */
    wrong() {
      sweep({ from: 1400, to: 260, duration: 0.35, type: "sawtooth", startGain: 0.14 });
      noiseBurst({ duration: 0.18, startGain: 0.1, delay: 0.05, filterFreq: 400 });
    },
    /** Full-time whistle — two short blasts + one long one, for the win screen. */
    finalWhistle() {
      tone({ freq: 1800, duration: 0.14, type: "square", startGain: 0.14, delay: 0 });
      tone({ freq: 1800, duration: 0.14, type: "square", startGain: 0.14, delay: 0.22 });
      tone({ freq: 1800, duration: 0.5, type: "square", startGain: 0.14, delay: 0.46 });
    },
    /** Crowd-ish shimmer for a new high score. */
    fanfare() {
      [0, 0.09, 0.18, 0.3].forEach((delay, i) => {
        tone({ freq: 660 + i * 220, duration: 0.28, type: "triangle", startGain: 0.12, delay });
      });
    },
  };
})();

if (typeof window !== "undefined") {
  window.WCAudio = WCAudio;
}
