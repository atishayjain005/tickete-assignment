import { test, expect } from '@playwright/test';
test('checkout renders without runtime errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Confirm & Pay' })).toBeVisible();
  await expect(page.getByText('Enter your details')).toBeVisible();
  expect(errors).toEqual([]);
});
