import type { Order, Product } from '../model/schemas';
import type { Channel, OrderStatus, Region } from '../model/vocabulary';
import { REFERENCE_DATE } from './products';
import { createRandom } from './random';

export const ORDER_COUNT = 50_000;
const DAY = 86_400_000;
const HISTORY_DAYS = 365;

const regionWeights: readonly (readonly [Region, number])[] = [
  ['marmara', 34],
  ['ic-anadolu', 22],
  ['ege', 18],
  ['akdeniz', 13],
  ['karadeniz', 8],
  ['dogu', 5],
];
const channelWeights: readonly (readonly [Channel, number])[] = [
  ['web', 46],
  ['mobile', 24],
  ['dealer', 21],
  ['tender', 9],
];
const statusWeights: readonly (readonly [OrderStatus, number])[] = [
  ['delivered', 78],
  ['shipped', 10],
  ['processing', 7],
  ['cancelled', 5],
];
const customerRoots = [
  'Anka',
  'Boğaz',
  'Çınar',
  'Deniz',
  'Ergene',
  'Fırat',
  'Göksu',
  'Hitit',
  'Ihlara',
  'Kapadokya',
  'Likya',
  'Meriç',
];
const customerKinds = ['Teknik', 'Laboratuvar', 'Araştırma', 'Üniversite', 'Medikal', 'Enerji'];

export function generateOrders(
  products: readonly Product[],
  count = ORDER_COUNT,
  seed = 77_013,
): Order[] {
  const random = createRandom(seed);
  return Array.from({ length: count }, (_, index) => {
    const product = random.pick(products);
    const quantity = random.weighted([
      [1, 60],
      [2, 22],
      [3, 10],
      [5, 6],
      [12, 2],
    ] as const);
    const age = Math.floor(random.next() ** 1.25 * HISTORY_DAYS * DAY);
    return {
      id: `s-${String(index + 1).padStart(6, '0')}`,
      productId: product.id,
      customer: `${random.pick(customerRoots)} ${random.pick(customerKinds)}`,
      region: random.weighted(regionWeights),
      channel: random.weighted(channelWeights),
      status: random.weighted(statusWeights),
      quantity,
      total: product.price * quantity,
      placedAt: REFERENCE_DATE - age,
    };
  }).sort((a, b) => b.placedAt - a.placedAt);
}
