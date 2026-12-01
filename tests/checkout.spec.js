import { test, expect } from '@playwright/test';
test('checkout renders without runtime errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Confirm & Pay' })).toBeVisible();
  await expect(page.getByText('Enter your details')).toBeVisible();
  expect(errors).toEqual([]);
});

test('countdown reaches zero once without restarting or crashing', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.install();
  await page.goto('/');
  await expect(page.getByRole('timer')).toHaveText('30:00');
  await page.clock.fastForward(29 * 60_000 + 1000);
  await expect(page.getByRole('timer')).toHaveText('0:59');
  await page.clock.fastForward(60_000);
  await expect(page.getByRole('status')).toHaveText('Demo countdown ended. No tickets were reserved.');
  await page.clock.fastForward(60_000);
  await expect(page.getByRole('timer')).toHaveCount(0);
  expect(errors).toEqual([]);
});
