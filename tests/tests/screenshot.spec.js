import { test, expect } from '@playwright/test';
test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  //first name
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('srushti');
  await page.waitForTimeout(2000);
//last name
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('kunde');
  await page.waitForTimeout(2000);
//gmail
  await page.getByRole('textbox', { name: 'name@example.com' }).click();
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('srushti09@gmail.com');
  await page.waitForTimeout(2000);
//for gender
  await page.locator('div').filter({ hasText: /^Female$/ }).click();
  await page.waitForTimeout(2000);
//for mobile number
  await page.getByRole('textbox', { name: 'Mobile Number' }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9172640546');
  await page.waitForTimeout(2000);
  await page.locator('.subjects-auto-complete__value-container').click();
  await page.locator('#subjectsInput').fill('maths');
  await page.getByText('Maths', { exact: true }).click();
  await page.getByText('Music').click();
});