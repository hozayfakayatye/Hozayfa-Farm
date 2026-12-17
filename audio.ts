/**
 * Tiny synthesized soundscape (no audio files): a tractor engine rumble + soft wind.
 * Muted by default; only starts after the visitor clicks the sound toggle (a user gesture).
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let engine: OscillatorNode | null = null;
let engineGain: GainNode | null = null;
let engineFilter: BiquadFilterNode | null = null;
let on = false;

function init() {
  if (ctx) return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // engine
  engine = ctx.createOscillator();
  engine.type = "sawtooth";
  engine.frequency.value = 40;
  engineFilter = ctx.createBiquadFilter();
  engineFilter.type = "lowpass";
  engineFilter.frequency.value = 220;
  engineGain = ctx.createGain();
  engineGain.gain.value = 0.08;
  engine.connect(engineFilter).connect(engineGain).connect(master);
  engine.start();

  // wind: looped filtered noise
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  noise.loop = true;
  const nf = ctx.createBiquadFilter();
  nf.type = "lowpass";
  nf.frequency.value = 500;
  const ng = ctx.createGain();
  ng.gain.value = 0.035;
  noise.connect(nf).connect(ng).connect(master);
  noise.start();
}

export function setSound(enabled: boolean) {
  on = enabled;
  if (enabled) {
    init();
    if (!ctx || !master) return;
    void ctx.resume();
    master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.15);
  } else if (ctx && master) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.1);
  }
}

export function updateEngine(speed: number) {
  if (!on || !ctx || !engine || !engineGain || !engineFilter) return;
  const s = Math.min(Math.abs(speed) / 16, 1);
  const t = ctx.currentTime;
  engine.frequency.setTargetAtTime(38 + s * 62, t, 0.12);
  engineFilter.frequency.setTargetAtTime(200 + s * 380, t, 0.12);
  engineGain.gain.setTargetAtTime(0.07 + s * 0.06, t, 0.12);
}
