import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type RecordData = {
  serviceName: string;
  price: string;
  isPrimaryService: string;
};

export class ServicesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/services`);
  }

  async assertURL() {
    await this.page.waitForURL(/\/admin\/services$/);
  }

  async clickAddButton() {
    await this.page.getByRole("button", { name: "Add service" }).click();
  }

  async clickFirstEditButton() {
    await this.page.getByRole("button", { name: "Edit" }).nth(0).click();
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
    // await expect(this.page.locator("tbody")).toContainText("Home Cleaning");
    // await expect(this.page.locator("tbody")).toContainText("30 PLN/m2");
    // await expect(this.page.locator("tbody")).toContainText("Yes");
    await expect(this.page.locator("tbody")).toContainText(data.serviceName);
    await expect(this.page.locator("tbody")).toContainText(data.price);
    await expect(this.page.locator("tbody")).toContainText(
      data.isPrimaryService,
    );
  }
}
