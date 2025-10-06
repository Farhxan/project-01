import { test, expect } from '@playwright/test';

test('Pipex.ai - Open Get Quotation form, close, and navigate to Fin Tube', async ({ page, context }) => {
  // 1) Go to Pipex.ai
  await page.goto('https://pipex.ai/');
  await page.waitForLoadState('domcontentloaded');

  // 2) Click "Drop Your Request" button
  await page.getByRole('button', { name: 'Drop Your Request' }).click();

  // 4) Click Cancel button using your copied selector
  await page.locator(".RFQ-form-cancel-btn").click();
  console.log('Popup closed successfully!');

  // 5) Scroll down to “Product wise Listings” section
  await page.getByText('Product wise Listings').scrollIntoViewIfNeeded();

  // 6) Click on Category “Fin Tube”
  const [newPage] = await Promise.all([
    context.waitForEvent('page'), // wait for the new tab to open
    page.locator('div.category-box-top a[aria-label="view-Fin Tube"]').click() // click Fin Tube link
  ]);

  // 7) Wait for the new page to load
  await newPage.waitForLoadState('domcontentloaded');

  // 8) Validate the title is Fin Tube
  await expect(newPage).toHaveTitle(/Fin Tube/);

  // 9) Take a screenshot of the Fin Tube page
  await newPage.screenshot({ path: 'FinTubePage.png', fullPage: true });

  console.log('Fin Tube page opened and screenshot taken!');
});
