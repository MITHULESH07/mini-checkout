// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Mini Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('successful checkout produces a single confirmation with an order reference', async ({ page }) => {
    await page.getByTestId('add-pen').click();
    await page.getByTestId('customer-name-input').fill('Ada Lovelace');
    await page.getByTestId('place-order-btn').click();

    const confirmation = page.getByTestId('order-confirmation');
    await expect(confirmation).toBeVisible();
    await expect(confirmation).toContainText('Order confirmed');
    await expect(confirmation).toContainText('Ada Lovelace');
    await expect(page.getByTestId('order-reference')).toHaveText(/^ORD-\d{6}$/);
    await expect(page.getByTestId('place-order-btn')).toBeDisabled();
  });

  test('missing required field blocks checkout and preserves cart state', async ({ page }) => {
    await page.getByTestId('add-notebook').click();
    await page.getByTestId('place-order-btn').click();

    await expect(page.getByTestId('validation-error')).toBeVisible();
    await expect(page.getByTestId('validation-error')).toContainText('Please enter your full name');
    await expect(page.getByTestId('order-confirmation')).toBeHidden();

    // Cart state and totals are preserved
    await expect(page.getByTestId('cart-item-notebook')).toBeVisible();
    await expect(page.getByTestId('qty-notebook')).toHaveValue('1');
    await expect(page.getByTestId('order-total')).toHaveText('$16.50');
  });

  test('quantity change updates the exact line total and order total', async ({ page }) => {
    await page.getByTestId('add-pen').click();
    await expect(page.getByTestId('line-total-pen')).toHaveText('$28.00');
    await expect(page.getByTestId('order-total')).toHaveText('$28.00');

    await page.getByTestId('inc-pen').click();
    await expect(page.getByTestId('qty-pen')).toHaveValue('2');
    await expect(page.getByTestId('line-total-pen')).toHaveText('$56.00');
    await expect(page.getByTestId('order-total')).toHaveText('$56.00');

    await page.getByTestId('add-notebook').click();
    await expect(page.getByTestId('line-total-notebook')).toHaveText('$16.50');
    await expect(page.getByTestId('order-total')).toHaveText('$72.50');
  });

  test('empty cart blocks checkout and preserves entered name', async ({ page }) => {
    await page.getByTestId('customer-name-input').fill('Ada Lovelace');
    await page.getByTestId('place-order-btn').click();

    await expect(page.getByTestId('validation-error')).toBeVisible();
    await expect(page.getByTestId('validation-error')).toContainText('Your cart is empty');
    await expect(page.getByTestId('order-confirmation')).toBeHidden();
    await expect(page.getByTestId('customer-name-input')).toHaveValue('Ada Lovelace');
  });

  test('rapid double-click produces only one confirmation', async ({ page }) => {
    await page.getByTestId('add-pen').click();
    await page.getByTestId('customer-name-input').fill('Ada Lovelace');
    await page.getByTestId('place-order-btn').dblclick();

    await expect(page.getByTestId('order-confirmation')).toHaveCount(1);
    await expect(page.getByTestId('order-confirmation')).toBeVisible();
    await expect(page.getByTestId('order-reference')).toHaveText(/^ORD-\d{6}$/);
    await expect(page.getByTestId('place-order-btn')).toBeDisabled();
  });
});
