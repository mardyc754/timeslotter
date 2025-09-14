import { test } from "../playwright/fixtures";
import { SmsNotificationsPage } from "../models/admin/sms-notifications-page";

test("change sms gateway config properly", async ({ page }) => {
  const smsNotificationsPage = new SmsNotificationsPage(page);
  await smsNotificationsPage.goto();
  await smsNotificationsPage.fillOurSmsGatewayForm({
    accountSid: process.env.TWILIO_ACCOUNT_SID ?? "",
    authToken: process.env.TWILIO_AUTH_TOKEN ?? "",
    fromNumber: process.env.FROM_PHONE_NUMBER ?? "",
  });
  await smsNotificationsPage.clickSaveSmsGatewayConfig();
  await smsNotificationsPage.assertSubmitSuccessfull();
});

test("check sms gateway config form visibility", async ({ page }) => {
  const smsNotificationsPage = new SmsNotificationsPage(page);
  await smsNotificationsPage.goto();
  await smsNotificationsPage.assertNotificationEventsVisibility();
});

test("change SMS notification config properly", async ({ page }) => {
  const smsNotificationsPage = new SmsNotificationsPage(page);
  await smsNotificationsPage.goto();
  await smsNotificationsPage.assertNotificationEventsVisibility();
  await smsNotificationsPage.clickSaveSmsGatewayConfig();

  await smsNotificationsPage.changeVisibilityOfAccordionForm(
    "Reservation created",
  );
  await smsNotificationsPage.fillOutNotificationEventForm({
    enabledForClient: true,
    enabledForEmployee: false,
    smsBody: "Reservation was created. The code of the reservation is",
    variableName: "Reservation Code",
  });
  await smsNotificationsPage.clickSubmitNotificationEventForm(
    "Reservation created",
  );
  await smsNotificationsPage.assertNotificationEventFormSuccessful();
  await smsNotificationsPage.assertFilledOutSmsNotificationContent(
    "Reservation was created. The code of the reservation is {{reservationCode}}",
  );

  // clean up
  await smsNotificationsPage.fillOutNotificationEventForm({
    enabledForClient: false,
    enabledForEmployee: false,
    smsBody: "Reservation was created. The code of the reservation is",
    variableName: "Reservation Code",
  });
  await smsNotificationsPage.clickSubmitNotificationEventForm(
    "Reservation created",
  );
  await smsNotificationsPage.assertNotificationEventFormSuccessful();
});

// TODO: handle sms gateway form reset after submission
