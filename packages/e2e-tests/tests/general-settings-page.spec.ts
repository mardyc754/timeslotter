import { test } from "@playwright/test";
import { GeneralSettingsPage } from "../models/admin/general-settings-page";
import { ReservationAppHomePage } from "../models/reservation-app/home-page";

test("changes company data for logged in user", async ({ page }) => {
  const generalSettingsPage = new GeneralSettingsPage(page);
  const reservationAppHomePage = new ReservationAppHomePage(page);

  await generalSettingsPage.goto();
  await generalSettingsPage.fillOutForm();
  await reservationAppHomePage.goto("testcompany");

  await reservationAppHomePage.assertHeadingToHaveText("Professional services");
  await reservationAppHomePage.assertSubtitleToHaveText(
    "Order services in our company",
  );
  await reservationAppHomePage.assertFooterToHaveContent({
    address: "Testowa 123, 12-345 Testowo",
    phone: "+48123456789",
  });
});
