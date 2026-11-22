# Framework Architecture

```mermaid
flowchart TD
    CI[GitHub push or Jenkins schedule] --> J[Jenkins Declarative Pipeline]
    J --> D[Docker Playwright Container]
    D --> R[Playwright Test Runner]
    R --> UI[UI Test Suites]
    R --> API[API Test Suite]
    UI --> F[Fixtures and Hooks]
    UI --> P[Page Objects]
    API --> RC[API Request Context]
    F --> U[Utilities: logging, waits, screenshots, dates]
    P --> APP[Adactin Hotel Application]
    RC --> SVC[JSONPlaceholder API]
    TD[JSON Test Data] --> UI
    TD --> API
    R --> HTML[Playwright HTML Report]
    R --> ALLURE[Allure Results and Report]
    R --> ART[Logs, Screenshots, Traces, Videos]
    J --> HTML
    J --> ALLURE
    J --> ART
```

## Component responsibilities

| Layer | Responsibility |
|---|---|
| `tests/ui` | Business scenarios and assertions for login, search, booking, and cleanup |
| `tests/api` | JSON-driven HTTP method, contract, header, and performance validation |
| `testdata` | Credentials, booking inputs, API endpoints, payloads, schemas, and expected results |
| `pages` | Page-specific locators and reusable actions |
| `fixtures` | Global lifecycle, automatic navigation/authentication, logging, and report attachments |
| `utilities` | Dates, data access, screenshots, explicit waits, and structured execution logs |
| `playwright.config.js` | Projects, retries, timeouts, artifacts, and reporters |
| `Dockerfile` | Reproducible browser and Node execution environment |
| `Jenkinsfile` | Checkout, image build, UI/API execution, report publication, and artifact archival |

## Execution flow

1. Jenkins checks out the repository after source polling or on its weekday schedule.
2. Docker builds the pinned Playwright image and runs Chromium UI plus API projects.
3. Global setup initializes logging; fixtures initialize every test and browser context.
4. Tests read JSON data and interact through page objects or `APIRequestContext`.
5. Global teardown closes the framework lifecycle.
6. Jenkins publishes Playwright and Allure reports and archives logs and diagnostics.
