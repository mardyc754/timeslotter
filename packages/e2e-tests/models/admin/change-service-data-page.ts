import { expect, type Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import { changeCheckboxState } from "../../utils/locatorUtils";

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

export class ChangeServiceDataPage {
  readonly page: Page;
  readonly serviceNameInput: Locator;
  readonly unitNameInput: Locator;
  readonly unitShortNameInput: Locator;
  readonly priceInput: Locator;
  readonly durationInput: Locator;

  readonly minNumberOfUnitsIfPrimaryInput: Locator;
  readonly minRequiredCostIfPrimaryInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.serviceNameInput = page.getByRole("textbox", { name: "Service name" });
    this.unitNameInput = page.getByRole("textbox", { name: "Unit name" });
    this.unitShortNameInput = page.getByRole("textbox", {
      name: "Unit short name",
    });
    this.priceInput = page.getByRole("textbox", { name: "Price per unit" });
    this.durationInput = page.getByRole("spinbutton", {
      name: "Duration per unit (in minutes)",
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
    await this.page.goto(`${baseAdminURL}/admin/services/1/change`);
  }

  async assertHeadingToContainServiceName(serviceName: string) {
    await expect(this.page.getByRole("heading")).toContainText(
      `Change ${serviceName} service data`,
    );
  }

  async fillOutForm(data: FillOutFormData) {
    await this.serviceNameInput.fill(data.serviceName ?? "");
    await this.unitNameInput.fill(data.unitName ?? "");
    await this.unitShortNameInput.fill(data.unitShortName ?? "");
    await this.priceInput.fill(data.price ?? "");
    await this.durationInput.fill(data.duration ?? "");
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
      await this.minNumberOfUnitsIfPrimaryInput.fill(
        data.minNumberOfUnitsIfPrimary ?? "",
      );
    }

    if (data.minRequiredCostIfPrimary) {
      await this.minRequiredCostIfPrimaryInput.fill(
        data.minRequiredCostIfPrimary ?? "",
      );
    }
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

  async submitForm() {
    await this.saveButton.click();
  }

  async assertServiceDataChanged() {
    await expect(
      this.page.getByText("Service data changed successfully"),
    ).toBeVisible();
  }
}
