import { ChangeServiceExtraRequirementPage } from "../models/admin/change-service-extra-requirement-page";
import { CreateServiceExtraRequirementPage } from "../models/admin/create-service-extra-requirement-page";
import { ServiceExtraRequirementsPage } from "../models/admin/service-extra-requirements-page";
import { CreateServicePage } from "../models/admin/create-service-page";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";
import { test } from "../playwright/fixtures";

test("creates service extra requirement with price properly", async ({
  page,
  companyTenantId,
}) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);
  await serviceExtraRequirementPage.goto();
  const createServiceExtraRequirementPage =
    new CreateServiceExtraRequirementPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await serviceExtraRequirementPage.clickAddButton();
  await createServiceExtraRequirementPage.goto();

  await createServiceExtraRequirementPage.fillOutForm({
    requirementName,
    description: "Include detergents for service",
    price: "10.99",
  });

  await createServiceExtraRequirementPage.clickSubmitButton();
  await createServiceExtraRequirementPage.assertFormSubmitted();
  await serviceExtraRequirementPage.assertURL();
  await serviceExtraRequirementPage.goToLastPage();

  await serviceExtraRequirementPage.assertRecordData({
    requirementName,
    description: "Include detergents for service",
    price: "10.99",
  });
  // await orderServiceFormPage.goto(companyTenantId);
  // await orderServiceFormPage.assertServiceVisible(requirementName);
});

test("creates service extra requirement without price properly", async ({
  page,
  companyTenantId,
}) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);
  const createServiceExtraRequirementPage =
    new CreateServiceExtraRequirementPage(page);
  // const orderServiceFormPage = new OrderServiceFormPage(page);
  // const servicesPage = new ServicesPage(page);

  await serviceExtraRequirementPage.goto();

  await serviceExtraRequirementPage.clickAddButton();
  await createServiceExtraRequirementPage.goto();

  await createServiceExtraRequirementPage.fillOutForm({
    requirementName,
    description: "Some description",
    price: "",
  });

  await createServiceExtraRequirementPage.clickSubmitButton();
  await createServiceExtraRequirementPage.assertFormSubmitted();
  await serviceExtraRequirementPage.assertURL();
  await serviceExtraRequirementPage.goToLastPage();

  await serviceExtraRequirementPage.assertRecordData({
    requirementName,
    description: "Some description",
    price: "0.00",
  });

  // await servicesPage.goto();
  // await servicesPage.clickFirstEditButton();

  // await orderServiceFormPage.goto(companyTenantId);
  // await orderServiceFormPage.assertServiceVisible(requirementName);
});

test("changes service extra requirement properly", async ({
  page,
  companyTenantId,
}) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);
  const changeServiceExtraRequirementPage =
    new ChangeServiceExtraRequirementPage(page);
  // const orderServiceFormPage = new OrderServiceFormPage(page);
  // const servicesPage = new ServicesPage(page);

  await serviceExtraRequirementPage.goto();
  await serviceExtraRequirementPage.clickFirstEditButton();

  await changeServiceExtraRequirementPage.fillOutForm({
    requirementName,
    description: "New description",
    price: "12.34",
  });

  await changeServiceExtraRequirementPage.clickSubmitButton();
  await changeServiceExtraRequirementPage.assertFormSubmitted();
  await serviceExtraRequirementPage.assertURL();
  await serviceExtraRequirementPage.goToLastPage();

  await serviceExtraRequirementPage.assertRecordData({
    requirementName,
    description: "Some description",
    price: "12.34",
  });

  // await servicesPage.goto();
  // await servicesPage.clickFirstEditButton();

  // await orderServiceFormPage.goto(companyTenantId);
  // await orderServiceFormPage.assertServiceVisible(requirementName);
});

// TODO: fragile test - to be fixed
test("displays extra requirements in service properly", async ({
  page,
  companyTenantId,
}) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceName = `Haircut ${Date.now()}`;
  const createServicePage = new CreateServicePage(page);
  const createServiceExtraRequirementPage =
    new CreateServiceExtraRequirementPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  await createServiceExtraRequirementPage.goto();
  await createServiceExtraRequirementPage.assertURL();
  await createServiceExtraRequirementPage.fillOutForm({
    requirementName,
    description: "Some description",
    price: "12.34",
  });
  await createServiceExtraRequirementPage.clickSubmitButton();
  await createServiceExtraRequirementPage.assertFormSubmitted();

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

  await createServicePage.selectRequirement(requirementName);
  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();

  await orderServiceFormPage.gotoService(companyTenantId, serviceName);
  await orderServiceFormPage.assertExtraRequirementsSectionVisible();
  await orderServiceFormPage.assertExtraRequirementVisible(
    requirementName,
    "12.34",
  );
});
