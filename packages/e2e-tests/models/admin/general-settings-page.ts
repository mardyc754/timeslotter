import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class GeneralSettingsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/general`);
  }

  async fillOutForm() {
    await this.page
      .getByRole("textbox", { name: "Company Name" })
      .fill("New company");
    await this.page
      .getByRole("textbox", { name: "Phone Number" })
      .fill("+48 123-456-789");
    await this.page
      .getByRole("textbox", { name: "Email" })
      .fill("test@company.com");
    await this.page.getByRole("textbox", { name: "Street" }).fill("Testowa");
    await this.page.getByRole("textbox", { name: "House number" }).fill("123");
    await this.page.getByRole("textbox", { name: "Postcode" }).fill("12-345");
    await this.page.getByRole("textbox", { name: "City" }).fill("Testowo");
    await this.page
      .getByRole("textbox", { name: "Homepage main title" })
      .fill("Profesional services");
    await this.page
      .getByRole("textbox", { name: "Homepage sub title" })
      .fill("Order services in our company");
    await this.page.getByRole("radio", { name: "Ocean Breeze" }).click();
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSubmitSuccessful() {
    await expect(this.page.getByText("Company data changed")).toBeVisible();
  }

  async assertVisibility() {}
}
