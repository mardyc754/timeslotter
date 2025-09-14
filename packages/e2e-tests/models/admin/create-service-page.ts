import { expect, Locator, type Page } from "@playwright/test";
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
  readonly durationInput: Locator;
  readonly serviceNameInput: Locator;
  readonly unitNameInput: Locator;
  readonly unitShortNameInput: Locator;
  readonly priceInput: Locator;
  readonly isPrimaryServiceCheckbox: Locator;
  readonly isOrderedInUnitsCheckbox: Locator;
  readonly minNumberOfUnitsIfPrimaryInput: Locator;
  readonly minRequiredCostIfPrimaryInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.durationInput = page.getByRole("spinbutton", {
      name: "Duration per unit (in minutes)",
    });
    this.serviceNameInput = page.getByRole("textbox", { name: "Service name" });
    this.unitNameInput = page.getByRole("textbox", { name: "Unit name" });
    this.unitShortNameInput = page.getByRole("textbox", {
      name: "Unit short name",
    });
    this.priceInput = page.getByRole("textbox", { name: "Price per unit" });
    this.isPrimaryServiceCheckbox = page.getByRole("checkbox", {
      name: "Is primary service?",
    });
    this.isOrderedInUnitsCheckbox = page.getByRole("checkbox", {
      name: "Is ordered in units?",
    });
    this.minNumberOfUnitsIfPrimaryInput = page.getByRole("spinbutton", {
      name: "Minimum number of units if primary",
    });
    this.minRequiredCostIfPrimaryInput = page.getByRole("spinbutton", {
      name: "Minimum required cost if primary",
    });
    this.saveButton = page.getByRole("button", { name: "Save" });
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/services/create`);
  }

  async assertURL() {
    await expect(this.page).toHaveURL(/\/admin\/services\/create$/);
  }

  async hasFormErrors() {
    return this.page.getByText("This field is required").isVisible();
  }

  async fillOutForm(data: FillOutFormData) {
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
    await this.durationInput.fill(data.duration ?? "");
    await this.serviceNameInput.fill(data.serviceName ?? "");
    await this.unitNameInput.fill(data.unitName ?? "");
    await this.unitShortNameInput.fill(data.unitShortName ?? "");
    await this.priceInput.fill(data.price ?? "");
  }

  async submitForm() {
    await this.saveButton.click();
  }

  async selectFrequency(name: string) {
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
