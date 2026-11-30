import SmartImage from './SmartImage.jsx';
import { aboutImages } from '../data.js';
import { useReveal } from '../hooks.js';

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" className="section">
      <div className="container about reveal" ref={ref}>
        <div className="about__media">
          <SmartImage src={aboutImages.main} alt="Modern house exterior" className="about__img-main" />
          <SmartImage src={aboutImages.small} alt="Minimal interior" className="about__img-small" />
          <div className="about__badge">
            <b>12</b>
            <span>Years of crafting spaces</span>
          </div>
        </div>

        <div className="about__text">
          <span className="kicker">About the studio</span>
          <h2>We design with purpose, precision and a love for light.</h2>
          <p>
            Atelier Nord is an independent architecture and interior studio. Our team of architects,
            designers and engineers works closely with every client to create spaces that are
            functional, timeless and deeply personal.
          </p>
          <p>
            From private villas to commercial landmarks, we focus on honest materials, clean
            geometry and sustainable thinking — so each building feels right today and remains
            relevant for decades.
          </p>
          <ul className="ticks">
            <li>Award-winning, multidisciplinary team</li>
            <li>Sustainable and energy-efficient by default</li>
            <li>Transparent budgets and on-time delivery</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
