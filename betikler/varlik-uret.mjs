import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import subsetFont from 'subset-font';
import { siparisUret, urunUret } from '../paketler/veri/kaynak/ureticiler/index.ts';
import { cizimAdlari, cizimBoyutu, urunCiz } from './urun-cizimi.mjs';

const kok = fileURLToPath(new URL('..', import.meta.url));
const onbellek = join(kok, '.cache/varliklar');
const geistYaziTipleri = join(kok, 'node_modules/geist/dist/fonts/geist-sans');
const esAralikliYaziTipleri = join(kok, 'node_modules/jetbrains-mono/fonts/webfonts');

const GIRDILER = [
  'betikler/varlik-uret.mjs',
  'betikler/urun-cizimi.mjs',
  'paketler/veri/kaynak/ureticiler/urunler.ts',
  'paketler/veri/kaynak/ureticiler/siparisler.ts',
  'paketler/veri/kaynak/ureticiler/rastgele.ts',
  'pnpm-lock.yaml',
];

const DUYARLI_GENISLIKLER = [320, 640, 960, 1280];

const TAM_YAZI_TIPLERI = [
  ...['Regular', 'Medium', 'SemiBold', 'Bold'].map((agirlik) => ({
    kaynak: join(geistYaziTipleri, `Geist-${agirlik}.ttf`),
    hedef: `geist-${agirlik.toLowerCase()}.ttf`,
  })),
  ...['Regular', 'SemiBold', 'Bold'].map((agirlik) => ({
    kaynak: join(esAralikliYaziTipleri, `JetBrainsMono-${agirlik}.woff2`),
    hedef: `jetbrains-mono-${agirlik.toLowerCase()}.woff2`,
  })),
];

const ALT_KUME_YAZI_TIPLERI = [
  { kaynak: join(geistYaziTipleri, 'Geist-Variable.woff2'), hedef: 'geist.woff2' },
  {
    kaynak: join(esAralikliYaziTipleri, 'JetBrainsMono-Regular.woff2'),
    hedef: 'jetbrains-mono-400.woff2',
  },
  {
    kaynak: join(esAralikliYaziTipleri, 'JetBrainsMono-SemiBold.woff2'),
    hedef: 'jetbrains-mono-600.woff2',
  },
];

const ASCII = Array.from({ length: 95 }, (_, sira) => String.fromCharCode(32 + sira)).join('');
const TURKCE = 'çÇğĞıİöÖşŞüÜâÂîÎûÛ';
const SIMGELER = '₺…–—−×±µ°½²³·•→←≤≥‘’“”«»€©\u00a0\u202f';

const UYGULAMA_VARLIKLARI = {
  yavas: ['veri', 'gorseller/tam', 'yazi-tipleri/tam'],
  hizli: ['veri', 'gorseller/duyarli', 'yazi-tipleri/alt-kume'],
};

function parmakIzi() {
  const ozetDegeri = createHash('sha256');
  GIRDILER.forEach((yol) => ozetDegeri.update(readFileSync(join(kok, yol))));
  return ozetDegeri.digest('hex');
}

function varlikYaz(yol, icerik) {
  const hedef = join(onbellek, yol);
  mkdirSync(dirname(hedef), { recursive: true });
  writeFileSync(hedef, icerik);
}

function veriYaz() {
  const urunler = urunUret();
  varlikYaz('veri/urunler.json', JSON.stringify(urunler));
  varlikYaz('veri/siparisler.json', JSON.stringify(siparisUret(urunler)));
}

async function fotografCiz(ad) {
  const { genislik, yukseklik } = cizimBoyutu;
  const doku = await sharp({
    create: {
      width: genislik,
      height: yukseklik,
      channels: 3,
      noise: { type: 'gaussian', mean: 128, sigma: 9 },
      background: '#808080',
    },
  })
    .png()
    .toBuffer();
  return sharp(Buffer.from(urunCiz(ad)))
    .flatten()
    .composite([{ input: doku, blend: 'soft-light' }])
    .png()
    .toBuffer();
}

async function duyarliGorselleriYaz(ad, fotograf) {
  for (const genislik of DUYARLI_GENISLIKLER) {
    const boyutlanan = await sharp(fotograf).resize(genislik).png().toBuffer();
    const taban = `gorseller/duyarli/${ad}-${genislik}`;
    varlikYaz(`${taban}.avif`, await sharp(boyutlanan).avif({ quality: 48, effort: 4 }).toBuffer());
    varlikYaz(`${taban}.webp`, await sharp(boyutlanan).webp({ quality: 70 }).toBuffer());
  }
}

async function gorselleriYaz() {
  for (const ad of cizimAdlari) {
    const fotograf = await fotografCiz(ad);
    varlikYaz(`gorseller/tam/${ad}.jpg`, await sharp(fotograf).jpeg({ quality: 94 }).toBuffer());
    await duyarliGorselleriYaz(ad, fotograf);
  }
}

async function yaziTipleriniYaz() {
  TAM_YAZI_TIPLERI.forEach(({ kaynak, hedef }) =>
    varlikYaz(`yazi-tipleri/tam/${hedef}`, readFileSync(kaynak)),
  );
  for (const { kaynak, hedef } of ALT_KUME_YAZI_TIPLERI) {
    const altKume = await subsetFont(readFileSync(kaynak), `${ASCII}${TURKCE}${SIMGELER}`, {
      targetFormat: 'woff2',
    });
    varlikYaz(`yazi-tipleri/alt-kume/${hedef}`, altKume);
  }
}

async function onbellegiTazele() {
  const damga = join(onbellek, 'damga');
  const guncel = parmakIzi();
  if (existsSync(damga) && readFileSync(damga, 'utf8') === guncel) return;
  rmSync(onbellek, { recursive: true, force: true });
  veriYaz();
  await gorselleriYaz();
  await yaziTipleriniYaz();
  varlikYaz('damga', guncel);
}

function yayimla() {
  Object.entries(UYGULAMA_VARLIKLARI).forEach(([uygulama, klasorler]) => {
    const sabitKlasor = join(kok, 'uygulamalar', uygulama, 'sabit');
    if (!existsSync(join(kok, 'uygulamalar', uygulama))) return;
    ['veri', 'gorseller', 'yazi-tipleri'].forEach((klasor) =>
      rmSync(join(sabitKlasor, klasor), { recursive: true, force: true }),
    );
    klasorler.forEach((klasor) =>
      cpSync(join(onbellek, klasor), join(sabitKlasor, klasor), { recursive: true }),
    );
  });
}

await onbellegiTazele();
yayimla();
