import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class EmailNotificationsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/notifications/email`);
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

  async fillOutServerConfigForm() {
    await this.page
      .getByRole("textbox", { name: "Host" })
      .fill("smtp.gmail.com");
    await this.page.getByRole("textbox", { name: "Port" }).fill("587");
    await this.page
      .getByRole("textbox", { name: "Username" })
      .fill(process.env.EMAIL_USER ?? "");
    await this.page
      .getByRole("textbox", { name: "Password" })
      .fill(process.env.EMAIL_PASS ?? "");
  }

  async clickSaveEmailServerConfig() {
    await this.page
      .locator("div")
      .filter({
        hasText:
          /^Configure Email ServerHostPortSecureUse SSLUsernamePasswordSave$/,
      })
      .getByRole("button")
      .click();
  }

  async changeVisibilityOfAccordionForm() {
    await this.page
      .getByRole("button", { name: "Reservation created" })
      .click();
  }

  async fillOutNotificationEventForm() {
    await this.page
      .getByRole("checkbox", {
        name: "Enable email notification for client Enable email notification for client",
      })
      .click();
    await this.page
      .getByRole("textbox", { name: "Email subject Email subject" })
      .fill("Reservation created");
    await this.page
      .getByLabel("Reservation created")
      .getByRole("button", { name: "Save" })
      .click();
  }

  async assertSubmitSuccessful() {
    await expect(
      this.page.getByText("Email notification config"),
    ).toBeVisible();
  }

  async assertFilledOutNotificationEventForm() {
    await expect(
      this.page.getByRole("textbox", { name: "Email subject Email subject" }),
    ).toHaveValue("Reservation created");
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

  async assertVisibility() {}
}
