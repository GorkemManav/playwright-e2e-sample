import { test, expect } from '../../fixtures/base.fixture';
import { InventoryPage } from '../inventory/inventory.page';
import { SLUGS } from '../inventory/inventory.cases';
import { CheckoutPage } from './checkout.page';
import { missingFieldCases, validCustomer } from './checkout.cases';

test.describe('Checkout', () => {
  for (const missing of missingFieldCases) {
    test(`the form refuses to continue: ${missing.title}`, async ({ shopPage }) => {
      await new InventoryPage(shopPage).add(SLUGS.backpack);
      const checkout = new CheckoutPage(shopPage);
      await checkout.openFromCart();

      await checkout.fillCustomer(missing.customer);

      await checkout.expectError(missing.message);
      await expect(shopPage).toHaveURL(/checkout-step-one/);
    });
  }

  test('a complete order adds up and ends on the confirmation screen', async ({ shopPage }) => {
    const inventory = new InventoryPage(shopPage);
    const checkout = new CheckoutPage(shopPage);

    await test.step('put two products in the cart', async () => {
      await inventory.add(SLUGS.backpack);
      await inventory.add(SLUGS.bikeLight);
    });

    await test.step('enter customer details', async () => {
      await checkout.openFromCart();
      await checkout.fillCustomer(validCustomer);
      await expect(shopPage).toHaveURL(/checkout-step-two/);
    });

    await test.step('the total is the item total plus tax', async () => {
      const { subtotal, tax, total } = await checkout.totals();
      expect(subtotal).toBeCloseTo(29.99 + 9.99, 2);
      expect(total).toBeCloseTo(subtotal + tax, 2);
    });

    await test.step('finish the order', async () => {
      await checkout.finish();
      await checkout.expectConfirmation();
    });
  });
});
