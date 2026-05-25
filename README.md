# Charm Universe

A React + Vite + TypeScript replica of the site at
`https://charm-universe-letters.lovable.app/`.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Notes

- All images are hot-linked from the original lovable.app deployment.
  If you want to bundle them, download from `https://charm-universe-letters.lovable.app/assets/`
  and update `src/lib/assets.ts` to use local imports.
- Routes match the original: `/`, `/charm-universe`, `/savoir-faire`,
  `/garden-of-luck`, `/register`.
- Fonts: Cormorant Garamond + Inter, loaded from Google Fonts in `index.html`.
