import type { Page } from '@playwright/test';

export const inventoryLocators = {
  title: (page: Page) => page.getByTestId('title'),
  itemNames: (page: Page) => page.getByTestId('inventory-item-name'),
  itemPrices: (page: Page) => page.getByTestId('inventory-item-price'),
  sortSelect: (page: Page) => page.getByTestId('product-sort-container'),
  cartBadge: (page: Page) => page.getByTestId('shopping-cart-badge'),
  addToCart: (page: Page, slug: string) => page.getByTestId(`add-to-cart-${slug}`),
  removeFromCart: (page: Page, slug: string) => page.getByTestId(`remove-${slug}`),
};
