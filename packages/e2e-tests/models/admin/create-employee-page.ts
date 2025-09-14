import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import { fillPhoneNumberInput } from "../../utils/locatorUtils";

type FillOutFormData = {
  firstName: string;
  lastName: string;
  phone?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export class CreateEmployeePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/employees/create`);
  }

  async assertURL() {
    await expect(this.page).toHaveURL(/\/admin\/employees\/create$/);
  }

  async fillOutForm(data: FillOutFormData) {
    await this.page
      .getByRole("textbox", { name: "First Name" })
      .fill(data.firstName);
    await this.page
      .getByRole("textbox", { name: "Last Name" })
      .fill(data.lastName);
    await this.page
      .getByRole("textbox", { name: "Email" })
      .fill(data.email ?? "");

    await fillPhoneNumberInput(this.page, "Phone", data.phone ?? "");

    await this.page
      .getByRole("textbox", { name: "Password", exact: true })
      .fill(data.password ?? "");

    await this.page
      .getByRole("textbox", { name: "Confirm Password", exact: true })
      .fill(data.confirmPassword ?? "");
  }

  async assignToPrimaryService(data: string) {
    await this.page
      .locator("div")
      .filter({ hasText: /^Primary services.+/ })
      .locator("svg")
      .click();
    await this.page.getByRole("option", { name: data, exact: true }).click();
  }

  async assignToFirstPrimaryService(data: string) {
    await this.page
      .locator("div")
      .filter({ hasText: /^Primary services.+/ })
      .locator("svg")
      .click();
    await this.page.getByRole("option").first().click();
  }

  async assignToSecondaryServices(data: string) {
    await this.page
      .locator("div")
      .filter({ hasText: /^Secondary servicesSelect.+/ })
      .locator("svg")
      .click();
    await this.page.getByRole("option", { name: data }).click();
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
