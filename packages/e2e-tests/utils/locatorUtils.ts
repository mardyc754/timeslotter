// import { Locator } from "../playwright/fixtures";

import { Page } from "@playwright/test";

export async function changeCheckboxState(
  page: Page,
  checkboxName: string,
  shouldBeChecked: boolean,
) {
  const checkboxLocator = page.getByRole("checkbox", { name: checkboxName });
  const isChecked = await checkboxLocator.isChecked();

  if (isChecked !== shouldBeChecked) {
    return checkboxLocator.click();
  }
}

export async function fillPhoneNumberInput(
  page: Page,
  name: string,
  value: string,
) {
  console.log("Filling phone number input:", name, value);
  await page.getByRole("textbox", { name: name }).clear();
  await page.getByRole("textbox", { name }).pressSequentially(value ?? "");
}
