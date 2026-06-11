# Life Dashboard

A personal life-management dashboard for tracking seven life domains — Health, Financial,
Spiritual, Family, Learning, Creative, and Home — built with Next.js 14 (Pages Router),
React 18, and Tailwind CSS.

## Features

- **Dashboard** — all 7 domains as color-accented cards with progress bars and key metrics. Click a card to open that domain.
- **Health tracker** — log weight, blood pressure, steps, water, sleep, and meds. Entries persist in your browser via `localStorage` and survive reloads.
- **Insights** — cross-domain pattern callouts plus a ranked Top 5 actions list.
- **Download CSV** — export all saved health entries from the header.
- Fully responsive; tab switching uses React state (no router).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build && npm start
```

## Deploy

Push to GitHub and import the repo at [vercel.com](https://vercel.com) — no configuration needed.
Every `git push` auto-redeploys.

## Brand colors

Navy `#16325B` · Green `#46B978` · Orange `#F78F28` · Light Blue `#BBDAEB` · Yellow `#FCD700`
