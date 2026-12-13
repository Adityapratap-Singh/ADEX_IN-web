import { useEffect, useRef, useState, type FormEvent } from 'react';
import { contactSocialLinks, copy, portfolioLinks } from '../data/mockData';
import type { Lens } from '../data/lenses';

interface ContactProps {
  readonly visitorName: string;
  readonly lens: Lens;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function Contact({ visitorName, lens }: ContactProps) {
  // Tags the message so I can tell at a glance what the visitor was looking for.
  const tag = lens.id === 'all' ? '' : ` [${lens.label}]`;
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const timer = useRef<number>(0);
  const live = Boolean(portfolioLinks.formEndpoint);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolioLinks.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the mailto link above still works.
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');

    // Spam trap: real people never see or fill this field.
    if (data.get('_gotcha')) return;

    if (!live) {
      const subject = encodeURIComponent(`${copy.contactSubjectPrefix} ${name}${tag}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${portfolioLinks.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(portfolioLinks.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message, lens: lens.id }),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const statusText =
    status === 'sending' ? copy.contactSending : status === 'sent' ? copy.contactSent : status === 'error' ? copy.contactError : '';

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="reveal">
          <span className="sticker">{copy.contactEyebrow}</span>
          <h2 className="contact-title" id="contactTitle">
            {copy.contactTitle} <span>{visitorName || copy.contactDefaultName}</span>.
          </h2>
          <div className="links">
            <a href={`mailto:${portfolioLinks.email}`}>{portfolioLinks.email}</a>
            <button className="btn btn-small btn-copy" type="button" onClick={copyEmail}>
              {copied ? copy.copiedEmail : copy.copyEmail}
            </button>
            <span className="sr-only" role="status" aria-live="polite">{copied ? copy.copiedEmail : ''}</span>
            <a href={`tel:${portfolioLinks.phone}`}>{portfolioLinks.phoneDisplay}</a>
            {contactSocialLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
            ))}
          </div>
        </div>
        <form id="contactForm" className="reveal contact-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="cName">{copy.contactName}</label>
            <input id="cName" name="name" defaultValue={visitorName} required autoComplete="name" />
          </div>
          <div>
            <label htmlFor="cEmail">{copy.contactEmail}</label>
            <input id="cEmail" name="email" type="email" required autoComplete="email" />
          </div>
          <div>
            <label htmlFor="cMsg">{copy.contactMessage}</label>
            <textarea id="cMsg" name="message" required placeholder={lens.placeholder} />
          </div>
          <input className="hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? copy.contactSending : copy.contactButton} <span className="btn-icon" aria-hidden="true">✉</span>
          </button>
          <p className={`form-status${status === 'error' ? ' is-error' : ''}`} role="status" aria-live="polite">{statusText}</p>
          <p className="label form-note">{live ? copy.contactNoteLive : copy.contactNote}</p>
        </form>
      </div>
    </section>
  );
}
