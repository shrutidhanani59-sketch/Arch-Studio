# Atelier Nord — Architecture Website (React + Vite)

A modern, dark-themed, fully responsive architecture studio website.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## What's inside

- **Hero image slider** — autoplay, arrows, dots, progress bar, keyboard + swipe, pause on hover
- **About**, **Services**, **Process**, **Stats** (animated counters)
- **Projects gallery** — category filter + lightbox (Esc / arrow keys)
- **Testimonials slider**
- **Contact form** with validation (hook up your backend in `Contact.jsx`)
- Sticky navbar with active-section highlight and mobile menu
- Responsive down to small phones, respects `prefers-reduced-motion`

## Customize

- Text, images and projects: `src/data.js` (images are Unsplash URLs — replace with your own)
- Colors and fonts: CSS variables at the top of `src/styles.css`
- Studio name: `Navbar.jsx`, `Footer.jsx`, `index.html`

If a remote image fails to load, a built-in placeholder is shown instead.
"# Arch-Studio" 
