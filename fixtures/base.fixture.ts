import { test as base, expect, type Page } from '@playwright/test';
import { DEMO_PASSWORD, DEMO_USERS } from '../config/env';
import { LoginPage } from '../tests/login/login.page';

type Fixtures = {
  /** A page already signed in as the standard demo user. */
  shopPage: Page;
};

export const test = base.extend<Fixtures>({
  shopPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.signIn(DEMO_USERS.standard, DEMO_PASSWORD);
    await expect(page).toHaveURL(/inventory/);
    await use(page);
  },
});

export { expect };
