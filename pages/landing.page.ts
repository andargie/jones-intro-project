import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export interface FormData {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  website?: string;
}

export class LandingPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly companyInput: Locator;
  readonly websiteInput: Locator;
  readonly employeesSelect: Locator;
  readonly submitButton: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.phoneInput = page.locator('#phone');
    this.companyInput = page.locator('#company');
    this.websiteInput = page.locator('#website');
    this.employeesSelect = page.locator('#employees');
    this.submitButton = page.locator('button.primary.button');
    this.heading = page.locator('h1');
  }

  async navigate() {
    await super.navigate('/');
  }

  async fillForm(data: FormData) {
    if (data.name) await this.nameInput.fill(data.name);
    if (data.email) await this.emailInput.fill(data.email);
    if (data.phone) await this.phoneInput.fill(data.phone);
    if (data.company) await this.companyInput.fill(data.company);
    if (data.website) await this.websiteInput.fill(data.website);
  }

  async selectEmployeeCount(value: string) {
    await this.employeesSelect.selectOption(value);
  }

  async submitForm() {
    await this.submitButton.click();
  }
}
