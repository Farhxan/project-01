import { test, expect } from "@playwright/test";

test("Create a Product", async ({ page }) => {
  await page.goto("https://pipex.ai/auth/signin");
  await page.locator("#email").fill("demo@pentagoat.com");
  await page.locator("#password").fill("Pipex@F60");

  const labelText = await page.locator("label[for='captcha']").textContent();
  const numbers = labelText.match(/\d+/g).map(Number);
  const answer = numbers.reduce((sum, num) => sum + num, 0);
  await page.locator("#captcha").fill(answer.toString());

  await page.locator(".__className_28a512.signin-btn").click();
  await page.waitForTimeout(2000);

  await page.click(".slide-sidebar-icn");
  await page.waitForSelector("text=Seller Dashboard", { timeout: 10000 });

  const [sellerPage] = await Promise.all([
    page.context().waitForEvent("page"), // Listen for new page
    page.getByRole("link", { name: "Seller Dashboard" }).click(), // Click the link
  ]);
  await sellerPage.waitForLoadState();

  await sellerPage.click(".AdminSidebarLayout_slideSidebarIcn__n27N_");
  await sellerPage.waitForTimeout(2000);
  await sellerPage.locator("(//span[normalize-space()='Products'])[1]").click();
  await sellerPage.waitForTimeout(500);
  await sellerPage.locator("//a[normalize-space()='Create Product']").click();

  // Wait for the dialog/modal to appear
  await sellerPage
    .waitForSelector("text=Unsaved Changes !!!", { timeout: 3000 })
    .catch(() => {});

  // Click Cancel button in the modal
  const cancelBtn = sellerPage.locator(
    'button.__className_10f679:has-text("Cancel")'
  );
  const isVisible = await cancelBtn
    .isVisible({ timeout: 2000 })
    .catch(() => false);

  if (isVisible) {
    await cancelBtn.click();
    await sellerPage.waitForTimeout(500); // Wait for modal to close
  }

  await sellerPage.waitForTimeout(5000);
});