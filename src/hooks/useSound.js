import { useRef } from 'react';

// Creates optional interface sounds with the Web Audio API.
function useSound(enabled) {
  const ctx = useRef(null);

  return () => {
    if (!enabled) return;

    try {
      const AudioCtx =
        window.AudioContext ||
        window.webkitAudioContext;

      if (!ctx.current) {
        ctx.current = new AudioCtx();
      }

      const oscillator =
        ctx.current.createOscillator();

      const gain =
        ctx.current.createGain();

      oscillator.frequency.value = 520;
      oscillator.type = 'sine';

      gain.gain.setValueAtTime(
        0.018,
        ctx.current.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.current.currentTime + 0.07
      );

      oscillator.connect(gain);
      gain.connect(ctx.current.destination);

      oscillator.start();
      oscillator.stop(
        ctx.current.currentTime + 0.07
      );
    } catch {
      // Ignore audio errors.
    }
  };
}

export default useSound;
