import { expect, type Page } from "@playwright/test";

export class CreateServiceExtraRequirementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(
      "http://localhost:3001/admin/service-extra-requirements/create",
    );
  }

  async fillOutForm() {
    await this.page
      .getByRole("textbox", { name: "Name" })
      .fill("New requirement");
    await this.page
      .getByRole("textbox", { name: "Description" })
      .fill("This is new requirement description");
    await this.page
      .getByRole("textbox", { name: "Price for requirement" })
      .fill("10");
  }

  async fillOutFormWithoutPrice() {
    await this.page
      .getByRole("textbox", { name: "Name" })
      .fill("New requirement");
    await this.page
      .getByRole("textbox", { name: "Description" })
      .fill("This is new requirement description");
  }

  async clickSubmitButton() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertFormSubmitted() {
    await expect(
      this.page.getByText("Service extra requirement created successfully"),
    ).toBeVisible();
  }

  async assertVisibility() {}
}
