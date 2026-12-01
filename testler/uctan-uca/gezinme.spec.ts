import { expect, test } from './duzenekler';

test('ürün derin bağlantısını geri yükler', async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc('urunler/u-00042');
  await expect(sayfa).toHaveURL(/urunler\/u-00042$/);
  await expect(sayfa.getByText(/u-00042/)).toBeVisible();
});

for (const yol of ['urunler/yok', 'urunler/u-99999', 'bilinmeyen']) {
  test(`${yol} için bulunamadı sayfasını gösterir`, async ({ uygulamayiAc, page: sayfa }) => {
    await uygulamayiAc(yol);
    await expect(sayfa.getByText('404')).toBeVisible();
    await sayfa.getByRole('link', { name: 'Kataloğa dön' }).click();
    await expect(sayfa.getByRole('heading', { name: 'Katalog' })).toBeVisible();
  });
}

test('diğer sürümün aynı sayfasına geçer', async ({ uygulamayiAc, page: sayfa, uygulamaAdi }) => {
  const kardes = uygulamaAdi === 'yavas' ? 'hizli' : 'yavas';
  const kardesEtiketi = uygulamaAdi === 'yavas' ? 'Hızlı' : 'Yavaş';
  await uygulamayiAc('pano/');
  await sayfa.getByRole('link', { name: `${kardesEtiketi} sürümüne geç` }).click();
  await expect(sayfa).toHaveURL(new RegExp(`/perf-lab/${kardes}/pano`));
  await expect(sayfa.getByRole('heading', { name: 'Siparişler', level: 1 })).toBeVisible();
});

test('tema ve yoğunluğu sürümler arasında hatırlar', async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc('ayarlar/');
  await sayfa.getByRole('radio', { name: 'Açık' }).click();
  await sayfa.getByRole('radio', { name: 'Sıkı' }).click();
  const kok = sayfa.locator('html');
  await expect(kok).toHaveAttribute('data-tema', 'acik');
  await sayfa.getByRole('link', { name: /sürümüne geç/ }).click();
  await expect(kok).toHaveAttribute('data-tema', 'acik');
  await expect(kok).toHaveAttribute('data-yogunluk', 'sikisik');
});

test('yalnızca klavyeyle gezilebilir', async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc();
  await sayfa.keyboard.press('Tab');
  await expect(sayfa.getByRole('link', { name: 'İçeriğe geç' })).toBeFocused();
  await sayfa.keyboard.press('Enter');
  await expect(sayfa.getByRole('main')).toBeFocused();
  await sayfa.getByRole('link', { name: 'Ayarlar' }).focus();
  await sayfa.keyboard.press('Enter');
  await expect(sayfa.getByRole('heading', { name: 'Ayarlar' })).toBeVisible();
});

test('canlı metrikleri bildirir', async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc();
  const cubuk = sayfa.getByRole('region', { name: 'Canlı metrikler' });
  await expect(cubuk).toContainText(/çizim/);
  await expect(cubuk).toContainText(/düğüm\s*[\d.]+/);
});

for (const genislik of [360, 768, 1920]) {
  test(`${genislik}px genişliğe sığar`, async ({ uygulamayiAc, page: sayfa }) => {
    await sayfa.setViewportSize({ width: genislik, height: 900 });
    for (const yol of ['', 'pano/', 'hesaplama/', 'ayarlar/']) {
      await uygulamayiAc(yol);
      await sayfa.waitForTimeout(800);
      const overflow = await sayfa.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, yol).toBeLessThanOrEqual(0);
    }
  });
}
