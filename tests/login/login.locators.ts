import type { Page } from '@playwright/test';

/** Locators for the login screen. The shop ships data-test attributes, our top locator tier. */
export const loginLocators = {
  username: (page: Page) => page.getByTestId('username'),
  password: (page: Page) => page.getByTestId('password'),
  submit: (page: Page) => page.getByTestId('login-button'),
  error: (page: Page) => page.getByTestId('error'),
};
