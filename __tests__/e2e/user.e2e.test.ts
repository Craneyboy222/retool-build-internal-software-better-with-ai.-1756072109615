import { test, expect } from '@playwright/test';

test.describe('User Management End-to-End Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'securePassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can create a new project', async ({ page }) => {
    await page.click('text=Create New Project');
    await page.fill('input[name="projectName"]', 'New Project');
    await page.click('button[type="submit"]');
    await expect(page).toHaveText('New Project');
  });

  test('User can view project details', async ({ page }) => {
    await page.click('text=New Project');
    await expect(page).toHaveText('Project Details');
  });

  test('User can delete a project', async ({ page }) => {
    await page.click('text=New Project');
    await page.click('text=Delete Project');
    await page.click('text=Confirm');
    await expect(page).not.toHaveText('New Project');
  });
});