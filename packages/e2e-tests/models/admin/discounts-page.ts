import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class DiscountsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/discounts`);
  }

  async clickAddButton() {
    await this.page.getByRole("button", { name: "Add discount" }).click();
  }

  async assertOnceFrequencyButtonToBeDisabled() {
    await expect(
      this.page.getByRole("cell", { name: "Edit" }).first(),
    ).toBeDisabled();
  }

  async assertFrequencyButtonsToBeEnabled() {
    const editButtons = (
      await this.page.getByRole("cell", { name: "Edit" }).all()
    ).slice(1);

    for (const editButton of editButtons) {
      await expect(editButton).not.toBeDisabled();
    }
  }

  async clickEditButton() {
    await this.page.getByRole("button", { name: "Edit" }).nth(1).click();
  }

  async clickNextButton() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async clickPreviousButton() {
    await this.page.getByRole("button", { name: "Previous" }).click();
  }

  async assertRecordData() {
    await expect(this.page.locator("tbody")).toContainText("Once a week");
    await expect(this.page.locator("tbody")).toContainText("None");
  }
}
