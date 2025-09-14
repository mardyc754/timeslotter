import { test, expect } from "@playwright/test";
import { AdminHomePage } from "../models/admin/admin-home-page";

test.use({ storageState: { cookies: [], origins: [] } });

test("getting started should contain table of contents", async ({ page }) => {
  const adminHome = new AdminHomePage(page);
  await adminHome.goto();
  await adminHome.assertVisibility();
});

test("should redirect to sign in page on click sign in button", async ({
  page,
}) => {
  const adminHome = new AdminHomePage(page);
  await adminHome.goto();
  await adminHome.clickSignIn();
  await expect(page).toHaveURL(/sign-in/);
});

test("should redirect to sign up page on click sign up button", async ({
  page,
}) => {
  const adminHome = new AdminHomePage(page);
  await adminHome.goto();
  await adminHome.clickSignUp();
  await expect(page).toHaveURL(/sign-up/);
});
