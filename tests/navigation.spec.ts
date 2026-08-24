import { test, expect } from '@playwright/test';
import { dismissCookies } from '../helpers/chat';

test('Log in and Sign Up navigation works', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await dismissCookies(page);

  await page.getByTestId('log-in-button').click();
  await expect(page).toHaveURL(/\/login/);
  await expect(page).toHaveTitle(/login/i);

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await dismissCookies(page);

  await page.getByTestId('sign-up-button').click();
  await expect(page).toHaveURL(/\/register/);
  await expect(page).toHaveTitle(/join permission/i);
});
