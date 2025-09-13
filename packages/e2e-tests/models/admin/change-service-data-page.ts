import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class ChangeServiceDataPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/services/1/change`);
  }

  async assertHeadingToContainServiceName(serviceName: string) {
    await expect(this.page.getByRole("heading")).toContainText(
      `Change ${serviceName} service data`,
    );
  }

  async clickIsPrimaryServiceCheckbox() {
    await this.page
      .getByRole("checkbox", { name: "Is primary service?" })
      .click();
  }
  async fillOutForm() {
    await this.page.getByRole("textbox", { name: "Service name" }).click();
    await this.page
      .getByRole("textbox", { name: "Service name" })
      .fill("Test service");
    await this.page.getByRole("textbox", { name: "Unit name" }).click();
    await this.page
      .getByRole("textbox", { name: "Unit name" })
      .fill("square meter");
    await this.page.getByRole("textbox", { name: "Unit short name" }).click();
    await this.page
      .getByRole("textbox", { name: "Unit short name" })
      .fill("m2");
    await this.page.getByRole("textbox", { name: "Price per unit" }).click();
    await this.page.getByRole("textbox", { name: "Price per unit" }).fill("10");
    await this.page
      .getByRole("spinbutton", { name: "Duration per unit (in minutes)" })
      .click();
    await this.page
      .getByRole("spinbutton", { name: "Duration per unit (in minutes)" })
      .fill("18");
    await this.page
      .getByRole("spinbutton", { name: "Minimum number of units if" })
      .click();
    await this.page
      .getByRole("spinbutton", { name: "Minimum number of units if" })
      .fill("10");
  }

  async clickSubmit() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertServiceDataChanged() {
    await expect(
      this.page.getByText("Service data changed successfully"),
    ).toBeVisible();
  }
}
