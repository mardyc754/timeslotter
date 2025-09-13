import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class CreateEmployeePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/employees/create`);
  }

  async fillOutForm() {
    await this.page.getByRole("textbox", { name: "First Name" }).fill("John");
    await this.page.getByRole("textbox", { name: "Last Name" }).fill("Doe");
    await this.page
      .getByRole("textbox", { name: "Email" })
      .fill("john.doe@example.com");
    await this.page
      .getByRole("textbox", { name: "Password" })
      .fill("password123");

    await this.page
      .getByRole("textbox", { name: "Confirm Password" })
      .fill("password123");
  }

  async assignToPrimaryServices() {
    await this.page
      .locator("div")
      .filter({ hasText: /^Primary servicesSelect\.\.\.$/ })
      .locator("svg")
      .click();
    await this.page.getByRole("option", { name: "Home Cleaning" }).click();
  }

  async assignToSecondaryServices() {
    await this.page
      .locator("div")
      .filter({ hasText: /^Secondary servicesSelect\.\.\.$/ })
      .locator("svg")
      .click();
    await this.page.getByRole("option", { name: "Test service" }).click();
  }

  async clickSubmitButton() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertErrorMessages() {
    await expect(
      this.page.getByText("At least one service must be selected"),
    ).toBeVisible();
    await expect(
      this.page.getByText("Password must have at least 8 characters"),
    ).toBeVisible();
    await expect(this.page.getByText("Last name is required")).toBeVisible();
    await expect(this.page.getByText("First name is required")).toBeVisible();
  }

  async assertCreateEmployeeSuccess() {
    await expect(
      this.page.getByText("Employee created successfully!"),
    ).toBeVisible();
  }
}
