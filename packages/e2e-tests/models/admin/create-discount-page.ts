import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type FillOutFormData = {
  name?: string;
  reoccurrence?: string;
  reoccurrenceType?: "Day" | "Week" | "Month";
  discountPercentage?: string;
};
export class CreateDiscountPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/discounts/create`);
  }

  async assertURL() {
    await this.page.waitForURL(/\/admin\/discounts\/create$/);
  }

  async fillOutForm(data: FillOutFormData) {
    await this.page
      .getByRole("textbox", { name: "Name" })
      .fill(data.name || "");
    await this.page
      .getByRole("spinbutton", { name: "Reoccurrence" })
      .fill(data.reoccurrence || "");
    await this.page.getByRole("combobox").click();
    await this.page
      .getByLabel(data.reoccurrenceType || "")
      .getByText(data.reoccurrenceType || "Month")
      .click();
    await this.page
      .getByRole("spinbutton", { name: "Discount percentage" })
      .fill(data.discountPercentage || "");
  }

  async clickSubmitButton() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSuccessMessage() {
    await expect(
      this.page.getByText("Discount created successfully"),
    ).toBeVisible();
  }
}
