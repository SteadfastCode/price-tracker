# Price Tracker

Personal price tracker for Amazon and deal sites. Hosted at pricetracker.steadfastcode.tech.

## Stack

- **Frontend:** Svelte + Vite → GitHub Pages
- **API:** Node.js + Express → Railway
- **Database:** MongoDB Atlas
- **Price sources:** Rainforest API (Amazon, Best Buy, Target), SlickDeals RSS
- **Scheduled checks:** GitHub Actions cron

## Structure

```
price-tracker/
  api/        Express API + price check jobs
  frontend/   Svelte app
  .github/    Workflows for cron jobs + Pages deployment
```

## Development

```bash
# API
cd api && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```
