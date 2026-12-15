import { expect, type Page } from '@playwright/test';
import { checkoutLocators } from './checkout.locators';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async openFromCart(): Promise<void> {
    await checkoutLocators.cartLink(this.page).click();
    await checkoutLocators.checkout(this.page).click();
    await expect(this.page).toHaveURL(/checkout-step-one/);
  }

  async fillCustomer(customer: Partial<Customer>): Promise<void> {
    if (customer.firstName) await checkoutLocators.firstName(this.page).fill(customer.firstName);
    if (customer.lastName) await checkoutLocators.lastName(this.page).fill(customer.lastName);
    if (customer.postalCode) await checkoutLocators.postalCode(this.page).fill(customer.postalCode);
    await checkoutLocators.continueButton(this.page).click();
  }

  async expectError(message: string): Promise<void> {
    await expect(checkoutLocators.error(this.page)).toHaveText(message);
  }

  /** Reads a "Label: $12.34" cell as a number. */
  private async money(locator: ReturnType<typeof checkoutLocators.total>): Promise<number> {
    const text = await locator.innerText();
    return Number(text.split('$')[1]);
  }

  async totals(): Promise<{ subtotal: number; tax: number; total: number }> {
    return {
      subtotal: await this.money(checkoutLocators.subtotal(this.page)),
      tax: await this.money(checkoutLocators.tax(this.page)),
      total: await this.money(checkoutLocators.total(this.page)),
    };
  }

  async finish(): Promise<void> {
    await checkoutLocators.finish(this.page).click();
  }

  async expectConfirmation(): Promise<void> {
    await expect(checkoutLocators.completeHeader(this.page)).toHaveText(
      'Thank you for your order!',
    );
  }
}
