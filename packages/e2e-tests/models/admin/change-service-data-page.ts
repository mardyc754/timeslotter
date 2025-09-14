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

  constructor(page: Page) {
    this.page = page;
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
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertServiceDataChanged() {
    await expect(
      this.page.getByText("Service data changed successfully"),
    ).toBeVisible();
  }
}
