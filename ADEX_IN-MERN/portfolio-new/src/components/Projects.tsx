import { useState } from 'react';
import { copy, projects } from '../data/mockData';
import type { Lens } from '../data/lenses';
import type { ProjectCategory } from '../data/mockData';

interface ProjectsProps {
  readonly title: string;
  readonly lens: Lens;
}

export function Projects({ title, lens }: ProjectsProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProjectCategory | 'All'>('All');
  // Projects the lens cares about come first, in the lens's own order; the rest keep their order.
  const picks = Object.keys(lens.projectNotes);
  const ordered = [
    ...picks.flatMap((name) => projects.filter((project) => project.title === name)),
    ...projects.filter((project) => !picks.includes(project.title)),
  ];
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matchingProjects = ordered.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const searchableText = `${project.title} ${project.label} ${project.description} ${project.technologies}`.toLocaleLowerCase();
    return matchesCategory && searchableText.includes(normalizedQuery);
  });
  const matchingTitles = new Set(matchingProjects.map((project) => project.title));
  const categories: readonly (ProjectCategory | 'All')[] = ['All', 'AI & ML', 'Web & apps', 'Hardware & IoT'];

  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <span className="sticker">{copy.projectsEyebrow}</span>
        <h2 className="section-title">{title}</h2>
        <div className="project-tools">
          <label className="project-search">
            <span>Search projects</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Python, IoT, or a project name"
            />
          </label>
          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {categories.map((option) => (
              <button
                className="project-filter"
                key={option}
                type="button"
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="project-count" aria-live="polite">
            Showing {matchingProjects.length} of {ordered.length} projects
          </p>
        </div>
        <div className="grid">
          {ordered.map((project) => {
            const note = lens.projectNotes[project.title];
            return (
            <article
              className={`card reveal${project.featured ? ' hot' : ''}${project.wide ? ' wide' : ''}${note ? ' lens-hit' : ''}`}
              key={project.title}
              hidden={!matchingTitles.has(project.title)}
            >
              <div className="card-bar" aria-hidden="true">
                <span className="dots"><i /><i /><i /></span>
                <span>{project.file}</span>
              </div>
              {project.image && (
                <img className="card-shot zoomable-photo" src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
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
        {matchingProjects.length === 0 && (
          <p className="project-empty">No projects match that search. Try another term or choose a different category.</p>
        )}
      </div>
    </section>
  );
}
