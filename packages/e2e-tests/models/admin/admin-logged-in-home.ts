import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class AdminLoggedInHomePage {
  readonly page: Page;
  readonly generalSettingsTodo: Locator;
  readonly bookingRulesTodo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.generalSettingsTodo = this.page.getByRole("link", {
      name: "Configure general settings",
    });

    this.bookingRulesTodo = this.page.getByRole("link", {
      name: "Configure booking rules",
    });
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin`);
  }

  async assertRedirectToSignIn() {
    expect(this.page.url()).toBe(`${baseAdminURL}/sign-in`);
  }

  async assertSidebarVisibility() {
    const sidebarLinks = [
      "General settings",
      "Booking rules",
      "Payments",
      "Calendar",
      "Services",
      "Service extra requirements",
      "Email notifications",
      "SMS notifications",
      "Discounts",
      "Employees",
      "Show booking page preview",
    ];

    for (const linkText of sidebarLinks) {
      const link = this.page.getByRole("link", { name: linkText, exact: true });
      await expect(link).toBeVisible();
    }
  }

  async assertVisibility() {
    await expect(this.generalSettingsTodo).toBeVisible();
    await expect(this.bookingRulesTodo).toBeVisible();
  }

  async clickBookingPagePreview() {
    const bookingPagePreview = this.page.getByRole("link", {
      name: "Show booking page preview",
    });
    await bookingPagePreview.click();
  }
}
