import { z } from 'zod';
import type { Product } from '../model/schemas';
import { brands, categoryIds, type CategoryId } from '../model/vocabulary';
import { normalizeText } from './normalize';

export const PRICE_LIMIT = 100_000;
export const catalogSorts = ['popular', 'price-asc', 'price-desc', 'rating', 'newest'] as const;
export type CatalogSort = (typeof catalogSorts)[number];

const commaList = <Value extends string>(values: readonly Value[]) =>
  z
    .string()
    .transform((text) => text.split(','))
    .transform((parts) => values.filter((value) => parts.includes(value)))
    .catch([]);

export const catalogFiltersSchema = z.object({
  query: z.string().max(80).catch(''),
  categories: commaList<CategoryId>(categoryIds),
  brands: commaList<(typeof brands)[number]>(brands),
  minPrice: z.coerce.number().min(0).max(PRICE_LIMIT).catch(0),
  maxPrice: z.coerce.number().min(0).max(PRICE_LIMIT).catch(PRICE_LIMIT),
  inStock: z
    .literal('1')
    .transform(() => true)
    .catch(false),
  sort: z.enum(catalogSorts).catch('popular'),
});

export type CatalogFilters = z.infer<typeof catalogFiltersSchema>;

export const defaultCatalogFilters: CatalogFilters = catalogFiltersSchema.parse({});

export function readCatalogFilters(params: URLSearchParams): CatalogFilters {
  const raw = Object.fromEntries(params);
  return catalogFiltersSchema.parse({
    ...raw,
    minPrice: raw.minPrice ?? 0,
    maxPrice: raw.maxPrice ?? PRICE_LIMIT,
  });
}

export function writeCatalogFilters(filters: CatalogFilters): URLSearchParams {
  const entries: Record<string, string> = {
    query: filters.query,
    categories: filters.categories.join(','),
    brands: filters.brands.join(','),
    minPrice: filters.minPrice === 0 ? '' : String(filters.minPrice),
    maxPrice: filters.maxPrice === PRICE_LIMIT ? '' : String(filters.maxPrice),
    inStock: filters.inStock ? '1' : '',
    sort: filters.sort === 'popular' ? '' : filters.sort,
  };
  return new URLSearchParams(Object.entries(entries).filter(([, value]) => value !== ''));
}

type FilterCandidate = { product: Product; searchText: () => string };

function createMatcher(filters: CatalogFilters) {
  const query = normalizeText(filters.query.trim());
  const categories = new Set(filters.categories);
  const selectedBrands = new Set(filters.brands);
  return ({ product, searchText }: FilterCandidate) =>
    (categories.size === 0 || categories.has(product.category)) &&
    (selectedBrands.size === 0 || selectedBrands.has(product.brand)) &&
    product.price >= filters.minPrice &&
    (product.price <= filters.maxPrice || filters.maxPrice === PRICE_LIMIT) &&
    (!filters.inStock || product.stock > 0) &&
    (query === '' || searchText().includes(query));
}

export function filterProducts(products: readonly Product[], filters: CatalogFilters): Product[] {
  const matches = createMatcher(filters);
  return products.filter((product) =>
    matches({ product, searchText: () => normalizeText(product.name) }),
  );
}

export type ProductIndex = readonly FilterCandidate[];

export function createProductIndex(products: readonly Product[]): ProductIndex {
  return products.map((product) => {
    const text = normalizeText(product.name);
    return { product, searchText: () => text };
  });
}

export function searchProductIndex(index: ProductIndex, filters: CatalogFilters): Product[] {
  return index.filter(createMatcher(filters)).map(({ product }) => product);
}

const comparators: Record<CatalogSort, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.popularity - a.popularity,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  newest: (a, b) => b.releasedAt - a.releasedAt,
};

export function sortProducts(products: readonly Product[], sort: CatalogSort): Product[] {
  return products.toSorted(comparators[sort]);
}

export function countByCategory(products: readonly Product[]): Record<CategoryId, number> {
  const counts = Object.fromEntries(categoryIds.map((id) => [id, 0])) as Record<CategoryId, number>;
  for (const { category } of products) counts[category] += 1;
  return counts;
}

export function findRelatedProducts(
  products: readonly Product[],
  target: Product,
  limit = 6,
): Product[] {
  return products
    .filter(({ id, category }) => category === target.category && id !== target.id)
    .toSorted((a, b) => Math.abs(a.price - target.price) - Math.abs(b.price - target.price))
    .slice(0, limit);
}
