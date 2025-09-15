import { expect, Locator, type Page } from "@playwright/test";

type FillOutFormData = {
  name?: string;
  reoccurrence?: string;
  reoccurrenceType?: "Day" | "Week" | "Month";
  discountPercentage?: string;
};
export class ChangeDiscountPage {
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
    this.reoccurrenceTypeSelect = page.getByRole("combobox", {
      name: "Reoccurrence type",
    });
    this.discountPercentageInput = page.getByRole("spinbutton", {
      name: "Discount percentage",
    });
    this.saveButton = page.getByRole("button", { name: "Save" });
  }

  async fillOutForm(data: FillOutFormData) {
    await this.nameInput.fill(data.name ?? "");
    if (data.reoccurrence) {
      await this.reoccurrenceInput.fill(data.reoccurrence);
    }

    if (data.reoccurrenceType) {
      await this.reoccurrenceTypeSelect.click();
      await this.page
        .getByLabel(data.reoccurrenceType)
        .getByText(data.reoccurrenceType)
        .click();
    }

    await this.discountPercentageInput.fill(data.discountPercentage ?? "");
  }

  async clickSubmitButton() {
    await this.saveButton.click();
  }

  async assertSuccessMessage() {
    await expect(
      this.page.getByText("Discount changed successfully"),
    ).toBeVisible();
  }
}
