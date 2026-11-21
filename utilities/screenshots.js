import { test } from '@playwright/test';

export async function attachStepScreenshot(page, name) {
  await test.info().attach(name, {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png'
  });
}

export async function attachScreenshotAfterEach(page, testInfo) {
  if (page.isClosed()) return;
  await testInfo.attach('Final Screenshot', {
    body: await page.screenshot({ fullPage: true }),
    contentType: 'image/png'
  });
}
