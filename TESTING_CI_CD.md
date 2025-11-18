# Testing CI/CD Setup Guide

## Step 1: Test Locally First (Recommended)

Before pushing to GitHub, test that your CI command works locally:

**For Windows PowerShell:**
```powershell
# Option 1: Use PowerShell syntax
$env:CI="true"; npm run test:ci

# Option 2: Use the existing script (easiest)
npm run test:ci:all
```

**For Linux/Mac/Git Bash:**
```bash
# Simulate CI environment locally
CI=true npm run test:ci
```

This will:
- Run tests with CI reporters (HTML, JSON, JUnit, GitHub)
- Use headless mode
- Generate all the artifacts that CI will create

**Expected Output:**
- Tests should run successfully
- You should see `test-results.json` and `test-results.xml` files created
- `playwright-report/` directory should be generated

## Step 2: Verify Files Are Ready

Make sure these files exist and are committed:

```bash
# Check if workflow file exists
ls -la .github/workflows/playwright.yml

# Verify package.json has test:ci script
grep "test:ci" package.json
```

## Step 3: Test via GitHub Actions

### Option A: Push to Trigger (Easiest)

1. **Commit your changes:**
   ```bash
   git add .
   git commit -m "Add CI/CD workflow"
   git push origin main  # or your branch name
   ```

2. **Check GitHub Actions:**
   - Go to your repository on GitHub
   - Click on the "Actions" tab
   - You should see a workflow run starting automatically
   - Click on it to see the progress

### Option B: Create a Test Branch & PR

1. **Create a test branch:**
   ```bash
   git checkout -b test-ci-cd
   git push origin test-ci-cd
   ```

2. **Create a Pull Request:**
   - This will trigger the workflow on PR
   - You can see the status in the PR checks

### Option C: Manual Trigger (workflow_dispatch)

1. Go to GitHub → Actions tab
2. Click on "Playwright Tests" workflow
3. Click "Run workflow" button (top right)
4. Select branch and click "Run workflow"

## Step 4: Monitor the Workflow

### What to Watch For:

1. **Workflow Status:**
   - ✅ Green checkmark = All tests passed
   - ❌ Red X = Tests failed
   - 🟡 Yellow circle = In progress

2. **Job Steps:**
   - Checkout code
   - Setup Node.js
   - Install dependencies
   - Install Playwright browsers
   - Run Playwright tests
   - Upload artifacts

3. **View Logs:**
   - Click on the workflow run
   - Click on the "test" job
   - Expand each step to see detailed logs

## Step 5: View Test Results

### In GitHub Actions:

1. **Download Artifacts:**
   - Scroll to bottom of workflow run
   - Find "Artifacts" section
   - Download:
     - `playwright-report` - HTML report (open index.html)
     - `test-results` - Screenshots/videos on failure
     - `test-results-json` - JSON results
     - `test-results-xml` - JUnit XML

2. **View Inline Annotations:**
   - GitHub Actions reporter shows test results inline
   - Look for test summaries in the workflow output

### Locally After Download:

```bash
# Extract the playwright-report artifact
# Open playwright-report/index.html in browser
# Or use:
npm run report
```

## Step 6: Verify Artifacts

After workflow completes, check:

1. **Artifacts Uploaded:**
   - Should see 4 artifacts in GitHub Actions
   - Each should have files

2. **Test Results:**
   - JSON file should contain test results
   - XML file should be valid JUnit format
   - HTML report should be viewable

## Troubleshooting

### Workflow Not Triggering

**Issue:** Workflow doesn't run on push
- **Fix:** Check branch name matches (main/develop/master)
- **Fix:** Ensure `.github/workflows/playwright.yml` is committed
- **Fix:** Check file is in correct location

### Tests Failing in CI

**Issue:** Tests pass locally but fail in CI
- **Check:** Timeout settings (CI may be slower)
- **Check:** Headless mode compatibility
- **Check:** Environment differences
- **Solution:** Review logs in GitHub Actions

### Artifacts Not Uploading

**Issue:** No artifacts appear
- **Check:** Paths are correct in workflow
- **Check:** Files are generated (check logs)
- **Fix:** Ensure `if: always()` is set

### Browser Installation Fails

**Issue:** Playwright browsers won't install
- **Check:** `--with-deps` flag is present
- **Check:** Ubuntu dependencies are available
- **Solution:** May need to add system dependencies

## Quick Test Checklist

- [ ] Local CI simulation works (`CI=true npm run test:ci`)
- [ ] Workflow file is committed
- [ ] Push triggers workflow
- [ ] All steps complete successfully
- [ ] Artifacts are uploaded
- [ ] Test results are viewable

## Example Test Run

**Windows PowerShell:**
```powershell
# 1. Test locally
npm run test:ci:all

# 2. If successful, commit and push
git add .github/workflows/playwright.yml
git commit -m "Add CI/CD workflow"
git push origin main

# 3. Check GitHub Actions tab
# 4. Wait for workflow to complete
# 5. Download and review artifacts
```

**Linux/Mac/Git Bash:**
```bash
# 1. Test locally
CI=true npm run test:ci

# 2. If successful, commit and push
git add .github/workflows/playwright.yml
git commit -m "Add CI/CD workflow"
git push origin main

# 3. Check GitHub Actions tab
# 4. Wait for workflow to complete
# 5. Download and review artifacts
```

## Next Steps After Successful Test

1. ✅ Set up branch protection rules (require CI to pass)
2. ✅ Add status badges to README
3. ✅ Configure notifications (Slack/Email)
4. ✅ Set up test result dashboards
5. ✅ Enable parallel test execution if needed

