import { copy, heroNavigation, portfolioLinks } from '../data/mockData';
import { resumeDownloadUrl, type Lens } from '../data/lenses';

interface HeroProps {
  readonly visitorName: string;
  readonly lens: Lens;
}

export function Hero({ visitorName, lens }: HeroProps) {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="sticker" key={lens.id}>{lens.heroEyebrow ?? copy.heroEyebrow}</span>
            <h1 id="greet">
              {visitorName
                ? <>{copy.heroGreetingPrefix} <em>{visitorName}</em>{copy.heroGreetingSuffix}</>
                : <>{copy.heroGreetingDefaultPrefix} <em>{copy.heroGreetingDefaultName}</em></>}
              <span className="cursor" aria-hidden="true">_</span>
            </h1>
            <p className="lead">
              {lens.heroLead ?? copy.heroLead} <b>{copy.heroCurrentWork}</b>
            </p>
            <div className="hero-actions">
              <a className="btn" href={heroNavigation.seeBuilds}>
                {copy.seeBuilds} <span className="btn-icon" aria-hidden="true">↓</span>
              </a>
              <a className="btn alt" href={heroNavigation.hireMe}>{copy.hireMe}</a>
              <a className="btn btn-resume" href={resumeDownloadUrl(lens.id)}>
                {copy.downloadResume} <span className="btn-icon" aria-hidden="true">⤓</span>
              </a>
            </div>
          </div>
          <figure className="photo window">
            <div className="window-bar" aria-hidden="true">
              <span className="dots"><i /><i /><i /></span>
              <span className="window-title">{copy.heroWindowTitle}</span>
              <span className="window-x">✕</span>
            </div>
            <picture>
              <source srcSet={portfolioLinks.profileImageWebp} type="image/webp" />
              <img className="zoomable-photo" src={portfolioLinks.profileImage} alt={copy.heroPhotoAlt} width={800} height={800} fetchPriority="high" />
            </picture>
            <figcaption className="window-status" aria-hidden="true">
              <span className="live-dot" /> {copy.heroWindowStatus}
            </figcaption>
            <span className="sticker b">{copy.internshipSticker}</span>
          </figure>
        </div>
      </section>
      <div className="ticker" aria-hidden="true">
        <div>
          {[...copy.tickerWords, ...copy.tickerWords].map((word, index) => (
            <span className="ticker-item" key={`${word}-${index}`}>
              {word}<i>✶</i>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
