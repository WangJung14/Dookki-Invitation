// Web Audio API Sound Synthesizer for premium, low-latency UI sound effects.

let audioCtx: AudioContext | null = null;

export const initAudioContext = () => {
  if (typeof window !== 'undefined' && !audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

// 1. Premium Paper Rustle / Opening Sound
export const playPaperSound = () => {
  const ctx = initAudioContext();
  if (!ctx) return;

  const duration = 0.5;
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Fill buffer with white noise
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  // Create noise source
  const noiseNode = ctx.createBufferSource();
  noiseNode.buffer = buffer;

  // Filter noise to sound like paper rustling (bandpass + sweep)
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 3.0;
  filter.frequency.setValueAtTime(800, ctx.currentTime);
  // Sweep frequency down to simulate unfolding paper
  filter.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + duration);

  // Gain envelope
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.05, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  // Connect nodes
  noiseNode.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noiseNode.start();
};

// 2. High-Quality UI Click Sound
export const playClickSound = () => {
  const ctx = initAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, ctx.currentTime);
  // Pitch slide down for a organic woody click
  osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.08);

  gain.gain.setValueAtTime(0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.08);
};

// 3. Successful Confirmation Chime (Sweet major arpeggio)
export const playConfirmSound = () => {
  const ctx = initAudioContext();
  if (!ctx) return;

  const playNote = (freq: number, startTime: number, duration: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle'; // Softer, rounder timbre
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.08, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  };

  const now = ctx.currentTime;
  // C-major arpeggio: C5 (523Hz), E5 (659Hz), G5 (784Hz), C6 (1046Hz)
  playNote(523.25, now, 0.4);
  playNote(659.25, now + 0.06, 0.4);
  playNote(783.99, now + 0.12, 0.4);
  playNote(1046.50, now + 0.18, 0.6);
};
