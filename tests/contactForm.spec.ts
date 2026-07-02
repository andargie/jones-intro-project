import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing.page';
import { ThankYouPage } from '../pages/thankYou.page';

test('fill contact form and submit', async ({ page }) => {
  const landing = new LandingPage(page);
  await landing.navigate();

  await landing.fillForm({
    name: 'Daniel andargie',
    email: 'danielandargie@getjones.com',
    phone: '05512345678',
    company: 'Jones',
    website: 'https://www.getjones.com',
  });

  await landing.selectEmployeeCount('51-500');

  await landing.takeScreenshot('form-filled-before-submit');

  await landing.submitForm();

  const thankYou = new ThankYouPage(page);
  await thankYou.isAvailable();
  const messageVisible = await thankYou.isConfirmationMessageDisplayed();

  if (messageVisible) {
    console.log('Thank you page successfully appeared');
  }
});
