import { expect, type Locator, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";

export class ReservationAppHomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string) {
    await this.page.goto(`${baseReservationAppURL}/s/${companyId}`);
    await this.page.waitForURL(`${baseReservationAppURL}/s/${companyId}`);
  }

  async assertHeadingToHaveText(text: string) {
    await expect(this.page.getByRole("heading", { name: text })).toBeVisible();
  }

  async assertSubtitleToHaveText(text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  async assertFooterToHaveContent(content: { address: string; phone: string }) {
    await expect(this.page.getByText(content.address)).toBeVisible();
    await expect(this.page.getByText(content.phone)).toBeVisible();
  }

  async assertDropdownContent() {
    await expect(
      this.page.locator('[id="headlessui-listbox-button-«R1mq7latrl7»"]'),
    ).toContainText("Home Cleaning");
  }

  async clickOrderServiceButton() {
    await this.page
      .getByRole("main")
      .getByRole("button", { name: "Order service" })
      .click();
  }
}
