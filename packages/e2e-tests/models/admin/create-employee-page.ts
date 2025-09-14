import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import {
  fillPhoneNumberInput,
  selectMultiSelectOption,
} from "../../utils/locatorUtils";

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
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "Last Name" });
    this.emailInput = page.getByRole("textbox", { name: "Email" });
    this.passwordInput = page.getByRole("textbox", {
      name: "Password",
      exact: true,
    });
    this.confirmPasswordInput = page.getByRole("textbox", {
      name: "Confirm Password",
      exact: true,
    });
    this.saveButton = page.getByRole("button", { name: "Save" });
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/employees/create`);
  }

  async assertURL() {
    await expect(this.page).toHaveURL(/\/admin\/employees\/create$/);
  }

  async fillOutForm(data: FillOutFormData) {
    await fillPhoneNumberInput(this.page, "Phone", data.phone ?? "");
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email ?? "");
    await this.passwordInput.fill(data.password ?? "");
    await this.confirmPasswordInput.fill(data.confirmPassword ?? "");
  }

  async assignToPrimaryService(data: string) {
    // await this.page
    //   .locator("div")
    //   .filter({ hasText: /^Primary services.+/ })
    //   .locator("svg")
    //   .first()
    //   .click();
    // await this.page.getByRole("option", { name: data, exact: true }).click();
    await selectMultiSelectOption(this.page, "Primary services", data);
  }

  async assignToFirstPrimaryService() {
    await this.page
      .locator("div")
      .filter({ hasText: /^Primary services.+/ })
      .locator("svg")
      .first()
      .click();
    await this.page.getByRole("option").first().click();
  }

  async assignToSecondaryService(data: string) {
    await selectMultiSelectOption(this.page, "Secondary services", data);
  }

  async clickSaveButton() {
    await this.saveButton.click();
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
