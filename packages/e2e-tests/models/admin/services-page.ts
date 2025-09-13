import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class DiscountsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/services`);
  }

  async clickAddButton() {
    await this.page.getByRole("button", { name: "Add service" }).click();
  }

  async clickManageButton() {
    await this.page.getByRole("button", { name: "Edit" }).nth(0).click();
  }

  async clickNextButton() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async clickPreviousButton() {
    await this.page.getByRole("button", { name: "Previous" }).click();
  }

  async assertRecordData() {
    await expect(this.page.locator("tbody")).toContainText("Home Cleaning");
    await expect(this.page.locator("tbody")).toContainText("30 PLN/m2");
    await expect(this.page.locator("tbody")).toContainText("Yes");
  }
}
