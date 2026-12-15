import { expect, test } from '@playwright/test';
import { DEMO_PASSWORD, DEMO_USERS } from '../../config/env';
import { LoginPage } from './login.page';
import { rejectedLogins } from './login.cases';

test.describe('Login', () => {
  test('a valid user lands on the product list', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.signIn(DEMO_USERS.standard, DEMO_PASSWORD);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  for (const rejected of rejectedLogins) {
    test(rejected.title, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.signIn(rejected.username, rejected.password);

      await loginPage.expectError(rejected.message);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }

  test('a product page opened without a session sends the visitor back to login', async ({
    page,
  }) => {
    await page.goto('/inventory.html', { waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByTestId('error')).toContainText("You can only access '/inventory.html'");
  });
});
