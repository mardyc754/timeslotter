import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class PaymentsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/payments`);
  }

  async fillOutForm() {
    await this.page
      .getByRole("textbox", { name: "Stripe Publishable Key" })
      .fill(process.env.STRIPE_PUBLISHABLE_KEY!);
    await this.page
      .getByRole("textbox", { name: "Stripe Secret Key" })
      .fill(process.env.STRIPE_SECRET_KEY!);
    await this.page
      .getByRole("textbox", { name: "Stripe Webhook Secret" })
      .fill(process.env.STRIPE_WEBHOOK_SECRET!);
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertFormSubmitted() {
    await expect(
      this.page.getByText("Payment Gateway settings changed successfully"),
    ).toBeVisible();
  }

  async resetForm() {
    await this.page.getByRole("button", { name: "Reset" }).click();
  }

  async assertFormReset() {
    await expect(
      this.page.getByText("Payment Gateway settings removed successfully"),
    ).toBeVisible();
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
