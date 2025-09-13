import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class ServiceExtraRequirementsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/service-extra-requirements`);
  }

  async clickAddButton() {
    await this.page
      .getByRole("button", { name: "Add service extra requirement" })
      .click();
  }

  async clickEditButton() {
    await this.page.getByRole("button", { name: "Edit" }).nth(0).click();
  }

  async clickNextButton() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async clickPreviousButton() {
    await this.page.getByRole("button", { name: "Previous" }).click();
  }

  async assertRecordData() {
    await expect(this.page.locator("tbody")).toContainText(
      "Detergents include",
    );
    await expect(this.page.locator("tbody")).toContainText(
      "Include detergents for service",
    );
    await expect(this.page.locator("tbody")).toContainText("10.00");
  }
}
