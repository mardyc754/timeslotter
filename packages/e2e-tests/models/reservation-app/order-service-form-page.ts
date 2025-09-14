import { expect, type Page } from "@playwright/test";
import { baseReservationAppURL } from "../../constants";
import {
  changeCheckboxState,
  fillPhoneNumberInput,
} from "../../utils/locatorUtils";

type ContactDetailsFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  extraData: string;
};

export class OrderServiceFormPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(companyId: string) {
    await this.page.goto(
      `${baseReservationAppURL}/s/${companyId}/order-service`,
    );
    await this.page.waitForURL(
      `${baseReservationAppURL}/s/${companyId}/order-service`,
    );
  }

  async gotoService(
    companyId: string,
    serviceName: string,
    currentStep?: number,
  ) {
    await this.page.goto(
      `${baseReservationAppURL}/s/${companyId}/order-service`,
    );
    await this.page.waitForURL(
      `${baseReservationAppURL}/s/${companyId}/order-service`,
    );

    await this.page
      .getByRole("link", { name: serviceName, exact: true })
      .click();

    if (currentStep) {
      await expect(this.page.getByText("Configure details")).toBeVisible();
      const currentUrl = new URL(this.page.url());
      currentUrl.searchParams.set("currentStep", currentStep.toString());
      await this.page.goto(currentUrl.toString());
      await this.page.waitForURL(currentUrl.toString());
    }
  }

  async assertServiceVisible(serviceName: string) {
    await expect(
      this.page.getByRole("link", { name: serviceName }),
    ).toBeVisible();
  }

  async pickFirstFreeDayCell() {
    let firstEnabledDayCell = this.page
      .getByRole("gridcell")
      .getByRole("button", { disabled: false })
      .first();
    // while (!(await enabledHourTiles.isVisible())) {
    while (!(await firstEnabledDayCell.isVisible())) {
      await this.page
        .getByRole("button", { name: "Go to the Next Month" })
        .click();
      firstEnabledDayCell = this.page
        .getByRole("gridcell")
        .getByRole("button", { disabled: false })
        .first();
    }
    await firstEnabledDayCell.click();
    //   enabledHourTiles = this.page
    //     .getByRole("radio", { disabled: false })
    //     .first();
    // }
  }

  async pickNthFreeDayCell(index: number) {
    return await this.page
      .getByRole("gridcell")
      .getByRole("button", { disabled: false })
      .nth(index)
      .click();
  }

  async pickFirstAvailableHourTile() {
    let firstAvailableHourTile = this.page
      .getByRole("radio", {
        disabled: false,
        name: /^([01]\d|2[0-3]):[0-5]\d$/,
      })
      .first();
    let index = 0;
    while (!(await firstAvailableHourTile.isVisible())) {
      await this.pickNthFreeDayCell(index);
      firstAvailableHourTile = this.page
        .getByRole("radio", {
          disabled: false,
          name: /^([01]\d|2[0-3]):[0-5]\d$/,
        })
        .first();
      index++;
    }

    await firstAvailableHourTile.click();
  }

  async assertServiceNotVisible(serviceName: string) {
    await expect(
      this.page.getByRole("link", { name: serviceName }),
    ).not.toBeVisible();
  }

  async assertUnitTextfieldVisible(name: string) {
    await expect(this.page.getByRole("spinbutton", { name })).toBeVisible();
  }

  async assertUnitTextfieldNotVisible(name: string) {
    await expect(this.page.getByRole("spinbutton", { name })).not.toBeVisible();
  }

  async assertFormIndicatorsWithoutPayment() {
    await expect(this.page.getByText("Select service")).toBeVisible();
    await expect(this.page.getByText("Contact details")).toBeVisible();
    await expect(
      this.page.getByRole("paragraph").filter({ hasText: "Summary" }),
    ).toBeVisible();
  }

  async assertFormIndicatorsWithPayment() {
    await expect(this.page.getByText("Select service")).toBeVisible();
    await expect(this.page.getByText("Contact details")).toBeVisible();
    await expect(
      this.page.getByRole("paragraph").filter({ hasText: "Payment" }),
    ).toBeVisible();
  }

  async assertHourTileButtonsVisible(content: string[]) {
    for (const item of content) {
      await expect(this.page.getByRole("radio", { name: item })).toBeVisible();
    }
  }

  async fillOutForm() {
    await this.page
      .getByRole("spinbutton", { name: "Area size (in m2)" })
      .fill("30");
    await this.page.getByRole("radio", { name: "Once", exact: true }).click();
    await this.page
      .getByRole("button", { name: "Wednesday, September 10th," })
      .click();
    await this.page.getByRole("radio", { name: "09:30" }).click();
    await this.page
      .getByRole("checkbox", { name: "Detergents include (+10 PLN)" })
      .click();
  }

  async clickContinueButton() {
    await this.page.getByRole("button", { name: "Continue" }).click();
  }

  async assertExtraServicesSectionVisible() {
    await expect(this.page.getByText("Extra services")).toBeVisible();
  }

  async assertExtraRequirementsSectionVisible() {
    await expect(this.page.getByText("Extra requirements")).toBeVisible();
  }

  async assertExtraRequirementVisible(name: string, price: string) {
    await expect(this.page.getByText(`${name} (+${price} PLN)`)).toBeVisible();
  }

  async assertVisitFrequencyRadioVisible(name: string) {
    await expect(this.page.getByRole("radio", { name })).toBeVisible();
  }

  async clickVisitFrequencyRadio(name: string) {
    await this.page.getByRole("radio", { name }).click();
  }

  async assertSummarySectionContent() {
    await expect(this.page.getByText("10.09.2025 09:30")).toBeVisible();
    await expect(
      this.page.getByRole("paragraph").filter({ hasText: /^1$/ }),
    ).toBeVisible();
    await expect(
      this.page.getByText("Total cost910.00 PLN/visit"),
    ).toBeVisible();
  }

  async assertAddressFieldFormsVisible() {
    await expect(
      this.page.getByRole("textbox", { name: "Street" }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("textbox", { name: "House number" }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("textbox", { name: "Postcode" }),
    ).toBeVisible();
  }

  async assertAddressFieldFormsNotVisible() {
    await expect(
      this.page.getByRole("textbox", { name: "Street" }),
    ).not.toBeVisible();
    await expect(
      this.page.getByRole("textbox", { name: "House number" }),
    ).not.toBeVisible();
    await expect(
      this.page.getByRole("textbox", { name: "Postcode" }),
    ).not.toBeVisible();
  }

  async fillOutContactDetailsForm(data: ContactDetailsFormData) {
    await this.page
      .getByRole("textbox", { name: "First name" })
      .fill(data.firstName);
    await this.page
      .getByRole("textbox", { name: "Last name" })
      .fill(data.lastName);
    const emailInput = this.page.getByRole("textbox", { name: "Email" });
    if (!(await emailInput.isDisabled())) {
      await emailInput.fill(data.email);
    }
    await fillPhoneNumberInput(this.page, "Phone number", data.phoneNumber);
    await this.page
      .getByRole("textbox", { name: "Extra Data" })
      .fill("Some extra message goes here");
  }

  async fillOutAddressForm() {
    await this.page.getByRole("textbox", { name: "Street" }).fill("Main St");
    await this.page.getByRole("textbox", { name: "House number" }).fill("123");
    await this.page.getByRole("textbox", { name: "Postcode" }).fill("12-345");
  }

  async assertExtraRequirementsSummarySection(extraRequirements: string[]) {
    await expect(this.page.getByText("Selected additionally:")).toBeVisible();

    await Promise.all(
      extraRequirements.map(async (requirement) => {
        await expect(this.page.getByText(requirement)).toBeVisible();
      }),
    );
  }

  async assertAdressDataInSummarySection() {
    await expect(
      this.page.getByRole("heading", { name: "Contact and address data" }),
    ).toBeVisible();
    await expect(this.page.getByText("Jan Testowy")).toBeVisible();
    await expect(
      this.page.getByText("Testowa 123", { exact: true }),
    ).toBeVisible();
    await expect(this.page.getByText("123-45 Testowo")).toBeVisible();
    await expect(
      this.page.getByText("Phone: +48123456789", { exact: true }),
    ).toBeVisible();
  }

  async assertReservationCreated() {
    await expect(
      this.page.getByText("Reservation created successfully"),
    ).toBeVisible();
  }

  async clickPayLaterButton() {
    await this.page.getByRole("button", { name: "Pay later" }).click();
  }

  async assertPayLaterButtonNotVisible() {
    await expect(
      this.page.getByRole("button", { name: "Pay later" }),
    ).not.toBeVisible();
  }

  async selectExtraRequirement(name: string) {
    await changeCheckboxState(this.page, name, true);
  }
}
