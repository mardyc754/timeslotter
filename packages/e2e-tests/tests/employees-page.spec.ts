import { ChangeEmployeeDataPage } from "../models/admin/change-employee-data-page";
import { CreateEmployeePage } from "../models/admin/create-employee-page";
import { EmployeesPage } from "../models/admin/employees-page";
import { PaymentsPage } from "../models/admin/payments-page";
import { SignInPage } from "../models/reservation-app/sign-in-page";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";
import { OrderServiceSuccessPage } from "../models/reservation-app/order-service-success-page";
import { ReservationDetailsPage } from "../models/reservation-app/reservation-details-page";
import { test } from "../playwright/fixtures";
import { exampleReservationAppUser } from "../constants";

test('created employee should be visible on the "Employees" page', async ({
  page,
}) => {
  const employeesPage = new EmployeesPage(page);
  const createEmployeePage = new CreateEmployeePage(page);
  const employeeEmail = `employee.${Date.now()}@example.com`;

  await employeesPage.goto();
  await employeesPage.clickAddButton();
  await createEmployeePage.assertURL();

  await createEmployeePage.assignToPrimaryService("Haircut");
  await createEmployeePage.fillOutForm({
    firstName: "Jan",
    lastName: "Kowalski",
    email: employeeEmail,
    phone: "+48567891234",
    password: "qwertyuiop123!",
    confirmPassword: "qwertyuiop123!",
  });

  await createEmployeePage.clickSaveButton();
  await createEmployeePage.assertCreateEmployeeSuccess();
  await employeesPage.assertManageButtonVisible();
  await employeesPage.goToLastPage();
  await employeesPage.assertRecordData({
    firstName: "Jan",
    lastName: "Kowalski",
    email: employeeEmail,
    phone: "+48567891234",
    rating: "0.0 / 5 (0)",
  });
});

test("change employee details", async ({ page }) => {
  const employeesPage = new EmployeesPage(page);
  const changeEmployeeDataPage = new ChangeEmployeeDataPage(page);

  await employeesPage.goto();
  await employeesPage.assertManageButtonVisible();
  await employeesPage.goToLastPage();
  await employeesPage.clickLastManageButton();

  await changeEmployeeDataPage.fillOutForm({
    firstName: "Piotr",
    lastName: "Nowak",
    phone: "+48789123456",
  });

  await changeEmployeeDataPage.clickSaveButton();
  await changeEmployeeDataPage.assertChangeEmployeeDataSuccess();
  await employeesPage.assertManageButtonVisible();
  await employeesPage.goToLastPage();
  await employeesPage.assertRecordData({
    firstName: "Piotr",
    lastName: "Nowak",
    phone: "+48789123456",
  });
});

test("employee rating flow", async ({ page, companyTenantId }) => {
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
  await reservationDetailsPage.clickAssignedEmployee("KN Katarzyna Nowak");
  await reservationDetailsPage.rateEmployee(4);
  await reservationDetailsPage.assertEmployeeRated();
});
