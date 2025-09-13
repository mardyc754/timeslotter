import { expect, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import { changeCheckboxState } from "../../utils/locatorUtils";

type BookingRulesFillData = {
  availableSlotOffset: string;
  minGapBetweenVisits: string;
  workingFrom: string;
  workingTo: string;
  hoursWithoutFreeCancellation: string;
  percentageToPayOnCancellation: string;
  maximumBookingDaysAhead: string;
  freeWeekdays?: string[];
  addressRequired?: boolean;
};

export class BookingRulesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/booking-rules`);
  }

  async fillOutForm(data: BookingRulesFillData) {
    await this.page
      .getByRole("spinbutton", { name: "Available slot offset (minutes)" })
      .fill(data.availableSlotOffset);
    await this.page
      .getByRole("spinbutton", { name: "Minimum gap between visits (minutes)" })
      .fill(data.minGapBetweenVisits);
    await this.page
      .getByRole("textbox", { name: "Working from" })
      .fill(data.workingFrom);
    await this.page
      .getByRole("textbox", { name: "Working to" })
      .fill(data.workingTo);
    await this.page
      .getByRole("spinbutton", { name: "Hours without free cancellation" })
      .fill(data.hoursWithoutFreeCancellation);
    await this.page
      .getByRole("spinbutton", { name: "Percentage to pay on cancellation" })
      .fill(data.percentageToPayOnCancellation);
    await this.page
      .getByRole("spinbutton", { name: "Maximum booking days ahead" })
      .fill(data.maximumBookingDaysAhead);

    await changeCheckboxState(
      this.page,
      "Require address",
      data.addressRequired ?? false,
    );

    if (!data.freeWeekdays || data.freeWeekdays.length === 0) {
      return;
    }

    await this.page.getByText(/Free weekdays/).waitFor();
    await this.page.locator("#bookingRulesForm svg").last().click(); // this is for ensuring the visibility of all options in the multi-select dropdown
    let selectedDays = await this.page
      .getByRole("button", {
        name: /Remove/,
      })
      .all();

    // await this.page.locator("#bookingRulesForm svg").last().click();

    while (selectedDays.length > 0) {
      const dayButton = this.page
        .getByRole("button", {
          name: /Remove/,
        })
        .first();
      await dayButton.click();

      selectedDays = await this.page
        .getByRole("button", {
          name: /Remove/,
        })
        .all();
    }

    for (const day of data.freeWeekdays) {
      await this.page.locator("#bookingRulesForm svg").last().click();
      await this.page.getByRole("option", { name: day }).click();
    }
  }

  async submitForm() {
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async assertSubmitSuccessful() {
    await expect(this.page.getByText("Booking rules changed")).toBeVisible();
  }

  async assertFormValues(data: BookingRulesFillData) {
    await expect(
      this.page.getByRole("spinbutton", {
        name: "Available slot offset (minutes)",
      }),
    ).toHaveValue(data.availableSlotOffset);
    await expect(
      this.page.getByRole("spinbutton", {
        name: "Minimum gap between visits (minutes)",
      }),
    ).toHaveValue(data.minGapBetweenVisits);
    await expect(
      this.page.getByRole("textbox", { name: "Working from" }),
    ).toHaveValue(data.workingFrom);
    await expect(
      this.page.getByRole("textbox", { name: "Working to" }),
    ).toHaveValue(data.workingTo);
    await expect(
      this.page.getByRole("spinbutton", {
        name: "Hours without free cancellation",
      }),
    ).toHaveValue(data.hoursWithoutFreeCancellation);
    await expect(
      this.page.getByRole("spinbutton", {
        name: "Percentage to pay on cancellation",
      }),
    ).toHaveValue(data.percentageToPayOnCancellation);
    await expect(
      this.page.getByRole("spinbutton", { name: "Maximum booking days ahead" }),
    ).toHaveValue(data.maximumBookingDaysAhead);

    for (const day of data.freeWeekdays ?? []) {
      await expect(
        this.page.getByRole("button", { name: `Remove ${day}` }),
      ).toBeVisible();
    }
  }
}
