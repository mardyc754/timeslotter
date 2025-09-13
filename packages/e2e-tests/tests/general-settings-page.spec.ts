import { test as testBase } from "@playwright/test";
import { test } from "../playwright/fixtures";

import { GeneralSettingsPage } from "../models/admin/general-settings-page";
import { ReservationAppHomePage } from "../models/reservation-app/home-page";
import { companyTenantId } from "../constants";
import { SignUpPage } from "../models/admin/sign-up-page";
import { SignInPage } from "../models/admin/sign-in-page";

test("changes company data for logged in user", async ({ page }) => {
  const generalSettingsPage = new GeneralSettingsPage(page);
  const reservationAppHomePage = new ReservationAppHomePage(page);

  await generalSettingsPage.goto();
  await generalSettingsPage.fillOutForm({
    companyName: "Glamour Hair Salon",
    phoneNumber: "+48 111-222-333",
    email: "contact@glamourhairsalon.com",
    street: "Kwiatowa",
    houseNumber: "12",
    postcode: "02-583",
    city: "Warszawa",
    homepageMainTitle: "Stylish Haircuts and Color",
    homepageSubTitle: "Professional haircutting, coloring and styling",
    themePalette: "Vintage Paper",
  });
  await generalSettingsPage.submitForm();
  await generalSettingsPage.assertSubmitSuccessful();

  await reservationAppHomePage.goto(companyTenantId);
  await reservationAppHomePage.assertHeadingToHaveText(
    "Stylish Haircuts and Color",
  );
  await reservationAppHomePage.assertSubtitleToHaveText(
    "Professional haircutting, coloring and styling",
  );
  await reservationAppHomePage.assertFooterToHaveContent({
    address: "Kwiatowa 12, 02-583 Warszawa",
    phone: "+48111222333",
  });
});

testBase(
  "creates company for logged in user without company",
  async ({ page }) => {
    const now = Date.now();

    const email = `test+${now}@admin.com`;
    const signUpPage = new SignUpPage(page);
    const signInPage = new SignInPage(page);
    await signUpPage.goto();
    await signUpPage.fillOutForm({
      firstName: "New",
      lastName: "User",
      email,
      password: "qwertyuiop",
      confirmPassword: "qwertyuiop",
    });

    await signUpPage.submitForm();
    await signUpPage.assertSubmissionSuccess();

    await signInPage.goto();
    await signInPage.fillOutForm({
      email,
      password: "qwertyuiop",
    });
    await signInPage.submitForm();
    await signInPage.assertSubmissionSuccess();

    const generalSettingsPage = new GeneralSettingsPage(page);
    await generalSettingsPage.goto();
    await generalSettingsPage.fillOutForm({
      companyName: `Test Company ${now}`,
      phoneNumber: "+48 111-222-333",
      email: `test${now}@company.com`,
      street: "Testowa",
      houseNumber: "123",
      postcode: "12-345",
      city: "Testowo",
      homepageMainTitle: "Profesional services",
      homepageSubTitle: "Order services in our company",
      themePalette: "Ocean Breeze",
    });
    await generalSettingsPage.submitForm();
    await generalSettingsPage.assertCompanyCreatedSuccessfully();

    const reservationAppHomePage = new ReservationAppHomePage(page);
    await reservationAppHomePage.goto(`test-company-${now}`);

    await reservationAppHomePage.assertHeadingToHaveText(
      "Profesional services",
    );
    await reservationAppHomePage.assertSubtitleToHaveText(
      "Order services in our company",
    );
    await reservationAppHomePage.assertFooterToHaveContent({
      address: "Testowa 123, 12-345 Testowo",
      phone: "+48111222333",
    });
  },
);
