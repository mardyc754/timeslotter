import { expect, Locator, type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";
import {
  changeCheckboxState,
  clearMultiSelectOptions,
  selectMultiSelectOption,
} from "../../utils/locatorUtils";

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
  readonly availableSlotOffsetInput: Locator;
  readonly minGapBetweenVisitsInput: Locator;
  readonly workingFromInput: Locator;
  readonly workingToInput: Locator;
  readonly hoursWithoutFreeCancellationInput: Locator;
  readonly percentageToPayOnCancellationInput: Locator;
  readonly maximumBookingDaysAheadInput: Locator;
  readonly freeWeekdaysMultiSelect: Locator;
  readonly addressRequiredCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.availableSlotOffsetInput = page.getByRole("spinbutton", {
      name: "Available slot offset (minutes)",
    });
    this.minGapBetweenVisitsInput = page.getByRole("spinbutton", {
      name: "Minimum gap between visits (minutes)",
    });
    this.workingFromInput = page.getByRole("textbox", { name: "Working from" });
    this.workingToInput = page.getByRole("textbox", { name: "Working to" });
    this.hoursWithoutFreeCancellationInput = page.getByRole("spinbutton", {
      name: "Hours without free cancellation",
    });
    this.percentageToPayOnCancellationInput = page.getByRole("spinbutton", {
      name: "Percentage to pay on cancellation",
    });
    this.maximumBookingDaysAheadInput = page.getByRole("spinbutton", {
      name: "Maximum booking days ahead",
    });
    this.freeWeekdaysMultiSelect = page.getByRole("combobox", {
      name: "Free weekdays",
    });
    this.addressRequiredCheckbox = page.getByRole("checkbox", {
      name: "Require address",
    });
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/booking-rules`);
  }

  async fillOutForm(data: BookingRulesFillData) {
    await this.availableSlotOffsetInput.fill(data.availableSlotOffset);
    await this.minGapBetweenVisitsInput.fill(data.minGapBetweenVisits);
    await this.workingFromInput.fill(data.workingFrom);
    await this.workingToInput.fill(data.workingTo);
    await this.hoursWithoutFreeCancellationInput.fill(
      data.hoursWithoutFreeCancellation,
    );
    await this.percentageToPayOnCancellationInput.fill(
      data.percentageToPayOnCancellation,
    );
    await this.maximumBookingDaysAheadInput.fill(data.maximumBookingDaysAhead);

    await changeCheckboxState(
      this.page,
      "Require address",
      data.addressRequired ?? false,
    );

    if (!data.freeWeekdays || data.freeWeekdays.length === 0) {
      return;
    }

    await clearMultiSelectOptions(this.page, "Free weekdays");

    for (const day of data.freeWeekdays) {
      await selectMultiSelectOption(this.page, "Free weekdays", day);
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
    await expect(this.minGapBetweenVisitsInput).toHaveValue(
      data.minGapBetweenVisits,
    );
    await expect(this.workingFromInput).toHaveValue(data.workingFrom);
    await expect(this.workingToInput).toHaveValue(data.workingTo);
    await expect(this.hoursWithoutFreeCancellationInput).toHaveValue(
      data.hoursWithoutFreeCancellation,
    );
    await expect(this.percentageToPayOnCancellationInput).toHaveValue(
      data.percentageToPayOnCancellation,
    );
    await expect(this.maximumBookingDaysAheadInput).toHaveValue(
      data.maximumBookingDaysAhead,
    );

    for (const day of data.freeWeekdays ?? []) {
      await expect(
        this.page.getByRole("button", { name: `Remove ${day}` }),
      ).toBeVisible();
    }
  }
}
