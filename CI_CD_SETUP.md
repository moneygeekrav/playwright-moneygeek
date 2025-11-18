# CI/CD Setup Guide

## Overview
This project is configured for continuous integration and deployment using GitHub Actions.

## What's Configured

### 1. GitHub Actions Workflow
- **Location**: `.github/workflows/playwright.yml`
- **Triggers**: 
  - Push to `main`, `develop`, or `master` branches
  - Pull requests to these branches
  - Manual trigger via workflow_dispatch
- **Features**:
  - Automatic test execution
  - Artifact upload (reports, screenshots, videos)
  - 60-minute timeout
  - Runs on Ubuntu latest

### 2. Playwright Configuration
- **CI Detection**: Automatically detects CI environment
- **Retries**: 2 retries on CI for flaky tests
- **Reporters**: 
  - HTML report
  - JSON report (for test result parsing)
  - JUnit XML (for CI integration)
  - GitHub Actions reporter (for inline annotations)
- **Artifacts**: Screenshots, videos, and traces on failure

### 3. Package.json Scripts
- `npm run test:ci` - Run tests with CI reporters
- `npm run test:ci:all` - Run all tests with CI=true flag
- Individual test scripts for each flow

## Running Tests Locally

```bash
# Install dependencies
npm install

# Install browsers
npm run install:browsers

# Run all tests
npm test

# Run specific flow
npm run test:auto-a
npm run test:auto-b

# Run with UI mode
npm run test:ui

# Run in headed mode (see browser)
npm run test:headed
```

## CI/CD Best Practices

### Test Reliability
- Tests have explicit waits and visibility checks
- Retries configured for flaky tests
- Timeouts set appropriately (2 min per test, 10 min total)

### Artifact Management
- Reports retained for 30 days
- Screenshots/videos only on failure (saves space)
- Traces available for debugging failed tests

### Performance
- Single worker in CI to avoid conflicts
- Parallel execution disabled for sequential flows
- Browser caching enabled via npm cache

## Viewing Test Results

### In GitHub Actions
1. Go to the "Actions" tab in your repository
2. Click on the workflow run
3. Download artifacts to view HTML reports

### Locally
```bash
# Generate and view HTML report
npm run report

# Open report on specific port
npm run report:open
```

## Troubleshooting

### Tests Failing in CI but Passing Locally
- Check timeout settings (CI may be slower)
- Verify headless mode compatibility
- Check for environment-specific selectors

### Artifacts Not Uploading
- Ensure `test-results/` and `playwright-report/` are in `.gitignore`
- Check artifact size limits (GitHub has 10GB limit per artifact)

### Browser Installation Issues
- Ensure `--with-deps` flag is used
- Check Ubuntu dependencies are installed

## Next Steps

1. **Test Sharding**: Enable parallel test execution by uncommenting matrix strategy
2. **Environment Variables**: Add secrets for test data if needed
3. **Slack/Email Notifications**: Add notification steps on test failure
4. **Test Result Publishing**: Integrate with test result dashboards

