import { type Page, expect } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type FillOutFormData = {
  requirementName?: string;
  description?: string;
  price?: string;
};
export class ChangeServiceExtraRequirementPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(
      `${baseAdminURL}/admin/service-extra-requirements/1/change`,
    );
  }

  async fillOutForm(data: FillOutFormData) {
    await this.page
      .getByRole("textbox", { name: "Name" })
      .fill(data.requirementName ?? "");
    await this.page
      .getByRole("textbox", { name: "Description" })
      .fill(data.description ?? "");
    await this.page
      .getByRole("textbox", { name: "Price for requirement" })
      .fill(data.price ?? "");
  }

  async clickSubmitButton() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertFormSubmitted() {
    await expect(
      this.page.getByText(
        "Service extra requirement data changed successfully",
      ),
    ).toBeVisible();
  }
}
