import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class EmployeesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/employees`);
  }

  async clickAddButton() {
    await this.page.getByRole("button", { name: "Add employee" }).click();
  }

  async clickManageButton() {
    await this.page.getByRole("button", { name: "Manage" }).nth(0).click();
  }

  async clickNextButton() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async clickPreviousButton() {
    await this.page.getByRole("button", { name: "Previous" }).click();
  }

  async assertRecordData() {
    await expect(this.page.locator("tbody")).toContainText("Jan Kowalski");

    await expect(this.page.locator("tbody")).toContainText(
      "jan.kowalski@example.com",
    );
    await expect(this.page.locator("tbody")).toContainText("+48123456789");
    await expect(this.page.locator("tbody")).toContainText("0.0 / 5 (0)");
  }
}
