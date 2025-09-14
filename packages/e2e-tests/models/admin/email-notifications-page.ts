import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import { changeCheckboxState } from "../../utils/locatorUtils";

type EmailServerConfigFillData = {
  host: string;
  port: string;
  secure: boolean;
  username: string;
  password: string;
};

type NotificationEventFillData = {
  enabledForClient: boolean;
  enabledForEmployee: boolean;
  emailSubject: string;
};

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

    await Promise.all(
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
      ].map(async (name) => {
        await expect(this.page.getByRole("button", { name })).toBeVisible();
      }),
    );
  }

  async fillOutServerConfigForm(data: EmailServerConfigFillData) {
    await this.page.getByRole("textbox", { name: "Host" }).fill(data.host);
    await this.page.getByRole("textbox", { name: "Port" }).fill(data.port);
    await this.page
      .getByRole("textbox", { name: "Username" })
      .fill(data.username);
    await this.page
      .getByRole("textbox", { name: "Password" })
      .fill(data.password);

    await changeCheckboxState(this.page, "Use SSL", data.secure);
  }

  async clickSaveEmailServerConfig() {
    await this.page
      .locator("div")
      .getByRole("button", { name: "Save" })
      .click();
  }

  async changeVisibilityOfAccordionForm(name: string) {
    await this.page.getByRole("button", { name }).click();
  }

  async fillOutNotificationEventForm(data: NotificationEventFillData) {
    await changeCheckboxState(
      this.page,
      "Enable email notification for client",
      data.enabledForClient,
    );
    await changeCheckboxState(
      this.page,
      "Enable email notification for employee",
      data.enabledForEmployee,
    );

    await this.page
      .getByRole("textbox", { name: "Email subject" })
      .fill(data.emailSubject);
  }

  async clickSaveNotificationEventConfig(name: string) {
    await this.page
      .getByLabel(name)
      .getByRole("button", { name: "Save" })
      .click();
  }

  async assertEmailServerSubmitSuccessful() {
    await expect(
      this.page.getByText("Email server settings changed successfully"),
    ).toBeVisible();
  }

  async assertNotificationEventSubmitSuccessful() {
    await expect(
      this.page
        .getByText("Email notification config changed successfully")
        .first(),
    ).toBeVisible();
  }
}
