import { useCallback, useState } from 'react';

export type Theme = 'paper' | 'arcade';
const KEY = 'portfolio-theme';

function read(): Theme {
  return document.documentElement.dataset.theme === 'arcade' ? 'arcade' : 'paper';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'paper' ? 'arcade' : 'paper';
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'arcade' ? '#140a22' : '#fff1d6');
      try { localStorage.setItem(KEY, next); } catch { /* storage can be blocked */ }
      return next;
    });
  }, []);

  return { theme, toggle };
}
