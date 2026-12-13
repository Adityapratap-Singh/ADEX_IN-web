import { copy, experience } from '../data/mockData';
import type { Lens } from '../data/lenses';

interface ExperienceProps {
  readonly heading: string;
  readonly lens: Lens;
}

export function Experience({ heading, lens }: ExperienceProps) {
  const active = lens.experience.length > 0;
  return (
    <section className="exp" id="journey">
      <div className="wrap">
        <span className="sticker">{copy.journeyEyebrow}</span>
        <h2 className="section-title">{heading}</h2>
        <ol className="timeline">
          {experience.map((item) => {
            const hit = active && lens.experience.some((key) => item.title.includes(key));
            return (
            <li className={`reveal${hit ? ' lens-hit' : ''}${active && !hit ? ' lens-dim' : ''}`} key={`${item.when}-${item.title}`}>
              {hit && <span className="lens-badge">{copy.lensMatch} · {lens.label}</span>}
              <div className="when">{item.when}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
