import { expect, type Locator, type Page } from "@playwright/test";

export class ReservationAppHomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string) {
    await this.page.goto(`http://localhost:3000/s/${companyId}`);
    await this.page.waitForURL(`http://localhost:3000/s/${companyId}`);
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
}
