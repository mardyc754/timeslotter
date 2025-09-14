import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type FillOutFormData = {
  requirementName?: string;
  description?: string;
  price?: string;
};
export class CreateServiceExtraRequirementPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly priceInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByRole("textbox", { name: "Name" });
    this.descriptionInput = page.getByRole("textbox", { name: "Description" });
    this.priceInput = page.getByRole("textbox", {
      name: "Price for requirement",
    });
    this.saveButton = page.getByRole("button", { name: "Save" });
  }

  async assertURL() {
    await expect(this.page).toHaveURL(
      `${baseAdminURL}/admin/service-extra-requirements/create`,
    );
  }

  async fillOutForm(data: FillOutFormData) {
    await this.nameInput.fill(data.requirementName ?? "");
    await this.descriptionInput.fill(data.description ?? "");
    if (data.price) {
      await this.priceInput.fill(data.price);
    }
  }

  async clickSubmitButton() {
    await this.saveButton.click();
  }

  async assertFormSubmitted() {
    await expect(
      this.page.getByText("Service extra requirement created"),
    ).toBeVisible();
  }

  async assertVisibility() {}
}
