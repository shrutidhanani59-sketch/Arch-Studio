import { processSteps } from '../data.js';
import { useReveal } from '../hooks.js';

export default function Process() {
  const ref = useReveal();
  return (
    <section id="process" className="section section--alt">
      <div className="container reveal" ref={ref}>
        <div className="section__head">
          <span className="kicker">How we work</span>
          <h2>A clear path from idea to building</h2>
        </div>
        <ol className="steps">
          {processSteps.map((s, i) => (
            <li key={s.n} style={{ '--d': `${i * 90}ms` }}>
              <span className="steps__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
