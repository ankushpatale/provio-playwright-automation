---
name: test-playwright-app
description: Validate a Playwright change in this repository by running focused checks, diagnosing failures, and reporting exact results.
---

# Test the Playwright Application

Use this skill when validating tests or application changes.

## Validation Workflow

1. Review `package.json` and `playwright.config.ts` to confirm available commands and projects.
2. Run `npm run typecheck` to catch TypeScript errors.
3. Run the narrowest relevant Playwright test:
   `npm test -- tests/provio/<file>.spec.ts`
4. If a failure is caused by environment setup or missing credentials, report it explicitly and provide the required setup.
5. On failure, inspect Playwright's trace, screenshot, and test output before changing selectors or application code.
6. Re-run only the relevant test after a fix.
7. Report the command, outcome, and any environment limitation.

## Environment

- Local `.env` may define `BASE_URL`, `TEST_USERNAME`, and `TEST_PASSWORD`.
- Authenticated tests require `TEST_USERNAME` and `TEST_PASSWORD`.
- The configured browser project is Firefox.
- Tests may open a visible browser because `headless` is `false`.

## Failure Triage

- Missing credentials: check `.env`; do not add credentials to source control.
- Navigation timeout: verify `BASE_URL` and application availability.
- Locator timeout: inspect the current page and verify that the locator is unique and visible.
- Browser launch failure: verify Playwright browser installation.
- Type errors: fix the source or test before rerunning the E2E test.

