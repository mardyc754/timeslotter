import { test as setup } from "@playwright/test";
import path from "path";
import { SignInPage } from "../../models/admin/sign-in-page";
import { AdminLoggedInHomePage } from "../../models/admin/admin-logged-in-home";

const authFile = path.join(__dirname, "../playwright/.auth/user.json");

setup("authenticate", async ({ page }) => {
  const signInPage = new SignInPage(page);
  const adminLoggedInHomePage = new AdminLoggedInHomePage(page);
  await signInPage.goto();
  await signInPage.fillOutForm({
    email: "anna.fryzjer@example.com",
    password: "qwertyuiop",
  });
  await signInPage.submitForm();
  await adminLoggedInHomePage.assertVisibility();
  await adminLoggedInHomePage.assertSidebarVisibility();

  await page.context().storageState({ path: authFile });
});
