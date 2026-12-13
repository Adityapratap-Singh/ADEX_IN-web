import { useEffect } from 'react';

/** Fades sections in as they scroll into view. Pass a value that changes when content re-renders (like the lens). */
export function useRevealOnScroll(refresh?: unknown) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal:not(.in)');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [refresh]);
}
