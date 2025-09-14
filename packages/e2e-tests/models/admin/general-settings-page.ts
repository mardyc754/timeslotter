import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type FillOutFormData = {
  companyName: string;
  phoneNumber: string;
  email: string;
  street: string;
  houseNumber: string;
  postcode: string;
  city: string;
  homepageMainTitle: string;
  homepageSubTitle: string;
  themePalette:
    | "Clean Slate"
    | "Modern Minimal"
    | "Ocean Breeze"
    | "Tangerine"
    | "Vintage Paper";
};
export class GeneralSettingsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/general`);
  }

  async fillOutForm(data: Partial<FillOutFormData> = {}) {
    await this.page.getByRole("textbox", { name: "Phone Number" }).clear();
    await this.page
      .getByRole("textbox", { name: "Phone Number" })
      .pressSequentially(data.phoneNumber ?? "");

    await this.page
      .getByRole("textbox", { name: "Company Name" })
      .fill(data.companyName ?? "");

    // await this.page.getByRole("textbox", { name: "Phone Number" }).clear();

    await this.page
      .getByRole("textbox", { name: "Email" })
      .fill(data.email ?? "");
    await this.page
      .getByRole("textbox", { name: "Street" })
      .fill(data.street ?? "");
    await this.page
      .getByRole("textbox", { name: "House number" })
      .fill(data.houseNumber ?? "");
    await this.page
      .getByRole("textbox", { name: "Postcode" })
      .fill(data.postcode ?? "");
    await this.page
      .getByRole("textbox", { name: "City" })
      .fill(data.city ?? "");
    await this.page
      .getByRole("textbox", { name: "Homepage main title" })
      .fill(data.homepageMainTitle ?? "");
    await this.page
      .getByRole("textbox", { name: "Homepage sub title" })
      .fill(data.homepageSubTitle ?? "");
    await this.page
      .getByRole("radio", { name: data.themePalette ?? "" })
      .click();
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSubmitSuccessful() {
    await expect(this.page.getByText("Company data changed")).toBeVisible();
  }

  async assertCompanyCreatedSuccessfully() {
    await expect(
      this.page.getByText("Company data created successfully"),
    ).toBeVisible({ timeout: 15000 });
    await this.page.waitForURL(`${baseAdminURL}/admin`, {
      timeout: 15000,
    });
  }

  async assertVisibility() {}
}
