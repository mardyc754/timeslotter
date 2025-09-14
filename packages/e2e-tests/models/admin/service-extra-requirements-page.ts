import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type RecordData = {
  requirementName?: string;
  description?: string;
  price?: string;
};
export class ServiceExtraRequirementsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/service-extra-requirements`);
  }

  async assertURL() {
    await this.page.waitForURL(
      `${baseAdminURL}/admin/service-extra-requirements`,
    );
  }

  async clickAddButton() {
    await this.page
      .getByRole("button", { name: "Add service extra requirement" })
      .click();
  }

  async clickFirstEditButton() {
    await this.page.getByRole("button", { name: "Edit" }).nth(0).click();
  }

  async waitForEditButtonToBeVisible() {
    await expect(
      this.page.getByRole("button", { name: "Edit" }).first(),
    ).toBeVisible();
  }

  async clickNextButton() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async clickPreviousButton() {
    await this.page.getByRole("button", { name: "Previous" }).click();
  }

  async goToLastPage() {
    let nextButton = this.page.getByRole("button", { name: "Next" });

    while (await nextButton.isEnabled()) {
      await nextButton.click();
      nextButton = this.page.getByRole("button", { name: "Next" });
    }
  }

  async assertRecordData(data: RecordData) {
    await expect(this.page.locator("tbody")).toContainText(
      data.requirementName ?? "",
    );
    await expect(this.page.locator("tbody")).toContainText(
      data.description ?? "",
    );
    await expect(this.page.locator("tbody")).toContainText(
      data.price ?? "No description",
    );
  }
}
