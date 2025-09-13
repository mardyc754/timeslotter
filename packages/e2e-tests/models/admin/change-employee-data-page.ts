import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import { fillPhoneNumberInput } from "../../utils/locatorUtils";

type FillOutFormData = {
  firstName: string;
  lastName: string;
  phone?: string;
};

export class ChangeEmployeeDataPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillOutForm(data: FillOutFormData) {
    await this.page
      .getByRole("textbox", { name: "First Name" })
      .fill(data.firstName);
    await this.page
      .getByRole("textbox", { name: "Last Name" })
      .fill(data.lastName);
    await fillPhoneNumberInput(this.page, "Phone", data.phone ?? "");
  }

  async assignToPrimaryService(serviceName: string) {
    await this.page
      .locator("div")
      .filter({ hasText: /^Primary servicesSelect\.\.\.$/ })
      .locator("svg")
      .click();
    await this.page.getByRole("option", { name: serviceName }).click();
  }

  async assignToSecondaryService(serviceName: string) {
    await this.page
      .locator("div")
      .filter({ hasText: /^Secondary servicesSelect\.\.\.$/ })
      .locator("svg")
      .click();
    await this.page.getByRole("option", { name: serviceName }).click();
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

  async assertChangeEmployeeDataSuccess() {
    await expect(this.page.getByText("Employee data changed")).toBeVisible();
  }
}
