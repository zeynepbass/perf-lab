import { orderListSchema, productListSchema } from '../model/schemas';
import { CATALOG_SIZE, generateOrders, generateProducts, ORDER_COUNT, REFERENCE_DATE } from '.';
import { createRandom } from './random';

describe('createRandom', () => {
  it('is deterministic per seed', () => {
    const [first, second, other] = [createRandom(1), createRandom(1), createRandom(2)];
    const draws = Array.from({ length: 20 }, () => first.next());
    expect(Array.from({ length: 20 }, () => second.next())).toEqual(draws);
    expect(Array.from({ length: 20 }, () => other.next())).not.toEqual(draws);
  });

  it('respects integer bounds and weights', () => {
    const random = createRandom(9);
    const integers = Array.from({ length: 500 }, () => random.integer(3, 5));
    expect(new Set(integers)).toEqual(new Set([3, 4, 5]));
    const picks = Array.from({ length: 500 }, () =>
      random.weighted([
        ['rare', 1],
        ['common', 9],
      ] as const),
    );
    expect(picks.filter((pick) => pick === 'common').length).toBeGreaterThan(400);
  });

  it('falls back when weights are empty and rejects empty lists', () => {
    const random = createRandom(4);
    expect(random.weighted([['only', 0]] as const)).toBe('only');
    expect(() => random.pick([])).toThrow(RangeError);
  });
});

describe('dataset', () => {
  const products = generateProducts();
  const orders = generateOrders(products);

  it('meets the promised size', () => {
    expect(products).toHaveLength(CATALOG_SIZE);
    expect(orders).toHaveLength(ORDER_COUNT);
  });

  it('is deterministic', () => {
    expect(generateProducts(50)).toEqual(products.slice(0, 50));
    expect(generateOrders(products, 50)).toEqual(generateOrders(products, 50));
  });

  it('satisfies the schemas', () => {
    expect(productListSchema.safeParse(products).success).toBe(true);
    expect(orderListSchema.safeParse(orders).success).toBe(true);
  });

  it('keeps orders newest first within the history window', () => {
    expect(orders.every(({ placedAt }) => placedAt <= REFERENCE_DATE)).toBe(true);
    expect(
      orders.every(
        (order, index) => index === 0 || order.placedAt <= (orders[index - 1]?.placedAt ?? 0),
      ),
    ).toBe(true);
  });
});
