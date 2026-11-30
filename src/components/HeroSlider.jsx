import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import SmartImage from './SmartImage.jsx';
import { slides } from '../data.js';

const DELAY = 6000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const count = slides.length;

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  // Autoplay (restarts whenever the slide changes).
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, DELAY);
    return () => clearTimeout(t);
  }, [index, paused, next]);

  // Keyboard arrows.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e) => {
    if (touchX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    }
    touchX.current = null;
    setPaused(false);
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((s, i) => (
        <div
          key={s.title}
          className={`hero__slide ${i === index ? 'is-active' : ''}`}
          aria-hidden={i !== index}
        >
          <SmartImage
            src={s.image}
            alt={s.title}
            className="hero__img"
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchpriority={i === 0 ? 'high' : 'auto'}
          />
          <div className="hero__overlay" />
        </div>
      ))}

      <div className="container hero__content">
        {slides.map((s, i) => (
          <div key={s.kicker} className={`hero__text ${i === index ? 'is-active' : ''}`}>
            <span className="kicker">{s.kicker}</span>
            <h1>{s.title}</h1>
            <p>{s.text}</p>
          </div>
        ))}
        <div className="hero__actions">
          <button className="btn btn--gold" onClick={() => scrollTo('projects')}>
            View Projects <Icon name="arrowUpRight" size={18} />
          </button>
          <button className="btn btn--ghost" onClick={() => scrollTo('contact')}>
            Start a Project
          </button>
        </div>
      </div>

      <div className="hero__controls">
        <button className="round-btn" onClick={prev} aria-label="Previous slide">
          <Icon name="arrowLeft" size={20} />
        </button>
        <div className="hero__counter">
          <b>{String(index + 1).padStart(2, '0')}</b>
          <span className="hero__bar">
            <i key={`${index}-${paused}`} className={paused ? 'is-paused' : ''} />
          </span>
          <span>{String(count).padStart(2, '0')}</span>
        </div>
        <button className="round-btn" onClick={next} aria-label="Next slide">
          <Icon name="arrowRight" size={20} />
        </button>
      </div>

      <div className="hero__dots" role="tablist" aria-label="Choose slide">
        {slides.map((s, i) => (
          <button
            key={s.title}
            role="tab"
            aria-selected={i === index}
            aria-label={`Go to slide ${i + 1}`}
            className={i === index ? 'is-active' : ''}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
