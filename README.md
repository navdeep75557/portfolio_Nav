# Navdeep Singh — AI Engineer portfolio

Personal site: LLM products, RAG systems and the full-stack apps around them.

**Live:** https://portfolio-nav-sigma.vercel.app

## Highlights

- **Ask my portfolio** — a small retrieval pipeline over the site's own content (BM25 with query
  expansion, light reranking, extractive answers with numbered citations). Runs entirely in the browser.
- **Scroll-driven work gallery** with real screenshots, a filterable list of every project, and a
  detail view with a live preview of each deployed app.
- Interactive skills (pick a skill to see where it was used), filterable certifications with
  verification links, `Ctrl K` command palette, `T` for dark mode.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · shadcn/ui · Vitest

## Develop

```bash
npm install
npm run dev      # http://localhost:8080
npm test         # unit tests (retrieval engine)
npm run build    # production build in dist/
```

## Editing content

Everything shown on the site lives in [`src/data/portfolio.ts`](src/data/portfolio.ts) — profile,
projects, experience, skills and certifications. Project screenshots go in `public/projects/`.
