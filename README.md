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

The complete component and execution diagram is in [docs/architecture.md](docs/architecture.md).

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

Every run writes a Playwright HTML report to `playwright-report`, raw Allure results to `allure-results`, and structured execution logs to `logs`. UI tests attach a final screenshot, named test steps, important step screenshots, and per-test logs.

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

The repository contains both a declarative `Jenkinsfile` (required project delivery) and the Part 08 Windows Freestyle helper. For Pipeline-as-Code, create a **Pipeline** job, choose **Pipeline script from SCM**, select Git, and point it to this repository and `Jenkinsfile`.

The declarative pipeline:

- polls source control every five minutes and also runs on a weekday schedule;
- builds the pinned Docker image;
- executes the Chromium UI and API projects;
- publishes Playwright HTML and Allure reports;
- archives screenshots, traces, videos, test results, and structured logs;
- always removes its temporary container.

For the manual Freestyle workflow from Part 08, configure the job as follows:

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
| Part 06 – API | JSON-driven GET/POST/PUT/DELETE tests with status, body, schema, header, and response-time assertions |
| Part 07 – Docker | Pinned official Playwright image and `.dockerignore` |
| Part 08 – Jenkins CI/CD | Declarative Jenkinsfile, Freestyle helper, report/artifact publishing, schedules, and GitHub Actions |

## Test design notes

- Dates are generated in the future so the search suite does not expire.
- Each browser test gets a fresh context, avoiding shared login state.
- The booking scenario records its generated order number and cancels it during the same test.
- Cleanup runs from a `finally` block, so a failed confirmation assertion still cancels the reservation.
- Normal regression runs skip the full itinerary-history check because the shared lab account has a very large dataset. Cleanup uses a targeted order-number lookup and aborts the oversized response body after the authenticated cancellation is accepted.
- The teaching site can occasionally change the selected room type during booking; this is retained as a `known-defect` report annotation while the selected search result is asserted strictly.
- CI uses one worker and retries because the public teaching site can be slow; local runs remain parallel and retry-free.
- API tests use JSONPlaceholder's documented simulated CRUD behavior and may be redirected with `API_BASE_URL`.

## Submission evidence

CI screenshots belong in `docs/evidence`. They must be captured from a real successful Jenkins build. Docker Desktop requires hardware virtualization; enable Intel VT-x/AMD-V in BIOS/UEFI before attempting the local container and Jenkins evidence run if Windows reports virtualization disabled.
