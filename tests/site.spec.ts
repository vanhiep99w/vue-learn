import { expect, test } from '@playwright/test';

const firstLesson = '/docs/nen-tang/tong-quan-vue-3';

test('redirects from home and follows the Vietnamese roadmap and TOC', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(new RegExp(`${firstLesson}/?$`));
  await expect(page.getByRole('heading', { name: 'Tổng quan Vue 3' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');

  await page.goto('/docs');
  await page.locator('#nd-page').getByRole('link', { name: 'Nền tảng', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Nền tảng', exact: true })).toBeVisible();
  await page.locator('#nd-page li').getByRole('link', { name: 'Phạm vi dự kiến', exact: true }).click();
  await expect(page).toHaveURL(/#ph%E1%BA%A1m-vi-d%E1%BB%B1-ki%E1%BA%BFn$/);
  await expect(page.locator('[id="phạm-vi-dự-kiến"]')).toBeVisible();
  await page.locator('#nd-page').getByRole('link', { name: 'Tổng quan Vue 3', exact: true }).click();
  await expect(page.getByText('Đây là bài khung.', { exact: false })).toBeVisible();
});

test('finds and opens a lesson using the static index', async ({ page, request }) => {
  const index = await request.get('/api/search.json');
  expect(index.ok()).toBeTruthy();
  expect(index.headers()['content-type']).toContain('application/json');
  expect(await index.json()).toHaveProperty('type', 'advanced');

  await page.goto('/docs');
  await page.locator('#nd-sidebar').getByRole('button', { name: /^Search/ }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', { name: 'Search' }).fill('Pinia');
  await dialog.getByRole('option', { name: /Quản lý trạng thái với Pinia$/ }).click();
  await expect(page).toHaveURL(/\/docs\/routing-va-trang-thai\/pinia\/?$/);
});

test('fills a wide viewport and lets the article reclaim the sidebar column', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 900 });
  await page.goto('/docs');
  const layout = page.locator('#nd-docs-layout');
  const article = page.locator('#nd-page');
  await expect(layout).toHaveAttribute('data-sidebar-collapsed', 'false');
  const initial = (await article.boundingBox())!;
  const frame = (await layout.boundingBox())!;
  expect(frame.width).toBeGreaterThanOrEqual(1918);
  expect(initial.x).toBeLessThan(310);
  expect(initial.width).toBeGreaterThan(1200);

  await page.locator('#nd-sidebar').getByRole('button', { name: 'Collapse Sidebar' }).click();
  await expect(layout).toHaveAttribute('data-sidebar-collapsed', 'true');
  await expect.poll(async () => (await article.boundingBox())?.x).toBeLessThan(24);
  await expect.poll(async () => (await article.boundingBox())?.width).toBeGreaterThan(initial.width + 200);
});

test('provides mobile sidebar navigation without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/docs/nen-tang');
  await expect(page.locator('#nd-page')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.getByRole('button', { name: 'Open Sidebar' }).click();
  await page.locator('#nd-sidebar-mobile').getByRole('link', { name: 'Tổng quan Vue 3', exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${firstLesson}/?$`));
});
