import { expect, type Locator, type Page } from "@playwright/test";
import { exampleAdminUser } from "../../constants";
import { baseAdminURL } from "../../constants";

export class SignInPage {
  readonly page: Page;
  readonly submitButton: Locator;
  readonly passwordTooShortMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.submitButton = page.locator('button[type="submit"]');
    this.passwordTooShortMessage = page.getByText("Password must be atleast 8");
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/sign-in`);
  }

  async fillOutForm(data: { [key: string]: string }) {
    for (const [key, value] of Object.entries(data)) {
      const input = this.page.getByRole("textbox", { name: key });
      await input.fill(value);
    }
  }

  async assertFormValues(data: { [key: string]: string }) {
    for (const [key, value] of Object.entries(data)) {
      const input = this.page.getByRole("textbox", { name: key });
      await expect(input).toHaveValue(value);
    }
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async assertSubmissionSuccess() {
    const successMessage = this.page.getByText("Login success");
    await expect(successMessage).toBeVisible();
  }

  async assertSubmissionFailed() {
    const errorMessage = this.page.getByText("Login failed");
    await expect(errorMessage).toBeVisible();
  }

  async assertPasswordTooShortMessage() {
    await expect(this.passwordTooShortMessage).toBeVisible();
  }

  async logInSuccessfully() {
    await this.goto();
    await this.fillOutForm(exampleAdminUser);
    await this.submitForm();
    await this.assertSubmissionSuccess();
  }

  async assertVisibility() {}
}
