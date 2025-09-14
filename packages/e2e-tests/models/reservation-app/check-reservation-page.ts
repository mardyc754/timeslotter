import { expect, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";

export class CheckReservationStatusPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string) {
    await this.page.goto(
      `${baseReservationAppURL}/s/${companyId}/check-reservation`,
    );
    await this.page.waitForURL(
      `${baseReservationAppURL}/s/${companyId}/check-reservation`,
    );
  }

  async fillOutForm() {
    await this.page
      .getByRole("textbox", { name: "Reservation name" })
      .fill("000003");
  }

  async clickFindReservationButton() {
    await this.page.getByRole("button", { name: "Find reservation" }).click();
  }

  async assertReservationDetails() {
    await expect(this.page.getByText("BookerJan Testowy")).toBeVisible();
    await expect(
      this.page.getByText("AddressTestowa 123, 123-45"),
    ).toBeVisible();
    await expect(this.page.getByText("FrequencyOnce")).toBeVisible();
    await expect(this.page.getByText("End date10.09.2025 12:")).toBeVisible();
    await expect(this.page.getByText("Home Cleaning")).toBeVisible();
    await expect(this.page.getByText("m2")).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: "10.09.2025" }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: ":30 - 12:30" }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: "910.00 PLN" }),
    ).toBeVisible();
    await expect(
      this.page
        .getByRole("cell", { name: "JK Jan Kowalski" })
        .locator("div")
        .first(),
    ).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: "Detergents include (+10.00" }),
    ).toBeVisible();
  }
}
