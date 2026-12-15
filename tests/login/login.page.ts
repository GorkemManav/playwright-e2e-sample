import { expect, type Page } from '@playwright/test';
import { loginLocators } from './login.locators';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(loginLocators.submit(this.page)).toBeVisible();
  }

  async signIn(username: string, password: string): Promise<void> {
    await loginLocators.username(this.page).fill(username);
    await loginLocators.password(this.page).fill(password);
    await loginLocators.submit(this.page).click();
  }

  async expectError(message: string | RegExp): Promise<void> {
    await expect(loginLocators.error(this.page)).toContainText(message);
  }
}
