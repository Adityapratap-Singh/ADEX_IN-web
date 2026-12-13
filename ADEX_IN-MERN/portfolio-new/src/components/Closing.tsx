import { closing } from '../data/mockData';

export function Closing() {
  return (
    <section className="closing" id="closing" aria-label={closing.eyebrow}>
      <div className="wrap">
        <div className="closing-inner reveal">
          <span className="sticker">{closing.eyebrow}</span>
          <p className="closing-lead">{closing.lead}</p>
          <p className="closing-statement">{closing.statement}</p>
          <p className="closing-divider" aria-hidden="true">✶ ✶ ✶</p>
          <figure className="closing-quote">
            <blockquote>
              <p>{closing.quote}</p>
            </blockquote>
            <figcaption>— {closing.author}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
