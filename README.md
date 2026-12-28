# Provio Playwright Automation

Playwright end-to-end automation using TypeScript, the Page Object Model (POM),
and a separate locator layer.

## Requirements

- Node.js 20 or later
- npm

## Setup

```bash
npm install
npx playwright install chromium
```

The local `.env` file defines `BASE_URL`, `TEST_USERNAME`, and `TEST_PASSWORD`.
It is ignored by Git, so credentials remain local.

## Run

```bash
npm test
npm run test:ui
npm run report
npm run typecheck
npm run build
```

The sample test targets `https://www.proviosolutions.com/` by default. Change
`BASE_URL` in `.env` to run it against another site.

```bash
BASE_URL=https://your-test-site.example npm test
```

## Project layout

```text
playwright.config.ts
src/
  locators/       # Element locators grouped by page
  pages/          # Page Object Model classes and page actions
tests/            # Playwright test specifications
```

Keep selectors in `src/locators`, page actions and page-level behavior in
`src/pages`, and scenario assertions in `tests`.