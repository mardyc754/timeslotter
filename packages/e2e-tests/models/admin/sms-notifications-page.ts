import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class SmsNotificationsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/notifications/sms`);
  }

  async assertNotificationEventsVisibility() {
    await expect(
      this.page.getByText("Configure Email Notification"),
    ).toBeVisible();

    [
      "Reservation created",
      "Reservation paid",
      "Reservation confirmed",
      "Reservation cancelled",
      "Visit status changed",
      "Visit paid",
      "Visit data changed",
      "Visit cancelled",
      "Visit part cancelled",
    ].forEach(async (event) => {
      await expect(
        this.page.getByRole("button", { name: event }),
      ).toBeVisible();
    });

    // await expect(page.getByRole('button', { name: 'Reservation created' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Reservation paid' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Reservation confirmed' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Reservation cancelled' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Visit status changed' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Visit paid' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Visit data changed' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Visit cancelled' })).toBeVisible();
    // await expect(page.getByRole('button', { name: 'Visit part cancelled' })).toBeVisible();
  }

  async fillOurSmsGatewayForm() {
    await this.page
      .getByRole("textbox", { name: "Enter Account SID" })
      .fill(process.env.TWILIO_ACCOUNT_SID ?? "");
    await this.page
      .getByRole("textbox", { name: "Enter Auth Token" })
      .fill(process.env.TWILIO_AUTH_TOKEN ?? "");
    await this.page
      .getByRole("textbox", { name: "Enter From Number" })
      .fill(process.env.FROM_NUMBER ?? "");
  }

  async clickSaveSmsGatewayConfig() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSubmitSuccessfull() {
    await this.page.getByText("SMS Gateway settings changed").click();
  }

  async changeVisibilityOfAccordionForm() {
    await this.page
      .getByRole("button", { name: "Reservation created" })
      .click();
  }

  async fillOutNotificationEventForm() {
    await this.page
      .getByRole("checkbox", { name: "Enable SMS notification for client" })
      .click();
    await this.page
      .getByRole("textbox", { name: "SMS body" })
      .fill("Reservation was created. The code of the reservation is ");
    await this.page.getByRole("button", { name: "Select variable" }).click();
    await this.page.getByRole("menuitem", { name: "Reservation Code" }).click();
  }

  async assertFilledOutSmsNotificationContent() {
    await expect(
      this.page.getByRole("textbox", { name: "SMS body" }),
    ).toHaveValue(
      "Reservation was created. The code of the reservation is {{reservationCode}}",
    );
  }

  async clickSubmitNotificationEventForm() {
    await this.page
      .getByLabel("Reservation created")
      .getByRole("button", { name: "Save" })
      .click();
  }

  async assertNotificationEventFormSuccessful() {
    await expect(this.page.getByText("SMS notification config")).toBeVisible();
  }

  async resetNotificationEventForm() {
    await this.page
      .getByRole("checkbox", {
        name: "Enable email notification for client Enable email notification for client",
      })
      .click();
    await this.page
      .getByLabel("Reservation created")
      .getByRole("button", { name: "Save" })
      .click();
  }

  async changeNotificationEventFormCheckedStatus() {
    await this.page
      .getByRole("checkbox", {
        name: "Enable email notification for client Enable email notification for client",
      })
      .click();
  }

  async assertVisibility() {}
}
