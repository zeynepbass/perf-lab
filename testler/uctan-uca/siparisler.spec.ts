import { expect, test } from './duzenekler';

test('siparişleri filtreler ve göstergeleri eşzamanlı tutar', async ({
  uygulamayiAc,
  page: sayfa,
}) => {
  await uygulamayiAc('pano/');
  const tablo = sayfa.getByRole('table', { name: 'Siparişler' });
  await expect(tablo.getByRole('row').nth(1)).toBeVisible();
  await expect(sayfa.getByText('50.000 kayıt')).toBeVisible();
  await sayfa.getByRole('combobox', { name: 'Bölge' }).click();
  await sayfa.getByRole('option', { name: 'Karadeniz' }).click();
  await expect(sayfa).toHaveURL(/bolge=karadeniz/);
  await expect(sayfa.getByText('50.000 kayıt')).toBeHidden();
  await expect(tablo.getByRole('row').nth(1)).toContainText('Karadeniz');
});

test('tablo kaydıkça yeni siparişler yükler', async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc('pano/');
  const liste = sayfa.getByRole('region', { name: 'Sipariş listesi' });
  await liste.getByRole('row').nth(1).waitFor();
  const ilkKimlik = await liste.getByRole('row').nth(1).getByRole('cell').first().innerText();
  await liste.evaluate((oge) => oge.scrollTo(0, 12_000));
  await expect
    .poll(async () => {
      const kimlikler = await liste
        .getByRole('row')
        .last()
        .getByRole('cell')
        .first()
        .allInnerTexts();
      return kimlikler[0] ?? ilkKimlik;
    })
    .not.toBe(ilkKimlik);
});

test('boş sipariş aramasını açıklar', async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc('pano/');
  await sayfa.getByRole('searchbox', { name: 'Sipariş ya da müşteri ara' }).fill('zzzz');
  await expect(sayfa.getByRole('heading', { name: 'Eşleşen sipariş yok' })).toBeVisible();
});

test('gruplu istatistik hesaplar', async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc('hesaplama/');
  await sayfa.getByText('Henüz sonuç yok').waitFor();
  await sayfa.getByRole('radio', { name: 'Bölge' }).click();
  await sayfa.getByRole('button', { name: 'Hesapla' }).click();
  await expect(sayfa.getByRole('rowheader', { name: 'Marmara' })).toBeVisible();
  await expect(sayfa.getByRole('figure', { name: 'Sipariş tutarı dağılımı' })).toBeVisible();
});

test('sipariş isteği düşünce toparlanır', async ({ uygulamayiAc, page: sayfa }) => {
  await sayfa.route('**/veri/siparisler.json', (rota) => rota.abort(), { times: 5 });
  await uygulamayiAc('pano/');
  await expect(sayfa.getByRole('alert')).toContainText('Veri yüklenemedi', { timeout: 30_000 });
  await sayfa.unroute('**/veri/siparisler.json');
  await sayfa.getByRole('button', { name: 'Yeniden dene' }).click();
  await expect(sayfa.getByRole('table', { name: 'Siparişler' })).toBeVisible();
});
