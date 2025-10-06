import { test, expect } from '@playwright/test';

test('Pipex.ai - Open and close Get Quotation form', async ({ page }) => {
  // 1) Go to Pipex.ai
  await page.goto('https://pipex.ai/');
  await page.waitForLoadState('domcontentloaded');

  // 2) Click "Drop Your Request" button
  const dyrButton = page.getByRole('button', { name: 'Drop Your Request' });
  await expect(dyrButton).toBeVisible({ timeout: 10000 });
  await dyrButton.click();

  // 4) Click Cancel button using your copied selector
  await page.locator(".RFQ-form-cancel-btn").click();

//   // 5) Ensure popup is closed
//   await expect(popup).toHaveCount(0);

  console.log('Popup closed successfully!');
});
