import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures/base.fixture';
import { LoginPage } from '../login/login.page';

/** Serious and critical findings only: those block people outright. */
async function blockingViolations(page: import('@playwright/test').Page) {
  // Measure a settled page: layout-dependent rules such as target-size read element boxes.
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return results.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => ({
      rule: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.length,
    }));
}

test.describe('Accessibility (axe-core, WCAG 2.2 A/AA)', () => {
  test('login screen has no serious or critical findings', async ({ page }) => {
    await new LoginPage(page).goto();
    expect(await blockingViolations(page)).toEqual([]);
  });

  test('product list has no serious or critical findings', async ({ shopPage }) => {
    expect(await blockingViolations(shopPage)).toEqual([]);
  });
});
