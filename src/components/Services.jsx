import Icon from './Icon.jsx';
import { services } from '../data.js';
import { useReveal } from '../hooks.js';

export default function Services() {
  const ref = useReveal();
  return (
    <section id="services" className="section section--alt">
      <div className="container reveal" ref={ref}>
        <div className="section__head">
          <span className="kicker">What we do</span>
          <h2>Services built around your vision</h2>
          <p>End-to-end architecture and design, delivered by one coordinated team.</p>
        </div>

        <div className="grid grid--services">
          {services.map((s, i) => (
            <article className="card" key={s.title} style={{ '--d': `${i * 70}ms` }}>
              <div className="card__icon">
                <Icon name={s.icon} size={28} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
