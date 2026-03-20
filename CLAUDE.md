## What Is This Repo?

Personal Amazon (and deal site) price tracker. Hosted at **pricetracker.steadfastcode.tech**. Built by Daniel Ecker, Steadfast Code, Lititz PA.

Tracks product prices across sources, stores history in MongoDB, and sends email alerts when a target price is hit.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Svelte + Vite → GitHub Pages |
| API | Node.js + Express → Railway |
| Database | MongoDB Atlas (M0 free tier) |
| Price Sources | Rainforest API (Amazon, BestBuy, Target), SlickDeals RSS |
| Scheduled Checks | GitHub Actions cron (every 6 hours) |
| Email Alerts | Nodemailer + Gmail app password |

---

## Architecture

- **Frontend** (`/frontend`) — Svelte SPA, static build deployed to GitHub Pages via GitHub Actions
- **API** (`/api`) — Express REST API hosted on Railway, handles CRUD and price check orchestration
- **Cron** (`.github/workflows/price-check.yml`) — GitHub Actions hits `POST /products/check` on a schedule

Price checks loop through all active products, fetch prices from each configured source, store a price history point in MongoDB, and send an email alert if the target price is hit.

---

## Key Design Decisions

**Track Buy Box price, not specific seller URLs.** Rainforest API returns the Amazon Buy Box winner, which aggregates seller competition naturally. No need to track individual listings.

**Multi-source per product.** A tracked product can have both an Amazon source (via Rainforest) and a SlickDeals RSS keyword. The lowest price across all sources wins. SlickDeals is free (no API key) via RSS feed.

**Alert reset logic.** Once an alert is sent, `alertSent` is set to `true` to avoid repeat emails. It resets to `false` if the price rises back above target, so a future drop triggers a fresh alert.

**No Vercel.** Originally considered but not free for orgs. GitHub Pages (frontend) + Railway (API) + GitHub Actions (cron) replaces it entirely.

---

## Environment Variables

### API (`/api/.env`)
```
MONGODB_URI=
RAINFOREST_API_KEY=
ALERT_EMAIL_FROM=
ALERT_EMAIL_PASSWORD=   # Gmail app password
ALERT_EMAIL_TO=
FRONTEND_URL=https://pricetracker.steadfastcode.tech
PORT=3000
```

### Frontend (`/frontend/.env`)
```
VITE_API_URL=https://your-railway-api.up.railway.app
```

GitHub Actions secrets needed: `API_URL` (for the cron job to call).

---

## Next Steps

- [ ] `git init`, create repo under `steadfastcode` org, push
- [ ] Sign up for [Rainforest API](https://rainforestapi.com) (free trial available)
- [ ] Set up MongoDB Atlas free M0 cluster, get connection string
- [ ] Deploy API to Railway, set env vars
- [ ] Add GitHub Actions workflow to deploy frontend to GitHub Pages
- [ ] Add `API_URL` secret to GitHub repo for the cron job
- [ ] Add CNAME record in DNS: `pricetracker` → `steadfastcode.github.io`
- [ ] Set custom domain in GitHub Pages repo settings
- [ ] Test end-to-end: add Pixel 10, trigger manual check, verify email alert

---

## Why Not CamelCamelCamel?

CCC is ASIN/URL-based. The gap this fills: multi-seller keyword search so you track a product concept (e.g. "Google Pixel 10 unlocked") rather than a specific listing, and SlickDeals deal alerting alongside Amazon price history in one place.
