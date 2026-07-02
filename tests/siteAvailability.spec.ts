import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing.page';

test('site is available and displays heading', async ({ page }) => {
  const landing = new LandingPage(page);
  await landing.navigate();
  await expect(page).toHaveTitle(/Landing Page/i);
  await expect(landing.heading).toContainText('Infuse your business with synergy');
});
