import { expect, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";

export class SignInPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string) {
    console.log("Navigating to sign-in page", companyId);
    await this.page.goto(`${baseReservationAppURL}/s/${companyId}/sign-in`);
  }

  async fillOutForm(data: { [key: string]: string }) {
    for (const [key, value] of Object.entries(data)) {
      const input = this.page.locator(`input[name="${key}"]`);
      await input.fill(value);
    }
  }

  async assertFormValues(data: { [key: string]: string }) {
    for (const [key, value] of Object.entries(data)) {
      const input = this.page.locator(`input[name="${key}"]`);
      await expect(input).toHaveValue(value);
    }
  }

  async submitForm() {
    await this.page
      .getByRole("main")
      .getByRole("button", { name: "Sign in", exact: true })
      .click();
  }

  async assertSubmissionSuccess() {
    await expect(this.page.getByText("Login success")).toBeVisible();
  }

  async signInUser(data: { [key: string]: string }) {
    await this.fillOutForm(data);
    await this.submitForm();
    await this.assertSubmissionSuccess();
  }
}
