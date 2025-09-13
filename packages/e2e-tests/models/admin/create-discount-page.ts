import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class CreateDiscountPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/discounts/create`);
  }

  async fillOutForm() {
    await this.page
      .getByRole("textbox", { name: "Name" })
      .fill("Every two months");
    await this.page.getByRole("spinbutton", { name: "Reoccurrence" }).fill("2");
    await this.page.getByRole("combobox").click();
    await this.page.getByLabel("Month").getByText("Month").click();
    await this.page
      .getByRole("spinbutton", { name: "Discount percentage" })
      .fill("5");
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
