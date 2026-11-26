# Paper & Nib — Mini Checkout & Browser Test Suite

A single-page checkout application with fixed-price products, dynamic cart/total calculations, client-side validation, double-click protection, and an automated Playwright browser test suite.

## Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)

## Setup
```bash
npm install
npx playwright install chromium
```

## Run the Checkout Page Locally
```bash
npm run serve
```
Then open `http://127.0.0.1:4173` in your browser.

## Run Automated Browser Tests
```bash
npm test
```
Playwright automatically starts the local static server (`http://127.0.0.1:4173`), runs all 5 tests in `tests/checkout.spec.js` from a clean state, and shuts down the server when finished.

To watch the tests run in a visible browser:
```bash
npm run test:headed
```

## Deploy to Vercel
This is a static site (`index.html`, `styles.css`, `app.js`) with no build step required, and [.vercelignore](.vercelignore) excludes test and local-server files from deployment.

Using the Vercel CLI:
```bash
npx vercel login
npx vercel --prod
```

Or connect your Git repository in the Vercel dashboard (Framework Preset: **Other**, Output Directory: `.`).

## Project Files
- `index.html` — Single-page checkout markup
- `styles.css` — Layout, typography, and accessible focus/alert styles
- `app.js` — Cart state, total calculations, validation, and idempotent order submission
- `tests/checkout.spec.js` — Automated Playwright browser tests
- `playwright.config.js` — Playwright configuration and local `webServer` setup
- `TEST_PLAN.md` — Prioritized checkout risks, manual test results, and defect log
