import { useEffect, useRef, useState, type FormEvent } from 'react';
import { copy } from '../data/mockData';

interface IntroOverlayProps {
  readonly closing: boolean;
  readonly mounted: boolean;
  readonly onStart: (name: string) => void;
}

export function IntroOverlay({ closing, mounted, onStart }: IntroOverlayProps) {
  const [name, setName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  // Escape skips the intro for anyone who just wants the site.
  useEffect(() => {
    if (!mounted || closing) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onStart('');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted, closing, onStart]);

  if (!mounted) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onStart(name);
  }

  return (
    <div id="intro" className={closing ? 'gone' : undefined} role="dialog" aria-label={copy.introDialogLabel}>
      <div className="inner">
        <div className="word" aria-hidden="true">
          {copy.introWord.split('').map((letter, index) => <span key={`${letter}-${index}`}>{letter}</span>)}
        </div>
        <p className="tag">{copy.introTagline}</p>
        <form id="nameForm" autoComplete="off" onSubmit={handleSubmit}>
          <label htmlFor="visitorName">{copy.introLabel}</label>
          <div className="row">
            <input
              ref={inputRef}
              id="visitorName"
              name="name"
              maxLength={40}
              placeholder={copy.introPlaceholder}
              required
              autoComplete="off"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <button className="btn alt" type="submit">
              <span className="btn-icon" aria-hidden="true">▶</span> {copy.introButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
