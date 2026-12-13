import { useEffect, useState } from 'react';
import { copy } from '../data/mockData';
import type { Lens } from '../data/lenses';

/** Small floating reminder of the active lens, shown once the picker has scrolled out of view. */
export function LensPill({ lens }: { readonly lens: Lens }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const picker = document.getElementById('lens');
    if (!picker || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      // Only show it after the picker has gone past the top of the screen.
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(picker);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <a className="lens-pill" href="#lens" aria-label={`${copy.lensViewing} ${lens.label}. ${copy.lensChange}`}>
      <span aria-hidden="true">{lens.glyph}</span>
      <span>{copy.lensViewing}: <b>{lens.label}</b></span>
      <span className="lens-pill-change">{copy.lensChange}</span>
    </a>
  );
}
