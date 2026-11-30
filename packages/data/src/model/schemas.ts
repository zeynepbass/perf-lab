import { z } from 'zod';
import { brands, categoryIds, channels, orderStatuses, regions } from './vocabulary';

export const productIdSchema = z.string().regex(/^p-\d{5}$/);

export const productSchema = z.object({
  id: productIdSchema,
  name: z.string().min(1),
  brand: z.enum(brands),
  category: z.enum(categoryIds),
  price: z.number().positive(),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
  releasedAt: z.number().int(),
  popularity: z.number().int().nonnegative(),
});

export const orderSchema = z.object({
  id: z.string().regex(/^s-\d{6}$/),
  productId: productIdSchema,
  customer: z.string().min(1),
  region: z.enum(regions),
  channel: z.enum(channels),
  status: z.enum(orderStatuses),
  quantity: z.number().int().positive(),
  total: z.number().positive(),
  placedAt: z.number().int(),
});

export const productListSchema = z.array(productSchema);
export const orderListSchema = z.array(orderSchema);

export type Product = z.infer<typeof productSchema>;
export type Order = z.infer<typeof orderSchema>;
