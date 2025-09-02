import { test } from "@playwright/test";
import { SignUpPage } from "../models/admin/sign-up-page";

test("fills out form correctly", async ({ page }) => {
  const email = `test+${Date.now()}@admin.com`;
  const signUpPage = new SignUpPage(page);
  await signUpPage.goto();
  await signUpPage.fillOutForm({
    firstName: "New",
    lastName: "User",
    email,
    password: "qwertyuiop",
    confirmPassword: "qwertyuiop",
  });

  await signUpPage.assertFormValues({
    firstName: "New",
    lastName: "User",
    email,
    password: "qwertyuiop",
    confirmPassword: "qwertyuiop",
  });
});

test("handles successful sign-up", async ({ page }) => {
  const signUpPage = new SignUpPage(page);
  const email = `test+${Date.now()}@admin.com`;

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
});

test("handles sign up failed (passwords do not match)", async ({ page }) => {
  const signUpPage = new SignUpPage(page);
  await signUpPage.goto();
  await signUpPage.fillOutForm({
    firstName: "New",
    lastName: "User",
    email: "test@admin.com",
    password: "qwertyuiop",
    confirmPassword: "differentpassword",
  });
  await signUpPage.submitForm();
  await signUpPage.assertPasswordDoesNotMatchMessage();
});

test("handles sign up failed (password too short)", async ({ page }) => {
  const signUpPage = new SignUpPage(page);
  await signUpPage.goto();
  await signUpPage.fillOutForm({
    firstName: "New",
    lastName: "User",
    email: "test@admin.com",
    password: "short",
    confirmPassword: "short",
  });

  await signUpPage.submitForm();
  await signUpPage.assertPasswordTooShortMessage();
});
