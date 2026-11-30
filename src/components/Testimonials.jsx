import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { testimonials } from '../data.js';
import { useReveal } from '../hooks.js';

export default function Testimonials() {
  const ref = useReveal();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  return (
    <section className="section">
      <div
        className="container reveal"
        ref={ref}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="section__head">
          <span className="kicker">Kind words</span>
          <h2>What our clients say</h2>
        </div>

        <div className="quotes">
          <div className="quotes__track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {testimonials.map((t) => (
              <figure className="quote" key={t.name}>
                <Icon name="quote" size={40} className="quote__icon" />
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="quotes__dots">
          {testimonials.map((t, idx) => (
            <button
              key={t.name}
              className={idx === i ? 'is-active' : ''}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
