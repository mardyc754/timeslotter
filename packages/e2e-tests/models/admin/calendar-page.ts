import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class CalendarPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/calendar`);
  }

  async assertVisibility() {}
}
