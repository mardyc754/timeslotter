import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class SignUpPage {
  readonly page: Page;
  readonly submitButton: Locator;
  readonly passwordTooShortMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.submitButton = page.locator('button[type="submit"]');
    this.passwordTooShortMessage = page.getByText("Password must be atleast 8");
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/sign-up`);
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
    await this.submitButton.click();
  }

  async assertSubmissionSuccess() {
    const successMessage = this.page.getByText("Registration successfull");
    await expect(successMessage).toBeVisible();
  }

  async assertSubmissionFailed() {
    const errorMessage = this.page.getByText("Registration failed");
    await expect(errorMessage).toBeVisible();
  }

  async assertPasswordTooShortMessage() {
    await expect(this.passwordTooShortMessage).toHaveCount(2);
  }

  async assertPasswordDoesNotMatchMessage() {
    const errorMessage = this.page.getByText("Passwords do not match");
    await expect(errorMessage).toBeVisible();
  }

  async createNewAccount(data: { [key: string]: string }) {
    await this.goto();
    await this.fillOutForm(data);
    await this.submitForm();
  }

  async assertVisibility() {}
}
