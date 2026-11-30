import { expect, test } from './fixtures';

test.beforeEach(async ({ openApp, page }) => {
  await openApp();
  await page.getByRole('article').first().waitFor();
});

test('searches without losing characters and keeps the query in the url', async ({ page }) => {
  const search = page.getByRole('searchbox', { name: 'Ürün ara' });
  await search.pressSequentially('osiloskop', { delay: 25 });
  await expect(search).toHaveValue('osiloskop');
  await expect(page).toHaveURL(/query=osiloskop/);
  await expect(page.getByText(/^843 ürün$/)).toBeVisible();
  await expect(page.getByRole('article').first()).toContainText('Osiloskop');
});

test('combines filters, sorts and resets', async ({ page }) => {
  await page.getByRole('checkbox', { name: 'Lazer' }).click();
  await page.getByRole('checkbox', { name: 'Norda' }).click();
  await expect(page).toHaveURL(/categories=laser/);
  await expect(page).toHaveURL(/brands=Norda/);
  await page.getByRole('combobox', { name: 'Sıralama' }).click();
  await page.getByRole('option', { name: 'Fiyat: artan' }).click();
  await expect(page).toHaveURL(/sort=price-asc/);
  await expect(page.getByRole('article').first()).toContainText('Norda');
  await page.getByRole('button', { name: 'Filtreleri temizle' }).click();
  await expect(page.getByText(/^10\.000 ürün$/)).toBeVisible();
});

test('explains an empty result', async ({ page }) => {
  await page.getByRole('searchbox', { name: 'Ürün ara' }).fill('zzzz');
  await expect(page.getByRole('heading', { name: 'Eşleşen ürün yok' })).toBeVisible();
});

test('reveals more products while scrolling', async ({ page }) => {
  const names = () => page.getByRole('article').allInnerTexts();
  const initial = new Set(await names());
  await page.mouse.move(900, 600);
  for (let step = 0; step < 4; step += 1) {
    await page.mouse.wheel(0, 20_000);
    await page.waitForTimeout(300);
  }
  await expect
    .poll(async () => (await names()).filter((name) => !initial.has(name)).length)
    .toBeGreaterThan(0);
});

test('toggles favorites from the card', async ({ page }) => {
  const favorite = page.getByRole('article').first().getByRole('button');
  await expect(favorite).toHaveAttribute('aria-pressed', 'false');
  await favorite.click();
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('1 favori')).toBeVisible();
});

test('opens a product and returns', async ({ page }) => {
  await page.getByRole('article').first().getByRole('link').click();
  await expect(page).toHaveURL(/products\/p-\d{5}/);
  await expect(page.getByRole('heading', { name: 'İlgili ürünler' })).toBeVisible();
  await page.getByRole('link', { name: 'Kataloğa dön' }).click();
  await expect(page.getByRole('heading', { name: 'Katalog' })).toBeVisible();
});
