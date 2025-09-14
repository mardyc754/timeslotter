import { expect, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";

export class EmployeeProfilePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string) {
    await this.page.goto(
      `${baseReservationAppURL}/s/${companyId}/employee/profile`,
    );
    await this.page.waitForURL(
      `${baseReservationAppURL}/s/${companyId}/employee/profile`,
    );
  }

  async assertAuthenticatedUserData() {
    await expect(
      this.page.getByRole("button", { name: "Jan Kowalski" }),
    ).toBeVisible();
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

  async clickReservationDetailsButton() {
    await this.page
      .getByRole("row", { name: "3 Home Cleaning Once 10.09." })
      .getByRole("button")
      .click();
  }

  async assertReservationDetailsDialogVisibility() {
    await expect(this.page.getByText("BookerJan Testowy")).toBeVisible();
    await expect(
      this.page.getByText("Testowa 123, 123-45 Testowo"),
    ).toBeVisible();
    await expect(this.page.getByText("FrequencyOnce")).toBeVisible();
    await expect(this.page.getByText("End date10.09.2025 12:")).toBeVisible();
    await expect(
      this.page.getByLabel("Reservation Details").getByText("Home Cleaning"),
    ).toBeVisible();

    // visit details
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
      this.page.getByRole("button", { name: "JK Jan Kowalski" }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("cell", { name: "Detergents include (+10.00" }),
    ).toBeVisible();
  }

  async clickAssignedEmployee() {
    await this.page.getByRole("button", { name: "JK Jan Kowalski" }).click();
  }

  async assertEmployeeDetailsDialogVisibility() {
    await expect(
      this.page.getByLabel("Employee Details").getByText("Jan Kowalski"),
    ).toBeVisible();
    await expect(this.page.getByText("jan.kowalski@example.com")).toBeVisible();
    await expect(
      this.page.getByText("+48123456789", { exact: true }),
    ).toBeVisible();
    await expect(this.page.getByText("/ 5 (1 rating)")).toBeVisible();
  }

  async closeAssignedEmployeeDialog() {
    await this.page.getByRole("button", { name: "Close" }).click();
  }

  async clickAcceptButton() {
    await this.page.getByRole("button", { name: "Accept" }).click();
  }

  async assertReservationAccepted() {
    await expect(
      this.page.getByRole("cell", { name: "Accepted" }),
    ).toBeVisible();
  }
}
