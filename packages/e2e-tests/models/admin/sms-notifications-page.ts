import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import {
  changeCheckboxState,
  fillPhoneNumberInput,
} from "../../utils/locatorUtils";

type SmsGatewayConfigFillData = {
  accountSid: string;
  authToken: string;
  fromNumber: string;
};

type NotificationEventFillData = {
  enabledForClient: boolean;
  enabledForEmployee: boolean;
  smsBody: string;
  variableName: string;
};

export class SmsNotificationsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/notifications/sms`);
  }

  async assertNotificationEventsVisibility() {
    await expect(this.page.getByText("Configure SMS Gateway")).toBeVisible();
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

  async fillOurSmsGatewayForm(data: SmsGatewayConfigFillData) {
    await this.page
      .getByRole("textbox", { name: "Enter Account SID" })
      .fill(data.accountSid ?? "");
    await this.page
      .getByRole("textbox", { name: "Enter Auth Token" })
      .fill(data.authToken ?? "");

    await fillPhoneNumberInput(
      this.page,
      "Enter From Number",
      data.fromNumber ?? "",
    );
  }

  async clickSaveSmsGatewayConfig() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSubmitSuccessfull() {
    await expect(
      this.page.getByText("SMS Gateway settings changed successfully"),
    ).toBeVisible();
  }

  async changeVisibilityOfAccordionForm(name: string) {
    await this.page.getByRole("button", { name }).click();
  }

  async fillOutNotificationEventForm(data: NotificationEventFillData) {
    await changeCheckboxState(
      this.page,
      "Enable SMS notification for client",
      data.enabledForClient,
    );
    await changeCheckboxState(
      this.page,
      "Enable SMS notification for employee",
      data.enabledForEmployee,
    );
    await this.page
      .getByRole("textbox", { name: "SMS body" })
      .fill(data.smsBody ?? "");

    if (data.variableName) {
      await this.page.getByRole("button", { name: "Select variable" }).click();
      await this.page
        .getByRole("menuitem", { name: data.variableName })
        .click();
    }
  }

  async assertFilledOutSmsNotificationContent(expectedBody: string) {
    await expect(
      this.page.getByRole("textbox", { name: "SMS body" }),
    ).toHaveValue(expectedBody);
  }

  async clickSubmitNotificationEventForm(name: string) {
    await this.page
      .getByLabel(name)
      .getByRole("button", { name: "Save" })
      .click();
  }

  async assertNotificationEventFormSuccessful() {
    await expect(
      this.page.getByText("SMS notification config changed successfully"),
    ).toBeVisible();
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
}
