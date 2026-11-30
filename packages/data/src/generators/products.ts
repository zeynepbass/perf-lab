import type { Product } from '../model/schemas';
import { brands, categoryIds, categoryLabels, type CategoryId } from '../model/vocabulary';
import { createRandom } from './random';

export const CATALOG_SIZE = 10_000;
export const REFERENCE_DATE = Date.UTC(2026, 10, 30);
const DAY = 86_400_000;

const basePrices: Record<CategoryId, number> = {
  oscilloscope: 18_500,
  multimeter: 2_400,
  spectrometer: 64_000,
  'thermal-camera': 27_000,
  microscope: 32_000,
  centrifuge: 21_000,
  pipette: 1_800,
  laser: 12_500,
  sensor: 950,
  'power-supply': 6_200,
  'signal-generator': 9_800,
  balance: 7_400,
};

const series = ['Prizma', 'Delta', 'Arc', 'Sigma', 'Nova', 'Faz', 'Eksen', 'Kiriş', 'Spektra'];
const grades = ['Lite', 'Pro', 'Max', 'Field', 'Bench', 'Micro'];

export function generateProducts(count = CATALOG_SIZE, seed = 20_261): Product[] {
  const random = createRandom(seed);
  return Array.from({ length: count }, (_, index) => {
    const category = random.pick(categoryIds);
    const brand = random.pick(brands);
    const model = random.integer(100, 989);
    const spread = Math.exp(random.normal() * 0.45);
    return {
      id: `p-${String(index + 1).padStart(5, '0')}`,
      name: `${brand} ${random.pick(series)} ${model} ${random.pick(grades)} ${categoryLabels[category]}`,
      brand,
      category,
      price: Math.max(90, Math.round((basePrices[category] * spread) / 10) * 10),
      rating: Math.min(5, Math.max(1, Math.round((4.1 + random.normal() * 0.5) * 10) / 10)),
      reviewCount: Math.floor(Math.exp(random.next() * 7)),
      stock: random.next() < 0.14 ? 0 : random.integer(1, 240),
      releasedAt: REFERENCE_DATE - random.integer(0, 1_800) * DAY,
      popularity: random.integer(0, 100_000),
    };
  });
}
