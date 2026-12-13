import { copy, projects } from '../data/mockData';
import type { Lens } from '../data/lenses';

interface ProjectsProps {
  readonly title: string;
  readonly lens: Lens;
}

export function Projects({ title, lens }: ProjectsProps) {
  // Projects the lens cares about come first, in the lens's own order; the rest keep their order.
  const picks = Object.keys(lens.projectNotes);
  const ordered = [
    ...picks.flatMap((name) => projects.filter((project) => project.title === name)),
    ...projects.filter((project) => !picks.includes(project.title)),
  ];

  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <span className="sticker">{copy.projectsEyebrow}</span>
        <h2 className="section-title">{title}</h2>
        <div className="grid">
          {ordered.map((project) => {
            const note = lens.projectNotes[project.title];
            return (
            <article
              className={`card reveal${project.featured ? ' hot' : ''}${project.wide ? ' wide' : ''}${note ? ' lens-hit' : ''}`}
              key={project.title}
            >
              <div className="card-bar" aria-hidden="true">
                <span className="dots"><i /><i /><i /></span>
                <span>{project.file}</span>
              </div>
              {project.image && (
                <img className="card-shot" src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
              )}
              <div className="card-body">
                <span className="label">{project.label}</span>
                <h3>{project.title}</h3>
                {note && <p className="lens-note"><b>{lens.label}</b> {note}</p>}
                <p>{project.description}</p>
                {project.href && (
                  <a className="btn btn-small" href={project.href} target="_blank" rel="noopener noreferrer">
                    {copy.viewProject} <span className="btn-icon" aria-hidden="true">↗</span>
                  </a>
                )}
                <div className="meta">{project.technologies}</div>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
