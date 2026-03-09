import { test, expect } from '@playwright/test';

test('My First Custom Test', async ({ page }) => {
  // 1. Go to Google
  await page.goto('https://www.google.com');

  // 2. Type in the search box (the 'textarea' is Google's search bar)
  await page.locator('textarea[name="q"]').fill('Playwright automation');
  
  // 3. Press Enter on your keyboard
  await page.keyboard.press('Enter');

  // 4. Wait for 3 seconds so you can see the results
  await page.waitForTimeout(3000);
// 5. Take a screenshot of the results
  await page.screenshot({ path: 'google_results.png' });
  console.log('Screenshot saved!');

});