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

test('FAQ opens and closes from keyboard with matching panel state', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'What should I do on my first trip to Rome?' });
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await trigger.focus();
  await trigger.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region', { name: 'What should I do on my first trip to Rome?' })).toBeVisible();
  await trigger.press('Space');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
});
test('payment options expose active and unavailable states', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Credit & debit card' })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('button', { name: /Apple Pay/i })).toBeDisabled();
});

test('gallery can be navigated with keyboard buttons', async ({ page }) => {
  await page.goto('/');
  const selected = page.locator('.slide.selected img').first();
  await expect(selected).toHaveAttribute('alt', 'Trip gallery photo 1 of 5');
  const next = page.getByRole('button', { name: 'Next trip image' });
  await next.focus();
  await next.press('Enter');
  await expect(selected).toHaveAttribute('alt', 'Trip gallery photo 2 of 5');
  await expect(next).toBeFocused();
  await page.getByRole('button', { name: 'Previous trip image' }).press('Space');
  await expect(selected).toHaveAttribute('alt', 'Trip gallery photo 1 of 5');
});

test('demo prevents card entry and payment', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('complementary', { name: 'Demo notice' })).toContainText('No bookings, reservations or payments are made.');
  await expect(page.getByRole('textbox', { name: 'Name on card' })).toBeDisabled();
  await expect(page.getByRole('spinbutton', { name: 'Card number' })).toBeDisabled();
  for (const button of await page.getByRole('button', { name: 'Payment unavailable in demo' }).all()) {
    await expect(button).toBeDisabled();
  }
});
for (const width of [320, 768, 1280]) {
  test(`layout fits ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('textbox', { name: 'Full name', exact: true }).fill('Demo visitor');
    await expect(page.getByRole('textbox', { name: 'Full name', exact: true })).toBeVisible();
    await page.screenshot({ path: `test-results/checkout-${width}.png`, fullPage: true });
  });
}
