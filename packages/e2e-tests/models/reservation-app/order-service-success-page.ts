import { expect, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";

export class OrderServiceSuccessPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string, reservationName: string) {
    await this.page.goto(
      `${baseReservationAppURL}/s/${companyId}/order-service/success?reservationName=${reservationName}`,
    );
    await this.page.waitForURL(
      `${baseReservationAppURL}/s/${companyId}/order-service/success?reservationName=${reservationName}`,
    );
  }

  async assertVisibility() {
    await expect(
      this.page.getByText("The code of your reservation"),
    ).toBeVisible();
    await expect(
      this.page.getByText(
        "Use this code to check the status of the reservation by clicking the button below.",
      ),
    ).toBeVisible();
    await expect(
      this.page.getByText(
        "On your email address we have sent you a confirmation email with the details of your reservation.",
      ),
    ).toBeVisible();
  }

  async getReservationCode() {
    await this.page.waitForURL(/reservationName=([^&]+)/);
    const codeElement = this.page.url().match(/reservationName=([^&]+)/);
    if (codeElement && codeElement[1]) {
      return decodeURIComponent(codeElement[1]);
    }
  }

  async clickCheckReservationStatusButton() {
    await this.page
      .getByRole("button", { name: "Check reservation status" })
      .click();
  }
}
