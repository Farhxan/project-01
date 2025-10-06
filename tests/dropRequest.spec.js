import { test, expect } from '@playwright/test';

test('Pipex.ai - Open and close Get Quotation form via querySelector', async ({ page }) => {
  // 1) Go to Pipex.ai
  await page.goto('https://pipex.ai/');
  await page.waitForLoadState('domcontentloaded');

  // 2) Click "Drop Your Request" button
  const dyrButton = page.getByRole('button', { name: 'Drop Your Request' });
  await expect(dyrButton).toBeVisible({ timeout: 10000 });
  await dyrButton.click();

  // 3) Wait for the popup container
  const popup = page.locator('div[id="getQuotationForm"], div.dy-popup');
  await expect(popup).toBeVisible({ timeout: 10000 });

  // 4) Click Cancel button using document.querySelector (target the <button>, NOT <svg>)
  await page.evaluate(() => {
    const cancelBtn = document.querySelector(
      "#__next > div > div.user-layout > main > div.banner-section.pipex-container > div.banner-left > div.banner_rfq > div > div.RFQ-form-header > div > button"
    );
    if (cancelBtn) cancelBtn.click();
  });

  // 5) Ensure popup is gone
  await expect(popup).toHaveCount(0);
});
