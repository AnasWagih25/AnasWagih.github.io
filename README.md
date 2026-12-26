# Anas Wagih

Personal site built with React, TypeScript and Vite. The production build serves static files, including the project images and fonts.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

## Check the site

```sh
npm run lint
npm run build
npm run preview
```

Pushing to `main` triggers the GitHub Pages workflow. Vite uses relative asset paths so the site can run under a repository path or at a domain root.

## Editing

- `src/App.tsx` contains the introduction, links and Cairo clock.
- `src/work.ts` contains the project gallery, certificates and contact details.
- `src/Coulomb.tsx` pairs Atom N6, Ion S3 and Studio with [Coulomb](https://coulomb.cc/) artwork in `public/projects`.
- `src/Profile.tsx` covers experience, education and contact.
- `src/matrix.ts` maps 13,824 points onto three surfaces. Adjust `hold` and `travel` in seconds. `src/Sculpture.tsx` handles dragging, keyboard rotation, reduced motion and pausing when the canvas leaves the viewport.
