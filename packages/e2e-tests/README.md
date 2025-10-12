# e2e-tests

The package containing E2E tests for Timeslotter App written in Playwright

# To run the tests

1. Build the project with using `compose.yaml` in repository root

```bash
docker-compose up -d --build
```

2. Run the tests by using command

```bash
# headless mode
npx playwright test

# UI mode
npx playwright test --ui
```
