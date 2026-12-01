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

test('field labels persist and phone input preserves leading zeroes', async ({ page }) => {
  await page.goto('/');
  const name = page.getByRole('textbox', { name: 'Full name', exact: true });
  await name.fill('Demo visitor');
  await name.press('Tab');
  await expect(name).toHaveAccessibleName('Full name');
  await expect(name).toHaveValue('Demo visitor');
  await page.getByText('Full name', { exact: true }).click();
  await expect(name).toBeFocused();
  const phone = page.getByRole('textbox', { name: 'Phone number' });
  await phone.fill('0123456789');
  await expect(phone).toHaveValue('0123456789');
  await expect(page.getByRole('combobox', { name: 'Country code' })).toBeVisible();
  const ids = await page.locator('input[id]').evaluateAll(inputs => inputs.map(input => input.id));
  expect(new Set(ids).size).toBe(ids.length);
});
