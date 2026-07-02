import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ThankYouPage extends BasePage {
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmationMessage = page.locator('h1:has-text("Thank")');
  }

  async isAvailable() {
    await expect(this.page).toHaveTitle(/thank/i);
  }

  async isConfirmationMessageDisplayed(): Promise<boolean> {
    return await this.confirmationMessage.isVisible();
  }
}
