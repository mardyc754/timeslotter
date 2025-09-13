import { expect, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";

export class ReservationDetailsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string, reservationName: string) {
    await this.page.goto(
      `${baseReservationAppURL}/s/${companyId}/reservations/${reservationName}`,
    );
    await this.page.waitForURL(
      `${baseReservationAppURL}/s/${companyId}/reservations/${reservationName}`,
    );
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

  async clickCancelReservationButton() {
    await this.page.getByRole("button", { name: "Cancel reservation" }).click();
  }

  async assertCancelDialogContent() {
    await expect(
      this.page.getByRole("heading", {
        name: "Confirm reservation cancellation",
      }),
    ).toBeVisible();
    await expect(
      this.page.getByText(
        "If you cancel a reservation, you will be charged the 75% of the full price for visits scheduled within the next 12 hours. You will not be charged for visits scheduled more than 12 hours from now.",
      ),
    ).toBeVisible();
  }

  async clickConfirmCancelButton() {
    await this.page.getByRole("button", { name: "Confirm" }).click();
  }

  async assertReservationCancelledMessage() {
    await expect(
      this.page.getByText("Reservation cancelled successfully"),
    ).toBeVisible();
  }

  async clickAssignedEmployee() {
    await this.page.getByRole("button", { name: "JK Jan Kowalski" }).click();
  }

  async assertEmployeeDetails() {
    await expect(
      this.page.getByLabel("Employee Details").getByText("Jan Kowalski"),
    ).toBeVisible();
    await expect(this.page.getByText("jan.kowalski@example.com")).toBeVisible();
    await expect(
      this.page.getByText("+48123456789", { exact: true }),
    ).toBeVisible();
  }

  async rateEmployee() {
    await this.page.locator(".absolute > svg:nth-child(4)").click();
  }

  async assertEmployeeRated() {
    await expect(
      this.page.getByText("Employee rated successfully"),
    ).toBeVisible();
  }

  async assertEmployeeRating() {
    await expect(this.page.getByText("4.0 / 5 (1 rating)")).toBeVisible();
  }

  async clickActionsButton() {
    await this.page.getByRole("button", { name: "Actions" }).click();
  }

  async clickChangeVisitDateButton() {
    await this.page.getByRole("menuitem", { name: "Change the date" }).click();
  }

  async changeTheDate() {
    await expect(
      this.page.getByText("Old date: 10.09.2025 09:30"),
    ).toBeVisible();
    await expect(
      this.page.getByText("New date: 10.09.2025 09:30"),
    ).toBeVisible();

    await this.page
      .getByRole("button", { name: "Friday, September 26th," })
      .click();

    await this.page.getByRole("radio", { name: "09:30" }).click();
    await this.page.getByRole("button", { name: "Save changes" }).click();
  }

  async assertChangeVisitDataSuccessful() {
    await expect(
      this.page.getByText("Visit date changed successfully"),
    ).toBeVisible();
  }
}
