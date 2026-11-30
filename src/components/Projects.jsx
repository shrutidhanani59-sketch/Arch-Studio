import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon.jsx';
import SmartImage from './SmartImage.jsx';
import { categories, projects } from '../data.js';
import { useReveal } from '../hooks.js';

export default function Projects() {
  const ref = useReveal();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null); // index within filtered list

  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const close = () => setSelected(null);
  const step = (d) => setSelected((i) => (i === null ? i : (i + d + list.length) % list.length));

  // Lightbox keyboard controls + scroll lock.
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, list.length]);

  const current = selected !== null ? list[selected] : null;

  return (
    <section id="projects" className="section">
      <div className="container reveal" ref={ref}>
        <div className="section__head">
          <span className="kicker">Selected work</span>
          <h2>Featured projects</h2>
          <p>A look at recent buildings and interiors from our studio.</p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              className={`chip ${filter === c ? 'is-active' : ''}`}
              onClick={() => {
                setFilter(c);
                setSelected(null);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="gallery">
          {list.map((p, i) => (
            <button
              key={p.id}
              className={`tile tile--${(i % 6) + 1}`}
              onClick={() => setSelected(i)}
              aria-label={`Open ${p.title}`}
            >
              <SmartImage src={p.image} alt={p.title} />
              <span className="tile__shade" />
              <span className="tile__info">
                <small>{p.category}</small>
                <strong>{p.title}</strong>
              </span>
              <span className="tile__arrow">
                <Icon name="arrowUpRight" size={20} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={close}>
          <button className="lightbox__close round-btn" onClick={close} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev round-btn"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous project"
          >
            <Icon name="arrowLeft" size={20} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <SmartImage src={current.image.replace('w=1200', 'w=1800')} alt={current.title} loading="eager" />
            <figcaption>
              <div>
                <h3>{current.title}</h3>
                <p>
                  {current.category} · {current.location} · {current.year}
                </p>
              </div>
              <span>
                {selected + 1} / {list.length}
              </span>
            </figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--next round-btn"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next project"
          >
            <Icon name="arrowRight" size={20} />
          </button>
        </div>
      )}
    </section>
  );
}
