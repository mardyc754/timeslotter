import { test } from "../playwright/fixtures";
import { EmailNotificationsPage } from "../models/admin/email-notifications-page";

test("change email server config properly", async ({ page }) => {
  // const reservationPage = new ReservationAppHomePage(page);
  // const orderServiceFormPage = new OrderServiceFormPage(page);
  const emailNotificationsPage = new EmailNotificationsPage(page);
  await emailNotificationsPage.goto();
  await emailNotificationsPage.assertNotificationEventsVisibility();
  await emailNotificationsPage.fillOutServerConfigForm({
    host: "smtp.gmail.com",
    port: "587",
    secure: true,
    username: process.env.EMAIL_USER ?? "",
    password: process.env.EMAIL_PASS ?? "",
  });
  await emailNotificationsPage.clickSaveEmailServerConfig();
  await emailNotificationsPage.assertEmailServerSubmitSuccessful();
});

test("check email notification buttons visibility", async ({ page }) => {
  const emailNotificationsPage = new EmailNotificationsPage(page);
  await emailNotificationsPage.goto();
  await emailNotificationsPage.assertNotificationEventsVisibility();
});

test("change email notification config properly", async ({ page }) => {
  const emailNotificationsPage = new EmailNotificationsPage(page);
  await emailNotificationsPage.goto();
  await emailNotificationsPage.assertNotificationEventsVisibility();
  await emailNotificationsPage.clickSaveEmailServerConfig();

  await emailNotificationsPage.changeVisibilityOfAccordionForm(
    "Reservation created",
  );
  await emailNotificationsPage.fillOutNotificationEventForm({
    enabledForClient: true,
    enabledForEmployee: false,
    emailSubject: "Reservation created",
  });
  await emailNotificationsPage.clickSaveNotificationEventConfig(
    "Reservation created",
  );
  await emailNotificationsPage.assertNotificationEventSubmitSuccessful();

  // clean up
  await emailNotificationsPage.fillOutNotificationEventForm({
    enabledForClient: false,
    enabledForEmployee: false,
    emailSubject: "Reservation created",
  });
  await emailNotificationsPage.clickSaveNotificationEventConfig(
    "Reservation created",
  );
  await emailNotificationsPage.assertNotificationEventSubmitSuccessful();
});

// TODO: handle email server form reset after submission
// test interaction between email server config and events in reservation app
