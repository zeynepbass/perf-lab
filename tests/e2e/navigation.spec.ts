import { expect, test } from './fixtures';

test('restores a deep link to a product', async ({ openApp, page }) => {
  await openApp('products/p-00042');
  await expect(page).toHaveURL(/products\/p-00042$/);
  await expect(page.getByText(/p-00042/)).toBeVisible();
});

for (const path of ['products/yok', 'products/p-99999', 'bilinmeyen']) {
  test(`shows the not found page for ${path}`, async ({ openApp, page }) => {
    await openApp(path);
    await expect(page.getByText('404')).toBeVisible();
    await page.getByRole('link', { name: 'Kataloğa dön' }).click();
    await expect(page.getByRole('heading', { name: 'Katalog' })).toBeVisible();
  });
}

test('switches to the same page of the other variant', async ({ openApp, page, appName }) => {
  const sibling = appName === 'naive' ? 'optimized' : 'naive';
  await openApp('dashboard/');
  await page.getByRole('link', { name: new RegExp(`${sibling} sürümüne geç`, 'i') }).click();
  await expect(page).toHaveURL(new RegExp(`/perf-lab/${sibling}/dashboard`));
  await expect(page.getByRole('heading', { name: 'Siparişler', level: 1 })).toBeVisible();
});

test('remembers theme and density across variants', async ({ openApp, page }) => {
  await openApp('settings/');
  await page.getByRole('radio', { name: 'Açık' }).click();
  await page.getByRole('radio', { name: 'Sıkı' }).click();
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.getByRole('link', { name: /sürümüne geç/ }).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(root).toHaveAttribute('data-density', 'compact');
});

test('is reachable with the keyboard only', async ({ openApp, page }) => {
  await openApp();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'İçeriğe geç' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await page.getByRole('link', { name: 'Ayarlar' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Ayarlar' })).toBeVisible();
});

test('reports live metrics', async ({ openApp, page }) => {
  await openApp();
  const bar = page.getByRole('region', { name: 'Canlı metrikler' });
  await expect(bar).toContainText(/render/);
  await expect(bar).toContainText(/dom\s*[\d.]+/);
});

for (const width of [360, 768, 1920]) {
  test(`fits a ${width}px viewport`, async ({ openApp, page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['', 'dashboard/', 'compute/', 'settings/']) {
      await openApp(path);
      await page.waitForTimeout(800);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}
