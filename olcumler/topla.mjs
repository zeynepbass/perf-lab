import { chromium } from '@playwright/test';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';
import { kosullar, senaryolar } from './senaryolar.mjs';
import { sunucuyuBaslat } from './sunucu.mjs';

const kok = fileURLToPath(new URL('..', import.meta.url));
const { values: secenekler } = parseArgs({
  options: {
    uygulama: { type: 'string', default: 'ikisi' },
    kosular: { type: 'string', default: '3' },
    etiket: { type: 'string' },
  },
});

const kosular = Number(secenekler.kosular);
const uygulamalar = secenekler.uygulama === 'ikisi' ? ['yavas', 'hizli'] : [secenekler.uygulama];

function dosyalariListele(dizin) {
  return readdirSync(dizin, { withFileTypes: true }).flatMap((kayit) => {
    const yol = join(dizin, kayit.name);
    return kayit.isDirectory() ? dosyalariListele(yol) : [yol];
  });
}

function toplamJavaScript(uygulama) {
  const bayt = dosyalariListele(join(kok, 'uygulamalar', uygulama, 'dist/assets'))
    .filter((yol) => yol.endsWith('.js'))
    .reduce((toplam, yol) => toplam + gzipSync(readFileSync(yol)).length, 0);
  return bayt / 1024;
}

function medyan(degerler) {
  const sirali = degerler.toSorted((a, b) => a - b);
  const orta = Math.floor(sirali.length / 2);
  return sirali.length % 2 === 1 ? sirali[orta] : (sirali[orta - 1] + sirali[orta]) / 2;
}

const yuvarla = (deger) => Math.round(deger * 1_000) / 1_000;

async function uygulamayiOlc(tarayici, koken, uygulama) {
  const ornekler = [];
  for (let kosu = 0; kosu < kosular; kosu += 1) {
    const ornek = {};
    for (const senaryo of senaryolar) {
      Object.assign(ornek, await senaryo(tarayici, `${koken}/${uygulama}/`));
    }
    ornekler.push(ornek);
    process.stdout.write(`${uygulama} ${kosu + 1}/${kosular}\n`);
  }
  const medyanlar = Object.fromEntries(
    Object.keys(ornekler[0]).map((kimlik) => [
      kimlik,
      yuvarla(medyan(ornekler.map((ornek) => ornek[kimlik]))),
    ]),
  );
  return { ...medyanlar, toplamJs: yuvarla(toplamJavaScript(uygulama)) };
}

const sunucu = await sunucuyuBaslat(0);
const tarayici = await chromium.launch();

const sonuclar = {};
for (const uygulama of uygulamalar)
  sonuclar[uygulama] = await uygulamayiOlc(tarayici, sunucu.koken, uygulama);

const rapor = {
  olcumZamani: new Date().toISOString(),
  ortam: {
    ...kosullar,
    kosular,
    tarayici: `Chromium ${tarayici.version()}`,
    islemci: cpus()[0]?.model ?? 'bilinmiyor',
  },
  sonuclar,
};

await tarayici.close();
await sunucu.kapat();

const hedef = join(
  kok,
  'olcumler/sonuclar',
  secenekler.etiket ? `teknikler/${secenekler.etiket}.json` : 'son.json',
);
mkdirSync(dirname(hedef), { recursive: true });
writeFileSync(hedef, `${JSON.stringify(rapor, null, 2)}\n`);
process.stdout.write(`${hedef}\n`);
