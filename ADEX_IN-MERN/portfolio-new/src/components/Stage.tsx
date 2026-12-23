import { copy, papers, talks } from '../data/mockData';

export function Stage() {
  if (papers.length === 0 && talks.length === 0) return null;

  return (
    <section className="stage" id="stage">
      <div className="wrap">
        <span className="sticker">{copy.stageEyebrow}</span>
        <h2 className="section-title">{copy.stageTitle}</h2>
        <div className="stage-grid">
          <div>
            <p className="label stage-label">{copy.stageResearch}</p>
            <div className="stage-list">
              {papers.map((paper) => (
                <article className="doc reveal" key={paper.title}>
                  <span className="label">{paper.label}</span>
                  <h3>{paper.title}</h3>
                  <p>{paper.summary}</p>
                  <div className="chips">
                    {paper.tags.map((tag, index) => <span className="chip" key={`${tag}-${index}`}>{tag}</span>)}
                  </div>
                  {paper.href ? (
                    <a className="btn btn-small" href={paper.href} target="_blank" rel="noopener noreferrer">
                      {copy.readPaper} <span className="btn-icon" aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
          <div>
            <p className="label stage-label">{copy.stageTalks}</p>
            <ul className="stage-list talks">
              {talks.map((talk) => (
                <li className="talk reveal" key={talk.title}>
                  {talk.image
                    ? <img className="talk-photo zoomable-photo" src={talk.image} alt={`${talk.title} at ${talk.where}`} loading="lazy" />
                    : <div className="photo-slot" aria-hidden="true">▣</div>}
                  <div>
                    <span className="label">{[talk.where, talk.when].filter(Boolean).join(' · ')}</span>
                    <h3>{talk.title}</h3>
                    <p>{talk.description}</p>
                    {talk.href && (
                      <a className="btn btn-small" href={talk.href} target="_blank" rel="noopener noreferrer">
                        {copy.viewTalk} <span className="btn-icon" aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
