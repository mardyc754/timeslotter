import { test } from "../playwright/fixtures";
import { PaymentsPage } from "../models/admin/payments-page";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";
import { companyTenantId } from "../constants";

test("change payment gateway config properly", async ({ page }) => {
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
});

test("reset payment gateway config properly", async ({ page }) => {
  const orderServiceFormPage = new OrderServiceFormPage(page);

  const paymentsPage = new PaymentsPage(page);
  await paymentsPage.goto();

  await paymentsPage.resetForm();
  await paymentsPage.assertFormReset();
  await paymentsPage.assertFormValuesEmpty();

  await orderServiceFormPage.gotoService(companyTenantId, "Haircut");
  await orderServiceFormPage.assertFormIndicatorsWithoutPayment();
});

// TODO here we can also check if pay for visit button appears
