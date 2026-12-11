import { expect, test } from '@playwright/test';

const firstLesson = '/docs/nen-tang-va-bat-dau';
const firstLessonTitle = 'Nền tảng và bắt đầu';

test('redirects from home and follows the roadmap to the consolidated lesson', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(new RegExp(`${firstLesson}/?$`));
  await expect(page.getByRole('heading', { name: firstLessonTitle, level: 1 })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');

  await page.goto('/docs');
  const sidebar = page.locator('#nd-sidebar');
  await expect(sidebar.getByRole('link', { name: firstLessonTitle, exact: true })).toHaveCount(1);
  await expect(sidebar.getByRole('button', { name: /^(Nền tảng|Bắt đầu)$/ })).toHaveCount(0);
  await page.locator('#nd-page li').getByRole('link', { name: firstLessonTitle, exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${firstLesson}/?$`));

  const sections = [
    ['Tổng quan Vue 3', 'tong-quan-vue-3'],
    ['Vue render thế nào', 'mo-hinh-render'],
    ['Options API và Composition API', 'options-va-composition-api'],
    ['Tạo project với create-vue và Vite', 'create-vue-va-vite'],
    ['Single-File Component', 'single-file-component'],
    ['Ứng dụng Vue đầu tiên', 'ung-dung-dau-tien'],
  ];
  for (const [title, anchor] of sections) {
    await expect(page.locator(`#${anchor}`)).toBeVisible();
    await expect(page.locator('#nd-page li').getByRole('link', { name: title, exact: true }))
      .toHaveAttribute('href', `#${anchor}`);
  }
  await page.locator('#nd-page li').getByRole('link', { name: 'Ứng dụng Vue đầu tiên', exact: true }).click();
  await expect(page).toHaveURL(/#ung-dung-dau-tien$/);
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
  await page.goto('/docs');
  await expect(page.locator('#nd-page')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.getByRole('button', { name: 'Open Sidebar' }).click();
  await page.locator('#nd-sidebar-mobile').getByRole('link', { name: firstLessonTitle, exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${firstLesson}/?$`));
});
