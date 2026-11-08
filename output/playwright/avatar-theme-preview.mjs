import { chromium } from '../../playground/node_modules/playwright/index.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const browser = await chromium.launch({
  headless: true,
  args: ['--disable-features=AutofillAiWalletPrivatePasses,AutofillAmbientAutofill'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(pathToFileURL(resolve('output/avatar-theme-exploration/index.html')).href);
  await page.locator('.card').last().waitFor();
  await page.evaluate(() => Promise.all(Array.from(document.images, image => image.decode())));
  const missing = await page.locator('img').evaluateAll(images => images.filter(image => !image.naturalWidth).length);
  if (missing || errors.length) throw new Error(JSON.stringify({ missing, errors }));
  await page.screenshot({ path: 'output/playwright/avatar-themes-light.png', fullPage: true });
  await page.getByRole('button', { name: 'Dark mode', exact: true }).click();
  await page.getByRole('button', { name: 'Rounded square', exact: true }).click();
  await page.locator('[data-theme="3"]').click();
  if (await page.locator('#selectedTitle').textContent() !== 'Clay characters') throw new Error('Theme selection failed');
  await page.screenshot({ path: 'output/playwright/avatar-themes-dark-square.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  if (overflow) throw new Error('Mobile preview overflows horizontally');
  console.log(JSON.stringify({ images: await page.locator('img').count(), themes: 5, loaded: true, themeSwitch: true, darkMode: true, squareCrop: true, mobileOverflow: false, errors }));
} finally {
  await browser.close();
}
