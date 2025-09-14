import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

type FillOutFormData = {
  stripePublishableKey: string;
  stripeSecretKey: string;
  stripeWebhookSecret: string;
};
export class PaymentsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/payments`);
  }

  async fillOutForm(data: FillOutFormData) {
    await this.page
      .getByRole("textbox", { name: "Stripe Publishable Key" })
      .fill(data.stripePublishableKey ?? "");
    await this.page
      .getByRole("textbox", { name: "Stripe Secret Key" })
      .fill(data.stripeSecretKey ?? "");
    await this.page
      .getByRole("textbox", { name: "Stripe Webhook Secret" })
      .fill(data.stripeWebhookSecret ?? "");
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertFormSubmitted() {
    await expect(
      this.page.getByText("Payment Gateway settings changed successfully"),
    ).toBeVisible({ timeout: 60000 });
  }

  async resetForm() {
    await this.page.getByRole("button", { name: "Reset" }).click();
  }

  async assertFormReset() {
    await expect(
      this.page.getByText("Payment Gateway settings removed successfully"),
    ).toBeVisible({ timeout: 60000 });
  }

  async assertFormValuesEmpty() {
    await expect(
      this.page.getByRole("textbox", { name: "Stripe Publishable Key" }),
    ).toHaveValue("");
    await expect(
      this.page.getByRole("textbox", { name: "Stripe Secret Key" }),
    ).toHaveValue("");
    await expect(
      this.page.getByRole("textbox", { name: "Stripe Webhook Secret" }),
    ).toHaveValue("");
  }

  async assertVisibility() {}
}
