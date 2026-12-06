// Mara and the Moonlight Loaf — all sound is synthesized with WebAudio; no audio files.
let ctx = null;
let soundOn = true;
let padNodes = null;

export function setSoundOn(on) {
  soundOn = on;
  if (!on) stopPad();
}

function audioCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', vol = 0.15, when = 0) {
  if (!soundOn) return;
  const ac = audioCtx();
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, filterFreq, vol = 0.2) {
  if (!soundOn) return;
  const ac = audioCtx();
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = filterFreq;
  const gain = ac.createGain();
  gain.gain.value = vol;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start();
}

export function playClick() { tone(660, 0.07, 'triangle', 0.12); }
export function playPickup() { tone(523, 0.12, 'sine', 0.16); tone(784, 0.18, 'sine', 0.16, 0.09); }
export function playError() { tone(180, 0.16, 'square', 0.07); tone(140, 0.2, 'square', 0.06, 0.1); }
export function playMoon() { tone(880, 0.5, 'sine', 0.08); tone(1318, 0.7, 'sine', 0.06, 0.15); }
export function playWhoosh() { noiseBurst(0.7, 900, 0.25); tone(220, 0.5, 'sawtooth', 0.05); }
export function playPurr() { tone(90, 0.5, 'sine', 0.14); tone(95, 0.5, 'sine', 0.1, 0.18); }
export function playBake() { tone(392, 0.15, 'triangle', 0.12); tone(494, 0.15, 'triangle', 0.12, 0.12); tone(587, 0.25, 'triangle', 0.12, 0.24); }
export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.5, 'triangle', 0.14, i * 0.13));
}

// A soft two-note night pad, started on the first click, stopped when sound is off.
export function startPad() {
  if (!soundOn || padNodes) return;
  try {
    const ac = audioCtx();
    const gain = ac.createGain();
    gain.gain.value = 0.035;
    gain.connect(ac.destination);
    const o1 = ac.createOscillator(); o1.type = 'sine'; o1.frequency.value = 220;
    const o2 = ac.createOscillator(); o2.type = 'sine'; o2.frequency.value = 329.63;
    const lfo = ac.createOscillator(); lfo.frequency.value = 0.08;
    const lfoGain = ac.createGain(); lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain).connect(gain.gain);
    o1.connect(gain); o2.connect(gain);
    o1.start(); o2.start(); lfo.start();
    padNodes = { o1, o2, lfo, gain };
  } catch { /* audio is decoration; never break the game */ }
}

export function stopPad() {
  if (!padNodes) return;
  try { padNodes.o1.stop(); padNodes.o2.stop(); padNodes.lfo.stop(); padNodes.gain.disconnect(); } catch { /* ignore */ }
  padNodes = null;
}
