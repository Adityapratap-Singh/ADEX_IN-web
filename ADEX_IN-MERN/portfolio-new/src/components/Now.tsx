import { copy, nowItems } from '../data/mockData';

export function Now() {
  return (
    <section className="now" id="now">
      <div className="wrap">
        <div className="now-head">
          <span className="sticker">{copy.nowEyebrow}</span>
          <h2 className="section-title">{copy.nowTitle}</h2>
        </div>
        <div className="terminal reveal">
          <div className="window-bar" aria-hidden="true">
            <span className="dots"><i /><i /><i /></span>
            <span className="window-title">{copy.nowFile}</span>
            <span className="window-x">✕</span>
          </div>
          <dl className="terminal-body">
            {nowItems.map((item) => (
              <div className="now-row" key={item.key}>
                <dt>{item.key}:</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="terminal-foot"><span className="live-dot" /> {copy.nowUpdated}</p>
        </div>
      </div>
    </section>
  );
}
