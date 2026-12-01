import { expect, test } from './duzenekler';

test.beforeEach(async ({ uygulamayiAc, page: sayfa }) => {
  await uygulamayiAc();
  await sayfa.getByRole('article').first().waitFor();
});

test('harf kaybetmeden arar ve sorguyu adreste tutar', async ({ page: sayfa }) => {
  const arama = sayfa.getByRole('searchbox', { name: 'Ürün ara' });
  await arama.pressSequentially('osiloskop', { delay: 25 });
  await expect(arama).toHaveValue('osiloskop');
  await expect(sayfa).toHaveURL(/sorgu=osiloskop/);
  await expect(sayfa.getByText(/^843 ürün$/)).toBeVisible();
  await expect(sayfa.getByRole('article').first()).toContainText('Osiloskop');
});

test('filtreleri birleştirir, sıralar ve sıfırlar', async ({ page: sayfa }) => {
  await sayfa.getByRole('checkbox', { name: 'Lazer' }).click();
  await sayfa.getByRole('checkbox', { name: 'Norda' }).click();
  await expect(sayfa).toHaveURL(/kategoriler=lazer/);
  await expect(sayfa).toHaveURL(/markalar=Norda/);
  await sayfa.getByRole('combobox', { name: 'Sıralama' }).click();
  await sayfa.getByRole('option', { name: 'Fiyat: artan' }).click();
  await expect(sayfa).toHaveURL(/siralama=fiyat-artan/);
  await expect(sayfa.getByRole('article').first()).toContainText('Norda');
  await sayfa.getByRole('button', { name: 'Filtreleri temizle' }).click();
  await expect(sayfa.getByText(/^10\.000 ürün$/)).toBeVisible();
});

test('boş sonucu açıklar', async ({ page: sayfa }) => {
  await sayfa.getByRole('searchbox', { name: 'Ürün ara' }).fill('zzzz');
  await expect(sayfa.getByRole('heading', { name: 'Eşleşen ürün yok' })).toBeVisible();
});

test('kaydırdıkça yeni ürünler gösterir', async ({ page: sayfa }) => {
  const adlar = () => sayfa.getByRole('article').allInnerTexts();
  const baslangicDegeri = new Set(await adlar());
  await sayfa.mouse.move(900, 600);
  for (let adim = 0; adim < 4; adim += 1) {
    await sayfa.mouse.wheel(0, 20_000);
    await sayfa.waitForTimeout(300);
  }
  await expect
    .poll(async () => (await adlar()).filter((ad) => !baslangicDegeri.has(ad)).length)
    .toBeGreaterThan(0);
});

test('favoriyi karttan değiştirir', async ({ page: sayfa }) => {
  const favori = sayfa.getByRole('article').first().getByRole('button');
  await expect(favori).toHaveAttribute('aria-pressed', 'false');
  await favori.click();
  await expect(favori).toHaveAttribute('aria-pressed', 'true');
  await expect(sayfa.getByText('1 favori')).toBeVisible();
});

test('ürünü açar ve geri döner', async ({ page: sayfa }) => {
  await sayfa.getByRole('article').first().getByRole('link').click();
  await expect(sayfa).toHaveURL(/urunler\/u-\d{5}/);
  await expect(sayfa.getByRole('heading', { name: 'İlgili ürünler' })).toBeVisible();
  await sayfa.getByRole('link', { name: 'Kataloğa dön' }).click();
  await expect(sayfa.getByRole('heading', { name: 'Katalog' })).toBeVisible();
});
