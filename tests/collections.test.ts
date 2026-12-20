import { test, expect } from '@playwright/test';

test('collections page loads without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push(err.message));

  const response = await page.goto('http://localhost:3001/en/collections/', {
    waitUntil: 'networkidle',
    timeout: 30000,
  });
  expect(response).not.toBeNull();
  expect(response?.status()).toBe(200);

  // Check all sections exist
  for (const id of [
    'collections-index', 'collections-women', 'collections-men',
    'collections-kids', 'collections-fabrics', 'collections-winter',
    'collections-closing', 'collections-nav',
  ]) {
    expect(await page.locator(`#${id}`).count()).toBeGreaterThan(0);
  }

  // Check all images have valid src attributes
  const imageSrcs = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map(img => img.src);
  });
  const emptySrcs = imageSrcs.filter(src => !src || src === '');
  expect(emptySrcs.length).toBe(0);

  // Check no console errors
  expect(errors.length).toBe(0);
});

test('collections page hindi loads without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push(err.message));

  const response = await page.goto('http://localhost:3001/hi/collections/', {
    waitUntil: 'networkidle',
    timeout: 30000,
  });
  expect(response).not.toBeNull();
  expect(response?.status()).toBe(200);
  expect(errors.length).toBe(0);
});

test('anchor nav links point to correct section IDs', async ({ page }) => {
  await page.goto('http://localhost:3001/en/collections/', {
    waitUntil: 'networkidle',
    timeout: 30000,
  });

  // Check CollectionSubNav links
  const subNavLinks = await page.locator('#collections-nav a').all();
  expect(subNavLinks.length).toBe(5);

  for (const link of subNavLinks) {
    const href = await link.getAttribute('href');
    const text = await link.textContent();
    // Each link href should match an existing section ID on the page
    if (href) {
      const anchor = href.replace('#', '');
      const sectionCount = await page.locator(`#${anchor}`).count();
      expect(sectionCount).toBeGreaterThan(0);
    }
  }

  // Check CollectionShowcase links
  const showcaseLinks = await page.locator('#collections-index a').all();
  for (const link of showcaseLinks) {
    const href = await link.getAttribute('href');
    if (href) {
      const anchor = href.replace('#', '');
      const sectionCount = await page.locator(`#${anchor}`).count();
      expect(sectionCount).toBeGreaterThan(0);
    }
  }
});

test('anchor click scrolls to section', async ({ page }) => {
  await page.goto('http://localhost:3001/en/collections/', {
    waitUntil: 'networkidle',
    timeout: 30000,
  });

  // Click the women's collection link in the subnav
  await page.click('#collections-nav a[href="#collections-women"]');
  await page.waitForTimeout(1000);

  // The URL should now contain the women's anchor
  expect(page.url()).toContain('#collections-women');

  // The women's section heading should be visible
  const womenHeading = page.locator('#collections-women-heading');
  await expect(womenHeading).toBeVisible();
});

test('homepage category cards link to collections page with anchors', async ({ page }) => {
  await page.goto('http://localhost:3001/en/', {
    waitUntil: 'networkidle',
    timeout: 30000,
  });

  // Check that category cards link to /en/collections/#... not /en/collections/womens-collection
  const categoryLinks = await page.locator('a[href*="/collections/"]').all();
  expect(categoryLinks.length).toBeGreaterThan(0);

  for (const link of categoryLinks) {
    const href = await link.getAttribute('href');
    if (href) {
      // Should point to /en/collections/ with an anchor, not a non-existent sub-route
      expect(href).toMatch(/\/collections\/#/);
      // Should NOT be a sub-route like /en/collections/womens-collection
      expect(href).not.toMatch(/\/collections\/(?!#)/);
    }
  }
});
