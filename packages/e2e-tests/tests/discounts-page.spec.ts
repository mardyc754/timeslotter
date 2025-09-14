import { test, expect } from "../playwright/fixtures";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";

import { DiscountsPage } from "../models/admin/discounts-page";
import { CreateDiscountPage } from "../models/admin/create-discount-page";
import { ChangeDiscountPage } from "../models/admin/change-discount-page";
import { CreateServicePage } from "../models/admin/create-service-page";

test("creates percentage discount properly", async ({ page }) => {
  const discountName = `Every 2 months ${Date.now()}`;
  const discountsPage = new DiscountsPage(page);
  const createDiscountPage = new CreateDiscountPage(page);
  await discountsPage.goto();
  await discountsPage.clickAddButton();
  await createDiscountPage.assertURL();

  await createDiscountPage.fillOutForm({
    name: discountName,
    reoccurrence: "2",
    reoccurrenceType: "Month",
    discountPercentage: "10",
  });

  await createDiscountPage.clickSubmitButton();
  await createDiscountPage.assertSuccessMessage();
  await discountsPage.assertFirstButtonToBeDisabled();
  await discountsPage.goToLastPage();
  await discountsPage.assertRecordData({
    name: discountName,
    discountPercentage: "10%",
  });
});

test("changes discount properly", async ({ page }) => {
  const discountName = `Every week ${Date.now()}`;
  const discountsPage = new DiscountsPage(page);
  const changeDiscountPage = new ChangeDiscountPage(page);
  await discountsPage.goto();
  await discountsPage.assertFirstButtonToBeDisabled();
  await discountsPage.goToLastPage();

  await discountsPage.clickLastEditButton();

  await changeDiscountPage.fillOutForm({
    name: discountName,
    discountPercentage: "20",
  });

  await changeDiscountPage.clickSubmitButton();
  await changeDiscountPage.assertSuccessMessage();
  await discountsPage.assertFirstButtonToBeDisabled();
  await discountsPage.goToLastPage();
  await discountsPage.assertRecordData({
    name: discountName,
    discountPercentage: "20%",
  });
});

test("displays discount properly in order service form", async ({
  page,
  companyTenantId,
}) => {
  const serviceName = `Haircut ${Date.now()}`;
  const discountName = `Every week ${Date.now()}`;
  const discountsPage = new DiscountsPage(page);
  const createServicePage = new CreateServicePage(page);
  const changeDiscountPage = new ChangeDiscountPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await discountsPage.goto();
  await discountsPage.assertFirstButtonToBeDisabled();
  await discountsPage.goToLastPage();

  await discountsPage.clickLastEditButton();

  await changeDiscountPage.fillOutForm({
    name: discountName,
    discountPercentage: "20",
  });

  await changeDiscountPage.clickSubmitButton();
  await changeDiscountPage.assertSuccessMessage();
  await discountsPage.assertFirstButtonToBeDisabled();
  await discountsPage.goToLastPage();
  await discountsPage.assertRecordData({
    name: discountName,
    discountPercentage: "20%",
  });

  await createServicePage.goto();
  await createServicePage.fillOutForm({
    serviceName,
    unitName: "Hair",
    unitShortName: "hair",
    price: "50",
    duration: "45",
    isPrimaryService: true,
    isOrderedInUnits: false,
    minNumberOfUnitsIfPrimary: "1",
  });

  await createServicePage.selectFrequency(discountName);
  await createServicePage.selectFirstFrequency();

  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();

  // test for discount in order service form
  await orderServiceFormPage.gotoService(companyTenantId, serviceName);
  await orderServiceFormPage.assertVisitFrequencyRadioVisible(discountName);
  await expect(page.getByText(`Total cost50.00 PLN`)).toBeVisible();
  await orderServiceFormPage.clickVisitFrequencyRadio(discountName);
  await expect(page.getByText(`Initial cost50.00 PLN`)).toBeVisible();
  await expect(page.getByText(`20% Discount-10.00 PLN`)).toBeVisible();
  await expect(page.getByText(`Total cost40.00 PLN`)).toBeVisible();
});
