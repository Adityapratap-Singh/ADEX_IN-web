import { useEffect, useState } from 'react';
import {
  bookCategories,
  copy,
  founderBooks,
  readingPhases,
  techBooks,
  type BookCategory,
  type FounderBook,
  type ReadStatus,
} from '../data/mockData';
import { useTabKeys } from '../hooks/useTabKeys';

type ShelfId = 'roadmap' | 'tech' | 'founder';

const STATUS_LABEL: Record<ReadStatus, string> = { done: 'Done', reading: 'Reading now', next: 'Up next' };
const PREVIEW = 6;

function StatusBadge({ status }: { readonly status?: ReadStatus }) {
  if (!status) return null;
  return <span className={`badge badge-${status}`}>{STATUS_LABEL[status]}</span>;
}

type ShelfProps =
  | { readonly books: readonly FounderBook[]; readonly kind: 'tech' }
  | { readonly books: readonly FounderBook[]; readonly kind: 'founder' };

function Shelf({ books, kind }: ShelfProps) {
  const [expanded, setExpanded] = useState(false);
  const intro = kind === 'tech' ? copy.booksTechIntro : copy.booksFounderIntro;
  const cards = books.map((item) => ({
    title: item.title,
    detail: item.label,
    tags: item.tags,
  }));
  const visibleCards = expanded ? cards : cards.slice(0, PREVIEW);

  return (
    <>
      <p className="shelf-intro">{intro}</p>
      <ol className="shelf-roadmap">
          {visibleCards.map((item, index) => (
            <li className="shelf-row" key={`${item.title}-${item.detail}`}>
              <span className="shelf-no" aria-label={`Book ${index + 1}`}>{String(index + 1).padStart(2, '0')}</span>
              <div className="shelf-main">
                <h3>{item.title}</h3>
                <p className="book-author">{item.detail}</p>
              </div>
              {item.tags.length > 0 && (
                <div className="shelf-side" aria-label="Book topics">
                  <span className="chip">{item.tags.join(' + ')}</span>
                </div>
              )}
            </li>
          ))}
      </ol>
      {cards.length > PREVIEW && (
        <button className="btn btn-small show-more" type="button" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
          {expanded ? copy.booksShowLess : copy.booksShowAll}{' '}
          <span className="btn-icon" aria-hidden="true">{expanded ? '↑' : '↓'}</span>
        </button>
      )}
    </>
  );
}

export function Bookshelf({ preferred = 'roadmap' }: { readonly preferred?: ShelfId }) {
  const shelves = [
    { id: 'roadmap' as const, label: copy.booksTabRoadmap, show: true },
    { id: 'tech' as const, label: copy.booksTabTech, show: techBooks.length > 0 },
    { id: 'founder' as const, label: copy.booksTabFounder, show: founderBooks.length > 0 },
  ].filter((shelf) => shelf.show);

  const [active, setActive] = useState<ShelfId>(preferred);
  // A new lens opens its own shelf first (visitors can still switch tabs afterwards).
  useEffect(() => setActive(preferred), [preferred]);
  const [category, setCategory] = useState<BookCategory | 'all'>('all');
  const [expanded, setExpanded] = useState(false);
  const onKeyDown = useTabKeys(shelves.map((shelf) => shelf.id), active, (id) => setActive(id as ShelfId), 'shelf-tab-');

  const matching = readingPhases.filter((item) => category === 'all' || item.category === category);
  // Twenty rows is a lot of scrolling, so the unfiltered view starts with the first six phases.
  const collapsed = category === 'all' && !expanded;
  const phases = collapsed ? matching.slice(0, PREVIEW) : matching;

  return (
    <section className="books" id="books">
      <div className="wrap">
        <span className="sticker">{copy.booksEyebrow}</span>
        <h2 className="section-title">{copy.booksTitle}</h2>

        <div className="tabs" role="tablist" aria-label={copy.booksTitle} onKeyDown={onKeyDown}>
          {shelves.map((shelf) => (
            <button
              className="tab"
              id={`shelf-tab-${shelf.id}`}
              key={shelf.id}
              type="button"
              role="tab"
              tabIndex={active === shelf.id ? 0 : -1}
              aria-selected={active === shelf.id}
              aria-controls={`shelf-panel-${shelf.id}`}
              onClick={() => setActive(shelf.id)}
            >
              {shelf.label}
            </button>
          ))}
        </div>

        <div id={`shelf-panel-${active}`} role="tabpanel" aria-labelledby={`shelf-tab-${active}`}>
          {active === 'roadmap' && (
            <>
              <p className="shelf-intro">{copy.booksIntro}</p>
              <div className="filters" role="group" aria-label={copy.booksFilterLabel}>
                {(['all', ...bookCategories] as const).map((item) => (
                  <button
                    className="chip-btn"
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                  >
                    {item === 'all' ? copy.booksAll : item}
                  </button>
                ))}
              </div>
              <ol className="roadmap">
                {phases.map((item) => (
                  <li className="phase" key={item.phase}>
                    <span className="phase-no" aria-label={`Phase ${item.phase}`}>{String(item.phase).padStart(2, '0')}</span>
                    <div className="phase-main">
                      <div className="phase-row">
                        <span className="label">{copy.booksCore}</span>
                        <h3>{item.core.title}</h3>
                        <span className="phase-author">{item.core.author}</span>
                      </div>
                      {item.parallel.map((parallel) => (
                        <div className="phase-row parallel" key={parallel.title}>
                          <span className="label">{copy.booksParallel}</span>
                          <h4>{parallel.title}</h4>
                          <span className="phase-author">{parallel.author}</span>
                        </div>
                      ))}
                    </div>
                    <div className="phase-side">
                      <span className="chip">{item.purpose}</span>
                      <StatusBadge status={item.status} />
                    </div>
                  </li>
                ))}
              </ol>
              {category === 'all' && (
                <button className="btn btn-small show-more" type="button" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>
                  {expanded ? copy.booksShowLess : copy.booksShowAll}{' '}
                  <span className="btn-icon" aria-hidden="true">{expanded ? '↑' : '↓'}</span>
                </button>
              )}
            </>
          )}
          {active === 'tech' && <Shelf books={techBooks} kind="tech" />}
          {active === 'founder' && <Shelf books={founderBooks} kind="founder" />}
        </div>
      </div>
    </section>
  );
}
