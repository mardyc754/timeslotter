import { test } from "../playwright/fixtures";
import { BookingRulesPage } from "../models/admin/booking-rules-page";
import { ReservationAppHomePage } from "../models/reservation-app/home-page";
import { OrderServiceFormPage } from "../models/reservation-app/order-service-form-page";
import { generateHourTiles } from "../utils/hourUtils";
import { PaymentsPage } from "../models/admin/payments-page";
import { SignInPage } from "../models/reservation-app/sign-in-page";
import { OrderServiceSuccessPage } from "../models/reservation-app/order-service-success-page";
import { ReservationDetailsPage } from "../models/reservation-app/reservation-details-page";
import { exampleReservationAppUser } from "../constants";

test.beforeEach(async ({ page }) => {
  const bookingRulesPage = new BookingRulesPage(page);
  await bookingRulesPage.goto();
  await bookingRulesPage.fillOutForm({
    availableSlotOffset: "30",
    minGapBetweenVisits: "10",
    workingFrom: "08:00",
    workingTo: "18:00",
    hoursWithoutFreeCancellation: "0",
    percentageToPayOnCancellation: "0",
    maximumBookingDaysAhead: "60",
    addressRequired: false,
  });
  await bookingRulesPage.submitForm();
  await bookingRulesPage.assertSubmitSuccessful();
});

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

test("shows address fields depending on if address is required", async ({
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

  await bookingRulesPage.goto();
  await bookingRulesPage.fillOutForm({
    ...data,
    addressRequired: false,
  });
  await bookingRulesPage.submitForm();
  await bookingRulesPage.assertSubmitSuccessful();

  await orderServiceFormPage.gotoService(companyTenantId, "Haircut", 2);
  await orderServiceFormPage.assertAddressFieldFormsNotVisible();
});

// TODO: check the content for reservation and visit cancellation
test("displays correct content in cancel reservation dialogs if no payment for cancellation is required", async ({
  page,
  companyTenantId,
}) => {
  const bookingRulesPage = new BookingRulesPage(page);
  const paymentsPage = new PaymentsPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);
  const signInPage = new SignInPage(page);
  const orderSuccessPage = new OrderServiceSuccessPage(page);
  const reservationDetailsPage = new ReservationDetailsPage(page);
  await paymentsPage.goto();
  await paymentsPage.goto();
  await paymentsPage.resetForm();
  await paymentsPage.assertFormReset();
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
  await reservationDetailsPage.clickCancelReservationButton();
  await reservationDetailsPage.assertCancelDialogContent(
    // "If you cancel a reservation, you will be charged the 75% of the full price for visits scheduled within the next 12 hours. You will not be charged for visits scheduled more than 12 hours from now."
    "If you cancel a reservation, you will be charged the 0% of the full price for visits",
  );
});

test("displays correct content in cancel reservation dialogs if there is payment for cancellation is required", async ({
  page,
  companyTenantId,
}) => {
  const bookingRulesPage = new BookingRulesPage(page);
  const paymentsPage = new PaymentsPage(page);
  const orderServiceFormPage = new OrderServiceFormPage(page);
  const signInPage = new SignInPage(page);
  const orderSuccessPage = new OrderServiceSuccessPage(page);
  const reservationDetailsPage = new ReservationDetailsPage(page);
  await paymentsPage.goto();
  await paymentsPage.goto();
  await paymentsPage.resetForm();
  await paymentsPage.assertFormReset();
  const data = {
    availableSlotOffset: "30",
    minGapBetweenVisits: "10",
    workingFrom: "08:00",
    workingTo: "18:00",
    hoursWithoutFreeCancellation: "12",
    percentageToPayOnCancellation: "75",
    maximumBookingDaysAhead: "60",
    addressRequired: false,
  };

  await bookingRulesPage.goto();
  await bookingRulesPage.fillOutForm(data);
  await bookingRulesPage.submitForm();
  await bookingRulesPage.assertSubmitSuccessful();
  await bookingRulesPage.assertFormValues(data);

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
  await reservationDetailsPage.clickCancelReservationButton();
  await reservationDetailsPage.assertCancelDialogContent(
    "If you cancel a reservation, you will be charged the 75% of the full price for visits scheduled within the next 12 hours. You will not be charged for visits scheduled more than 12 hours from now.",
  );

  // clean up - set back the values
  await bookingRulesPage.goto();
  await bookingRulesPage.fillOutForm({
    ...data,
    hoursWithoutFreeCancellation: "0",
    percentageToPayOnCancellation: "0",
  });
  await bookingRulesPage.submitForm();
  await bookingRulesPage.assertSubmitSuccessful();
  await bookingRulesPage.assertFormValues({
    ...data,
    hoursWithoutFreeCancellation: "0",
    percentageToPayOnCancellation: "0",
  });
});
