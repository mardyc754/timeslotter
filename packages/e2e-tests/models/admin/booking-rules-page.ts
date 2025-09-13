import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class BookingRulesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/booking-rules`);
  }

  async fillOutForm() {
    await this.page
      .getByRole("spinbutton", { name: "Minimum gap between visits (" })
      .fill("15");
    await this.page
      .getByRole("textbox", { name: "Working from" })
      .fill("09:00");
    await this.page.getByRole("textbox", { name: "Working to" }).fill("17:00");
    await this.page
      .getByRole("spinbutton", { name: "Hours without free" })
      .fill("12");
    await this.page
      .getByRole("spinbutton", { name: "Percentage to pay on" })
      .fill("75");
    await this.page
      .getByRole("spinbutton", { name: "Maximum booking days ahead" })
      .fill("90");
    await this.page.getByRole("button", { name: "Remove Sunday" }).click();
    await this.page.getByRole("button", { name: "Remove Saturday" }).click();
    await this.page.locator("#bookingRulesForm svg").click();
    await this.page.getByRole("option", { name: "Sunday" }).click();
    await this.page.locator("#bookingRulesForm svg").nth(2).click();
    await this.page.getByRole("option", { name: "Saturday" }).click();
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSubmitSuccessful() {
    await expect(this.page.getByText("Booking rules changed")).toBeVisible();
  }

  async assertVisibility() {}
}
