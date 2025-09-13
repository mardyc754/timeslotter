import { ChangeEmployeeDataPage } from "../models/admin/change-employee-data-page";
import { CreateEmployeePage } from "../models/admin/create-employee-page";
import { EmployeesPage } from "../models/admin/employees-page";
import { test } from "../playwright/fixtures";

test('created employee should be visible on the "Employees" page', async ({
  page,
}) => {
  const employeesPage = new EmployeesPage(page);
  const createEmployeePage = new CreateEmployeePage(page);
  const employeeEmail = `employee.${Date.now()}@example.com`;

  await employeesPage.goto();
  await employeesPage.clickAddButton();
  await createEmployeePage.assertURL();

  await createEmployeePage.fillOutForm({
    firstName: "Jan",
    lastName: "Kowalski",
    email: employeeEmail,
    phone: "+48567891234",
    password: "qwertyuiop123!",
    confirmPassword: "qwertyuiop123!",
  });

  await createEmployeePage.assignToPrimaryService("Haircut");

  await createEmployeePage.clickSubmitButton();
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

  await changeEmployeeDataPage.clickSubmitButton();
  await changeEmployeeDataPage.assertChangeEmployeeDataSuccess();
  await employeesPage.assertManageButtonVisible();
  await employeesPage.goToLastPage();
  await employeesPage.assertRecordData({
    firstName: "Piotr",
    lastName: "Nowak",
    phone: "+48789123456",
  });
});

// TODO: test rating employee functionality
