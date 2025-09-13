import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class CreateServicePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/services/create`);
  }

  async fillOutFormPrimary() {
    await this.page
      .getByRole("textbox", { name: "Service name" })
      .fill("Test service");
    await this.page.getByRole("textbox", { name: "Unit name" }).fill("unit");
    await this.page.getByRole("textbox", { name: "Unit short name" }).fill("u");
    await this.page.getByRole("textbox", { name: "Price per unit" }).fill("10");
    await this.page
      .getByRole("spinbutton", { name: "Duration per unit (in minutes)" })
      .fill("20");
    await this.page
      .getByRole("checkbox", { name: "Is primary service?" })
      .click();
    await this.page
      .getByRole("spinbutton", { name: "Minimum number of units if" })
      .fill("20");
  }

  async fillOutMultiSelects() {
    await this.page.locator(".css-19bb58m").first().click();
    await this.page.locator(".css-19bb58m").first().click();
    await this.page
      .locator(".css-13cymwt-control > .css-hlgwow > .css-19bb58m")
      .first()
      .click();
    await this.page.getByRole("option", { name: "Once", exact: true }).click();
    await this.page
      .locator(
        "div:nth-child(3) > .css-b62m3t-container > .css-13cymwt-control > .css-hlgwow > .css-19bb58m",
      )
      .click();
    await this.page.getByRole("option", { name: "Detergents include" }).click();
  }

  async fillOutFormSecondary() {
    await this.page
      .getByRole("textbox", { name: "Service name" })
      .fill("Test service");
    await this.page.getByRole("textbox", { name: "Unit name" }).fill("unit");
    await this.page.getByRole("textbox", { name: "Unit short name" }).fill("u");
    await this.page.getByRole("textbox", { name: "Price per unit" }).fill("10");
    await this.page
      .getByRole("spinbutton", { name: "Duration per unit (in minutes)" })
      .fill("20");
  }

  async fillOutFormPrimaryIncorrect() {
    await this.page
      .getByRole("textbox", { name: "Service name" })
      .fill("Test service");
    await this.page.getByRole("textbox", { name: "Unit name" }).fill("unit");
    await this.page.getByRole("textbox", { name: "Unit short name" }).fill("u");
    await this.page.getByRole("textbox", { name: "Price per unit" }).fill("10");
    await this.page
      .getByRole("spinbutton", { name: "Duration per unit (in minutes)" })
      .fill("20");
    await this.page
      .getByRole("checkbox", { name: "Is primary service?" })
      .click();
  }

  async clickSubmit() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  assertPrimaryServiceRequiredError() {
    expect(
      this.page
        .getByText(
          "Primary service must have minimum number of units or minimum cost",
        )
        .all(),
    ).toHaveLength(2);
  }

  async assertServiceCreated() {
    await expect(
      this.page.getByText("Service created successfully!"),
    ).toBeVisible();
  }
}
