import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
export class AdminHomePage {
  readonly page: Page;
  readonly startManagingButton: Locator;
  readonly signInLink: Locator;
  readonly signUpLink: Locator;
  readonly heading: Locator;
  readonly description: Locator;
  readonly timeslotterLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.startManagingButton = page.getByRole("button", {
      name: "Start managing",
    });
    this.signInLink = page.getByRole("link", { name: "Sign In" });
    this.signUpLink = page.getByRole("link", { name: "Sign Up" });
    this.heading = page.getByRole("heading", {
      name: "Welcome to the Timeslotter!",
    });
    this.description = page.getByText("This is an application that");
    this.timeslotterLink = page.getByRole("link", { name: "Timeslotter" });
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/`);
  }

  async assertVisibility() {
    await expect(this.heading).toBeVisible();
    await expect(this.description).toBeVisible();
    await expect(this.timeslotterLink).toBeVisible();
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
