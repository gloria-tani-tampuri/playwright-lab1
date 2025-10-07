import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { SummaryPrices } from '../types';

export class CheckoutPage extends BasePage {
  // Locators
  private readonly firstNameInput = '[data-test="firstName"]';
  private readonly lastNameInput = '[data-test="lastName"]';
  private readonly postalCodeInput = '[data-test="postalCode"]';
  private readonly continueButton = '[data-test="continue"]';
  private readonly cancelButton = '[data-test="cancel"]';
  private readonly finishButton = '[data-test="finish"]';
  private readonly errorMessage = '[data-test="error"]';
  private readonly summaryInfo = '.summary_info';
  private readonly summarySubtotal = '.summary_subtotal_label';
  private readonly summaryTax = '.summary_tax_label';
  private readonly summaryTotal = '.summary_total_label';
  private readonly completeHeader = '.complete-header';

  constructor(page: Page) {
    super(page);
  }

  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    if (firstName) await this.page.fill(this.firstNameInput, firstName);
    if (lastName) await this.page.fill(this.lastNameInput, lastName);
    if (postalCode) await this.page.fill(this.postalCodeInput, postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.page.click(this.continueButton);
  }

  async finishCheckout(): Promise<void> {
    await this.page.click(this.finishButton);
  }

  async getErrorMessage(): Promise<string> {
    return await this.page.textContent(this.errorMessage) || '';
  }

  async getSummaryPrices(): Promise<SummaryPrices> {
    const subtotalText = await this.page.textContent(this.summarySubtotal) || '';
    const taxText = await this.page.textContent(this.summaryTax) || '';
    const totalText = await this.page.textContent(this.summaryTotal) || '';

    return {
      subtotal: parseFloat(subtotalText.split('$')[1]),
      tax: parseFloat(taxText.split('$')[1]),
      total: parseFloat(totalText.split('$')[1])
    };
  }

  async getSuccessMessage(): Promise<string> {
    return await this.page.textContent(this.completeHeader) || '';
  }

  async verifySuccessMessage(expectedMessage: string): Promise<void> {
    const actualMessage = await this.getSuccessMessage();
    expect(actualMessage).toContain(expectedMessage);
  }

  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    const actualMessage = await this.getErrorMessage();
    expect(actualMessage).toContain(expectedMessage);
  }
}