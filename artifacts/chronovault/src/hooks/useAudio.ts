import { useCallback, useEffect } from 'react';

// Singleton audio state
let ctx: AudioContext | null = null;
let ambientNodes: { oscillators: OscillatorNode[], gains: GainNode[], lfo: OscillatorNode, lfoGain: GainNode } | null = null;
let isMutedGlobal = false;
let initialized = false;

export function useAudio() {
  const initCtx = useCallback(() => {
    if (!initialized) {
      initialized = true;
      const storedMute = localStorage.getItem("chronovault_muted");
      if (storedMute === "true") {
        isMutedGlobal = true;
      }
    }
    
    if (!ctx) {
      const CtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (CtxClass) {
        ctx = new CtxClass();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  }, []);

  const toggleMute = useCallback(() => {
    isMutedGlobal = !isMutedGlobal;
    localStorage.setItem("chronovault_muted", String(isMutedGlobal));
    
    if (isMutedGlobal && ambientNodes && ctx) {
      ambientNodes.gains.forEach(g => {
        g.gain.setTargetAtTime(0, ctx!.currentTime, 0.1);
      });
    } else if (!isMutedGlobal && ambientNodes && ctx) {
       ambientNodes.gains[0].gain.setTargetAtTime(0.08, ctx.currentTime, 0.1);
       ambientNodes.gains[1].gain.setTargetAtTime(0.05, ctx.currentTime, 0.1);
       ambientNodes.gains[2].gain.setTargetAtTime(0.03, ctx.currentTime, 0.1);
       ambientNodes.gains[3].gain.setTargetAtTime(0.01, ctx.currentTime, 0.1);
    }
  }, []);

  const isMuted = () => isMutedGlobal;

  const playTone = useCallback((freq: number, type: OscillatorType, duration: number, vol: number, glideTo?: number, glideTime?: number) => {
    if (isMutedGlobal) return;
    initCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (glideTo && glideTime) {
      osc.frequency.exponentialRampToValueAtTime(glideTo, ctx.currentTime + glideTime);
    }

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }, [initCtx]);

  const playBootBeep = useCallback(() => playTone(880, 'sine', 0.05, 0.2), [playTone]);
  const playKeyClick = useCallback(() => playTone(1200, 'sine', 0.02, 0.1), [playTone]);
  const playWrongPassword = useCallback(() => playTone(440, 'triangle', 0.4, 0.3, 110, 0.4), [playTone]);
  const playAlarmFlash = useCallback(() => playTone(880, 'square', 0.15, 0.2), [playTone]);
  const playButtonHover = useCallback(() => playTone(600, 'sine', 0.03, 0.05), [playTone]);

  const playCorrectPassword = useCallback(() => {
    if (isMutedGlobal) return;
    initCtx();
    if (!ctx) return;

    const notes = [261, 329, 392, 523];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        playTone(freq, 'sine', 0.3, 0.3);
      }, i * 100);
    });
  }, [initCtx, playTone]);

  const playVaultOpening = useCallback(() => {
    if (isMutedGlobal) return;
    initCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 80;
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.3);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.3);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.3);

    const bufferSize = ctx.sampleRate * 0.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.3, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start();
  }, [initCtx]);

  const playVictoryFanfare = useCallback(() => {
    if (isMutedGlobal) return;
    initCtx();
    const notes = [261, 329, 392, 523, 659, 784, 1046];
    notes.forEach((freq, i) => {
      setTimeout(() => {
        playTone(freq, 'sine', i === notes.length - 1 ? 1.0 : 0.15, 0.25);
      }, i * 150);
    });
  }, [initCtx, playTone]);

  const startAmbient = useCallback(() => {
    if (ambientNodes || isMutedGlobal) return;
    initCtx();
    if (!ctx) return;

    const freqs = [55, 82.5, 110, 440];
    const vols = [0.08, 0.05, 0.03, 0.01];
    
    const oscillators: OscillatorNode[] = [];
    const gains: GainNode[] = [];

    const masterGain = ctx.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(ctx.destination);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain);

    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      
      osc.detune.value = (Math.random() - 0.5) * 10;

      gain.gain.value = vols[i];
      lfoGain.connect(gain.gain);

      osc.connect(gain);
      gain.connect(masterGain);
      
      osc.start();
      oscillators.push(osc);
      gains.push(gain);
    });
    
    lfo.start();

    ambientNodes = { oscillators, gains, lfo, lfoGain };
  }, [initCtx]);

  const stopAmbient = useCallback(() => {
    if (!ambientNodes) return;
    ambientNodes.oscillators.forEach(o => o.stop());
    ambientNodes.lfo.stop();
    ambientNodes = null;
  }, []);

  return {
    playBootBeep,
    playKeyClick,
    playWrongPassword,
    playCorrectPassword,
    playVaultOpening,
    playAlarmFlash,
    playButtonHover,
    playVictoryFanfare,
    startAmbient,
    stopAmbient,
    isMuted,
    toggleMute,
    initCtx
  };
}
