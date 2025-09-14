import { test } from "@playwright/test";
import { SignInPage } from "../models/admin/sign-in-page";
import { exampleAdminUser } from "../constants";

test("fills out form correctly", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    Email: exampleAdminUser.email,
    Password: exampleAdminUser.password,
  });

  await signInPage.assertFormValues({
    Email: exampleAdminUser.email,
    Password: exampleAdminUser.password,
  });
});

test("handles successful sign-in", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    Email: exampleAdminUser.email,
    Password: exampleAdminUser.password,
  });
  await signInPage.submitForm();
  await signInPage.assertSubmissionSuccess();
});

test("handles login failed", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    Email: "incorrect@admin.com",
    Password: exampleAdminUser.password,
  });
  await signInPage.submitForm();
  await signInPage.assertSubmissionFailed();
});

test("handles login failed (password too short)", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    Email: "incorrect@admin.com",
    Password: "short",
  });

  await signInPage.submitForm();
  await signInPage.assertPasswordTooShortMessage();
});
