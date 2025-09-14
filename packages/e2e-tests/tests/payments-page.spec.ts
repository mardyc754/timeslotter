import { test } from "../playwright/fixtures";
import { PaymentsPage } from "../models/admin/payments-page";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";
import { exampleReservationAppUser } from "../constants";
import { ReservationDetailsPage } from "../models/reservation-app/reservation-details-page";
import { SignInPage } from "../models/reservation-app/sign-in-page";
import { OrderServiceSuccessPage } from "../models/reservation-app/order-service-success-page";

test.afterEach(async ({ page }) => {
  const paymentsPage = new PaymentsPage(page);
  await paymentsPage.goto();
  await paymentsPage.resetForm();
  await paymentsPage.assertFormReset();
});

test(
  "change payment gateway config properly",
  {
    tag: ["@payments"],
  },
  async ({ page, companyTenantId }) => {
    test.setTimeout(90000);
    const orderServiceFormPage = new OrderServiceFormPage(page);
    const paymentsPage = new PaymentsPage(page);
    await paymentsPage.goto();

    await paymentsPage.fillOutForm({
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? "",
      stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
      stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",
    });
    await paymentsPage.submitForm();
    await paymentsPage.assertFormSubmitted();

    await orderServiceFormPage.gotoService(companyTenantId, "Haircut");
    await orderServiceFormPage.assertFormIndicatorsWithPayment();
    await paymentsPage.goto();

    await paymentsPage.resetForm();
    await paymentsPage.assertFormReset();

    await orderServiceFormPage.gotoService(companyTenantId, "Haircut");
    await orderServiceFormPage.assertFormIndicatorsWithoutPayment();
  },
);

test(
  "creates reservation with payment flow properly",
  {
    tag: ["@payments"],
  },
  async ({ page, companyTenantId }) => {
    test.setTimeout(90000);
    const paymentsPage = new PaymentsPage(page);
    const orderServiceFormPage = new OrderServiceFormPage(page);
    const signInPage = new SignInPage(page);
    const orderSuccessPage = new OrderServiceSuccessPage(page);
    const reservationDetailsPage = new ReservationDetailsPage(page);
    await paymentsPage.goto();
    await paymentsPage.fillOutForm({
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? "",
      stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
      stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",
    });
    await paymentsPage.submitForm();
    await paymentsPage.assertFormSubmitted();

    await signInPage.goto(companyTenantId);
    await signInPage.signInUser(exampleReservationAppUser);
    await orderServiceFormPage.gotoService(companyTenantId, "Haircut");
    await orderServiceFormPage.assertFormIndicatorsWithPayment();
    await orderServiceFormPage.pickFirstFreeDayCell();
    await orderServiceFormPage.pickFirstAvailableHourTile();
    await orderServiceFormPage.clickContinueButton();
    await orderServiceFormPage.fillOutContactDetailsForm({
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phoneNumber: "+48 123-456-789",
      extraData: "Some extra message goes here",
    });
    await orderServiceFormPage.clickContinueButton();
    await orderServiceFormPage.clickPayLaterButton();
    const reservationCode = await orderSuccessPage.getReservationCode();
    await reservationDetailsPage.goto(companyTenantId, reservationCode || "");
    await reservationDetailsPage.assertPayForVisitButtonVisible();
  },
);

test("creates reservation without payment flow properly", async ({
  page,
  companyTenantId,
}) => {
  const paymentsPage = new PaymentsPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);
  const signInPage = new SignInPage(page);
  const orderSuccessPage = new OrderServiceSuccessPage(page);
  const reservationDetailsPage = new ReservationDetailsPage(page);
  await paymentsPage.goto();
  await paymentsPage.goto();
  await paymentsPage.resetForm();
  await paymentsPage.assertFormReset();

  await signInPage.goto(companyTenantId);
  await signInPage.signInUser(exampleReservationAppUser);
  await orderServiceFormPage.gotoService(companyTenantId, "Haircut");
  await orderServiceFormPage.assertFormIndicatorsWithoutPayment();
  await orderServiceFormPage.pickFirstFreeDayCell();
  await orderServiceFormPage.pickFirstAvailableHourTile();
  await orderServiceFormPage.clickContinueButton();
  await orderServiceFormPage.fillOutContactDetailsForm({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phoneNumber: "+48 123-456-789",
    extraData: "Some extra message goes here",
  });
  await orderServiceFormPage.clickContinueButton();
  await orderServiceFormPage.assertPayLaterButtonNotVisible();
  await orderServiceFormPage.clickContinueButton();
  const reservationCode = await orderSuccessPage.getReservationCode();
  await reservationDetailsPage.goto(companyTenantId, reservationCode || "");
  await reservationDetailsPage.assertPaymentStatusSectionNotVisible();
});
