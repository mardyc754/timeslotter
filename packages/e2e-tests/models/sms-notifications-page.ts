import { expect, type Locator, type Page } from "@playwright/test";

export class SmsNotificationsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto("http://localhost:3001/admin/notifications/sms");
  }

  async assertVisibility() {}
}
