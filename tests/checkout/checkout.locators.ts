import type { Page } from '@playwright/test';

export const checkoutLocators = {
  cartLink: (page: Page) => page.getByTestId('shopping-cart-link'),
  checkout: (page: Page) => page.getByTestId('checkout'),
  firstName: (page: Page) => page.getByTestId('firstName'),
  lastName: (page: Page) => page.getByTestId('lastName'),
  postalCode: (page: Page) => page.getByTestId('postalCode'),
  continueButton: (page: Page) => page.getByTestId('continue'),
  error: (page: Page) => page.getByTestId('error'),
  subtotal: (page: Page) => page.getByTestId('subtotal-label'),
  tax: (page: Page) => page.getByTestId('tax-label'),
  total: (page: Page) => page.getByTestId('total-label'),
  finish: (page: Page) => page.getByTestId('finish'),
  completeHeader: (page: Page) => page.getByTestId('complete-header'),
};
