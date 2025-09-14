import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
export class AdminHomePage {
  readonly page: Page;
  readonly startManagingButton: Locator;
  readonly signInLink: Locator;
  readonly signUpLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.startManagingButton = page.getByRole("button", {
      name: "Start managing",
    });
    this.signInLink = page.getByRole("link", { name: "Sign In" });
    this.signUpLink = page.getByRole("link", { name: "Sign Up" });
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/`);
  }

  async assertVisibility() {
    await expect(
      this.page.getByRole("heading", { name: "Welcome to the Timeslotter!" }),
    ).toBeVisible();
    await expect(
      this.page.getByText("This is an application that"),
    ).toBeVisible();
    await expect(
      this.page.getByRole("link", { name: "Timeslotter" }),
    ).toBeVisible();
  }

  async adminLinkToHaveText(text: string) {
    await expect(this.page.getByRole("link", { name: text })).toBeVisible();
  }

  async clickSignIn() {
    await this.signInLink.click();
  }

  async clickSignUp() {
    await this.signUpLink.click();
  }

  async clickStartManaging() {
    await this.startManagingButton.click();
  }

  async pageObjectModel() {
    await this.assertVisibility();
  }
}
