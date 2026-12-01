import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const degiskenler = readFileSync(join(import.meta.dirname, 'degiskenler.css'), 'utf8');

type Palet = Record<string, string>;

function paletBul(tema: 'koyu' | 'acik'): Palet {
  const blok = degiskenler.split(`[data-tema='${tema}']`)[1]?.split('}')[0] ?? '';
  return Object.fromEntries(
    [...blok.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map(([, ad, onaltilik]) => [ad, onaltilik]),
  );
}

function parlaklik(onaltilik: string) {
  const channels = [1, 3, 5].map((basla) => parseInt(onaltilik.slice(basla, basla + 2), 16) / 255);
  const [kirmizi = 0, yesil = 0, mavi = 0] = channels.map((kanal) =>
    kanal <= 0.04045 ? kanal / 12.92 : ((kanal + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * kirmizi + 0.7152 * yesil + 0.0722 * mavi;
}

function karsitlik(palet: Palet, onPlan: string, background: string) {
  const [aciktonu = 0, koyusu = 0] = [
    parlaklik(palet[onPlan] ?? ''),
    parlaklik(palet[background] ?? ''),
  ].sort((a, b) => b - a);
  return (aciktonu + 0.05) / (koyusu + 0.05);
}

const yuzeyler = ['zemin', 'yuzey', 'yukselti', 'cukur'];
const metinDegiskenleri = [
  'murekkep',
  'murekkep-soluk',
  'murekkep-silik',
  'sinyal-metin',
  'isi-metin',
  'tehlike-metin',
  'olumlu-metin',
];
const isaretDegiskenleri = ['sinyal-isaret', 'isi-isaret', 'cizgi-belirgin'];

describe.each(['koyu', 'acik'] as const)('%s tema kontrastı', (tema) => {
  const palet = paletBul(tema);

  it.each(metinDegiskenleri.flatMap((metin) => yuzeyler.map((yuzey) => [metin, yuzey])))(
    '%s, %s üzerinde metin için AA karşılar',
    (metin = '', yuzey = '') => {
      expect(karsitlik(palet, metin, yuzey)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(isaretDegiskenleri)('%s yüzey üzerinde grafik için AA karşılar', (isaret) => {
    expect(karsitlik(palet, isaret, 'yuzey')).toBeGreaterThanOrEqual(3);
  });

  it('vurgu dolgularını okunur tutar', () => {
    expect(karsitlik(palet, 'sinyal-murekkep', 'sinyal')).toBeGreaterThanOrEqual(4.5);
    expect(karsitlik(palet, 'isi-murekkep', 'isi')).toBeGreaterThanOrEqual(4.5);
  });
});
