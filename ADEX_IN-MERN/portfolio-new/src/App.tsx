import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { About } from './components/About';
import { Bookshelf } from './components/Bookshelf';
import { Closing } from './components/Closing';
import { Contact } from './components/Contact';
import { Domains } from './components/Domains';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroOverlay } from './components/IntroOverlay';
import { LensPicker } from './components/LensPicker';
import { LensPill } from './components/LensPill';
import { Now } from './components/Now';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Stage } from './components/Stage';
import { copy } from './data/mockData';
import type { SectionId } from './data/lenses';
import { useLens } from './hooks/useLens';
import { usePortfolio } from './hooks/usePortfolio';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useSfx } from './hooks/useSfx';
import { useTheme } from './hooks/useTheme';

export function App() {
  const portfolio = usePortfolio();
  const [expandedPhoto, setExpandedPhoto] = useState<{ src: string; alt: string } | null>(null);
  const { lens, setLens, shareUrl } = useLens();
  useRevealOnScroll(lens.id);
  useScrollProgress();
  const { theme, toggle: toggleTheme } = useTheme();
  const sfx = useSfx();
  const { setActiveDomain } = portfolio;

  // Each lens opens its own "mode" tab.
  useEffect(() => setActiveDomain(lens.domain), [lens.domain, setActiveDomain]);

  useEffect(() => {
    if (!expandedPhoto) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpandedPhoto(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [expandedPhoto]);

  const handlePhotoClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof HTMLImageElement)) return;
    if (!event.target.classList.contains('zoomable-photo')) return;
    setExpandedPhoto({
      src: event.target.currentSrc || event.target.src,
      alt: event.target.alt,
    });
  };

  // The lens decides the order of the middle sections (CSS flex order keeps every section mounted).
  const slot = (id: SectionId, content: ReactNode) => (
    <div className="lens-slot" style={{ order: lens.sections.indexOf(id) + 10 }} key={id}>{content}</div>
  );

  return (
    <>
      <div className="app-shell" onClick={handlePhotoClick}>
        <a className="skip-link" href="#main">{copy.skipLink}</a>
        <IntroOverlay
          closing={portfolio.introClosing}
          mounted={portfolio.introMounted}
          onStart={portfolio.startWithName}
        />
        <Header theme={theme} onToggleTheme={toggleTheme} sfxOn={sfx.enabled} onToggleSfx={sfx.toggle} />
        <main id="main" tabIndex={-1} className="lens-main">
          <div id="top" />
          <Hero visitorName={portfolio.visitorName} lens={lens} />
          <div className="lens-slot" style={{ order: 1 }}>
            <LensPicker lens={lens} visitorName={portfolio.visitorName} onSelect={setLens} shareUrl={shareUrl} />
          </div>
          {slot('domains', <Domains activeDomain={portfolio.activeDomain} onSelect={portfolio.setActiveDomain} />)}
          {slot('projects', <Projects title={copy.projectsTitle} lens={lens} />)}
          {slot('services', <Services heading={copy.servicesTitle} />)}
          {slot('books', <Bookshelf preferred={lens.shelf} />)}
          {slot('stage', <Stage />)}
          {slot('journey', <Experience heading={copy.journeyTitle} lens={lens} />)}
          {slot('about', <About visitorName={portfolio.visitorName} lens={lens} />)}
          {slot('now', <><Now /><Closing /></>)}
          <div className="lens-slot" style={{ order: 99 }}>
            <Contact visitorName={portfolio.visitorName} lens={lens} />
          </div>
        </main>
        <Footer location={copy.footerLocation} tagline={copy.footerTagline} />
        <LensPill lens={lens} />
      </div>
      {expandedPhoto && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded photo"
          onClick={(event) => {
            if (event.target === event.currentTarget) setExpandedPhoto(null);
          }}
        >
          <button
            className="photo-lightbox-close"
            type="button"
            aria-label="Close expanded photo"
            autoFocus
            onClick={() => setExpandedPhoto(null)}
          >
            ×
          </button>
          <img src={expandedPhoto.src} alt={expandedPhoto.alt} />
        </div>
      )}
    </>
  );
}
