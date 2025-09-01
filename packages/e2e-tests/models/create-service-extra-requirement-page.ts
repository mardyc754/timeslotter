import { expect, type Locator, type Page } from "@playwright/test";

export class CreateServiceExtraRequirementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(
      "http://localhost:3001/admin/service-extra-requirements/create",
    );
  }

  async assertVisibility() {}
}
