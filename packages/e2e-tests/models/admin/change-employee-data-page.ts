import { expect, Locator, type Page } from "@playwright/test";

import {
  fillPhoneNumberInput,
  selectMultiSelectOption,
} from "../../utils/locatorUtils";

type FillOutFormData = {
  firstName: string;
  lastName: string;
  phone?: string;
};

export class ChangeEmployeeDataPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "Last Name" });
    this.saveButton = page.getByRole("button", { name: "Save" });
  }

  async fillOutForm(data: FillOutFormData) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await fillPhoneNumberInput(this.page, "Phone", data.phone ?? "");
  }

  async assignToPrimaryService(serviceName: string) {
    await selectMultiSelectOption(this.page, "Primary services", serviceName);
  }

  async assignToSecondaryService(serviceName: string) {
    await selectMultiSelectOption(this.page, "Secondary services", serviceName);
  }

  async clickSaveButton() {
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

  async assertChangeEmployeeDataSuccess() {
    await expect(this.page.getByText("Employee data changed")).toBeVisible();
  }
}
