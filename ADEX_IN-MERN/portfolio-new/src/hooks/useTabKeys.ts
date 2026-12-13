import type { KeyboardEvent } from 'react';

/** Arrow keys / Home / End for a tablist. Returns an onKeyDown handler. */
export function useTabKeys(ids: readonly string[], active: string, onSelect: (id: string) => void, domPrefix: string) {
  return function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const index = ids.indexOf(active);
    let next = index;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % ids.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + ids.length) % ids.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = ids.length - 1;
    else return;

    event.preventDefault();
    onSelect(ids[next]);
    document.getElementById(`${domPrefix}${ids[next]}`)?.focus();
  };
}
