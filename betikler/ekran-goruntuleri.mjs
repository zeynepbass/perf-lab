import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { sunucuyuBaslat } from '../olcumler/sunucu.mjs';

const ciktiKlasoru = fileURLToPath(new URL('../belgeler/ekran-goruntuleri', import.meta.url));
const MASAUSTU = { width: 1440, height: 900 };
const MOBIL = { width: 390, height: 844 };
const KARSILASTIRMA_BOSLUGU = 24;

async function kataloguGoster(sayfa) {
  await sayfa.getByRole('article').first().waitFor();
  await sayfa.getByRole('article').first().getByRole('button').click();
}

async function panoyuGoster(sayfa) {
  await sayfa.locator('[role="table"] [role="cell"]').first().waitFor();
  await sayfa.getByRole('radio', { name: '1 yıl' }).click();
}

async function ayrintiyiGoster(sayfa) {
  await sayfa.getByRole('heading', { level: 1 }).waitFor();
  await sayfa.getByRole('button', { name: 'Favorilere ekle', exact: true }).click();
}

async function hesaplamayiGoster(sayfa) {
  await sayfa.getByText('Henüz sonuç yok').waitFor();
  await sayfa.getByRole('button', { name: 'Hesapla' }).click();
  await sayfa.getByRole('figure').waitFor();
}

async function aramayiGoster(sayfa) {
  await kataloguGoster(sayfa);
  const arama = sayfa.getByRole('searchbox', { name: 'Ürün ara' });
  await arama.pressSequentially('osiloskop', { delay: 60 });
  await sayfa.waitForURL(/sorgu=osiloskop/);
}

const kareler = [
  { ad: 'pano-koyu', yol: 'pano/', hazirla: panoyuGoster },
  { ad: 'pano-acik', yol: 'pano/', hazirla: panoyuGoster, tema: 'acik' },
  { ad: 'katalog-koyu', yol: '', hazirla: kataloguGoster },
  { ad: 'katalog-acik', yol: '', hazirla: kataloguGoster, tema: 'acik' },
  { ad: 'ayrinti-koyu', yol: 'urunler/u-00004', hazirla: ayrintiyiGoster },
  { ad: 'ayrinti-acik', yol: 'urunler/u-00004', hazirla: ayrintiyiGoster, tema: 'acik' },
  { ad: 'hesaplama-koyu', yol: 'hesaplama/', hazirla: hesaplamayiGoster },
  { ad: 'hesaplama-acik', yol: 'hesaplama/', hazirla: hesaplamayiGoster, tema: 'acik' },
  { ad: 'mobil-katalog-koyu', yol: '', hazirla: kataloguGoster, gorunumAlani: MOBIL },
  { ad: 'mobil-pano-koyu', yol: 'pano/', hazirla: panoyuGoster, gorunumAlani: MOBIL },
  {
    ad: 'mobil-ayrinti-koyu',
    yol: 'urunler/u-00004',
    hazirla: ayrintiyiGoster,
    gorunumAlani: MOBIL,
  },
  {
    ad: 'mobil-katalog-acik',
    yol: '',
    hazirla: kataloguGoster,
    gorunumAlani: MOBIL,
    tema: 'acik',
  },
  { ad: 'arama-yavas-koyu', uygulama: 'yavas', yol: '', hazirla: aramayiGoster },
  { ad: 'arama-hizli-koyu', yol: '', hazirla: aramayiGoster },
];

async function yakala(tarayici, koken, kare) {
  const { ad, yol, hazirla, uygulama = 'hizli', tema = 'koyu', gorunumAlani = MASAUSTU } = kare;
  const baglam = await tarayici.newContext({
    viewport: gorunumAlani,
    locale: 'tr-TR',
    reducedMotion: 'reduce',
  });
  await baglam.addInitScript(
    (deger) =>
      localStorage.setItem('perf-lab:ayarlar', JSON.stringify({ tema: deger, yogunluk: 'rahat' })),
    tema,
  );
  const sayfa = await baglam.newPage();
  await sayfa.goto(`${koken}/${uygulama}/${yol}`);
  await hazirla(sayfa);
  await sayfa.evaluate(() => document.fonts.ready);
  await sayfa.waitForLoadState('networkidle');
  await sayfa.evaluate(() => window.scrollTo(0, 0));
  await sayfa.mouse.move(0, gorunumAlani.height - 1);
  await sayfa.waitForTimeout(1_200);
  await sayfa.screenshot({ path: join(ciktiKlasoru, `${ad}.png`) });
  await baglam.close();
}

async function karsilastirmaOlustur() {
  const bolmeler = ['arama-yavas-koyu', 'arama-hizli-koyu'].map((ad) =>
    join(ciktiKlasoru, `${ad}.png`),
  );
  await sharp({
    create: {
      width: MASAUSTU.width * 2 + KARSILASTIRMA_BOSLUGU,
      height: MASAUSTU.height,
      channels: 3,
      background: '#6b7685',
    },
  })
    .composite(
      bolmeler.map((girdi, sira) => ({
        input: girdi,
        left: sira * (MASAUSTU.width + KARSILASTIRMA_BOSLUGU),
        top: 0,
      })),
    )
    .png()
    .toFile(join(ciktiKlasoru, 'karsilastirma-koyu.png'));
}

mkdirSync(ciktiKlasoru, { recursive: true });
const sunucu = await sunucuyuBaslat(0);
const tarayici = await chromium.launch();
for (const kare of kareler) await yakala(tarayici, sunucu.koken, kare);
await karsilastirmaOlustur();
await tarayici.close();
await sunucu.kapat();
