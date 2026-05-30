import { test, expect } from '@playwright/test';

test.describe('AI Project Management Multi-Agent E2E Scenarios', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the local Vite web portal
    await page.goto('http://localhost:5173');
  });

  test('Scenario 1: Enter requirement, trigger workflow, and inspect collaborative cards output', async ({ page }) => {
    // 1. Locate textarea and enter requirement text
    const requirementText = 'Build a healthcare appointment booking platform';
    const textarea = page.locator('#requirement-text');
    await expect(textarea).toBeVisible();
    await textarea.fill(requirementText);

    // 2. Prefill or click Run Workflow button
    const runBtn = page.locator('button:has-text("Execute Workflow")');
    await expect(runBtn).toBeEnabled();
    await runBtn.click();

    // 3. Confirm loading animation status triggers
    await expect(page.locator('text=Synthesizing Architecture...')).toBeVisible();

    // 4. Assert the 5 specialized agent output cards populate successfully
    await expect(page.locator('text=Business Analyst Agent output')).toBeVisible({ timeout: 45000 });
    await expect(page.locator('text=Architect Agent output')).toBeVisible();
    await expect(page.locator('text=Risk Assessment Agent output')).toBeVisible();
    await expect(page.locator('text=Scrum Master Agent output')).toBeVisible();
    await expect(page.locator('text=Executive Summary Agent output')).toBeVisible();

    // 5. Ensure Dossier export container renders
    await expect(page.locator('text=Consolidated Deliverables Dossier')).toBeVisible();
  });

  test('Scenario 2: Gracefully handle backend connection failures with user-friendly alerts', async ({ page }) => {
    // 1. Manually redirect settings backend URL to a faulty endpoint to simulate downtime
    await page.click('text=Settings');
    const backendInput = page.locator('input[placeholder*="http://localhost:8000"]');
    await backendInput.fill('http://localhost:9999'); // Faulty port
    await page.click('text=Save Settings');
    await page.click('text=Workspace');

    // 2. Disable simulated local fallback in settings if allowed, or trigger pipeline
    const textarea = page.locator('#requirement-text');
    await textarea.fill('Build booking app');
    await page.click('button:has-text("Execute Workflow")');

    // 3. Confirm that friendly alert highlights communication issues
    await expect(page.locator('text=Failed to communicate with LangGraph backend agent.')).toBeVisible({ timeout: 15000 });
  });

  test('Scenario 3: Validate form behavior on blank requirement entries', async ({ page }) => {
    // 1. Clear input area
    const textarea = page.locator('#requirement-text');
    await textarea.fill('');

    // 2. Proactively assert that Execute button remains disabled
    const runBtn = page.locator('button:has-text("Execute Workflow")');
    await expect(runBtn).toBeDisabled();
  });
});
