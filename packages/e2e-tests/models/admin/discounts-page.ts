import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type RecordData = {
  name: string;
  discountPercentage?: string;
};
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

  async goToLastPage() {
    let nextButton = this.page.getByRole("button", { name: "Next" });

    while (await nextButton.isEnabled()) {
      await nextButton.click();
      nextButton = this.page.getByRole("button", { name: "Next" });
    }
  }

  async assertFirstButtonToBeDisabled() {
    await expect(
      this.page.getByRole("button", { name: "Edit" }).first(),
    ).toBeDisabled();
  }

  async clickSecondEditButton() {
    await this.page.getByRole("button", { name: "Edit" }).nth(1).click();
  }

  async clickLastEditButton() {
    await this.page.getByRole("button", { name: "Edit" }).last().click();
  }

  async clickNextButton() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async clickPreviousButton() {
    await this.page.getByRole("button", { name: "Previous" }).click();
  }

  async assertRecordData(data: RecordData) {
    await expect(this.page.locator("tbody")).toContainText(data.name);
    await expect(this.page.locator("tbody")).toContainText(
      data.discountPercentage || "None",
    );
  }
}
