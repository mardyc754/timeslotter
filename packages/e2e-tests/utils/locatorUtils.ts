import { expect, Page } from "@playwright/test";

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
  await page.getByRole("textbox", { name: name }).clear();
  await page.getByRole("textbox", { name }).pressSequentially(value ?? "");
}

export async function clearMultiSelectOptions(page: Page, selectLabel: string) {
  const regex = new RegExp(`^${selectLabel}.+`);
  await expect(page.getByText(regex)).toBeVisible();
  let removeButton = page
    .getByText(regex)
    .getByRole("button", { name: "Remove" })
    .first();

  while (await removeButton.isVisible()) {
    await removeButton.click();
    removeButton = page
      .getByText(regex)
      .getByRole("button", { name: "Remove" })
      .first();
  }
}

export const selectMultiSelectOption = async (
  page: Page,
  selectLabel: string,
  optionName: string,
) => {
  const regex = new RegExp(`^${selectLabel}.+`);
  await page.getByText(regex).first().getByRole("combobox").click();
  await page.getByRole("option", { name: optionName, exact: true }).click();
};
