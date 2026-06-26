import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

export { expect };

/**
 * Disable CSS transitions/animations to make tests deterministic.
 */
const disableAnimationsScript = () => {
  const css = `*, *::before, *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation-duration: 0s !important;
    animation-delay: 0s !important;
  }`;
  const style = document.createElement('style');
  style.setAttribute('data-e2e-no-anim', 'true');
  style.textContent = css;
  if (document.head) {
    document.head.appendChild(style);
  } else {
    document.addEventListener('DOMContentLoaded', () =>
      document.head.appendChild(style),
    );
  }
};

/**
 * Navigate to "/" and create a test budget file.
 * After this resolves the page is on /budget and the budget table is visible.
 */
export async function createTestBudget(page: Page): Promise<void> {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  // If a budget is already open, we're done
  if (page.url().includes('/budget')) {
    await page.getByTestId('budget-table').waitFor({ state: 'visible', timeout: 10_000 });
    return;
  }

  // Should be on /config-server
  await page.getByRole('button', { name: 'Create test file' }).click();
  await page.waitForURL('**/budget', { timeout: 30_000 });
  await page.waitForLoadState('networkidle');
  // Wait for budget table to fully render
  await page.getByTestId('budget-table').waitFor({ state: 'visible', timeout: 15_000 });
}

export const test = base.extend<{ budgetPage: Page }>({
  // Each test using `budgetPage` gets a page with a fresh test budget loaded.
  budgetPage: async ({ page }, use) => {
    await page.addInitScript(disableAnimationsScript);
    await createTestBudget(page);
    await use(page);
  },
});
