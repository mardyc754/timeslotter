import { expect, type Locator, type Page } from "@playwright/test";

export class ChangeServiceExtraRequirementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(
      "http://localhost:3001/admin/service-extra-requirements/1/change",
    );
  }

  async assertVisibility() {}
}
