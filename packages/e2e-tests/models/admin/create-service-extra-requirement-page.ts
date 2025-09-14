import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type FillOutFormData = {
  requirementName?: string;
  description?: string;
  price?: string;
};
export class CreateServiceExtraRequirementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(
      `${baseAdminURL}/admin/service-extra-requirements/create`,
    );
  }

  async assertURL() {
    await expect(this.page).toHaveURL(
      `${baseAdminURL}/admin/service-extra-requirements/create`,
    );
  }

  async fillOutForm(data: FillOutFormData) {
    await this.page
      .getByRole("textbox", { name: "Name" })
      .fill(data.requirementName ?? "");
    await this.page
      .getByRole("textbox", { name: "Description" })
      .fill(data.description ?? "");

    if (data.price) {
      await this.page
        .getByRole("textbox", { name: "Price for requirement" })
        .fill(data.price ?? "");
    }
  }

  async clickSubmitButton() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertFormSubmitted() {
    await expect(
      this.page.getByText("Service extra requirement created"),
    ).toBeVisible();
  }

  async assertVisibility() {}
}
