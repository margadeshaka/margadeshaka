import { test, expect, type Page } from '@playwright/test';
import { TestHelpers, TEST_DATA } from './utils/test-helpers';

const HOME_SECTIONS = ['hero', 'products', 'team', 'contact'];

/**
 * Text and controls that stick out past the screen or past the padding of the
 * box they sit in. `document.scrollWidth` can't catch this: the body is
 * `overflow-x: hidden`, so anything too wide is silently cut off instead.
 */
async function findOverflow(page: Page, selector: string): Promise<string[]> {
  return page.locator(selector).evaluateAll((elements) =>
    elements.flatMap((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return [];
      let box = el.parentElement!;
      while (getComputedStyle(box).display.startsWith('inline')) box = box.parentElement!;
      const style = getComputedStyle(box);
      const edge = Math.min(
        window.innerWidth,
        box.getBoundingClientRect().right -
          parseFloat(style.paddingRight) -
          parseFloat(style.borderRightWidth)
      );
      const over = rect.right - edge;
      const name = el.getAttribute('aria-label') || el.textContent?.trim();
      return over > 0.5 ? [`"${name}" is ${over.toFixed(1)}px too wide`] : [];
    })
  );
}

test.describe('Smoke Tests - Critical Functionality', () => {
  test('should load homepage successfully', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await new TestHelpers(page).waitForPageReady();

    await expect(page).toHaveTitle(/Margadeshaka/i);
    await expect(page.locator('#hero h1')).toBeVisible();
    await expect(page.locator('#hero .logo-orb--hero')).toBeVisible();
    for (const id of HOME_SECTIONS) {
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
    await expect(page.getByRole('contentinfo')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  for (const [deviceName, viewport] of Object.entries(TEST_DATA.VIEWPORTS)) {
    test(`should fit the screen on ${deviceName} (${viewport.width}px)`, async ({ page }) => {
      const helper = new TestHelpers(page);
      await page.setViewportSize(viewport);

      await page.goto('/');
      await helper.waitForPageReady();
      await expect(page.locator('#hero h1')).toBeVisible();
      expect(await findOverflow(page, '.navbar-inner > *, .navbar-actions > *')).toEqual([]);

      // Long button labels and email addresses make this the tightest page.
      await page.goto('/compliance/');
      await helper.waitForPageReady();
      expect(await findOverflow(page, '.navbar-actions > *, main a, main dd')).toEqual([]);
    });
  }

  test('should reach every home section from the navigation', async ({ page }) => {
    await page.goto('/');
    await new TestHelpers(page).waitForPageReady();

    const toggle = page.locator('.navbar-toggle');
    const isMobile = await toggle.isVisible();
    const links = page.locator(isMobile ? '#mobile-menu' : '.navbar-links');

    for (const [label, id] of [['Products', 'products'], ['Team', 'team'], ['Contact', 'contact'], ['Home', 'hero']]) {
      if (isMobile) await toggle.click();
      await links.getByRole('link', { name: label, exact: true }).click();
      await expect(page.locator(`section#${id}`)).toBeInViewport();
      // The bar highlights the section that the scroll settled on.
      await expect(
        links.getByRole('link', { name: label, exact: true, includeHidden: true })
      ).toHaveClass(/active/);
    }
  });

  test('should meet basic performance requirements', async ({ page }) => {
    const helper = new TestHelpers(page);

    await page.goto('/');
    await helper.waitForPageReady();
    // The browser can record these a moment after the load event fires.
    await page.waitForFunction(
      () =>
        (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming).loadEventEnd > 0 &&
        performance.getEntriesByName('first-contentful-paint').length > 0
    );
    const metrics = await helper.getPerformanceMetrics();

    // From the browser's own timings, so the test's waits don't count.
    expect(metrics.loadTime).toBeGreaterThan(0);
    expect(metrics.loadTime).toBeLessThan(TEST_DATA.PERFORMANCE_THRESHOLDS.LOAD_TIME);
    expect(metrics.firstContentfulPaint).toBeGreaterThan(0);
    expect(metrics.firstContentfulPaint).toBeLessThan(TEST_DATA.PERFORMANCE_THRESHOLDS.FCP);
  });

  test('should have the basic accessibility landmarks', async ({ page }) => {
    await page.goto('/');
    await new TestHelpers(page).waitForPageReady();

    await expect(page.locator('html')).toHaveAttribute('lang', /^en/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    await expect(page.locator('img:not([alt])')).toHaveCount(0);

    // The skip link takes keyboard focus and points at the main content.
    const skipLink = page.locator('.skip-link');
    await skipLink.focus();
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toHaveAttribute('href', '#main');
    await expect(page.locator('main#main')).toHaveCount(1);
  });
});
