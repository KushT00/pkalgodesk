/**
 * PK AlgoDesk — Pure Web Audio API Tactile Micro-Sound Engine
 * Zero external audio files. Ultra-quiet, hardware-detent inspired UI cues.
 * Respects localStorage('pk-sound') === 'off' and browser autoplay policies gracefully.
 */

let ctx: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem('pk-sound') !== 'off';
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('pk-sound', on ? 'on' : 'off');
  } catch {}
  window.dispatchEvent(new CustomEvent('pk-sound-change', { detail: { enabled: on } }));
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!isSoundEnabled()) return null;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  } catch {
    return null;
  }
}

/** Crisp mechanical detent click for pills, tabs & route chips */
export function playTick() {
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.022);
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.028);
  } catch {}
}

/** Soft warm harmonic ping for theme flips, ⌘K open & route copy */
export function playChime() {
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    [587.33, 880].forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      gain.gain.setValueAtTime(0.028, now + i * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.19);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.2);
    });
  } catch {}
}

/** Tactile low sub-pulse for 3D node / slab interactions */
export function playPulse() {
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.075);
    gain.gain.setValueAtTime(0.042, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch {}
}

/** Ascending clean confirmation chord for forms & waitlist */
export function playConfirm() {
  const c = getCtx();
  if (!c) return;
  try {
    const now = c.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      gain.gain.setValueAtTime(0.026, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.24);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.25);
    });
  } catch {}
}
