# Adactin Hotel Playwright Automation

This project implements all eight supplied lab manuals and extends their login example through the complete Adactin Hotel workflow: login, search, selection, booking details, booking confirmation, itinerary lookup, cancellation, and logout. It also includes positive and negative UI cases, JSON-driven data, API CRUD tests, Page Object Model classes, hooks, screenshots, HTML/Allure reporting, Docker, GitHub Actions, and a Jenkins-friendly build script.

## Framework structure

```text
fixtures/             Shared navigation/authentication fixtures and afterEach hook
pages/                Page Object Model classes
testdata/             JSON login, search, guest, and payment data
tests/ui/             Login, search/selection, booking/itinerary tests
tests/api/            GET, POST, PUT, and DELETE API tests
utilities/            Dates, data loading, and report screenshots
scripts/              Jenkins Docker build/run/report script
.github/workflows/    GitHub Actions CI
```

## Prerequisites

- Node.js 20 or newer (Node.js 24 is used in CI)
- npm
- Java 8+ only if opening an Allure report locally
- Docker Desktop only for container execution

The checked-in test account from the manuals is used by default. To use a different Adactin account, set `ADACTIN_USERNAME` and `ADACTIN_PASSWORD`. Do not commit real credentials; `.env` is ignored.

## Install and run

```powershell
npm install
npx playwright install
npm test
```

Useful focused commands:

```powershell
npm run test:login
npm run test:booking
npm run test:api
npm run test:headed
npm run report
```

Run one browser explicitly:

```powershell
npx playwright test tests/ui --project=chromium
```

## Reports

Every run writes a Playwright HTML report to `playwright-report` and raw Allure results to `allure-results`. UI tests attach a final screenshot, named test steps, and important step screenshots.

```powershell
npm run report
npm run allure:generate
npm run allure:open
```

## Docker

The Docker image tag matches the installed Playwright version, preventing browser binary/version mismatches.

```powershell
docker build -t adactin-playwright .
docker run --rm -e CI=true adactin-playwright
```

Supply a different account without baking credentials into the image:

```powershell
docker run --rm -e CI=true -e ADACTIN_USERNAME -e ADACTIN_PASSWORD adactin-playwright
```

## Jenkins Freestyle setup

Follow Part 08 for the Windows Jenkins, Docker Desktop, GitHub credential, webhook, and ngrok setup. Configure the job as follows:

1. Source Code Management: Git; branch `*/main` (or `*/master`).
2. Build trigger: **GitHub hook trigger for GITScm polling**.
3. Add `ADACTIN_USERNAME` and `ADACTIN_PASSWORD` through Jenkins Credentials and bind them as secret text environment variables.
4. Build step: **Execute Windows batch command** with `call scripts\jenkins-ci.bat`.
5. Post-build action: **Publish HTML reports**, directory `playwright-report`, index `index.html`.
6. GitHub webhook payload: `https://YOUR-NGROK-DOMAIN/github-webhook/`, content type `application/json`, push events only.

The script preserves the test exit code, copies HTML and Allure artifacts out even after failures, removes the temporary container, and returns the correct success/failure result to Jenkins.

## Manual coverage map

| Manual | Implemented evidence |
|---|---|
| Part 01 – setup/execution | Playwright config, browser projects, assertions, HTML report, login suite |
| Part 02 – JSON data | `testdata/*.json` and reusable data helpers |
| Part 03 – POM | One class per application page in `pages/` |
| Part 04 – Allure | Dual HTML/Allure reporters, named steps, attachments |
| Part 05 – hooks | Auto-navigation/auth fixtures and `afterEach` screenshot hook |
| Part 06 – API | Independent GET/POST/PUT/DELETE request tests with status/body/header assertions |
| Part 07 – Docker | Pinned official Playwright image and `.dockerignore` |
| Part 08 – Jenkins CI/CD | Jenkins batch pipeline, report publishing instructions, GitHub Actions workflow |

## Test design notes

- Dates are generated in the future so the search suite does not expire.
- Each browser test gets a fresh context, avoiding shared login state.
- The booking scenario records its generated order number and cancels it during the same test.
- Cleanup runs from a `finally` block, so a failed confirmation assertion still cancels the reservation.
- Normal regression runs skip the full itinerary-history check because the shared lab account has a very large dataset. Cleanup uses a targeted order-number lookup and aborts the oversized response body after the authenticated cancellation is accepted.
- The teaching site can occasionally change the selected room type during booking; this is retained as a `known-defect` report annotation while the selected search result is asserted strictly.
- CI uses one worker and retries because the public teaching site can be slow; local runs remain parallel and retry-free.
- API tests use JSONPlaceholder's documented simulated CRUD behavior and may be redirected with `API_BASE_URL`.
