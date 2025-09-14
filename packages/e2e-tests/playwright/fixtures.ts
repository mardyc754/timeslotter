import { test as baseTest } from "@playwright/test";
import fs from "fs";
import path from "path";
import { baseAdminURL, companyTenantId } from "../constants";
import { SignInPage } from "../models/admin/sign-in-page";

export * from "@playwright/test";
export const test = baseTest.extend<
  { afterEachTest: void },
  { workerStorageState: string; companyTenantId: string }
>({
  // Use the same storage state for all tests in this worker.
  storageState: ({ workerStorageState }, use) => use(workerStorageState),

  // Authenticate once per worker with a worker-scoped fixture.
  workerStorageState: [
    async ({ browser }, use) => {
      // Use parallelIndex as a unique identifier for each worker.
      const id = test.info().parallelIndex;
      const fileName = path.resolve(
        test.info().project.outputDir,
        `.auth/${id}.json`,
      );

      if (fs.existsSync(fileName)) {
        // Reuse existing authentication state if any.
        await use(fileName);
        return;
      }

      // Important: make sure we authenticate in a clean environment by unsetting storage state.
      const page = await browser.newPage({ storageState: undefined });

      const signInPage = new SignInPage(page);
      await signInPage.logInSuccessfully();
      // Wait until the page receives the cookies.
      //
      // Sometimes login flow sets cookies in the process of several redirects.
      // Wait for the final URL to ensure that the cookies are actually set.
      await page.waitForURL(baseAdminURL + "/admin");
      // Alternatively, you can wait until the page reaches a state where all cookies are set.
      // await expect(page.getByRole('button', { name: 'View profile and more' })).toBeVisible();

      // End of authentication steps.

      await page.context().storageState({ path: fileName });
      await page.close();
      await use(fileName);
    },
    { scope: "worker" },
  ],
  companyTenantId: [companyTenantId, { scope: "worker" }],
  afterEachTest: [
    async ({ page }, use) => {
      await use();
      // make the tests work on webkit too
      const id = test.info().parallelIndex;
      const fileName = path.resolve(
        test.info().project.outputDir,
        `.auth/worker-${id}.json`,
      );
      // Save the storage state after each test.
      await page.context().storageState({ path: fileName });
    },
    { auto: true, scope: "test" }, // Automatically run after each test
  ],
});
