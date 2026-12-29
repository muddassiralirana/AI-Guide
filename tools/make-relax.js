const fs = require('fs');
const path = require('path');

const sr = 44100;
const loop = 40;
const fade = 2.4;
const seconds = loop + fade;
const n = Math.floor(sr * seconds);
const left = new Float64Array(n);
const right = new Float64Array(n);

const chords = [
  [174.61, 220.00, 261.63, 329.63],
  [196.00, 246.94, 293.66, 392.00],
  [164.81, 207.65, 246.94, 329.63],
  [146.83, 174.61, 220.00, 293.66],
  [174.61, 220.00, 261.63, 349.23],
  [130.81, 164.81, 196.00, 261.63],
  [146.83, 185.00, 220.00, 277.18],
  [174.61, 207.65, 261.63, 329.63]
];
const melody = [329.63, 392.00, 349.23, 293.66, 261.63, 329.63, 392.00, 440.00, 349.23, 293.66];

function env(t, a, d, s, r, len) {
  if (t < 0) return 0;
  if (t < a) return t / a;
  if (t < a + d) return 1 - (1 - s) * ((t - a) / d);
  if (t < len - r) return s;
  if (t < len) return s * ((len - t) / r);
  return 0;
}

let noise = 0;
for (let i = 0; i < n; i++) {
  const t = i / sr;
  const barLen = 5;
  const bar = Math.floor(t / barLen) % chords.length;
  const local = t % barLen;
  const chord = chords[bar];
  let l = 0;
  let r = 0;

  for (let k = 0; k < chord.length; k++) {
    const f = chord[k];
    const amp = 0.07 * env(local, 1.4, 0.9, 0.78, 1.5, barLen);
    const drift = 1 + 0.0014 * Math.sin(t * 0.19 + k * 1.7);
    const a = Math.sin(2 * Math.PI * f * drift * t);
    const b = Math.sin(2 * Math.PI * f * 1.0031 * t + 0.55);
    const pan = 0.28 + 0.44 * (k / 3);
    l += amp * (a * (1 - pan) + 0.62 * b * (1 - pan));
    r += amp * (a * pan + 0.62 * b * pan);
  }

  const bass = chord[0] / 2;
  const bassAmp = 0.11 * env(local, 1.1, 0.7, 0.82, 1.3, barLen);
  const bassWave = Math.sin(2 * Math.PI * bass * t) + 0.18 * Math.sin(4 * Math.PI * bass * t);
  l += bassAmp * bassWave;
  r += bassAmp * bassWave;

  const step = 2.5;
  const mi = Math.floor(t / step);
  const mt = t % step;
  const mf = melody[mi % melody.length];
  const mAmp = 0.055 * env(mt, 0.08, 0.7, 0.18, 1.4, step);
  const mWave = Math.sin(2 * Math.PI * mf * t) + 0.22 * Math.sin(4 * Math.PI * mf * t);
  l += mAmp * mWave * 0.72;
  r += mAmp * mWave;

  const shimmer = 0.016 * Math.sin(2 * Math.PI * chord[3] * 2 * t + Math.sin(t * 0.27)) * (0.45 + 0.55 * Math.sin(t * 0.17));
  l += shimmer * 0.65;
  r += shimmer;

  noise = noise * 0.97 + (Math.random() * 2 - 1) * 0.03;
  const air = noise * 0.045 * (0.5 + 0.5 * Math.sin(t * 0.11));
  l += air;
  r += air * 0.92;

  left[i] = l;
  right[i] = r;
}

const delayL = Math.floor(sr * 0.41);
const delayR = Math.floor(sr * 0.53);
for (let i = Math.max(delayL, delayR); i < n; i++) {
  left[i] += right[i - delayL] * 0.22 + left[i - delayR] * 0.12;
  right[i] += left[i - delayR] * 0.22 + right[i - delayL] * 0.12;
}

const loopN = Math.floor(sr * loop);
const fadeN = Math.floor(sr * fade);
const outL = new Float64Array(loopN);
const outR = new Float64Array(loopN);
for (let i = 0; i < loopN; i++) {
  outL[i] = left[i];
  outR[i] = right[i];
}
for (let i = 0; i < fadeN; i++) {
  const k = i / fadeN;
  outL[i] = left[i] * k + left[loopN + i] * (1 - k);
  outR[i] = right[i] * k + right[loopN + i] * (1 - k);
}

let peak = 0;
for (let i = 0; i < loopN; i++) {
  peak = Math.max(peak, Math.abs(outL[i]), Math.abs(outR[i]));
}
const gain = 0.78 / peak;

const dataSize = loopN * 4;
const buf = Buffer.alloc(44 + dataSize);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataSize, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(sr, 24);
buf.writeUInt32LE(sr * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataSize, 40);

let sum = 0;
for (let i = 0; i < loopN; i++) {
  const L = Math.tanh(outL[i] * gain);
  const R = Math.tanh(outR[i] * gain);
  sum += L * L + R * R;
  buf.writeInt16LE((Math.max(-1, Math.min(1, L)) * 32767) | 0, 44 + i * 4);
  buf.writeInt16LE((Math.max(-1, Math.min(1, R)) * 32767) | 0, 46 + i * 4);
}

const out = path.join(__dirname, '..', 'assets', 'relax.wav');
fs.writeFileSync(out, buf);
console.log({
  file: out,
  seconds: loop,
  bytes: buf.length,
  rms: Math.sqrt(sum / (loopN * 2))
});
