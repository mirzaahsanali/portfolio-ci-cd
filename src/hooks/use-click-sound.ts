import { useCallback } from 'react';

// Older Safari versions only provide the prefixed constructor
const createAudioContext = () => {
  const legacy = window as unknown as { webkitAudioContext: typeof AudioContext };
  return new (window.AudioContext || legacy.webkitAudioContext)();
};

export const useClickSound = () => {
  const playClickSound = useCallback(() => {
    try {
      const audioContext = createAudioContext();
      const now = audioContext.currentTime;

      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.1);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {
      // Fallback if Web Audio API is not available
    }
  }, []);

  const playTabSound = useCallback(() => {
    try {
      const audioContext = createAudioContext();
      const now = audioContext.currentTime;

      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.connect(gain);
      gain.connect(audioContext.destination);

      // Slightly brighter tab sound
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch (e) {
      // Fallback if Web Audio API is not available
    }
  }, []);

  const playToggleSound = useCallback(() => {
    try {
      const audioContext = createAudioContext();
      const now = audioContext.currentTime;

      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.1);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch (e) {
      // Fallback if Web Audio API is not available
    }
  }, []);

  return { playClickSound, playTabSound, playToggleSound };
};
