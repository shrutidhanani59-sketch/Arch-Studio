import { useState } from 'react';
import Icon from './Icon.jsx';
import { useReveal } from '../hooks.js';

const empty = { name: '', email: '', type: 'Residential', message: '' };

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address';
    if (form.message.trim().length < 10) er.message = 'Tell us a little more (10+ characters)';
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;
    // TODO: send `form` to your backend / email service here.
    setSent(true);
    setForm(empty);
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container contact reveal" ref={ref}>
        <div className="contact__info">
          <span className="kicker">Contact</span>
          <h2>Let’s build something remarkable.</h2>
          <p>Tell us about your project and we’ll get back to you within one working day.</p>
          <ul className="contact__list">
            <li>
              <Icon name="pin" /> <span>12 Design Avenue, Rajkot, Gujarat</span>
            </li>
            <li>
              <Icon name="mail" /> <a href="mailto:hello@ateliernord.com">hello@ateliernord.com</a>
            </li>
            <li>
              <Icon name="phone" /> <a href="tel:+910000000000">+91 00000 00000</a>
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate>
          {sent && (
            <div className="form__ok" role="status">
              Thank you! Your message has been received.
            </div>
          )}

          <label>
            Name
            <input name="name" value={form.name} onChange={onChange} placeholder="Your name" />
            {errors.name && <em>{errors.name}</em>}
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
            />
            {errors.email && <em>{errors.email}</em>}
          </label>

          <label>
            Project type
            <select name="type" value={form.type} onChange={onChange}>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Interior</option>
              <option>Urban Planning</option>
            </select>
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={onChange}
              placeholder="Tell us about your plot, budget and timeline…"
            />
            {errors.message && <em>{errors.message}</em>}
          </label>

          <button type="submit" className="btn btn--gold">
            Send Message <Icon name="arrowUpRight" size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
