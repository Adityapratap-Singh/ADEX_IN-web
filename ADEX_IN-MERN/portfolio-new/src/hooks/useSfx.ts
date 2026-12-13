import { useCallback, useEffect, useRef, useState } from 'react';

const KEY = 'portfolio-sfx';
const TARGETS = '.btn, .tab, .chip-btn, .tool-btn, .lens-card, .lens-pill, nav a, .to-top';

/** Tiny 8-bit blips on interactive elements. Off by default; the choice is remembered. */
export function useSfx() {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(KEY) === 'on'; } catch { return false; }
  });
  const ctx = useRef<AudioContext | null>(null);

  const blip = useCallback((from: number, to: number) => {
    try {
      ctx.current ??= new AudioContext();
      const audio = ctx.current;
      if (audio.state === 'suspended') void audio.resume();
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const now = audio.currentTime;
      osc.type = 'square';
      osc.frequency.setValueAtTime(from, now);
      osc.frequency.exponentialRampToValueAtTime(to, now + 0.07);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
      osc.connect(gain).connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } catch { /* audio unavailable */ }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      const el = (event.target as HTMLElement | null)?.closest(TARGETS);
      if (!el) return;
      if (el.classList.contains('tab') || el.classList.contains('chip-btn') || el.classList.contains('lens-card')) blip(520, 780);
      else blip(660, 990);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [enabled, blip]);

  const toggle = useCallback(() => {
    setEnabled((current) => {
      const next = !current;
      try { localStorage.setItem(KEY, next ? 'on' : 'off'); } catch { /* ignore */ }
      if (next) blip(440, 880);
      return next;
    });
  }, [blip]);

  return { enabled, toggle };
}
