import { copy, skillGroups } from '../data/mockData';
import type { Lens } from '../data/lenses';

interface AboutProps {
  readonly visitorName: string;
  readonly lens: Lens;
}

export function About({ visitorName, lens }: AboutProps) {
  const name = visitorName || copy.aboutDefaultName;

  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="reveal">
          <p className="big-line" id="aboutLine">
            {copy.aboutGreeting} <span>{name}</span>, {copy.aboutLeadStart}{' '}
            <mark>{copy.aboutHighlight}</mark>{copy.aboutLeadEnd}
          </p>
          <p>{copy.aboutDescription}</p>
        </div>
        <div className="reveal">
          {skillGroups.map((group) => (
            <div className="skill" key={group.label}>
              <span className="label">{group.label}</span>
              <div className="chips">
                {group.items.map((skill) => (
                  <span className={`chip${lens.skills.includes(skill) ? ' chip-hot' : ''}`} key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
