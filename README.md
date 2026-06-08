# Portfolio

Personal portfolio site. Built with Vue 3 (`<script setup>`) and Vite.

## Development

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # build production bundle to dist/
npm run preview  # preview the production build
```

## Content

All copy, links and structured data live in [`src/data/portfolio.js`](src/data/portfolio.js). Components import from it — edit the file, save, components re-render.

## Structure

```
.
├── index.html
├── vite.config.js
├── public/
│   ├── profile/                user.jfif
│   └── projects/               project screenshots
└── src/
    ├── main.js
    ├── App.vue
    ├── style.css               design tokens + global styles
    ├── data/portfolio.js       all site content
    ├── directives/reveal.js    v-reveal IntersectionObserver fade-in
    └── components/             one .vue per section
```
