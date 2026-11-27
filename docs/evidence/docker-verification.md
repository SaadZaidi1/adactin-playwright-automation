# Hosted Docker Verification

The Playwright framework was verified inside Docker on a GitHub-hosted Ubuntu virtual machine.

| Field | Result |
|---|---|
| Workflow | Docker Verification |
| Run | [GitHub Actions run 46038107407](https://github.com/SaadZaidi1/adactin-playwright-automation/actions/runs/46038107407) |
| Commit | `6f3a34bea73dada16e333a404c5677c55ea9fe6f` |
| Job | Build image and run UI/API tests |
| Docker image | `adactin-playwright:github-verification` |
| Test projects | Chromium UI and API |
| Result | 16 passed |
| Test duration | 1.8 minutes |
| Container exit code | 0 |
| Workflow conclusion | Success |
| Artifact | `docker-verification-1` (reports, logs, test results, and image metadata) |

Successful workflow stages:

1. Checkout repository.
2. Record hosted Docker environment.
3. Build the Playwright Docker image.
4. Run Chromium UI and API tests inside the container.
5. Copy and upload Playwright, Allure, test-result, and log artifacts.
6. Enforce the container test exit code.

This verifies the proposal requirement that the framework and tests run successfully inside a Docker container. Jenkins execution evidence remains a separate deliverable because a GitHub-hosted Actions runner is not a Jenkins controller.
