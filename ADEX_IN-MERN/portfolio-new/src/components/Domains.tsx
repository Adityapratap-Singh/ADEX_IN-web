import { copy, domains } from '../data/mockData';
import { useTabKeys } from '../hooks/useTabKeys';

interface DomainsProps {
  readonly activeDomain: string;
  readonly onSelect: (id: string) => void;
}

export function Domains({ activeDomain, onSelect }: DomainsProps) {
  const onKeyDown = useTabKeys(domains.map((domain) => domain.id), activeDomain, onSelect, 'tab-');

  return (
    <section className="domains" id="domains">
      <div className="wrap">
        <p className="label section-kicker">{copy.domainsEyebrow}</p>
        <h2>{copy.domainsTitle}</h2>
        <div className="tabs" role="tablist" aria-label={copy.domainsTablistLabel} onKeyDown={onKeyDown}>
          {domains.map((domain) => (
            <button
              className="tab"
              id={`tab-${domain.id}`}
              key={domain.id}
              type="button"
              role="tab"
              tabIndex={activeDomain === domain.id ? 0 : -1}
              aria-selected={activeDomain === domain.id}
              aria-controls={`panel-${domain.id}`}
              onClick={() => onSelect(domain.id)}
            >
              {domain.tabLabel}
            </button>
          ))}
        </div>
        {domains.map((domain) => {
          const isActive = activeDomain === domain.id;
          return (
            <div
              className={`panel${isActive ? ' on' : ''}`}
              id={`panel-${domain.id}`}
              key={domain.id}
              role="tabpanel"
              aria-labelledby={`tab-${domain.id}`}
              hidden={!isActive}
            >
              <div>
                <span className="label">{domain.mode}</span>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
                <div className="chips">
                  {domain.chips.map((chip) => <span className="chip" key={chip}>{chip}</span>)}
                </div>
                {domain.cta && (
                  <a className="btn btn-small panel-cta" href={domain.cta.href}>
                    {domain.cta.label} <span className="btn-icon" aria-hidden="true">↓</span>
                  </a>
                )}
              </div>
              <ul>
                {domain.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
