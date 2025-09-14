import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import {
  changeCheckboxState,
  selectMultiSelectOption,
} from "../../utils/locatorUtils";

type FillOutFormData = {
  serviceName: string;
  unitName: string;
  unitShortName: string;
  price: string;
  duration: string;
  isPrimaryService: boolean;
  isOrderedInUnits: boolean;
  minNumberOfUnitsIfPrimary?: string;
  minRequiredCostIfPrimary?: string;
};

export class CreateServicePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/services/create`);
  }

  async assertURL() {
    await expect(this.page).toHaveURL(/\/admin\/services\/create$/);
  }

  async fillOutForm(data: FillOutFormData) {
    await this.page
      .getByRole("textbox", { name: "Service name" })
      .fill(data.serviceName ?? "");
    await this.page
      .getByRole("textbox", { name: "Unit name" })
      .fill(data.unitName ?? "");
    await this.page
      .getByRole("textbox", { name: "Unit short name" })
      .fill(data.unitShortName ?? "");
    await this.page
      .getByRole("textbox", { name: "Price per unit" })
      .fill(data.price ?? "");
    await this.page
      .getByRole("spinbutton", { name: "Duration per unit (in minutes)" })
      .fill(data.duration ?? "");
    await changeCheckboxState(
      this.page,
      "Is primary service?",
      data.isPrimaryService ?? false,
    );
    await changeCheckboxState(
      this.page,
      "Is ordered in units?",
      data.isOrderedInUnits ?? false,
    );

    if (data.minNumberOfUnitsIfPrimary) {
      await this.page
        .getByRole("spinbutton", { name: "Minimum number of units if primary" })
        .fill(data.minNumberOfUnitsIfPrimary ?? "");
    }

    if (data.minRequiredCostIfPrimary) {
      await this.page
        .getByRole("spinbutton", { name: "Minimum required cost if primary" })
        .fill(data.minRequiredCostIfPrimary ?? "");
    }
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  // async fillOutMultiSelects() {
  //   await this.page.locator(".css-19bb58m").first().click();
  //   await this.page.locator(".css-19bb58m").first().click();
  //   await this.page
  //     .locator(".css-13cymwt-control > .css-hlgwow > .css-19bb58m")
  //     .first()
  //     .click();
  //   await this.page.getByRole("option", { name: "Once", exact: true }).click();
  //   await this.page
  //     .locator(
  //       "div:nth-child(3) > .css-b62m3t-container > .css-13cymwt-control > .css-hlgwow > .css-19bb58m"
  //     )
  //     .click();
  //   await this.page.getByRole("option", { name: "Detergents include" }).click();
  // }

  async selectFrequency(name: string) {
    // await expect(this.page.getByText(/Available frequencies.+/)).toBeVisible();
    // let removeButton = this.page
    //   .getByText(/Available frequencies.+/)
    //   .getByRole("button", { name: "Remove" })
    //   .first();

    // while (await removeButton.isVisible()) {
    //   await removeButton.click();
    //   removeButton = this.page
    //     .getByText(/Available frequencies.+/)
    //     .getByRole("button", { name: "Remove" })
    //     .first();
    // }

    // await this.page
    //   .getByText(/Available frequencies.+/)
    //   .getByRole("combobox")
    //   .click();
    // await this.page.getByRole("option", { name }).click();
    await selectMultiSelectOption(this.page, "Available frequencies", name);
  }

  async selectFirstFrequency() {
    await expect(this.page.getByText(/Available frequencies.+/)).toBeVisible();

    await this.page
      .getByText(/Available frequencies.+/)
      .getByRole("combobox")
      .click();

    await this.page.getByRole("option").first().click();
  }

  async selectRequirement(name: string) {
    // await expect(
    //   this.page.getByText(/Available extra requirements.+/)
    // ).toBeVisible();
    // let removeButton = this.page
    //   .getByText(/Available extra requirements.+/)
    //   .getByRole("button", { name: "Remove" })
    //   .first();

    // while (await removeButton.isVisible()) {
    //   await removeButton.click();
    //   removeButton = this.page
    //     .getByText(/Available extra requirements.+/)
    //     .getByRole("button", { name: "Remove" })
    //     .first();
    // }

    // await this.page
    //   .getByText(/Available extra requirements.+/)
    //   .getByRole("combobox")
    //   .click();
    // await this.page.getByRole("option", { name }).click();
    await selectMultiSelectOption(
      this.page,
      "Available extra requirements",
      name,
    );
  }

  async selectFirstExtraService() {
    await expect(this.page.getByText(/Extra services.+/)).toBeVisible();

    let removeButton = this.page
      .getByText(/Extra services.+/)
      .getByRole("button", { name: "Remove" })
      .first();

    while (await removeButton.isVisible()) {
      await removeButton.click();
      removeButton = this.page
        .getByText(/Extra services.+/)
        .getByRole("button", { name: "Remove" })
        .first();
    }

    await this.page
      .getByText(/Extra services.+/)
      .getByRole("combobox")
      .click();

    await this.page.getByRole("option").first().click();
  }

  async clickSubmit() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  assertPrimaryServiceRequiredError() {
    expect(
      this.page
        .getByText(
          "Primary service must have minimum number of units or minimum cost",
        )
        .all(),
    ).toHaveLength(2);
  }

  async assertServiceCreated() {
    await expect(
      this.page.getByText("Service created successfully!"),
    ).toBeVisible();
  }
}
