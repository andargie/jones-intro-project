import { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string = '/') {
    await this.page.goto(path);
  }

  async takeScreenshot(name: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const runId = Math.random().toString(36).substring(2, 8);
    const filename = `${name}_${timestamp}_${runId}.png`;
    await this.page.screenshot({ path: `screenshots/${filename}`, fullPage: true });
  }
}
