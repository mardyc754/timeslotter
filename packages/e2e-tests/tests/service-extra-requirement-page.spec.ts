import { ChangeServiceExtraRequirementPage } from "../models/admin/change-service-extra-requirement-page";
import { CreateServiceExtraRequirementPage } from "../models/admin/create-service-extra-requirement-page";
import { ServiceExtraRequirementsPage } from "../models/admin/service-extra-requirements-page";
import { CreateServicePage } from "../models/admin/create-service-page";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";
import { test } from "../playwright/fixtures";
import { OrderServiceSuccessPage } from "../models/reservation-app/order-service-success-page";
import { ReservationDetailsPage } from "../models/reservation-app/reservation-details-page";
import { SignInPage } from "../models/reservation-app/sign-in-page";
import { exampleReservationAppUser } from "../constants";
import { PaymentsPage } from "../models/admin/payments-page";
import { EmployeesPage } from "../models/admin/employees-page";
import { CreateEmployeePage } from "../models/admin/create-employee-page";

test("creates service extra requirement with price properly", async ({
  page,
}) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);
  await serviceExtraRequirementPage.goto();
  const createServiceExtraRequirementPage =
    new CreateServiceExtraRequirementPage(page);

  await serviceExtraRequirementPage.clickAddButton();

  await createServiceExtraRequirementPage.fillOutForm({
    requirementName,
    description: "Include detergents for service",
    price: "10.99",
  });

  await createServiceExtraRequirementPage.clickSubmitButton();
  await createServiceExtraRequirementPage.assertFormSubmitted();
  await serviceExtraRequirementPage.assertURL();
  await serviceExtraRequirementPage.waitForEditButtonToBeVisible();
  await serviceExtraRequirementPage.goToLastPage();

  await serviceExtraRequirementPage.assertRecordData({
    requirementName,
    description: "Include detergents for service",
    price: "10.99",
  });
});

test("creates service extra requirement without price properly", async ({
  page,
}) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);
  const createServiceExtraRequirementPage =
    new CreateServiceExtraRequirementPage(page);

  await serviceExtraRequirementPage.goto();
  await serviceExtraRequirementPage.clickAddButton();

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
});

test("changes service extra requirement properly", async ({ page }) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);
  const changeServiceExtraRequirementPage =
    new ChangeServiceExtraRequirementPage(page);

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
});

test("displays extra requirements in primary service", async ({
  page,
  companyTenantId,
}) => {
  const requirementName = `Long hair ${Date.now()}`;
  const serviceName = `Haircut ${Date.now()}`;
  const createServicePage = new CreateServicePage(page);
  const createServiceExtraRequirementPage =
    new CreateServiceExtraRequirementPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);

  await serviceExtraRequirementPage.goto();
  await serviceExtraRequirementPage.clickAddButton();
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
    unitName: "Haircut",
    unitShortName: "haircut",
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

test("orders service with extra requirement", async ({
  page,
  companyTenantId,
}) => {
  const paymentsPage = new PaymentsPage(page);

  const serviceName = `Haircut ${Date.now()}`;
  const requirementName = `Extra Hair Protection ${Date.now()}`;
  const serviceExtraRequirementPage = new ServiceExtraRequirementsPage(page);
  const createServicePage = new CreateServicePage(page);
  const createServiceExtraRequirementPage =
    new CreateServiceExtraRequirementPage(page);
  const signInPage = new SignInPage(page);

  const orderServiceFormPage = new OrderServiceFormPage(page);
  const orderSuccessPage = new OrderServiceSuccessPage(page);
  const reservationDetailsPage = new ReservationDetailsPage(page);
  const employeePage = new EmployeesPage(page);
  const createEmployeePage = new CreateEmployeePage(page);

  await paymentsPage.goto();
  await paymentsPage.goto();
  await paymentsPage.resetForm();
  await paymentsPage.assertFormReset();

  await serviceExtraRequirementPage.goto();
  await serviceExtraRequirementPage.clickAddButton();
  await createServiceExtraRequirementPage.fillOutForm({
    requirementName,
    description: "Include detergents for service",
    price: "10.99",
  });

  await createServiceExtraRequirementPage.clickSubmitButton();
  await createServiceExtraRequirementPage.assertFormSubmitted();
  await serviceExtraRequirementPage.assertURL();
  await serviceExtraRequirementPage.waitForEditButtonToBeVisible();

  await createServicePage.goto();
  await createServicePage.fillOutForm({
    serviceName,
    unitName: "Haircut",
    unitShortName: "haircut",
    price: "50",
    duration: "45",
    isPrimaryService: true,
    isOrderedInUnits: false,
    minNumberOfUnitsIfPrimary: "1",
  });
  await createServicePage.selectRequirement(requirementName);
  await createServicePage.selectFirstFrequency();

  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();

  await createEmployeePage.goto();
  await createEmployeePage.fillOutForm({
    firstName: "Anna",
    lastName: "Kowalska",
    email: `anna.kowalska${Date.now()}@example.com`,
    phone: "+48 567 891 234",
    password: "qwertyuiop123!",
    confirmPassword: "qwertyuiop123!",
  });
  await createEmployeePage.assignToPrimaryService(serviceName);
  await createEmployeePage.clickSaveButton();
  await createEmployeePage.assertCreateEmployeeSuccess();
  await employeePage.goto();
  await employeePage.assertManageButtonVisible();
  await employeePage.goToLastPage();

  await signInPage.goto(companyTenantId);
  await signInPage.signInUser(exampleReservationAppUser);
  await orderServiceFormPage.gotoService(companyTenantId, serviceName);
  await orderServiceFormPage.assertFormIndicatorsWithoutPayment();
  await orderServiceFormPage.pickFirstFreeDayCell();
  await orderServiceFormPage.pickFirstAvailableHourTile();
  await orderServiceFormPage.assertExtraRequirementsSectionVisible();
  await orderServiceFormPage.selectExtraRequirement(
    `${requirementName} (+10.99 PLN)`,
  );
  await orderServiceFormPage.clickContinueButton();
  await orderServiceFormPage.fillOutContactDetailsForm({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phoneNumber: "+48 123-456-789",
    extraData: "Some extra message goes here",
  });
  await orderServiceFormPage.clickContinueButton();
  await orderServiceFormPage.assertExtraRequirementsSummarySection([
    `${requirementName} + 10.99 PLN`,
  ]);
  await orderServiceFormPage.clickContinueButton();
  const reservationCode = await orderSuccessPage.getReservationCode();
  await reservationDetailsPage.goto(companyTenantId, reservationCode || "");
  await reservationDetailsPage.assertExtraDataVisible([
    `${requirementName} (+10.99 PLN)`,
  ]);
});
