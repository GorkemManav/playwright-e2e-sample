import { test, expect } from '../../fixtures/base.fixture';
import { InventoryPage } from './inventory.page';
import { nameSortCases, SLUGS } from './inventory.cases';

test.describe('Inventory', () => {
  for (const sortCase of nameSortCases) {
    test(`sorting by name ${sortCase.title} orders every product`, async ({ shopPage }) => {
      const inventory = new InventoryPage(shopPage);
      await inventory.sortBy(sortCase.option);

      const names = await inventory.names();
      expect(names.length).toBeGreaterThan(1);
      expect(names).toEqual([...names].sort(sortCase.compare));
    });
  }

  test('sorting by price low to high puts the cheapest first', async ({ shopPage }) => {
    const inventory = new InventoryPage(shopPage);
    await inventory.sortBy('lohi');

    const prices = await inventory.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('the cart badge follows adds and removes', async ({ shopPage }) => {
    const inventory = new InventoryPage(shopPage);
    await expect(inventory.cartBadge()).toBeHidden();

    await test.step('add two products', async () => {
      await inventory.add(SLUGS.backpack);
      await inventory.add(SLUGS.bikeLight);
      await expect(inventory.cartBadge()).toHaveText('2');
    });

    await test.step('remove one of them', async () => {
      await inventory.remove(SLUGS.backpack);
      await expect(inventory.cartBadge()).toHaveText('1');
    });

    await test.step('remove the last one: the badge disappears instead of showing 0', async () => {
      await inventory.remove(SLUGS.bikeLight);
      await expect(inventory.cartBadge()).toBeHidden();
    });
  });
});
