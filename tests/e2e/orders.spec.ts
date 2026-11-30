import { expect, test } from './fixtures';

test('filters orders and keeps kpis in sync', async ({ openApp, page }) => {
  await openApp('dashboard/');
  const table = page.getByRole('table', { name: 'Siparişler' });
  await expect(table.getByRole('row').nth(1)).toBeVisible();
  await expect(page.getByText('50.000 kayıt')).toBeVisible();
  await page.getByRole('combobox', { name: 'Bölge' }).click();
  await page.getByRole('option', { name: 'Karadeniz' }).click();
  await expect(page).toHaveURL(/region=karadeniz/);
  await expect(page.getByText('50.000 kayıt')).toBeHidden();
  await expect(table.getByRole('row').nth(1)).toContainText('Karadeniz');
});

test('loads further orders while scrolling the table', async ({ openApp, page }) => {
  await openApp('dashboard/');
  const list = page.getByRole('region', { name: 'Sipariş listesi' });
  await list.getByRole('row').nth(1).waitFor();
  const firstId = await list.getByRole('row').nth(1).getByRole('cell').first().innerText();
  await list.evaluate((element) => element.scrollTo(0, 12_000));
  await expect
    .poll(async () => {
      const ids = await list.getByRole('row').last().getByRole('cell').first().allInnerTexts();
      return ids[0] ?? firstId;
    })
    .not.toBe(firstId);
});

test('explains an empty order search', async ({ openApp, page }) => {
  await openApp('dashboard/');
  await page.getByRole('searchbox', { name: 'Sipariş ya da müşteri ara' }).fill('zzzz');
  await expect(page.getByRole('heading', { name: 'Eşleşen sipariş yok' })).toBeVisible();
});

test('computes grouped statistics', async ({ openApp, page }) => {
  await openApp('compute/');
  await page.getByText('Henüz sonuç yok').waitFor();
  await page.getByRole('radio', { name: 'Bölge' }).click();
  await page.getByRole('button', { name: 'Hesapla' }).click();
  await expect(page.getByRole('rowheader', { name: 'Marmara' })).toBeVisible();
  await expect(page.getByRole('figure', { name: 'Sipariş tutarı dağılımı' })).toBeVisible();
});

test('recovers when the order request fails', async ({ openApp, page }) => {
  await page.route('**/data/orders.json', (route) => route.abort(), { times: 5 });
  await openApp('dashboard/');
  await expect(page.getByRole('alert')).toContainText('Veri yüklenemedi', { timeout: 30_000 });
  await page.unroute('**/data/orders.json');
  await page.getByRole('button', { name: 'Yeniden dene' }).click();
  await expect(page.getByRole('table', { name: 'Siparişler' })).toBeVisible();
});
