import { test } from "@playwright/test";
import { AdminLoggedInHomePage } from "../models/admin/admin-logged-in-home";
import { SignInPage } from "../models/admin/sign-in-page";

test("redirects to sign-in page when not logged in", async ({ page }) => {
  const adminLoggedInHomePage = new AdminLoggedInHomePage(page);
  await adminLoggedInHomePage.goto();
  await adminLoggedInHomePage.assertRedirectToSignIn();
});

test("show proper links when logged in", async ({ page }) => {
  const adminLoggedInHomePage = new AdminLoggedInHomePage(page);
  const signInPage = new SignInPage(page);
  await signInPage.logInSuccessfully();
  await adminLoggedInHomePage.goto();
  await adminLoggedInHomePage.assertVisibility();
  await adminLoggedInHomePage.assertSidebarVisibility();
});
