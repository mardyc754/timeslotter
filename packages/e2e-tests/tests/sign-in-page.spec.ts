import { test } from "@playwright/test";
import { SignInPage } from "../models/admin/sign-in-page";

test("fills out form correctly", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    Email: "test@admin.com",
    Password: "qwertyuiop",
  });

  await signInPage.assertFormValues({
    Email: "test@admin.com",
    Password: "qwertyuiop",
  });
});

test("handles successful sign-in", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    Email: "test@admin.com",
    Password: "qwertyuiop",
  });
  await signInPage.submitForm();
  await signInPage.assertSubmissionSuccess();
});

test("handles login failed", async ({ page }) => {
  const signInPage = new SignInPage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    Email: "incorrect@admin.com",
    Password: "qwertyuiop",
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
