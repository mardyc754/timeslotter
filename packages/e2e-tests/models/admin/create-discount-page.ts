import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type FillOutFormData = {
  name?: string;
  reoccurrence?: string;
  reoccurrenceType?: "Day" | "Week" | "Month";
  discountPercentage?: string;
};
export class CreateDiscountPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly reoccurrenceInput: Locator;
  readonly reoccurrenceTypeSelect: Locator;
  readonly discountPercentageInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByRole("textbox", { name: "Name" });
    this.reoccurrenceInput = page.getByRole("spinbutton", {
      name: "Reoccurrence",
    });
    this.reoccurrenceTypeSelect = page.getByRole("combobox");
    this.discountPercentageInput = page.getByRole("spinbutton", {
      name: "Discount percentage",
    });
    this.saveButton = page.getByRole("button", { name: "Save" });
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/discounts/create`);
  }

  async assertURL() {
    await this.page.waitForURL(/\/admin\/discounts\/create$/);
  }

  async fillOutForm(data: FillOutFormData) {
    await this.nameInput.fill(data.name || "");
    await this.reoccurrenceInput.fill(data.reoccurrence || "");
    await this.reoccurrenceTypeSelect.click();
    await this.page.getByLabel(data.reoccurrenceType || "").click();
    await this.discountPercentageInput.fill(data.discountPercentage || "");
  }

  async clickSubmitButton() {
    await this.saveButton.click();
  }

  async assertSuccessMessage() {
    await expect(
      this.page.getByText("Discount created successfully"),
    ).toBeVisible();
  }
}
