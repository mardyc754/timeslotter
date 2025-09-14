import { type Page } from "@playwright/test";
import { baseAdminURL } from "../../constants";

export class CalendarPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(`${baseAdminURL}/admin/calendar`);
  }

  async switchToViewMode(viewMode: "Day" | "Week" | "Month" | "Agenda") {
    await this.page
      .getByRole("button", { name: viewMode, exact: true })
      .click();
  }

  async clickNext() {
    await this.page.getByRole("button", { name: "Next" }).click();
  }

  async assertEventVisible(eventTitle: string) {
    let eventCell = this.page.getByRole("row", { name: eventTitle }).first();
    while (!(await eventCell.isVisible())) {
      await this.clickNext();
      eventCell = this.page.getByRole("row", { name: eventTitle }).first();
    }
  }
}
