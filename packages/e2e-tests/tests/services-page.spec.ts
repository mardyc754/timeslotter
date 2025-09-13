import { test } from "../playwright/fixtures";

import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";

import { ServicesPage } from "../models/admin/services-page";
import { CreateServicePage } from "../models/admin/create-service-page";
import { ChangeServiceDataPage } from "../models/admin/change-service-data-page";

test("creates primary service properly", async ({ page, companyTenantId }) => {
  const serviceName = `Home Cleaning ${Date.now()}`;
  const servicesPage = new ServicesPage(page);
  await servicesPage.goto();
  const createServicePage = new CreateServicePage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await servicesPage.clickAddButton();
  await createServicePage.assertURL();

  await createServicePage.fillOutForm({
    serviceName,
    unitName: "Area size (m2)",
    unitShortName: "m2",
    price: "5",
    duration: "6",
    isPrimaryService: true,
    isOrderedInUnits: true,
    minNumberOfUnitsIfPrimary: "30",
  });
  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();
  await servicesPage.assertURL();

  await servicesPage.assertRecordData({
    serviceName,
    price: "5 PLN/m2",
    isPrimaryService: "Yes",
  });

  await orderServiceFormPage.goto(companyTenantId);
  await orderServiceFormPage.assertServiceVisible(serviceName);
});

test("shows ordered in units properly", async ({ page, companyTenantId }) => {
  const serviceName = `Home Cleaning ${Date.now()}`;
  const servicesPage = new ServicesPage(page);
  const createServicePage = new CreateServicePage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await createServicePage.goto();
  await createServicePage.fillOutForm({
    serviceName,
    unitName: "Area size (m2)",
    unitShortName: "m2",
    price: "5",
    duration: "6",
    isPrimaryService: true,
    isOrderedInUnits: true,
    minNumberOfUnitsIfPrimary: "30",
  });
  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();
  await servicesPage.assertURL();
  await orderServiceFormPage.gotoService(companyTenantId, serviceName);
  await orderServiceFormPage.assertUnitTextfieldVisible("Area size (m2)");
});

test("does not show unit textfield when not ordered in units", async ({
  page,
  companyTenantId,
}) => {
  const serviceName = `Home Cleaning ${Date.now()}`;
  const servicesPage = new ServicesPage(page);
  const createServicePage = new CreateServicePage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await createServicePage.goto();
  await createServicePage.fillOutForm({
    serviceName,
    unitName: "Area size (m2)",
    unitShortName: "m2",
    price: "5",
    duration: "6",
    isPrimaryService: true,
    isOrderedInUnits: false,
    minNumberOfUnitsIfPrimary: "30",
  });
  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();
  await servicesPage.assertURL();
  await orderServiceFormPage.gotoService(companyTenantId, serviceName);
  await orderServiceFormPage.assertUnitTextfieldNotVisible("Area size (m2)");
});

test("does not show service in order service panel if not primary", async ({
  page,
  companyTenantId,
}) => {
  const serviceName = `Home Cleaning ${Date.now()}`;
  const servicesPage = new ServicesPage(page);
  const createServicePage = new CreateServicePage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await createServicePage.goto();
  await createServicePage.fillOutForm({
    serviceName,
    unitName: "Area size (m2)",
    unitShortName: "m2",
    price: "5",
    duration: "6",
    isPrimaryService: false,
    isOrderedInUnits: false,
  });
  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();
  await servicesPage.assertURL();
  await servicesPage.assertRecordData({
    serviceName,
    price: "5 PLN/m2",
    isPrimaryService: "No",
  });
  await orderServiceFormPage.goto(companyTenantId);
  await orderServiceFormPage.assertServiceNotVisible(serviceName);
});

test("edits service properly", async ({ page, companyTenantId }) => {
  const updatedServiceName = `Updated Haircut ${Date.now()}`;
  const servicesPage = new ServicesPage(page);
  const changeServiceDataPage = new ChangeServiceDataPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await servicesPage.goto();
  await servicesPage.clickFirstEditButton();
  await changeServiceDataPage.fillOutForm({
    serviceName: updatedServiceName,
    unitName: "Hair",
    unitShortName: "hair",
    price: "50",
    duration: "45",
    isPrimaryService: true,
    isOrderedInUnits: false,
    minNumberOfUnitsIfPrimary: "1",
  });
  await changeServiceDataPage.submitForm();
  await changeServiceDataPage.assertServiceDataChanged();
  await servicesPage.assertURL();

  await orderServiceFormPage.goto(companyTenantId);
  await orderServiceFormPage.assertServiceVisible(updatedServiceName);
});

test("handles extra services properly", async ({ page, companyTenantId }) => {
  const serviceName = `Home Cleaning ${Date.now()}`;
  const servicesPage = new ServicesPage(page);
  const createServicePage = new ChangeServiceDataPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);
  await servicesPage.goto();
  await servicesPage.clickFirstEditButton();
  await createServicePage.fillOutForm({
    serviceName,
    unitName: "Area size (m2)",
    unitShortName: "m2",
    price: "5",
    duration: "6",
    isPrimaryService: true,
    isOrderedInUnits: false,
    minNumberOfUnitsIfPrimary: "30",
  });

  await createServicePage.selectFirstExtraService();
  await createServicePage.submitForm();
  await createServicePage.assertServiceDataChanged();

  await orderServiceFormPage.gotoService(companyTenantId, serviceName);
  await orderServiceFormPage.assertExtraServicesSectionVisible();
  // await orderServiceFormPage.assertExtraServiceVisible("Extra services");
});
