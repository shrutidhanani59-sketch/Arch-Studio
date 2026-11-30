import { navLinks } from '../data.js';

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <a href="#home" className="logo" onClick={(e) => go(e, 'home')}>
            <span className="logo__mark">AN</span>
            <span className="logo__text">
              Atelier <b>Nord</b>
            </span>
          </a>
          <p className="footer__tag">Architecture &amp; interiors, designed with light.</p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="container footer__bar">
        <span>© {new Date().getFullYear()} Atelier Nord. All rights reserved.</span>
        <span>Photos via Unsplash</span>
      </div>
    </footer>
  );
}
