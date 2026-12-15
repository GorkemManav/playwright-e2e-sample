import type { Locator, Page } from '@playwright/test';
import { inventoryLocators } from './inventory.locators';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async sortBy(option: SortOption): Promise<void> {
    await inventoryLocators.sortSelect(this.page).selectOption(option);
  }

  async names(): Promise<string[]> {
    return inventoryLocators.itemNames(this.page).allTextContents();
  }

  async prices(): Promise<number[]> {
    const texts = await inventoryLocators.itemPrices(this.page).allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }

  async add(slug: string): Promise<void> {
    await inventoryLocators.addToCart(this.page, slug).click();
  }

  async remove(slug: string): Promise<void> {
    await inventoryLocators.removeFromCart(this.page, slug).click();
  }

  /** The cart badge; it is absent, not "0", when the cart is empty. */
  cartBadge(): Locator {
    return inventoryLocators.cartBadge(this.page);
  }
}
