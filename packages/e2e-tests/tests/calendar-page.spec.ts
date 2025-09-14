import { test } from "../playwright/fixtures";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";

import { CreateServicePage } from "../models/admin/create-service-page";
import { PaymentsPage } from "../models/admin/payments-page";
import { OrderServiceSuccessPage } from "../models/reservation-app/order-service-success-page";
import { ReservationDetailsPage } from "../models/reservation-app/reservation-details-page";
import { EmployeesPage } from "../models/admin/employees-page";
import { CreateEmployeePage } from "../models/admin/create-employee-page";
import { CalendarPage } from "../models/admin/calendar-page";

test.beforeEach(async ({ page }) => {
  const paymentsPage = new PaymentsPage(page);

  await paymentsPage.goto();
  await paymentsPage.goto();
  await paymentsPage.resetForm();
  await paymentsPage.assertFormReset();
});

test("displays event in admin calendar after it being created in order service form", async ({
  page,
  companyTenantId,
}) => {
  const email = `anna.kowalska${Date.now()}@example.com`;
  const createEmployeeData = {
    firstName: "Anna",
    lastName: "Kowalska",
    email,
    phone: "+48 567 891 234",
    password: "qwertyuiop123!",
    confirmPassword: "qwertyuiop123!",
  };
  const calendarPage = new CalendarPage(page);
  const serviceName = `Haircut ${Date.now()}`;
  const createServicePage = new CreateServicePage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);
  const orderSuccessPage = new OrderServiceSuccessPage(page);
  const reservationDetailsPage = new ReservationDetailsPage(page);
  const employeePage = new EmployeesPage(page);
  const createEmployeePage = new CreateEmployeePage(page);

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

  await createServicePage.selectFirstFrequency();

  await createServicePage.submitForm();
  await createServicePage.assertServiceCreated();

  await createEmployeePage.goto();
  await createEmployeePage.fillOutForm(createEmployeeData);
  await createEmployeePage.assignToPrimaryService(serviceName);
  await createEmployeePage.clickSaveButton();
  await createEmployeePage.assertCreateEmployeeSuccess();
  await employeePage.goto();
  await employeePage.assertManageButtonVisible();
  await employeePage.goToLastPage();

  // test for discount in order service form
  await orderServiceFormPage.gotoService(companyTenantId, serviceName);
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
  await calendarPage.goto();
  await calendarPage.switchToViewMode("Agenda");
  await calendarPage.assertEventVisible(
    `${createEmployeeData.firstName} ${createEmployeeData.lastName}, ${serviceName}`,
  );
});
