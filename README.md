# Shruti Panchal — Portfolio

A dark-mode React portfolio built with Vite. Deep navy background with purple
and indigo accents, and a small JSX-tag motif in the hero as a nod to being a
React developer.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for deployment (e.g. Vercel/Netlify)

```bash
npm run build
```

This creates a `dist/` folder — that's what you deploy.

## Project structure

```
src/
  data/portfolioData.js   ← ALL your text content lives here (name, skills,
                              projects, education...). Edit this file first.
  components/
    Navbar.jsx / .css
    Hero.jsx / .css
    About.jsx / .css
    Skills.jsx / .css
    Projects.jsx / .css
    ProjectCard.jsx        ← reusable card used inside Projects.jsx
    Education.jsx / .css
    Contact.jsx / .css
    Footer.jsx / .css
  App.jsx                  ← puts every section together, in order
  main.jsx                 ← React's entry point
  index.css                ← global colors, fonts, and shared styles
```

## Making it your own

- **Update content:** open `src/data/portfolioData.js` — every name, project,
  and skill on the page comes from that one file.
- **Change colors:** open `src/index.css` and edit the CSS variables at the
  top (`--bg-deep`, `--accent-violet`, `--accent-indigo`, etc.). Every
  component reuses these, so changing them re-themes the whole site.
- **Add a new project:** add one more object to the `projects` array in
  `portfolioData.js` — the Projects section will render it automatically.
