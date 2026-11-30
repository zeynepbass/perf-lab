import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import subsetFont from 'subset-font';
import { generateOrders, generateProducts } from '../packages/data/src/generators/index.ts';
import { artworkNames, artworkSize, drawProduct } from './product-artwork.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const cache = join(root, '.cache/assets');
const geistFonts = join(root, 'node_modules/geist/dist/fonts/geist-sans');
const monoFonts = join(root, 'node_modules/jetbrains-mono/fonts/webfonts');

const INPUTS = [
  'scripts/generate-assets.mjs',
  'scripts/product-artwork.mjs',
  'packages/data/src/generators/products.ts',
  'packages/data/src/generators/orders.ts',
  'packages/data/src/generators/random.ts',
  'pnpm-lock.yaml',
];

const RESPONSIVE_WIDTHS = [320, 640, 960, 1280];

const FULL_FONTS = [
  ...['Regular', 'Medium', 'SemiBold', 'Bold'].map((weight) => ({
    source: join(geistFonts, `Geist-${weight}.ttf`),
    target: `geist-${weight.toLowerCase()}.ttf`,
  })),
  ...['Regular', 'SemiBold', 'Bold'].map((weight) => ({
    source: join(monoFonts, `JetBrainsMono-${weight}.woff2`),
    target: `jetbrains-mono-${weight.toLowerCase()}.woff2`,
  })),
];

const SUBSET_FONTS = [
  { source: join(geistFonts, 'Geist-Variable.woff2'), target: 'geist.woff2' },
  { source: join(monoFonts, 'JetBrainsMono-Regular.woff2'), target: 'jetbrains-mono-400.woff2' },
  { source: join(monoFonts, 'JetBrainsMono-SemiBold.woff2'), target: 'jetbrains-mono-600.woff2' },
];

const ASCII = Array.from({ length: 95 }, (_, index) => String.fromCharCode(32 + index)).join('');
const TURKISH = 'çÇğĞıİöÖşŞüÜâÂîÎûÛ';
const SYMBOLS = '₺…–—−×±µ°½²³·•→←≤≥‘’“”«»€©\u00a0\u202f';

const APP_ASSETS = {
  naive: ['data', 'images/full', 'fonts/full'],
  optimized: ['data', 'images/responsive', 'fonts/subset'],
};

function fingerprint() {
  const hash = createHash('sha256');
  INPUTS.forEach((path) => hash.update(readFileSync(join(root, path))));
  return hash.digest('hex');
}

function writeAsset(path, content) {
  const target = join(cache, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

function writeData() {
  const products = generateProducts();
  writeAsset('data/products.json', JSON.stringify(products));
  writeAsset('data/orders.json', JSON.stringify(generateOrders(products)));
}

async function renderPhoto(name) {
  const { width, height } = artworkSize;
  const grain = await sharp({
    create: {
      width,
      height,
      channels: 3,
      noise: { type: 'gaussian', mean: 128, sigma: 9 },
      background: '#808080',
    },
  })
    .png()
    .toBuffer();
  return sharp(Buffer.from(drawProduct(name)))
    .flatten()
    .composite([{ input: grain, blend: 'soft-light' }])
    .png()
    .toBuffer();
}

async function writeResponsiveImages(name, photo) {
  for (const width of RESPONSIVE_WIDTHS) {
    const resized = await sharp(photo).resize(width).png().toBuffer();
    const base = `images/responsive/${name}-${width}`;
    writeAsset(`${base}.avif`, await sharp(resized).avif({ quality: 48, effort: 4 }).toBuffer());
    writeAsset(`${base}.webp`, await sharp(resized).webp({ quality: 70 }).toBuffer());
  }
}

async function writeImages() {
  for (const name of artworkNames) {
    const photo = await renderPhoto(name);
    writeAsset(`images/full/${name}.jpg`, await sharp(photo).jpeg({ quality: 94 }).toBuffer());
    await writeResponsiveImages(name, photo);
  }
}

async function writeFonts() {
  FULL_FONTS.forEach(({ source, target }) =>
    writeAsset(`fonts/full/${target}`, readFileSync(source)),
  );
  for (const { source, target } of SUBSET_FONTS) {
    const subset = await subsetFont(readFileSync(source), `${ASCII}${TURKISH}${SYMBOLS}`, {
      targetFormat: 'woff2',
    });
    writeAsset(`fonts/subset/${target}`, subset);
  }
}

async function refreshCache() {
  const stamp = join(cache, 'stamp');
  const current = fingerprint();
  if (existsSync(stamp) && readFileSync(stamp, 'utf8') === current) return;
  rmSync(cache, { recursive: true, force: true });
  writeData();
  await writeImages();
  await writeFonts();
  writeAsset('stamp', current);
}

function publish() {
  Object.entries(APP_ASSETS).forEach(([app, folders]) => {
    const publicDir = join(root, 'apps', app, 'public');
    if (!existsSync(join(root, 'apps', app))) return;
    ['data', 'images', 'fonts'].forEach((folder) =>
      rmSync(join(publicDir, folder), { recursive: true, force: true }),
    );
    folders.forEach((folder) =>
      cpSync(join(cache, folder), join(publicDir, folder), { recursive: true }),
    );
  });
}

await refreshCache();
publish();
