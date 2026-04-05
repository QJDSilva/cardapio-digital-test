const { test, expect } = require('@playwright/test');

test('deve mostrar itens do cardápio', async ({ page }) => {
  await page.goto('http://127.0.0.1:5500');

  await expect(page.locator('text=Tasty Burger').nth(0)).toBeVisible();
});
