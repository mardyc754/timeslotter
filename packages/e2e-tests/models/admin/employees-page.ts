import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type RecordData = {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  rating?: string;
};
export class EmployeesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/employees`);
  }

  async assertManageButtonVisible() {
    await expect(
      this.page.getByRole("button", { name: "Manage" }).first(),
    ).toBeVisible();
  }

  async clickAddButton() {
    await this.page.getByRole("button", { name: "Add employee" }).click();
  }

  async clickManageButton() {
    await this.page.getByRole("button", { name: "Manage" }).nth(0).click();
  }

  async clickLastManageButton() {
    await this.page.getByRole("button", { name: "Manage" }).last().click();
  }

  async clickNextButton() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async clickPreviousButton() {
    await this.page.getByRole("button", { name: "Previous" }).click();
  }

  async goToLastPage() {
    let nextButton = this.page.getByRole("button", { name: "Next" });

    while (await nextButton.isEnabled()) {
      await nextButton.click();
      nextButton = this.page.getByRole("button", { name: "Next" });
    }
  }

  async assertRecordData(data: RecordData) {
    await expect(this.page.locator("tbody")).toContainText(
      `${data.firstName} ${data.lastName}`,
    );

    await expect(this.page.locator("tbody")).toContainText(data.email ?? "");
    await expect(this.page.locator("tbody")).toContainText(data.phone ?? "");
    await expect(this.page.locator("tbody")).toContainText(data.rating ?? "");
  }
}
