import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class ChangeDiscountPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/discounts/2/change`);
  }

  async fillOutForm() {
    await this.page
      .getByRole("textbox", { name: "Name" })
      .fill("Every three weeks");
    await this.page.getByRole("spinbutton", { name: "Reoccurrence" }).fill("3");
    await this.page.getByRole("combobox").click();
    await this.page.getByLabel("Week").getByText("Week").click();
    await this.page
      .getByRole("spinbutton", { name: "Discount percentage" })
      .fill("40");
  }

  async clickSubmitButton() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSuccessMessage() {
    await expect(
      this.page.getByText("Discount changed successfully"),
    ).toBeVisible();
  }
}
