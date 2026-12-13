import { useEffect, useRef, useState } from 'react';
import { copy } from '../data/mockData';
import { lenses, resumeDownloadUrl, type Lens, type LensId } from '../data/lenses';

interface LensPickerProps {
  readonly lens: Lens;
  readonly visitorName: string;
  readonly onSelect: (id: LensId) => void;
  readonly shareUrl: () => string;
}

export function LensPicker({ lens, visitorName, onSelect, shareUrl }: LensPickerProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyLink() {
    const url = shareUrl();
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        success = true;
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();

      try {
        success = document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (!success) return;

    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="lens" id="lens" aria-labelledby="lensTitle">
      <div className="wrap">
        <span className="sticker">{copy.lensEyebrow}</span>
        <h2 className="section-title" id="lensTitle">
          {visitorName ? `${visitorName}, ` : ''}{visitorName ? copy.lensTitle.charAt(0).toLowerCase() + copy.lensTitle.slice(1) : copy.lensTitle}
        </h2>
        <p className="lens-intro">{copy.lensIntro}</p>

        <div className="lens-grid" role="radiogroup" aria-label={copy.lensGroupLabel}>
          {lenses.map((item) => (
            <label className="lens-card-wrap" key={item.id}>
              <input
                className="lens-input"
                type="radio"
                name="lens"
                value={item.id}
                checked={lens.id === item.id}
                onChange={() => onSelect(item.id)}
              />
              <span className="lens-card">
                <span className="lens-glyph" aria-hidden="true">{item.glyph}</span>
                <span className="lens-name">{item.label}</span>
                <span className="lens-tag-line">{item.tagline}</span>
              </span>
            </label>
          ))}
        </div>

        <div className="lens-panel window" key={lens.id}>
          <div className="window-bar" aria-hidden="true">
            <span className="dots"><i /><i /><i /></span>
            <span className="window-title">{copy.lensWindow} — {lens.label.toLowerCase()}</span>
            <span className="window-x">✕</span>
          </div>
          <div className="lens-body">
            <p className="label">{copy.lensViewing}: {lens.label}</p>
            <h3>{lens.title}</h3>
            <p className="lens-summary">{lens.summary}</p>

            {lens.proof.length > 0 && (
              <ul className="lens-proof">
                {lens.proof.map((item) => (
                  <li key={item.stat}>
                    <a href={item.href}>
                      <span className="proof-stat">{item.stat}</span>
                      <span className="proof-text">{item.text}</span>
                      <span className="proof-go" aria-hidden="true">↓</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <div className="lens-actions">
              <a className="btn" href={lens.cta.href}>
                {lens.cta.label} <span className="btn-icon" aria-hidden="true">↓</span>
              </a>
              <a className="btn alt" href={resumeDownloadUrl(lens.id)}>
                {copy.downloadResume} <span className="btn-icon" aria-hidden="true">⤓</span>
              </a>
              <button className="btn btn-small btn-copy" type="button" onClick={copyLink}>
                {copied ? copy.lensLinkCopied : copy.lensCopyLink}
              </button>
              <span className="sr-only" role="status" aria-live="polite">{copied ? copy.lensLinkCopied : ''}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
