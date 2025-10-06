// tests/multi-tab.spec.js
import { test, chromium } from '@playwright/test';

test('open pipex.ai search, click link that opens new tab, switch and screenshot', async () => {
  // Launch Chromium with slowMo (500ms per action)
  const browser = await chromium.launch({
    headless: false,  // set true if you don’t want to see the browser
    slowMo: 500
  });

  // Create context with video recording
  const context = await browser.newContext({
    recordVideo: {
      dir: 'test-results/videos/', // video will be stored here
      size: { width: 1280, height: 720 }
    },
    viewport: { width: 1280, height: 720 }
  });

  const page = await context.newPage();

  // Navigate
  await page.goto('https://pipex.ai/search/s?search=a');
  await page.waitForLoadState('domcontentloaded');

  // Wait for new tab to open
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('a[target="_blank"]')
  ]);

  await newPage.waitForLoadState('load');

  // Screenshot
  await newPage.screenshot({
    path: 'test-results/screenshots/pipex-new-tab.png',
    fullPage: true
  });

  console.log('✅ Saved screenshot at: test-results/screenshots/pipex-new-tab.png');

  // Close pages
  await newPage.close();
  await page.close();

  // Close context -> this finalizes the video
  const video = await page.video().path();
  await context.close();

  console.log(`🎥 Video saved at: ${video}`);

  await browser.close();
});
