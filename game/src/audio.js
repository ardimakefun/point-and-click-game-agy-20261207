export function createAudioEngine(getMuted) {
  let ctx = null;

  function ensureCtx() {
    if (getMuted()) return null;
    if (!ctx && typeof window !== 'undefined') {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) ctx = new Ctor();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur, type = 'triangle', gainVal = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    playClick() {
      tone(520, 0.06, 'triangle', 0.05);
    },
    playStep() {
      tone(165, 0.05, 'sine', 0.04);
    },
    playDoor() {
      tone(220, 0.09, 'triangle', 0.06, 0);
      tone(294, 0.11, 'triangle', 0.05, 0.05);
    },
    playPickup() {
      tone(587.33, 0.09, 'triangle', 0.07, 0);
      tone(880, 0.14, 'sine', 0.06, 0.06);
    },
    playRpmShift(rpm) {
      const root = rpm === 33 ? 220 : rpm === 45 ? 293.66 : 349.23;
      tone(root, 0.22, 'triangle', 0.07, 0);
      tone(root * 1.25, 0.24, 'sine', 0.05, 0.04);
      tone(root * 1.5, 0.28, 'sine', 0.05, 0.08);
    },
    playCombine() {
      tone(392, 0.14, 'triangle', 0.07, 0);
      tone(493.88, 0.14, 'triangle', 0.07, 0.06);
      tone(587.33, 0.24, 'sine', 0.08, 0.12);
    },
    playTrackCut() {
      tone(293.66, 0.24, 'triangle', 0.08, 0);
      tone(369.99, 0.24, 'triangle', 0.07, 0.07);
      tone(440, 0.28, 'sine', 0.07, 0.14);
      tone(587.33, 0.36, 'sine', 0.08, 0.21);
    },
    playFinale() {
      const chord = [293.66, 369.99, 440, 523.25, 659.25];
      chord.forEach((f, idx) => tone(f, 0.65, idx % 2 === 0 ? 'triangle' : 'sine', 0.07, idx * 0.07));
    },
  };
}
