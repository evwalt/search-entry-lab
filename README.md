# Search Entry Lab

Search Entry Lab is an open-source retail discovery prototype tailored to senior UI roles focused on navigation and search entry. It combines server-rendered entry, faceted product discovery, accessible suggestions, Redux-managed interface state, and mock REST endpoints in a deployable Next.js app.

## Why this project fits the target role

- Demonstrates React 19, TypeScript, HTML/CSS/Sass, and Redux Toolkit in a search-first storefront flow.
- Uses Next.js App Router for server-rendered initial search results and route-handler APIs.
- Includes Jest and React Testing Library coverage for search behavior and keyboard interaction.
- Ships with ESLint, GitHub Actions CI, and Vercel-ready deployment behavior.

## Stack

- Next.js 16
- React 19
- TypeScript
- Redux Toolkit + React Redux
- Sass modules
- Jest + React Testing Library

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run test
npm run build
```

## Deploying to Vercel

This app relies on SSR and route handlers, so Vercel is the best fit.

```bash
npm install -g vercel
vercel
```

If you prefer a repo-connected deployment, import the repository into Vercel and accept the default Next.js settings.

## Resume-ready project entry

Search Entry Lab (2026): Built an open-source search and navigation prototype with Next.js, React 19, TypeScript, Redux Toolkit, and SSR, featuring keyboard-accessible suggestions, faceted filtering, REST route handlers, and CI-backed quality checks to showcase retail search UI ownership.
