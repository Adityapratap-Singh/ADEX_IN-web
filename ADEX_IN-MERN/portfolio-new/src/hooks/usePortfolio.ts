import { useCallback, useState } from 'react';

export function usePortfolio() {
  const [visitorName, setVisitorName] = useState('');
  const [introClosing, setIntroClosing] = useState(false);
  const [introMounted, setIntroMounted] = useState(true);
  const [activeDomain, setActiveDomain] = useState('tech');

  const startWithName = useCallback((inputName: string) => {
    if (introClosing) return;

    const name = inputName.trim().slice(0, 40) || 'friend';
    setVisitorName(name);
    setIntroClosing(true);
    window.setTimeout(() => {
      setIntroMounted(false);
      // Hand focus to the page itself so the skip link doesn't pop up after the intro closes.
      document.getElementById('main')?.focus({ preventScroll: true });
    }, 950);
  }, [introClosing]);

  return {
    activeDomain,
    introClosing,
    introMounted,
    setActiveDomain,
    startWithName,
    visitorName,
  };
}
