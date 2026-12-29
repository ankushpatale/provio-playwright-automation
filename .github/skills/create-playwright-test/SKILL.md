---
name: create-playwright-test
description: Create or extend a Playwright test in this repository using the existing POM, locator, authentication, and test conventions.
---

# Create a Playwright Test

Use this skill when adding or changing an end-to-end test.

## Workflow

1. Inspect the relevant page object, locator files, existing tests, and `playwright.config.ts`.
2. Reuse the existing POM and locator layer. Add selectors to `src/provio/locators/*.locators.json`; keep selector strings out of tests when practical.
3. Add page actions to `src/provio/pages/*.page.ts` when behavior is reused or represents a page-level operation.
4. Put scenarios in `tests/provio/*.spec.ts`.
5. Use `loginAsTestUser(page)` for authenticated scenarios.
6. Use role/text/href-based locators that describe user-visible behavior. Prefer `getByRole`, `getByText`, or a stable selector from the locator JSON.
7. Assert meaningful outcomes with `expect`, such as visibility, URL changes, or page state, rather than only performing clicks.
8. Keep test setup focused and avoid hard-coded credentials.
9. Run type checking and the smallest relevant Playwright test command.

## Repository Conventions

- Imports use double quotes and semicolons.
- Page object methods are generally static.
- Locators are imported from JSON in page objects or tests.
- Authenticated tests call `loginAsTestUser(page)`.
- The configured Playwright project is Firefox.
- The test directory is `tests`.

## New Test Checklist

- [ ] Added or reused the required locator.
- [ ] Added or reused the required page action.
- [ ] Added the scenario to the appropriate `tests/provio/*.spec.ts` file.
- [ ] Added a meaningful assertion.
- [ ] Avoided duplicate setup and unrelated changes.
- [ ] Ran `npm run typecheck`.
- [ ] Ran the targeted test with `npm test -- tests/provio/<file>.spec.ts`.

