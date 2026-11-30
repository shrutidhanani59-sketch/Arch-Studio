import { stats } from '../data.js';
import { useCountUp } from '../hooks.js';

function Stat({ value, suffix, label }) {
  const [ref, n] = useCountUp(value);
  return (
    <div className="stat" ref={ref}>
      <b>
        {n}
        {suffix}
      </b>
      <span>{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Studio numbers">
      <div className="container stats__grid">
        {stats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
