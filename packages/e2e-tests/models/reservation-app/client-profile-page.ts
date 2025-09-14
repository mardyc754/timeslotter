import { expect, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";

export class ClientProfilePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string) {
    await this.page.goto(
      `${baseReservationAppURL}/s/${companyId}/client/profile`,
    );
    await this.page.waitForURL(
      `${baseReservationAppURL}/s/${companyId}/client/profile`,
    );
  }

  async assertReservationFieldVisibility() {
    await expect(
      this.page.getByRole("cell", { name: "Home Cleaning" }).nth(2),
    ).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: "Once" }).nth(2),
    ).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: "09:30" }).first(),
    ).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: "09:30" }).nth(1),
    ).toBeVisible();
    await expect(
      this.page
        .getByRole("row", { name: "3 Home Cleaning Once 10.09." })
        .locator("span"),
    ).toBeVisible();
    await expect(
      this.page
        .getByRole("row", { name: "3 Home Cleaning Once 10.09." })
        .getByRole("button"),
    ).toBeVisible();
  }

  async assertAuthenticatedUserData() {
    await expect(
      this.page.getByRole("button", { name: "Jan Testowy" }),
    ).toBeVisible();
  }

  async clickManageReservationButton() {
    await this.page
      .getByRole("row", { name: "3 Home Cleaning Once 10.09." })
      .getByRole("button")
      .click();
  }
}
