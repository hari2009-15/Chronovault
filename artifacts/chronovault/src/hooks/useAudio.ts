import { useCallback, useRef } from 'react';

let ctx: AudioContext | null = null;
let ambientInterval: ReturnType<typeof setInterval> | null = null;
let masterGain: GainNode | null = null;
let isMutedGlobal = (() => {
  try { return localStorage.getItem("chronovault_muted") === "true"; } catch { return false; }
})();

const MELODY = [
  523.25, 659.25, 783.99, 1046.5,
  783.99, 659.25, 587.33, 739.99,
  880.00, 1174.66, 880.00, 739.99,
  659.25, 783.99, 987.77, 783.99,
];
const BEAT_MS = 280;

function getCtx(): AudioContext | null {
  if (!ctx) {
    const C = window.AudioContext || (window as any).webkitAudioContext;
    if (C) ctx = new C();
  }
  if (ctx?.state === 'suspended') ctx.resume();
  return ctx;
}

function playNote(freq: number, vol: number, duration: number, type: OscillatorType = 'sine', delay = 0) {
  const c = getCtx();
  if (!c || isMutedGlobal) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  const mg = masterGain ?? c.destination;
  osc.type = type;
  osc.frequency.value = freq;
  const start = c.currentTime + delay;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(mg);
  osc.start(start);
  osc.stop(start + duration);
}

export function useAudio() {
  const mutedState = useRef(isMutedGlobal);
  const melodyStep = useRef(0);

  const initCtx = useCallback(() => {
    const c = getCtx();
    if (!c) return;
    if (!masterGain) {
      masterGain = c.createGain();
      masterGain.gain.value = 0.7;
      masterGain.connect(c.destination);
    }
  }, []);

  const startAmbient = useCallback(() => {
    if (ambientInterval) return;
    initCtx();

    let step = melodyStep.current;

    const playBeat = () => {
      if (isMutedGlobal) return;
      const freq = MELODY[step % MELODY.length];
      playNote(freq, 0.12, BEAT_MS * 0.85 / 1000, 'sine');
      // Soft harmony a third below
      playNote(freq * 0.75, 0.045, BEAT_MS * 0.7 / 1000, 'sine');
      // Subtle bass on every 4th beat
      if (step % 4 === 0) {
        playNote(freq / 4, 0.08, BEAT_MS * 1.8 / 1000, 'sine');
      }
      step++;
      melodyStep.current = step;
    };

    playBeat();
    ambientInterval = setInterval(playBeat, BEAT_MS);
  }, [initCtx]);

  const stopAmbient = useCallback(() => {
    if (ambientInterval) {
      clearInterval(ambientInterval);
      ambientInterval = null;
    }
  }, []);

  const toggleMute = useCallback(() => {
    isMutedGlobal = !isMutedGlobal;
    mutedState.current = isMutedGlobal;
    try { localStorage.setItem("chronovault_muted", String(isMutedGlobal)); } catch {}
    if (isMutedGlobal) {
      stopAmbient();
    } else {
      startAmbient();
    }
    return isMutedGlobal;
  }, [startAmbient, stopAmbient]);

  const isMuted = useCallback(() => isMutedGlobal, []);

  const playBootBeep = useCallback(() => playNote(880, 0.15, 0.06, 'sine'), []);
  const playKeyClick = useCallback(() => playNote(1400, 0.06, 0.025, 'sine'), []);
  const playButtonHover = useCallback(() => playNote(660, 0.04, 0.04, 'sine'), []);
  const playAlarmFlash = useCallback(() => playNote(880, 0.18, 0.12, 'square'), []);

  const playWrongPassword = useCallback(() => {
    playNote(300, 0.2, 0.15, 'sawtooth', 0);
    playNote(220, 0.2, 0.2, 'sawtooth', 0.12);
    playNote(160, 0.18, 0.3, 'sawtooth', 0.22);
  }, []);

  const playCorrectPassword = useCallback(() => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playNote(f, 0.22, 0.35, 'sine'), i * 90);
    });
  }, []);

  const playVaultOpening = useCallback(() => {
    const c = getCtx();
    if (!c || isMutedGlobal) return;
    const mg = masterGain ?? c.destination;
    // Rumble
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 60;
    gain.gain.setValueAtTime(0, c.currentTime);
    gain.gain.linearRampToValueAtTime(0.35, c.currentTime + 0.25);
    gain.gain.linearRampToValueAtTime(0, c.currentTime + 1.4);
    osc.connect(gain); gain.connect(mg);
    osc.start(); osc.stop(c.currentTime + 1.4);
    // Noise burst
    const buf = c.createBuffer(1, c.sampleRate * 0.4, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const noise = c.createBufferSource();
    noise.buffer = buf;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.25, c.currentTime);
    ng.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.4);
    noise.connect(ng); ng.connect(mg);
    noise.start();
  }, []);

  const playVictoryFanfare = useCallback(() => {
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
      setTimeout(() => playNote(f, 0.22, 0.4, 'sine'), i * 130);
    });
    setTimeout(() => {
      [523.25, 659.25, 783.99].forEach((f) => playNote(f, 0.15, 1.2, 'sine'));
    }, 130 * 6 + 100);
  }, []);

  return {
    initCtx,
    startAmbient,
    stopAmbient,
    toggleMute,
    isMuted,
    playBootBeep,
    playKeyClick,
    playButtonHover,
    playAlarmFlash,
    playWrongPassword,
    playCorrectPassword,
    playVaultOpening,
    playVictoryFanfare,
  };
}
