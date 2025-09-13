import { test } from "../playwright/fixtures";
import { BookingRulesPage } from "../models/admin/booking-rules-page";
import { ReservationAppHomePage } from "../models/reservation-app/home-page";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";
import { generateHourTiles } from "../utils/hourUtils";

test("changes booking rules for logged in user", async ({
  page,
  companyTenantId,
}) => {
  const bookingRulesPage = new BookingRulesPage(page);
  const reservationPage = new ReservationAppHomePage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  const data = {
    availableSlotOffset: "30",
    minGapBetweenVisits: "10",
    workingFrom: "08:00",
    workingTo: "18:00",
    hoursWithoutFreeCancellation: "0",
    percentageToPayOnCancellation: "0",
    maximumBookingDaysAhead: "60",
    freeWeekdays: ["Monday", "Sunday"],
  };

  await bookingRulesPage.goto();
  await bookingRulesPage.fillOutForm(data);
  await bookingRulesPage.submitForm();
  await bookingRulesPage.assertSubmitSuccessful();
  await bookingRulesPage.assertFormValues(data);

  await reservationPage.goto(companyTenantId);
  await reservationPage.clickServiceButton("Haircut");
  // await orderServiceFormPage.assertHourTileButtonsVisible([
  //   "08:00",
  //   "08:30",
  //   "09:00",
  //   "09:30",
  //   "10:00",
  //   "10:30",
  //   "11:00",
  //   "11:30",
  //   "12:00",
  //   "12:30",
  //   "13:00",
  //   "13:30",
  //   "14:00",
  //   "14:30",
  //   "15:00",
  //   "15:30",
  //   "16:00",
  //   "16:30",
  //   "17:00",
  //   "17:30",
  //   "18:00",
  // ]);

  await orderServiceFormPage.assertHourTileButtonsVisible(
    generateHourTiles("08:00", "18:00", 30),
  );
});

test("shows address fields if address required", async ({
  page,
  companyTenantId,
}) => {
  const bookingRulesPage = new BookingRulesPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  const data = {
    availableSlotOffset: "30",
    minGapBetweenVisits: "10",
    workingFrom: "08:00",
    workingTo: "18:00",
    hoursWithoutFreeCancellation: "0",
    percentageToPayOnCancellation: "0",
    maximumBookingDaysAhead: "60",
    addressRequired: true,
  };

  await bookingRulesPage.goto();
  await bookingRulesPage.fillOutForm(data);
  await bookingRulesPage.submitForm();
  await bookingRulesPage.assertSubmitSuccessful();
  await bookingRulesPage.assertFormValues(data);

  await orderServiceFormPage.gotoService(companyTenantId, "Haircut", 2);
  await orderServiceFormPage.assertAddressFieldFormsVisible();
});

test("does not show address fields if address not required", async ({
  page,
  companyTenantId,
}) => {
  const bookingRulesPage = new BookingRulesPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);

  const data = {
    availableSlotOffset: "30",
    minGapBetweenVisits: "10",
    workingFrom: "08:00",
    workingTo: "18:00",
    hoursWithoutFreeCancellation: "0",
    percentageToPayOnCancellation: "0",
    maximumBookingDaysAhead: "60",
    addressRequired: false,
  };

  await bookingRulesPage.goto();
  await bookingRulesPage.fillOutForm(data);
  await bookingRulesPage.submitForm();
  await bookingRulesPage.assertSubmitSuccessful();
  await bookingRulesPage.assertFormValues(data);

  await orderServiceFormPage.gotoService(companyTenantId, "Haircut", 2);
  await orderServiceFormPage.assertAddressFieldFormsNotVisible();
});

// TODO: check the content for reservation and visit cancellation
