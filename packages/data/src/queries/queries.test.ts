import { generateOrders, generateProducts, REFERENCE_DATE } from '../generators';
import {
  catalogSorts,
  countByCategory,
  createProductIndex,
  defaultCatalogFilters,
  filterProducts,
  findRelatedProducts,
  readCatalogFilters,
  searchProductIndex,
  sortProducts,
  writeCatalogFilters,
  type CatalogFilters,
} from './catalog';
import { normalizeText } from './normalize';
import { defaultOrderFilters, filterOrders, readOrderFilters, writeOrderFilters } from './orders';

const products = generateProducts(400);
const orders = generateOrders(products, 800);
const withFilters = (patch: Partial<CatalogFilters>) => ({ ...defaultCatalogFilters, ...patch });

describe('normalizeText', () => {
  it('folds turkish characters', () => {
    expect(normalizeText('ISI ÖLÇÜM Şığ')).toBe('isi olcum sig');
  });
});

describe('catalog filters', () => {
  it('returns everything by default', () => {
    expect(filterProducts(products, defaultCatalogFilters)).toHaveLength(400);
  });

  it('matches names without diacritics', () => {
    const matches = filterProducts(products, withFilters({ query: 'SANTRIFUJ' }));
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.every(({ category }) => category === 'centrifuge')).toBe(true);
  });

  it('combines category, brand, price and stock filters', () => {
    const filters = withFilters({
      categories: ['sensor', 'laser'],
      brands: ['Norda'],
      minPrice: 500,
      maxPrice: 20_000,
      inStock: true,
    });
    const matches = filterProducts(products, filters);
    expect(
      matches.every(
        (product) =>
          ['sensor', 'laser'].includes(product.category) &&
          product.brand === 'Norda' &&
          product.price >= 500 &&
          product.price <= 20_000 &&
          product.stock > 0,
      ),
    ).toBe(true);
  });

  it('returns the same matches through the index', () => {
    const filters = withFilters({ query: 'nova', inStock: true });
    expect(searchProductIndex(createProductIndex(products), filters)).toEqual(
      filterProducts(products, filters),
    );
  });

  it('round trips through the url', () => {
    const filters = withFilters({
      query: 'nova',
      categories: ['laser'],
      brands: ['Helio'],
      minPrice: 100,
      maxPrice: 900,
      inStock: true,
      sort: 'rating',
    });
    expect(readCatalogFilters(writeCatalogFilters(filters))).toEqual(filters);
    expect(writeCatalogFilters(defaultCatalogFilters).toString()).toBe('');
  });

  it('survives malformed urls', () => {
    const params = new URLSearchParams('categories=yok&minPrice=abc&sort=hack&inStock=yes');
    expect(readCatalogFilters(params)).toEqual(defaultCatalogFilters);
  });

  it.each(catalogSorts)('sorts by %s without mutating', (sort) => {
    const before = [...products];
    const sorted = sortProducts(products, sort);
    expect(products).toEqual(before);
    expect(sorted).toHaveLength(products.length);
  });

  it('orders prices ascending', () => {
    const prices = sortProducts(products, 'price-asc').map(({ price }) => price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('counts categories and finds related products', () => {
    const counts = countByCategory(products);
    expect(Object.values(counts).reduce((total, count) => total + count, 0)).toBe(400);
    const [target] = products;
    if (!target) throw new Error('missing fixture');
    const related = findRelatedProducts(products, target, 4);
    expect(related).toHaveLength(4);
    expect(
      related.every(({ id, category }) => id !== target.id && category === target.category),
    ).toBe(true);
  });
});

describe('order filters', () => {
  it('limits by period', () => {
    const recent = filterOrders(orders, { ...defaultOrderFilters, period: '30' }, REFERENCE_DATE);
    expect(recent.length).toBeGreaterThan(0);
    expect(recent.length).toBeLessThan(orders.length);
  });

  it('combines dimension filters and text', () => {
    const matches = filterOrders(
      orders,
      {
        ...defaultOrderFilters,
        region: 'ege',
        channel: 'web',
        status: 'delivered',
        query: 'cinar',
      },
      REFERENCE_DATE,
    );
    expect(
      matches.every(
        ({ region, channel, status, customer }) =>
          region === 'ege' &&
          channel === 'web' &&
          status === 'delivered' &&
          customer.startsWith('Çınar'),
      ),
    ).toBe(true);
  });

  it('round trips through the url', () => {
    const filters = { ...defaultOrderFilters, region: 'ege' as const, query: 'deniz' };
    expect(readOrderFilters(writeOrderFilters(filters))).toEqual(filters);
    expect(writeOrderFilters(defaultOrderFilters).toString()).toBe('');
  });
});
