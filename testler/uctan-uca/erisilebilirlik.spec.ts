import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './duzenekler';

const sayfalar = [
  { ad: 'katalog', yol: '', hazir: 'article' },
  { ad: 'ürün', yol: 'urunler/u-00001', hazir: 'main h1' },
  { ad: 'siparişler', yol: 'pano/', hazir: '[role="table"] [role="cell"]' },
  { ad: 'hesaplama', yol: 'hesaplama/', hazir: 'main h2' },
  { ad: 'ayarlar', yol: 'ayarlar/', hazir: 'main h2' },
  { ad: 'bulunamadı', yol: 'bilinmeyen', hazir: 'main h2' },
];

for (const tema of ['koyu', 'acik']) {
  for (const { ad, yol, hazir } of sayfalar) {
    test(`${ad} sayfası ${tema} temada axe ihlali içermez`, async ({
      uygulamayiAc,
      page: sayfa,
    }) => {
      await sayfa.addInitScript(
        (deger) => localStorage.setItem('perf-lab:ayarlar', JSON.stringify({ tema: deger })),
        tema,
      );
      await uygulamayiAc(yol);
      await sayfa.locator(hazir).first().waitFor();
      const { violations: ihlaller } = await new AxeBuilder({ page: sayfa })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(
        ihlaller.map(
          ({ id: kimlik, nodes: dugumler }) =>
            `${kimlik}: ${dugumler[0]?.html ?? ''} (${dugumler.length})`,
        ),
      ).toEqual([]);
    });
  }
}
