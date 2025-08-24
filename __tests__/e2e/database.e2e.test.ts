import { test, expect } from '@playwright/test';

test('E2E: User can create a new project', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.click('text=Login');
  await page.fill('#email', 'test@example.com');
  await page.fill('#password', 'password');
  await page.click('text=Submit');

  await page.click('text=Create New Project');
  await page.fill('#project-name', 'E2E Project');
  await page.fill('#project-description', 'E2E Description');
  await page.click('text=Create');

  const projectName = await page.textContent('text=E2E Project');
  expect(projectName).toBe('E2E Project');
});